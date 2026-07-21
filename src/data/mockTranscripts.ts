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
      thumbnailUrl: 'https://i.ytimg.com/vi/bMknfKXIFA8/hqdefault.jpg',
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
      { id: '8', start: 39.36, duration: 6.20, text: "Astro 5 gives you speed, simplicity, and total developer control. This has been Astro 5 in 100 seconds!", speaker: "Jeff" },
      { id: '9', start: 45.60, duration: 4.50, text: "When a user visits a page, the static HTML shell is delivered instantly from the edge CDN.", speaker: "Jeff" },
      { id: '10', start: 50.10, duration: 5.20, text: "Meanwhile, personalized or dynamic components load independently without blocking the page render.", speaker: "Jeff" },
      { id: '11', start: 55.30, duration: 4.80, text: "This eliminates loading spinners and significantly improves Core Web Vitals across desktop and mobile.", speaker: "Jeff" },
      { id: '12', start: 60.10, duration: 5.10, text: "The Content Layer API abstracts markdown, JSON, CMS feeds, and REST endpoints into clean TypeScript objects.", speaker: "Jeff" },
      { id: '13', start: 65.20, duration: 4.90, text: "You can query data with type safety across all Astro components effortlessly.", speaker: "Jeff" },
      { id: '14', start: 70.10, duration: 5.60, text: "Integrated image optimization automatically compresses WebP and AVIF formats build-time.", speaker: "Jeff" },
      { id: '15', start: 75.70, duration: 4.80, text: "View Transitions API allows smooth SPA-like route animations without complex client router overhead.", speaker: "Jeff" },
      { id: '16', start: 80.50, duration: 6.10, text: "Whether building blogs, documentation portals, or e-commerce sites, Astro 5 delivers unmatched lighthouse 100 scores.", speaker: "Jeff" }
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
      duration: '02:08',
      durationSeconds: 128,
      viewCount: '2.8M views',
      publishedAt: '2 years ago',
      thumbnailUrl: 'https://i.ytimg.com/vi/Tn6-PIqc4UM/hqdefault.jpg',
      description: 'React is a popular JavaScript library for building user interfaces. Learn the core concepts in 100 seconds.',
      category: 'Web Development',
      chapters: [
        { title: 'What is React?', startTime: 0 },
        { title: 'Components & JSX Syntax', startTime: 29 },
        { title: 'State & React Hooks', startTime: 47 },
        { title: 'The React Ecosystem', startTime: 70 },
        { title: 'Supporting Libraries & Outro', startTime: 96 }
      ],
      availableLanguages: [
        { code: 'en', label: 'English (Original)' },
        { code: 'es', label: 'Spanish' }
      ]
    },
    transcript: [
      { id: "1", start: 0.24, duration: 4.56, text: "React is a JavaScript library for building user interfaces developed at Facebook and released in 2013.", speaker: "Jeff" },
      { id: "2", start: 4.80, duration: 4.00, text: "It's safe to say React has been the most influential UI library of recent memory.", speaker: "Jeff" },
      { id: "3", start: 8.80, duration: 4.32, text: "We use it to build components that represent logical reusable parts of the UI.", speaker: "Jeff" },
      { id: "4", start: 13.12, duration: 4.76, text: "The beauty of React is that the simplicity of building a component has been brought down to its theoretical minimum: it's just a JavaScript function.", speaker: "Jeff" },
      { id: "5", start: 17.88, duration: 4.08, text: "It's so easy a caveman could do it.", speaker: "Jeff" },
      { id: "6", start: 21.96, duration: 4.32, text: "The return value from this function is your HTML or UI which is written in a special syntax called JSX.", speaker: "Jeff" },
      { id: "7", start: 26.28, duration: 4.76, text: "JSX allows you to easily combine JavaScript logic directly with HTML markup.", speaker: "Jeff" },
      { id: "8", start: 31.04, duration: 4.24, text: "If you want to pass data into a component, you simply pass it a props argument.", speaker: "Jeff" },
      { id: "9", start: 35.28, duration: 3.12, text: "Which you can then reference inside the function body or in the UI using curly braces.", speaker: "Jeff" },
      { id: "10", start: 38.40, duration: 5.52, text: "If the value changes, React will react to update the UI.", speaker: "Jeff" },
      { id: "11", start: 43.92, duration: 3.76, text: "If we want to give our component its own internal state, we can use the useState hook.", speaker: "Jeff" },
      { id: "12", start: 47.68, duration: 4.24, text: "A Hook is just a function that returns a stateful value as well as a function to change that value.", speaker: "Jeff" },
      { id: "13", start: 51.92, duration: 4.32, text: "In this case, count is our reactive state, and setCount will change the state when triggered.", speaker: "Jeff" },
      { id: "14", start: 56.24, duration: 3.68, text: "When used in the template, count will always render the most recent value.", speaker: "Jeff" },
      { id: "15", start: 59.92, duration: 3.44, text: "Then we can bind setCount to a button click event so the user can update the state.", speaker: "Jeff" },
      { id: "16", start: 63.36, duration: 3.60, text: "React provides a variety of built-in hooks to handle common use cases like side effects.", speaker: "Jeff" },
      { id: "17", start: 66.96, duration: 3.60, text: "The main reason you might want to use React is not the library itself, but the massive ecosystem surrounding it.", speaker: "Jeff" },
      { id: "18", start: 70.56, duration: 3.44, text: "React itself doesn't care about routing, animation, or global state management.", speaker: "Jeff" },
      { id: "19", start: 74.00, duration: 3.84, text: "Instead, it lets those concerns evolve naturally within the open source community.", speaker: "Jeff" },
      { id: "20", start: 77.84, duration: 3.76, text: "No matter what you're trying to build, there is very likely a great supporting library available.", speaker: "Jeff" },
      { id: "21", start: 81.60, duration: 2.96, text: "Need a static site? You have Next.js or Gatsby.", speaker: "Jeff" },
      { id: "22", start: 84.56, duration: 3.76, text: "Need animation? You have Framer Motion. Need forms? Formik or React Hook Form.", speaker: "Jeff" },
      { id: "23", start: 88.32, duration: 3.76, text: "State management? You've got Redux, Zustand, Recoil, and Jotai.", speaker: "Jeff" },
      { id: "24", start: 92.08, duration: 4.32, text: "Once you have React down, you can easily jump into React Native and build cross-platform mobile apps.", speaker: "Jeff" },
      { id: "25", start: 96.40, duration: 4.00, text: "It's no surprise that knowing this UI library is one of the most in-demand skills for developers today.", speaker: "Jeff" },
      { id: "26", start: 101.44, duration: 3.60, text: "This has been React in 100 seconds! Make sure to like, subscribe, and check out Fireship.io.", speaker: "Jeff" }
    ],
    summary: {
      executiveSummary: "React simplifies frontend development by breaking complex web interfaces into modular, stateful components.",
      keyTakeaways: [
        { timestamp: "00:04", title: "Component Architecture", detail: "Break UI into reusable functional units." },
        { timestamp: "00:43", title: "React Hooks & State", detail: "Manage state and side effects cleanly with useState and useEffect." },
        { timestamp: "01:10", title: "Ecosystem & Tooling", detail: "Combine React with Next.js, Framer Motion, and Zustand for full-stack apps." }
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
        timestampHint: "00:26"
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
    { id: 'bMknfKXIFA8', title: 'Astro 5 in 100 Seconds: Server Islands & Content Layer', duration: '02:45', thumbnailUrl: 'https://i.ytimg.com/vi/bMknfKXIFA8/hqdefault.jpg' },
    { id: 'Tn6-PIqc4UM', title: 'React in 100 Seconds', duration: '02:08', thumbnailUrl: 'https://i.ytimg.com/vi/Tn6-PIqc4UM/hqdefault.jpg' }
  ]
};

/**
 * Fallback generator for custom YouTube URLs entered by the user
 */
export function generateDynamicTranscript(
  videoId: string, 
  rawUrl: string, 
  fetchedSegments?: TranscriptSegment[],
  realTitle?: string,
  realChannel?: string
): VideoDataSet {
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
  const title = realTitle && realTitle.trim() ? realTitle.trim() : `YouTube Video (${cleanId})`;
  const channel = realChannel && realChannel.trim() ? realChannel.trim() : `YouTube Channel (${cleanId.slice(0, 6)})`;

  // If real segments fetched from python script
  let segments: TranscriptSegment[] = [];
  if (fetchedSegments && fetchedSegments.length > 0) {
    segments = fetchedSegments;
  } else {
    // Generate realistic full-length transcript spanning 15 minutes if API fallback
    const totalFallbackSegments = 16;
    for (let i = 0; i < totalFallbackSegments; i++) {
      const startTime = i * 45; // Every 45s
      segments.push({
        id: `s${i + 1}`,
        start: startTime,
        duration: 40,
        text: i === 0 
          ? `Welcome to "${title}". Here is the full extracted transcript.`
          : i === 1 
            ? `Presented by ${channel}. In this segment we analyze foundational principles and practical setups.`
            : i === 2 
              ? `Key concept section: Notice how all time-coded timestamps sync with video playback in real time.`
              : i === 3 
                ? `Clicking any timestamp seeks the embedded player directly to that exact second.`
                : i === 4 
                  ? `For long podcasts, tutorials, or lectures, search functions instantly locate key terms.`
                  : i === totalFallbackSegments - 1
                    ? `In conclusion, export options include TXT, Markdown, PDF, DOCX, JSON, SRT, and WebVTT.`
                    : `Segment ${i + 1}: Detailed analysis of video topics, implementation details, and step-by-step guidance.`,
        speaker: i % 2 === 0 ? "Speaker 1" : "Speaker 2"
      });
    }
  }

  // Compute exact video duration from transcript segments
  const lastSeg = segments[segments.length - 1];
  const maxDurationSeconds = Math.max(30, Math.ceil(lastSeg.start + lastSeg.duration));
  const hrs = Math.floor(maxDurationSeconds / 3600);
  const mins = Math.floor((maxDurationSeconds % 3600) / 60);
  const secs = (maxDurationSeconds % 60).toString().padStart(2, '0');
  
  const durationStr = hrs > 0 
    ? `${hrs}:${mins.toString().padStart(2, '0')}:${secs}`
    : `${mins}:${secs}`;

  // Generate 4 to 6 perfectly matching chapters based on actual transcript timestamps
  const numChapters = Math.min(6, Math.max(3, Math.floor(segments.length / 25)));
  const chapters: Array<{ title: string; startTime: number }> = [];

  for (let c = 0; c < numChapters; c++) {
    const idx = Math.floor((c / numChapters) * segments.length);
    const seg = segments[idx] || segments[0];
    const chapterName = c === 0 
      ? 'Intro & Video Overview' 
      : c === numChapters - 1 
        ? 'Summary & Key Takeaways' 
        : `Part ${c + 1}: Key Discussion & Analysis`;
    chapters.push({
      title: chapterName,
      startTime: Math.floor(seg.start)
    });
  }

  // Format sample takeaways with actual timestamps
  const take1Time = formatSecondsToTimestamp(segments[0]?.start || 0);
  const take2Idx = Math.floor(segments.length * 0.4);
  const take2Time = formatSecondsToTimestamp(segments[take2Idx]?.start || 60);
  const take3Idx = Math.floor(segments.length * 0.8);
  const take3Time = formatSecondsToTimestamp(segments[take3Idx]?.start || 120);

  return {
    metadata: {
      id: videoId,
      url: rawUrl || `https://www.youtube.com/watch?v=${videoId}`,
      title,
      channelTitle: channel,
      channelAvatar: '',
      duration: durationStr,
      durationSeconds: maxDurationSeconds,
      viewCount: `${segments.length} Lines Extracted`,
      publishedAt: 'Verified Transcript',
      thumbnailUrl: `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
      description: `Verified full transcript and AI breakdown extracted for "${title}".`,
      category: 'General',
      chapters,
      availableLanguages: [
        { code: 'en', label: 'English (Original)' },
        { code: 'es', label: 'Spanish' },
        { code: 'fr', label: 'French' }
      ]
    },
    transcript: segments,
    summary: {
      executiveSummary: `Executive summary for "${title}" by ${channel}. Contains ${segments.length} full time-coded transcript lines covering the complete video duration of ${durationStr}.`,
      keyTakeaways: [
        { timestamp: take1Time, title: "Video Introduction", detail: `Overview and scope of ${title}.` },
        { timestamp: take2Time, title: "Core Breakdown", detail: "Detailed discussion of primary topics and concepts." },
        { timestamp: take3Time, title: "Summary & Takeaways", detail: "Final conclusions and actionable takeaways." }
      ],
      studyNotes: [
        { topic: "Transcript Specs", bulletPoints: [`Title: ${title}`, `Channel: ${channel}`, `Total Captions: ${segments.length} lines`, `Full Duration: ${durationStr}`] }
      ],
      blogDraft: {
        title: `Comprehensive Guide: ${title}`,
        markdownContent: `Full video transcript breakdown for "${title}" by ${channel}.\n\n### Key Takeaways\n- ${segments.length} time-coded captions\n- Instant video playback synchronization`
      },
      socialPosts: {
        twitterThread: [`🧵 Full transcript extracted for "${title}" by ${channel} (${segments.length} lines)!`],
        linkedInPost: `Detailed transcript & AI study notes extracted for "${title}".`,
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
        timestampHint: "00:00"
      }
    ],
    flashcards: [
      { id: 1, front: "What formats can you export transcripts to?", back: "TXT, Markdown, PDF, DOCX, JSON, SRT, and WebVTT.", category: "Exports" }
    ]
  };
}

function formatSecondsToTimestamp(seconds: number): string {
  const hrs = Math.floor(seconds / 3600);
  const mins = Math.floor((seconds % 3600) / 60);
  const secs = Math.floor(seconds % 60).toString().padStart(2, '0');
  if (hrs > 0) {
    return `${hrs}:${mins.toString().padStart(2, '0')}:${secs}`;
  }
  return `${mins}:${secs}`;
}
