import sys
import json
import html
import os
import tempfile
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


def whisper_transcribe(video_id, openai_api_key, target_lang='en'):
    """
    Fallback: Download audio via yt-dlp and transcribe with OpenAI Whisper API.
    Returns a list of segments with id, start, duration, text.
    """
    segments = []
    tmp_audio_path = None

    try:
        import yt_dlp
        from openai import OpenAI

        # Create a temp directory for audio download
        tmp_dir = tempfile.mkdtemp(prefix='byt_whisper_')
        tmp_audio_path = os.path.join(tmp_dir, f'{video_id}.mp3')

        # Download audio only as mp3 using yt-dlp
        ydl_opts = {
            'format': 'bestaudio/best',
            'outtmpl': os.path.join(tmp_dir, f'{video_id}.%(ext)s'),
            'postprocessors': [{
                'key': 'FFmpegExtractAudio',
                'preferredcodec': 'mp3',
                'preferredquality': '64',  # Low bitrate to keep file small & fast
            }],
            'quiet': True,
            'no_warnings': True,
            'noplaylist': True,
        }

        with yt_dlp.YoutubeDL(ydl_opts) as ydl:
            ydl.download([f'https://www.youtube.com/watch?v={video_id}'])

        # Verify the file exists
        if not os.path.exists(tmp_audio_path):
            # Sometimes the extension might differ; find the mp3 file
            for f in os.listdir(tmp_dir):
                if f.endswith('.mp3'):
                    tmp_audio_path = os.path.join(tmp_dir, f)
                    break

        if not os.path.exists(tmp_audio_path):
            return segments

        # Check file size — Whisper API limit is 25MB
        file_size_mb = os.path.getsize(tmp_audio_path) / (1024 * 1024)
        if file_size_mb > 25:
            # For very large files, we cannot send to Whisper in one go.
            # Return empty so the frontend shows a graceful message.
            return segments

        # Call OpenAI Whisper API
        client = OpenAI(api_key=openai_api_key)

        with open(tmp_audio_path, 'rb') as audio_file:
            # Use verbose_json to get timestamped segments
            whisper_response = client.audio.transcriptions.create(
                model="whisper-1",
                file=audio_file,
                response_format="verbose_json",
                timestamp_granularities=["segment"],
                language=target_lang if target_lang and len(target_lang) == 2 else None
            )

        # Parse Whisper response segments
        if hasattr(whisper_response, 'segments') and whisper_response.segments:
            for idx, seg in enumerate(whisper_response.segments):
                start_time = seg.get('start', 0.0) if isinstance(seg, dict) else getattr(seg, 'start', 0.0)
                end_time = seg.get('end', 0.0) if isinstance(seg, dict) else getattr(seg, 'end', 0.0)
                text = seg.get('text', '') if isinstance(seg, dict) else getattr(seg, 'text', '')

                clean_text = html.unescape(str(text)).replace('\n', ' ').strip()
                if clean_text:
                    segments.append({
                        "id": str(idx + 1),
                        "start": round(float(start_time), 2),
                        "duration": round(float(end_time) - float(start_time), 2),
                        "text": clean_text
                    })
        elif hasattr(whisper_response, 'text') and whisper_response.text:
            # Fallback: if no segments returned, create a single segment with full text
            full_text = html.unescape(str(whisper_response.text)).replace('\n', ' ').strip()
            if full_text:
                segments.append({
                    "id": "1",
                    "start": 0.0,
                    "duration": 0.0,
                    "text": full_text
                })

    except Exception as whisper_err:
        # Silently fail — the caller will handle the empty segments
        pass
    finally:
        # Clean up temp audio file
        if tmp_audio_path and os.path.exists(tmp_audio_path):
            try:
                os.remove(tmp_audio_path)
                os.rmdir(os.path.dirname(tmp_audio_path))
            except Exception:
                pass

    return segments


def fetch_youtube_transcript(video_id, target_lang='en', openai_api_key=None):
    metadata = fetch_oembed_metadata(video_id)
    
    title = metadata.get("title") if metadata and metadata.get("title") else f"YouTube Video ({video_id})"
    channel_title = metadata.get("channelTitle") if metadata and metadata.get("channelTitle") else f"Channel ({video_id[:6]})"
    thumbnail_url = metadata.get("thumbnailUrl") if metadata and metadata.get("thumbnailUrl") else f"https://i.ytimg.com/vi/{video_id}/hqdefault.jpg"

    segments = []
    available_langs = []
    error_msg = None
    source = "youtube"  # Track which engine produced the transcript

    # ──────────────────────────────────────────────
    # STEP 1: Try YouTube Transcript API (free, fast)
    # ──────────────────────────────────────────────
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

    # ──────────────────────────────────────────────────────────
    # STEP 2: If no subtitles found, fallback to OpenAI Whisper
    # ──────────────────────────────────────────────────────────
    if len(segments) == 0 and openai_api_key:
        whisper_segments = whisper_transcribe(video_id, openai_api_key, target_lang)
        if whisper_segments:
            segments = whisper_segments
            source = "whisper"
            error_msg = None  # Clear previous error since Whisper succeeded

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
        "source": source,
        "error": error_msg if not success_flag else None
    }

if __name__ == "__main__":
    vid = sys.argv[1] if len(sys.argv) > 1 else 'bMknfKXIFA8'
    target_l = sys.argv[2] if len(sys.argv) > 2 else 'en'
    api_key = sys.argv[3] if len(sys.argv) > 3 else None
    result = fetch_youtube_transcript(vid, target_l, api_key)
    print(json.dumps(result, ensure_ascii=True))
