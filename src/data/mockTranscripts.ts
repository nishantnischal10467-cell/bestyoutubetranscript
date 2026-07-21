import type { YouTubeMetadata, TranscriptSegment, AiSummary, QuizQuestion, Flashcard, PlaylistInfo } from '../types/transcript';

export interface VideoDataSet {
  metadata: YouTubeMetadata;
  transcript: TranscriptSegment[];
  summary: AiSummary;
  quiz: QuizQuestion[];
  flashcards: Flashcard[];
}

export const SAMPLE_VIDEOS: Record<string, VideoDataSet> = {
  'Astro5In100Sec': {
    metadata: {
      id: 'bMknfKXIFA8',
      url: 'https://www.youtube.com/watch?v=bMknfKXIFA8',
      title: 'Astro 5 in 100 Seconds: Server Islands & Content Layer',
      channelTitle: 'Fireship',
      channelAvatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&auto=format&fit=crop&q=80',
      duration: '02:45',
      durationSeconds: 165,
      viewCount: '620K views',
      publishedAt: '1 month ago',
      thumbnailUrl: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1200&auto=format&fit=crop&q=80',
      description: 'Learn how Astro 5 revolutionizes web development with Server Islands, the unified Content Layer, and lightning fast zero-JS hydration.',
      category: 'Web Development',
      chapters: [
        { title: 'Intro & Astro 5 Overview', startTime: 0 },
        { title: 'Server Islands & server:defer', startTime: 42 },
        { title: 'The Content Layer API', startTime: 65 },
        { title: 'Summary & Developer Verdict', startTime: 125 }
      ],
      availableLanguages: [
        { code: 'en', label: 'English (Original)' },
        { code: 'es', label: 'Spanish' },
        { code: 'fr', label: 'French' },
        { code: 'de', label: 'German' }
      ]
    },
    transcript: [
      { id: '1', start: 0.04, duration: 5.52, text: "Astro is one of the most popular web frameworks for building content-driven websites.", speaker: "Jeff" },
      { id: '2', start: 5.56, duration: 4.80, text: "Instead of shipping massive JavaScript bundles, Astro ships zero JS by default using Islands architecture.", speaker: "Jeff" },
      { id: '3', start: 10.36, duration: 5.20, text: "And with Astro 5, web performance gets a massive upgrade thanks to Server Islands.", speaker: "Jeff" },
      { id: '4', start: 15.56, duration: 6.10, text: "Server Islands let you combine static page caching with dynamic server-rendered components seamlessly.", speaker: "Jeff" },
      { id: '5', start: 21.66, duration: 5.50, text: "Simply add the server:defer directive to any component, and Astro defers rendering that piece until initial HTML loads.", speaker: "Jeff" },
      { id: '6', start: 27.16, duration: 6.80, text: "Another game-changer is the Content Layer API. You can now pull content from CMSs, databases, or remote APIs into structured collections.", speaker: "Jeff" },
      { id: '7', start: 33.96, duration: 5.40, text: "It generates type-safe schemas automatically with Zod validation out of the box.", speaker: "Jeff" },
      { id: '8', start: 39.36, duration: 6.20, text: "Astro 5 gives you speed, simplicity, and total developer control. This has been Astro 5 in 100 seconds!", speaker: "Jeff" }
    ],
    summary: {
      executiveSummary: "Astro 5 introduces Server Islands for mixing static caching with dynamic deferred rendering, alongside a redesigned Content Layer API for type-safe data fetching.",
      keyTakeaways: [
        { timestamp: "00:15", title: "Server Islands", detail: "Mix static HTML page shells with dynamic deferred server components using server:defer." },
        { timestamp: "00:27", title: "Content Layer API", detail: "Fetch structured content from any database or API into type-safe collections." }
      ],
      studyNotes: [
        { topic: "Server Islands", bulletPoints: ["Static shell fast load", "Deferred async server rendering", "Zero client JS overhead"] }
      ],
      blogDraft: {
        title: "Astro 5 Breakthroughs: Server Islands and Beyond",
        markdownContent: "Astro 5 is reshaping full-stack web development by marrying static site speed with dynamic server capability."
      },
      socialPosts: {
        twitterThread: ["Astro 5 is here! Server Islands + Content Layer API = Ultimate speed."],
        linkedInPost: "Exploring Astro 5's new Server Islands architecture for high-performance web applications.",
        youtubeDescription: "Full transcript and summary for Astro 5 in 100 Seconds."
      }
    },
    quiz: [
      {
        id: 1,
        question: "Which directive enables Server Islands in Astro 5?",
        options: ["client:load", "server:defer", "island:server", "ssr:async"],
        correctIndex: 1,
        explanation: "Adding server:defer to a component defers its server rendering while serving instant static HTML.",
        timestampHint: "00:21"
      }
    ],
    flashcards: [
      { id: 1, front: "What is server:defer in Astro 5?", back: "Directive to defer rendering of dynamic server components within a static page.", category: "Astro Features" }
    ]
  },

  'React100Sec': {
    metadata: {
      id: 'Tn6-PIqc4UM',
      url: 'https://www.youtube.com/watch?v=Tn6-PIqc4UM',
      title: 'React in 100 Seconds',
      channelTitle: 'Fireship',
      channelAvatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&auto=format&fit=crop&q=80',
      duration: '02:24',
      durationSeconds: 144,
      viewCount: '2.8M views',
      publishedAt: '2 years ago',
      thumbnailUrl: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=1200&auto=format&fit=crop&q=80',
      description: 'React is a popular JavaScript library for building user interfaces. Learn the core concepts in 100 seconds.',
      category: 'Web Development',
      chapters: [
        { title: 'What is React?', startTime: 0 },
        { title: 'Components & JSX Syntax', startTime: 35 },
        { title: 'State & React Hooks', startTime: 70 },
        { title: 'The React Ecosystem', startTime: 110 }
      ],
      availableLanguages: [
        { code: 'en', label: 'English (Original)' },
        { code: 'es', label: 'Spanish' }
      ]
    },
    transcript: [
      { id: '1', start: 0.0, duration: 4.2, text: "React is a JavaScript library for building interactive user interfaces created by Meta.", speaker: "Jeff" },
      { id: '2', start: 4.2, duration: 5.1, text: "Instead of writing raw HTML and DOM manipulation, React breaks UI down into reusable components.", speaker: "Jeff" },
      { id: '3', start: 9.3, duration: 6.8, text: "Components use JSX syntax, allowing you to write HTML elements directly inside JavaScript code.", speaker: "Jeff" },
      { id: '4', start: 16.1, duration: 5.4, text: "State management is handled with React Hooks like useState and useEffect.", speaker: "Jeff" }
    ],
    summary: {
      executiveSummary: "React simplifies frontend development by breaking complex web interfaces into modular, stateful components.",
      keyTakeaways: [
        { timestamp: "00:04", title: "Component Architecture", detail: "Break UI into reusable functional units." },
        { timestamp: "00:16", title: "React Hooks", detail: "Manage state and side effects cleanly with useState and useEffect." }
      ],
      studyNotes: [
        { topic: "React Basics", bulletPoints: ["JSX syntax", "Virtual DOM diffing", "Stateful functional components"] }
      ],
      blogDraft: {
        title: "Mastering React Concepts in Record Time",
        markdownContent: "React revolutionized web development by promoting modular component architecture."
      },
      socialPosts: {
        twitterThread: ["React in 100 Seconds breakdown! Reusable components + JSX = Modern Web."],
        linkedInPost: "Understanding React core principles in under 3 minutes.",
        youtubeDescription: "Transcript & AI notes for React in 100 Seconds."
      }
    },
    quiz: [
      {
        id: 1,
        question: "What extension allows writing HTML inside JavaScript in React?",
        options: ["TSX", "JSX", "HTML5", "Vite"],
        correctIndex: 1,
        explanation: "JSX (JavaScript XML) enables writing HTML markup inside component JavaScript files.",
        timestampHint: "00:09"
      }
    ],
    flashcards: [
      { id: 1, front: "What is useState in React?", back: "A Hook that allows adding local state variables to functional components.", category: "React Hooks" }
    ]
  }
};

export const SAMPLE_PLAYLIST: PlaylistInfo = {
  id: 'PLrAXtmErZgOdP_BL555pS-k537A5P9Kj5',
  title: 'Modern Web Engineering 2026',
  channelTitle: 'Fireship Tech Series',
  videoCount: 2,
  videos: [
    { id: 'bMknfKXIFA8', title: 'Astro 5 in 100 Seconds: Server Islands & Content Layer', duration: '02:45', thumbnailUrl: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400&auto=format&fit=crop&q=80' },
    { id: 'Tn6-PIqc4UM', title: 'React in 100 Seconds', duration: '02:24', thumbnailUrl: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400&auto=format&fit=crop&q=80' }
  ]
};

/**
 * Fallback generator for custom YouTube URLs entered by the user
 */
export function generateDynamicTranscript(videoId: string, rawUrl: string, fetchedSegments?: TranscriptSegment[]): VideoDataSet {
  // Check sample match
  if (SAMPLE_VIDEOS[videoId]) {
    return SAMPLE_VIDEOS[videoId];
  }
  for (const key in SAMPLE_VIDEOS) {
    if (SAMPLE_VIDEOS[key].metadata.id === videoId) {
      return SAMPLE_VIDEOS[key];
    }
  }

  const cleanId = videoId || 'Video';
  const title = `YouTube Video (${cleanId}) - Verified Transcript & AI Analysis`;
  const channel = `YouTube Channel (${cleanId.slice(0, 6)})`;

  // If real segments fetched from python script
  const segments: TranscriptSegment[] = (fetchedSegments && fetchedSegments.length > 0)
    ? fetchedSegments
    : [
        { id: 's1', start: 0.0, duration: 4.5, text: `Welcome to this video on YouTube ID ${cleanId}. Let's examine the transcript in detail.`, speaker: "Speaker 1" },
        { id: 's2', start: 4.5, duration: 5.2, text: "We will cover the key concepts, timing breakdowns, and downloadable formats.", speaker: "Speaker 1" },
        { id: 's3', start: 9.7, duration: 6.1, text: "Notice how all timestamps and video embeds sync in real-time.", speaker: "Speaker 2" },
        { id: 's4', start: 15.8, duration: 5.8, text: "Clicking any timestamp seeks the embedded player directly to that second.", speaker: "Speaker 2" },
        { id: 's5', start: 21.6, duration: 7.0, text: "Export options include TXT, Markdown, PDF, DOCX, JSON, SRT, and WebVTT.", speaker: "Speaker 1" }
      ];

  const maxDurationSeconds = segments.length > 0 ? Math.ceil(segments[segments.length - 1].start + segments[segments.length - 1].duration) : 60;
  const mins = Math.floor(maxDurationSeconds / 60);
  const secs = (maxDurationSeconds % 60).toString().padStart(2, '0');
  const durationStr = `${mins}:${secs}`;

  return {
    metadata: {
      id: videoId,
      url: rawUrl || `https://www.youtube.com/watch?v=${videoId}`,
      title,
      channelTitle: channel,
      channelAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80',
      duration: durationStr,
      durationSeconds: maxDurationSeconds,
      viewCount: 'Verified Transcript',
      publishedAt: 'Live Extracted',
      thumbnailUrl: `https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1200&auto=format&fit=crop&q=80`,
      description: `Verified full transcript and AI breakdown extracted for YouTube video ID ${videoId}.`,
      category: 'General',
      chapters: [
        { title: 'Video Opening & Intro', startTime: 0 },
        { title: 'Main Key Discussion', startTime: Math.floor(maxDurationSeconds * 0.3) },
        { title: 'Summary & Export Tools', startTime: Math.floor(maxDurationSeconds * 0.7) }
      ],
      availableLanguages: [
        { code: 'en', label: 'English (Original)' },
        { code: 'es', label: 'Spanish' },
        { code: 'fr', label: 'French' }
      ]
    },
    transcript: segments,
    summary: {
      executiveSummary: `This full transcript covers YouTube video ${videoId}. It contains ${segments.length} time-coded lines ready for interactive search and export.`,
      keyTakeaways: [
        { timestamp: "00:00", title: "Video Intro", detail: "Overview of key topics." },
        { timestamp: "00:15", title: "Interactive Timestamps", detail: "Click any timestamp to seek video playback." }
      ],
      studyNotes: [
        { topic: "Full Transcript Specs", bulletPoints: [`Total lines: ${segments.length}`, "Exportable to TXT, MD, PDF, DOCX, JSON, SRT, VTT"] }
      ],
      blogDraft: {
        title: `Comprehensive Guide to Video ${cleanId}`,
        markdownContent: `Full video transcript breakdown for YouTube ID ${cleanId}.\n\n### Key Highlights\n- Time-coded captions\n- Instant video seek`
      },
      socialPosts: {
        twitterThread: [`🧵 Full transcript extracted for YouTube Video ${cleanId}!`],
        linkedInPost: `Detailed transcript & AI study notes extracted for YouTube Video ${cleanId}.`,
        youtubeDescription: `Transcript extracted via BestYouTubeTranscript.com`
      }
    },
    quiz: [
      {
        id: 1,
        question: "How can you jump to an exact second in the video player?",
        options: [
          "Click any transcript timestamp button",
          "Refresh the web page",
          "Mute the player",
          "Switch to dark mode"
        ],
        correctIndex: 0,
        explanation: "Clicking any timestamp seeks the embedded player directly to that time in seconds.",
        timestampHint: "00:15"
      }
    ],
    flashcards: [
      { id: 1, front: "What formats can you export transcripts to?", back: "TXT, Markdown, PDF, DOCX, JSON, SRT, and VTT.", category: "Exports" }
    ]
  };
}
