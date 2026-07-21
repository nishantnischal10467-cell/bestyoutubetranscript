import sys
import json
import html
import urllib.request
import urllib.parse
import warnings

# Ignore warnings
warnings.filterwarnings("ignore")

# Force UTF-8 output encoding for Windows CLI
if hasattr(sys.stdout, 'reconfigure'):
    sys.stdout.reconfigure(encoding='utf-8')

# Comprehensive language names dictionary
LANGUAGE_MAP = {
    'en': 'English',
    'en-US': 'English (US)',
    'en-GB': 'English (UK)',
    'hi': 'Hindi (हिन्दी)',
    'bn': 'Bengali (বাংলা)',
    'es': 'Spanish (Español)',
    'ar': 'Arabic (العربية)',
    'fr': 'French (Français)',
    'de': 'German (Deutsch)',
    'ja': 'Japanese (日本語)',
    'ru': 'Russian (Русский)',
    'pt': 'Portuguese (Português)',
    'it': 'Italian (Italiano)',
    'zh-Hans': 'Chinese Simplified (简体中文)',
    'zh-Hant': 'Chinese Traditional (繁體中文)',
    'ur': 'Urdu (اردو)',
    'ta': 'Tamil (தமிழ்)',
    'te': 'Telugu (తెలుగు)',
    'tr': 'Turkish (Türkçe)',
    'id': 'Indonesian (Bahasa Indonesia)',
    'ko': 'Korean (한국어)',
    'nl': 'Dutch (Nederlands)',
    'pl': 'Polish (Polski)',
    'uk': 'Ukrainian (Українська)',
    'vi': 'Vietnamese (Tiếng Việt)'
}

def fetch_oembed_metadata(video_id):
    try:
        url = f"https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v={video_id}&format=json"
        req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)'})
        with urllib.request.urlopen(req, timeout=5) as response:
            data = json.loads(response.read().decode('utf-8'))
            return {
                "title": html.unescape(data.get("title", "")),
                "channelTitle": html.unescape(data.get("author_name", "")),
                "thumbnailUrl": data.get("thumbnail_url", f"https://i.ytimg.com/vi/{video_id}/hqdefault.jpg")
            }
    except Exception:
        return None

def fetch_youtube_transcript(video_id, target_lang='en'):
    metadata = fetch_oembed_metadata(video_id)
    
    title = metadata.get("title") if metadata and metadata.get("title") else f"YouTube Video ({video_id})"
    channel_title = metadata.get("channelTitle") if metadata and metadata.get("channelTitle") else f"Channel ({video_id[:6]})"
    thumbnail_url = metadata.get("thumbnailUrl") if metadata and metadata.get("thumbnailUrl") else f"https://i.ytimg.com/vi/{video_id}/hqdefault.jpg"

    segments = []
    available_langs = []
    error_msg = None

    try:
        from youtube_transcript_api import YouTubeTranscriptApi
        api = YouTubeTranscriptApi()

        try:
            transcript_list = api.list(video_id)

            # Build available languages list
            seen_codes = set()
            for t in transcript_list:
                code = t.language_code
                if code not in seen_codes:
                    seen_codes.add(code)
                    label = LANGUAGE_MAP.get(code, f"{t.language} ({code})")
                    available_langs.append({"code": code, "label": label})

            # Ensure popular target languages exist in selector
            common_codes = ['en', 'hi', 'bn', 'es', 'ar', 'fr', 'de', 'ja', 'ru', 'pt', 'ur', 'ta', 'te']
            for c in common_codes:
                if c not in seen_codes:
                    available_langs.append({"code": c, "label": f"{LANGUAGE_MAP.get(c, c)} (Auto)"})

            # Attempt to fetch target language directly
            selected_transcript = None
            try:
                selected_transcript = transcript_list.find_transcript([target_lang])
            except Exception:
                try:
                    selected_transcript = transcript_list.find_generated_transcript([target_lang])
                except Exception:
                    try:
                        base_t = transcript_list.find_transcript(['en', 'en-US', 'hi', 'es'])
                    except Exception:
                        base_t = next(iter(transcript_list))
                    
                    if target_lang != base_t.language_code and base_t.is_translatable:
                        try:
                            selected_transcript = base_t.translate(target_lang)
                        except Exception:
                            selected_transcript = base_t
                    else:
                        selected_transcript = base_t

            snippets = selected_transcript.fetch()

            if snippets:
                for idx, s in enumerate(snippets):
                    text = s.text if hasattr(s, 'text') else (s.get('text', '') if isinstance(s, dict) else str(s))
                    start = s.start if hasattr(s, 'start') else (s.get('start', 0.0) if isinstance(s, dict) else 0.0)
                    duration = s.duration if hasattr(s, 'duration') else (s.get('duration', 0.0) if isinstance(s, dict) else 0.0)

                    clean_text = html.unescape(str(text)).replace('\n', ' ').strip()
                    if clean_text:
                        segments.append({
                            "id": str(idx + 1),
                            "start": round(float(start), 2),
                            "duration": round(float(duration), 2),
                            "text": clean_text
                        })

        except Exception as e_list:
            try:
                snippets = api.fetch(video_id)
                for idx, s in enumerate(snippets):
                    text = s.text if hasattr(s, 'text') else (s.get('text', '') if isinstance(s, dict) else str(s))
                    start = s.start if hasattr(s, 'start') else (s.get('start', 0.0) if isinstance(s, dict) else 0.0)
                    duration = s.duration if hasattr(s, 'duration') else (s.get('duration', 0.0) if isinstance(s, dict) else 0.0)
                    clean_text = html.unescape(str(text)).replace('\n', ' ').strip()
                    if clean_text:
                        segments.append({
                            "id": str(idx + 1),
                            "start": round(float(start), 2),
                            "duration": round(float(duration), 2),
                            "text": clean_text
                        })
                available_langs = [{"code": "en", "label": "English"}]
            except Exception as e_fetch:
                error_msg = str(e_fetch)

    except Exception as err:
        error_msg = str(err)

    success_flag = len(segments) > 0
    if not available_langs:
        available_langs = [
            {"code": "en", "label": "English"},
            {"code": "hi", "label": "Hindi (हिन्दी)"},
            {"code": "bn", "label": "Bengali (বাংলা)"},
            {"code": "es", "label": "Spanish (Español)"},
            {"code": "ar", "label": "Arabic (العربية)"}
        ]

    return {
        "success": success_flag,
        "videoId": video_id,
        "title": title,
        "channelTitle": channel_title,
        "thumbnailUrl": thumbnail_url,
        "totalSegments": len(segments),
        "transcript": segments,
        "availableLanguages": available_langs,
        "error": error_msg if not success_flag else None
    }

if __name__ == "__main__":
    vid = sys.argv[1] if len(sys.argv) > 1 else 'bMknfKXIFA8'
    target_l = sys.argv[2] if len(sys.argv) > 2 else 'en'
    result = fetch_youtube_transcript(vid, target_l)
    print(json.dumps(result, ensure_ascii=True))
