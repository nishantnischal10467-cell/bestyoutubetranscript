import type { APIRoute } from 'astro';
import { exec } from 'child_process';
import { promisify } from 'util';
import path from 'path';

const execPromise = promisify(exec);

export const prerender = false;

export const GET: APIRoute = async ({ url }) => {
  const videoId = url.searchParams.get('videoId');

  if (!videoId || !/^[a-zA-Z0-9_-]{11}$/.test(videoId)) {
    return new Response(JSON.stringify({ success: false, error: 'Invalid or missing YouTube Video ID' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' }
    });
  }

  try {
    const scriptPath = path.join(process.cwd(), 'scripts', 'get_transcript.py');
    const { stdout } = await execPromise(`python "${scriptPath}" "${videoId}"`);
    const data = JSON.parse(stdout);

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
