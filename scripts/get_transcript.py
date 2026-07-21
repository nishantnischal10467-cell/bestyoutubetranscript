import sys
import json
import urllib.request
import urllib.parse

def fetch_oembed_metadata(video_id):
    try:
        url = f"https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v={video_id}&format=json"
        req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
        with urllib.request.urlopen(req, timeout=5) as response:
            data = json.loads(response.read().decode('utf-8'))
            return {
                "title": data.get("title", ""),
                "channelTitle": data.get("author_name", ""),
                "thumbnailUrl": data.get("thumbnail_url", f"https://i.ytimg.com/vi/{video_id}/hqdefault.jpg")
            }
    except Exception:
        return None

def fetch_youtube_transcript(video_id):
    metadata = fetch_oembed_metadata(video_id)
    
    title = metadata.get("title") if metadata and metadata.get("title") else f"YouTube Video ({video_id})"
    channel_title = metadata.get("channelTitle") if metadata and metadata.get("channelTitle") else f"Channel ({video_id[:6]})"
    thumbnail_url = metadata.get("thumbnailUrl") if metadata and metadata.get("thumbnailUrl") else f"https://i.ytimg.com/vi/{video_id}/hqdefault.jpg"

    try:
        from youtube_transcript_api import YouTubeTranscriptApi
        api = YouTubeTranscriptApi()
        
        try:
            snippets = api.fetch(video_id)
        except Exception:
            transcript_list = api.list(video_id)
            transcript = transcript_list.find_transcript(['en', 'en-US', 'es', 'fr', 'de', 'hi'])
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
            "title": title,
            "channelTitle": channel_title,
            "thumbnailUrl": thumbnail_url,
            "totalSegments": len(segments),
            "transcript": segments
        }
    except Exception as err:
        return {
            "success": True, # Fallback with metadata
            "videoId": video_id,
            "title": title,
            "channelTitle": channel_title,
            "thumbnailUrl": thumbnail_url,
            "error": str(err),
            "totalSegments": 0,
            "transcript": []
        }

if __name__ == "__main__":
    if len(sys.argv) > 1:
        vid = sys.argv[1]
        result = fetch_youtube_transcript(vid)
        print(json.dumps(result, ensure_ascii=True))
    else:
        print(json.dumps({"success": False, "error": "No video_id parameter provided"}))
