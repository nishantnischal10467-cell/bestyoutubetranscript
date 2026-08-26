import type { APIRoute } from 'astro';
import { exec } from 'child_process';
import { promisify } from 'util';
import path from 'path';
import { translate } from '@vitalets/google-translate-api';

const execPromise = promisify(exec);

export const prerender = false;

async function runPythonScript(scriptPath: string, videoId: string, lang: string = 'en', openaiApiKey?: string) {
  const commands = ['python', 'py -3', 'python3', 'py'];
  let lastErr: any = null;

  // Build the CLI args — pass openaiApiKey as 3rd arg if available
  const apiKeyArg = openaiApiKey ? `"${openaiApiKey}"` : '""';

  for (const cmd of commands) {
    try {
      const { stdout } = await execPromise(`${cmd} "${scriptPath}" "${videoId}" "${lang}" ${apiKeyArg}`, {
        encoding: 'utf-8',
        maxBuffer: 30 * 1024 * 1024 // 30MB buffer
      });
      
      if (stdout && stdout.trim()) {
        const jsonStart = stdout.indexOf('{');
        const jsonEnd = stdout.lastIndexOf('}');
        if (jsonStart !== -1 && jsonEnd !== -1) {
          const jsonString = stdout.substring(jsonStart, jsonEnd + 1);
          const parsed = JSON.parse(jsonString);
          if (parsed && parsed.transcript && parsed.transcript.length > 0) {
            return parsed;
          }
        }
      }
    } catch (err: any) {
      lastErr = err;
    }
  }

  throw lastErr || new Error('Could not execute Python script');
}

export const GET: APIRoute = async ({ url }) => {
  const videoId = url.searchParams.get('videoId');
  const lang = url.searchParams.get('lang') || 'en';

  if (!videoId || !/^[a-zA-Z0-9_-]{11}$/.test(videoId)) {
    return new Response(JSON.stringify({ success: false, error: 'Invalid or missing YouTube Video ID' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' }
    });
  }

  try {
    const scriptPath = path.join(process.cwd(), 'scripts', 'get_transcript.py');
    // Read OpenAI key from server-side env — never exposed to browser
    const openaiApiKey = import.meta.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY || '';
    const data = await runPythonScript(scriptPath, videoId, lang, openaiApiKey || undefined);

    // If target language is requested (e.g. hi, bn, es, ar) and fallback/native captions weren't translated automatically,
    // use google-translate-api in batch for the first 40 key lines or fallback translation
    if (lang && lang !== 'en' && data.transcript && data.transcript.length > 0) {
      // Check if text is still mostly Latin when non-Latin requested
      const sampleText = data.transcript[0]?.text || '';
      const isNonLatinTarget = ['hi', 'bn', 'ar', 'ja', 'ru', 'zh-Hans', 'ur', 'ta', 'te'].includes(lang);
      const isSampleLatin = /^[A-Za-z0-9\s.,!?'"-]+$/.test(sampleText);

      if (isNonLatinTarget && isSampleLatin) {
        try {
          // Translate top lines with google-translate-api
          const batchSize = Math.min(60, data.transcript.length);
          const textsToTranslate = data.transcript.slice(0, batchSize).map((s: any) => s.text);
          
          const translations = await Promise.all(
            textsToTranslate.map(async (txt: string) => {
              try {
                const res = await translate(txt, { to: lang });
                return res.text;
              } catch {
                return txt;
              }
            })
          );

          for (let i = 0; i < batchSize; i++) {
            if (translations[i]) {
              data.transcript[i].text = translations[i];
            }
          }
        } catch (tErr) {
          console.warn('Batch translation warning:', tErr);
        }
      }
    }

    return new Response(JSON.stringify(data), {
      status: 200,
      headers: { 
        'Content-Type': 'application/json',
        'Cache-Control': 'public, max-age=3600'
      }
    });
  } catch (err: any) {
    return new Response(JSON.stringify({ 
      success: false, 
      error: err?.message || 'Failed to fetch transcript from python script' 
    }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' }
    });
  }
};
