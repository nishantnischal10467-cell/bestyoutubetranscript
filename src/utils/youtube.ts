/**
 * YouTube Utility Functions
 * Parses YouTube URLs, extracts video IDs & playlist IDs, formats durations & timestamps.
 */

export interface ParsedYouTubeInput {
  videoId: string | null;
  playlistId: string | null;
  type: 'video' | 'playlist' | 'unknown';
}

export function parseYouTubeUrl(input: string): ParsedYouTubeInput {
  const trimmed = input.trim();
  if (!trimmed) {
    return { videoId: null, playlistId: null, type: 'unknown' };
  }

  // If user just inputs an 11 character video ID directly
  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) {
    return { videoId: trimmed, playlistId: null, type: 'video' };
  }

  let videoId: string | null = null;
  let playlistId: string | null = null;

  try {
    // Handle relative or missing protocol URLs
    const urlString = trimmed.startsWith('http') ? trimmed : `https://${trimmed}`;
    const url = new URL(urlString);

    // Extract Playlist ID if present
    if (url.searchParams.has('list')) {
      playlistId = url.searchParams.get('list');
    }

    // Extract Video ID
    if (url.hostname.includes('youtu.be')) {
      videoId = url.pathname.slice(1).split('?')[0];
    } else if (url.hostname.includes('youtube.com')) {
      if (url.pathname.startsWith('/watch')) {
        videoId = url.searchParams.get('v');
      } else if (url.pathname.startsWith('/shorts/')) {
        videoId = url.pathname.split('/shorts/')[1]?.split('?')[0] || null;
      } else if (url.pathname.startsWith('/embed/')) {
        videoId = url.pathname.split('/embed/')[1]?.split('?')[0] || null;
      } else if (url.pathname.startsWith('/v/')) {
        videoId = url.pathname.split('/v/')[1]?.split('?')[0] || null;
      }
    }
  } catch (e) {
    // Regular expression fallback
    const videoMatch = trimmed.match(/(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|shorts\/))([\w-]{11})/);
    if (videoMatch) {
      videoId = videoMatch[1];
    }
    const listMatch = trimmed.match(/[?&]list=([\w-]+)/);
    if (listMatch) {
      playlistId = listMatch[1];
    }
  }

  if (playlistId && !videoId) {
    return { videoId: null, playlistId, type: 'playlist' };
  } else if (videoId) {
    return { videoId, playlistId, type: 'video' };
  }

  return { videoId: null, playlistId: null, type: 'unknown' };
}

export function getYouTubeThumbnail(videoId: string, quality: 'maxres' | 'hq' | 'mq' = 'maxres'): string {
  if (quality === 'maxres') {
    return `https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1200&auto=format&fit=crop&q=80`;
  }
  return `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;
}

export function formatSecondsToTimestamp(seconds: number): string {
  const totalSeconds = Math.floor(seconds);
  const hrs = Math.floor(totalSeconds / 3600);
  const mins = Math.floor((totalSeconds % 3600) / 60);
  const secs = totalSeconds % 60;

  const paddedSecs = secs.toString().padStart(2, '0');
  if (hrs > 0) {
    const paddedMins = mins.toString().padStart(2, '0');
    return `${hrs}:${paddedMins}:${paddedSecs}`;
  }
  return `${mins}:${paddedSecs}`;
}

export function parseTimestampToSeconds(timestamp: string): number {
  const parts = timestamp.split(':').map(Number);
  if (parts.length === 3) {
    return parts[0] * 3600 + parts[1] * 60 + parts[2];
  } else if (parts.length === 2) {
    return parts[0] * 60 + parts[1];
  }
  return Number(timestamp) || 0;
}
