import type { APIRoute } from 'astro';
import type { TranscriptSegment, AiSummary } from '../../types/transcript';

export const prerender = false;

function formatSeconds(seconds: number): string {
  const hrs = Math.floor(seconds / 3600);
  const mins = Math.floor((seconds % 3600) / 60);
  const secs = (Math.floor(seconds) % 60).toString().padStart(2, '0');
  return hrs > 0 ? `${hrs}:${mins.toString().padStart(2, '0')}:${secs}` : `${mins}:${secs}`;
}

/**
 * Condenses transcript segments for prompt efficiency if the video is extremely long.
 */
function prepareTranscriptText(segments: TranscriptSegment[], maxChars: number = 60000): string {
  if (!segments || segments.length === 0) return '';

  let fullText = segments
    .map(s => `[${formatSeconds(s.start)}] ${s.text.trim()}`)
    .join('\n');

  if (fullText.length <= maxChars) {
    return fullText;
  }

  // If transcript is huge (>60k chars), sample intelligently to maintain start, middle, and end context
  const step = Math.ceil(fullText.length / maxChars);
  const sampled = segments.filter((_, idx) => idx % step === 0);
  return sampled
    .map(s => `[${formatSeconds(s.start)}] ${s.text.trim()}`)
    .join('\n');
}

export const POST: APIRoute = async ({ request }) => {
  try {
    const body = await request.json();
    const { videoId, title = 'YouTube Video', channelTitle = 'Creator', transcript = [], lang = 'en' } = body;

    if (!transcript || !Array.isArray(transcript) || transcript.length === 0) {
      return new Response(JSON.stringify({ 
        success: false, 
        error: 'No transcript segments provided to summarize' 
      }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    const openaiApiKey = import.meta.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY || '';

    if (!openaiApiKey) {
      return new Response(JSON.stringify({ 
        success: false, 
        error: 'OPENAI_API_KEY is not configured in server environment' 
      }), {
        status: 500,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    const transcriptContent = prepareTranscriptText(transcript);

    const languageInstruction = lang && lang !== 'en'
      ? `Important: Generate all output text (summary, notes, blog, takeaways) in the target language (${lang}).`
      : 'Generate output in clear, professional English (or match the native spoken language of the video if specified).';

    const systemPrompt = `You are an elite educational researcher, executive writer, and technical note-taker.
Your job is to analyze full YouTube transcripts and produce rich, highly informative, structured study notes and executive summaries.

Format your output strictly as a single JSON object matching this schema:
{
  "executiveSummary": "A comprehensive 2-3 paragraph executive summary breaking down the primary purpose, core thesis, key insights, and actionable outcomes of the video.",
  "keyTakeaways": [
    {
      "timestamp": "MM:SS",
      "title": "Short punchy takeaway title",
      "detail": "Detailed explanation of what was taught or revealed at this point."
    }
  ],
  "studyNotes": [
    {
      "topic": "Major Concept / Section Name",
      "bulletPoints": [
        "In-depth key point, principle, or formula explained",
        "Actionable insight or real-world example mentioned"
      ]
    }
  ],
  "blogDraft": {
    "title": "Compelling SEO-optimized article title",
    "markdownContent": "Full formatted markdown post summarizing the video with headers, bullet points, and conclusion."
  },
  "socialPosts": {
    "twitterThread": [
      "Tweet 1/4 hook...",
      "Tweet 2/4 key insight...",
      "Tweet 3/4 practical takeaway...",
      "Tweet 4/4 conclusion"
    ],
    "linkedInPost": "Engaging LinkedIn post formatted with spacing and hashtags.",
    "youtubeDescription": "Clean YouTube description with timestamps and summary."
  }
}

Guidelines:
1. Extract 4 to 6 accurate keyTakeaways with REAL timestamps directly from the transcript provided.
2. Provide 3 to 5 comprehensive studyNotes modules covering the primary learning objectives.
3. Keep the tone insightful, crisp, and high-value. Avoid vague fluff like 'the video discusses various things'. Mention exact specifics, names, figures, and concepts.
4. ${languageInstruction}
`;

    const userPrompt = `Video Title: "${title}"
Channel: "${channelTitle}"
Video ID: "${videoId}"

Full Time-Coded Transcript:
---
${transcriptContent}
---

Generate the complete JSON summary and study notes following the schema strictly.`;

    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${openaiApiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt }
        ],
        response_format: { type: 'json_object' },
        temperature: 0.3
      })
    });

    if (!response.ok) {
      const errText = await response.text();
      console.error('OpenAI Summary API Error:', response.status, errText);
      return new Response(JSON.stringify({ 
        success: false, 
        error: `OpenAI API returned status ${response.status}: ${errText}` 
      }), {
        status: response.status,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    const completionData = await response.json();
    const rawContent = completionData.choices?.[0]?.message?.content;

    if (!rawContent) {
      throw new Error('No content returned from OpenAI Chat Completion');
    }

    const parsedSummary: AiSummary = JSON.parse(rawContent);

    // Validate essential fields
    if (!parsedSummary.executiveSummary || !Array.isArray(parsedSummary.keyTakeaways)) {
      throw new Error('Malformed AI summary response structure');
    }

    // Ensure studyNotes exists and has valid structure
    if (!Array.isArray(parsedSummary.studyNotes)) {
      parsedSummary.studyNotes = [];
    }

    return new Response(JSON.stringify({
      success: true,
      summary: parsedSummary,
      model: 'gpt-4o-mini'
    }), {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
        'Cache-Control': 'public, max-age=7200'
      }
    });

  } catch (err: any) {
    console.error('Error generating AI summary:', err);
    return new Response(JSON.stringify({
      success: false,
      error: err?.message || 'Failed to generate AI summary'
    }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' }
    });
  }
};
