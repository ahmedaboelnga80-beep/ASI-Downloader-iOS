import os
import re
import base64
import tempfile
import shutil
from urllib.parse import urlparse, quote
from fastapi import FastAPI, HTTPException, Query, BackgroundTasks
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse
import yt_dlp

app = FastAPI(title="ASI iOS Video Downloader API", version="1.2.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["GET", "POST", "OPTIONS"],
    allow_headers=["*"],
)


def get_base_ydl_opts() -> dict:
    opts = {
        "quiet": True,
        "no_warnings": True,
        "noplaylist": True,
        "extractor_args": {
            "youtube": {
                "player_client": ["android_vr", "tv", "ios", "mweb"]
            }
        },
    }
    cookies_b64 = os.environ.get("YT_COOKIES_B64", "").strip()
    if cookies_b64:
        cookie_file = os.path.join(tempfile.gettempdir(), "asi_cookies.txt")
        if not os.path.exists(cookie_file):
            with open(cookie_file, "wb") as f:
                f.write(base64.b64decode(cookies_b64))
        opts["cookiefile"] = cookie_file
    return opts


def validate_url(url: str) -> str:
    url = (url or "").strip()
    parsed = urlparse(url)
    if parsed.scheme not in ("http", "https") or not parsed.netloc:
        raise HTTPException(status_code=400, detail="Invalid URL")
    return url


def safe_filename(name: str) -> str:
    cleaned = re.sub(r'[\\/:*?"<>|\r\n]+', "_", (name or "asi_video")).strip().strip(".")
    return cleaned[:90] or "asi_video"


@app.get("/")
@app.get("/health")
def health():
    return {"ok": True, "service": "ASI iOS Video Downloader API", "yt_dlp": yt_dlp.version.__version__}


@app.get("/api/info")
def get_info(url: str = Query(...)):
    target = validate_url(url)
    opts = {**get_base_ydl_opts(), "skip_download": True}
    try:
        with yt_dlp.YoutubeDL(opts) as ydl:
            info = ydl.extract_info(target, download=False)
        return {
            "title": info.get("title") or "Video",
            "platform": info.get("extractor_key") or "Social Media",
            "uploader": info.get("uploader") or info.get("channel") or "",
            "duration": int(info.get("duration") or 0),
            "thumbnail": info.get("thumbnail") or "",
        }
    except Exception as exc:
        raise HTTPException(status_code=500, detail=str(exc))


@app.get("/api/download")
def download_video(
    background_tasks: BackgroundTasks,
    url: str = Query(...),
    quality: str = Query("best"),
):
    target = validate_url(url)
    tmp_dir = tempfile.mkdtemp(prefix="asi_hf_")
    background_tasks.add_task(shutil.rmtree, tmp_dir, True)

    audio_only = quality.lower() == "mp3"
    if audio_only:
        ydl_opts = {
            **get_base_ydl_opts(),
            "format": "bestaudio/best",
            "outtmpl": os.path.join(tmp_dir, "%(id)s.%(ext)s"),
            "postprocessors": [
                {
                    "key": "FFmpegExtractAudio",
                    "preferredcodec": "mp3",
                    "preferredquality": "192",
                }
            ],
        }
    else:
        fmt = "bestvideo[ext=mp4]+bestaudio[ext=m4a]/bestvideo+bestaudio/best[ext=mp4]/best"
        if quality.isdigit():
            h = int(quality)
            fmt = f"bestvideo[height<={h}][ext=mp4]+bestaudio[ext=m4a]/bestvideo[height<={h}]+bestaudio/best[height<={h}]/best"
        ydl_opts = {
            **get_base_ydl_opts(),
            "format": fmt,
            "merge_output_format": "mp4",
            "outtmpl": os.path.join(tmp_dir, "%(id)s.%(ext)s"),
        }

    try:
        with yt_dlp.YoutubeDL(ydl_opts) as ydl:
            info = ydl.extract_info(target, download=True)
            title = safe_filename(info.get("title") or "asi_video")

        files = [
            os.path.join(tmp_dir, f)
            for f in os.listdir(tmp_dir)
            if os.path.isfile(os.path.join(tmp_dir, f)) and not f.endswith(".part")
        ]
        if not files:
            raise HTTPException(status_code=500, detail="Downloaded media file not found")

        output_file = max(files, key=os.path.getsize)
        ext = os.path.splitext(output_file)[1] or (".mp3" if audio_only else ".mp4")
        media_type = "audio/mpeg" if audio_only else "video/mp4"
        ascii_name = re.sub(r"[^A-Za-z0-9._-]+", "_", f"{title}{ext}") or f"asi_video{ext}"
        utf8_name = quote(f"{title}{ext}")

        return FileResponse(
            path=output_file,
            media_type=media_type,
            headers={
                "Content-Disposition": f"attachment; filename=\"{ascii_name}\"; filename*=UTF-8''{utf8_name}"
            },
        )
    except HTTPException:
        raise
    except Exception as exc:
        raise HTTPException(status_code=500, detail=str(exc))
