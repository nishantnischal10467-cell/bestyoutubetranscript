import sys
import json
import re

def fetch_youtube_transcript(video_id):
    try:
        from youtube_transcript_api import YouTubeTranscriptApi
        api = YouTubeTranscriptApi()
        
        # Fetch transcript snippets
        try:
            snippets = api.fetch(video_id)
        except Exception:
            # Fallback to list/find English
            transcript_list = api.list(video_id)
            transcript = transcript_list.find_transcript(['en', 'en-US', 'es', 'fr'])
            snippets = transcript.fetch()

        segments = []
        for idx, s in enumerate(snippets):
            segments.append({
                "id": str(idx + 1),
                "start": round(s.start, 2),
                "duration": round(s.duration, 2),
                "text": s.text.replace('\n', ' ').strip()
            })

        return {
            "success": True,
            "videoId": video_id,
            "totalSegments": len(segments),
            "transcript": segments
        }
    except Exception as err:
        return {
            "success": False,
            "videoId": video_id,
            "error": str(err)
        }

if __name__ == "__main__":
    if len(sys.argv) > 1:
        vid = sys.argv[1]
        print(json.dumps(fetch_youtube_transcript(vid)))
    else:
        print(json.dumps({"success": False, "error": "No video_id parameter provided"}))
