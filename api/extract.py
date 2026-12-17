import base64
import json
import os
import tempfile
import urllib.parse
import urllib.request
from http.server import BaseHTTPRequestHandler
import yt_dlp


def format_size(size_bytes):
    if not size_bytes or size_bytes <= 0:
        return ""
    mb = size_bytes / (1024 * 1024)
    if mb >= 1:
        return f" (~{mb:.1f} MB)"
    return f" (~{size_bytes / 1024:.0f} KB)"


def fetch_tiktok_fast(url):
    api_url = "https://www.tikwm.com/api/?url=" + urllib.parse.quote(url, safe="") + "&hd=1"
    req = urllib.request.Request(api_url, headers={"User-Agent": "Mozilla/5.0"})
    with urllib.request.urlopen(req, timeout=10) as resp:
        data = json.loads(resp.read().decode("utf-8"))
    if not data or data.get("code") != 0 or not data.get("data"):
        raise RuntimeError("TikWM did not return media")

    d = data["data"]
    origin = "https://www.tikwm.com"

    def norm(u):
        if not u:
            return ""
        if u.startswith("http"):
            return u
        if u.startswith("/"):
            return origin + u
        return u

    qualities = []
    hd = norm(d.get("hdplay"))
    sd = norm(d.get("play"))
    music = norm(d.get("music"))

    if hd:
        qualities.append({
            "id": "tik_hd",
            "labelAr": "جودة عالية HD بدون علامة مائية (MP4)" + format_size(d.get("hd_size")),
            "labelEn": "HD No Watermark (MP4)" + format_size(d.get("hd_size")),
            "badge": "HD MP4",
            "audioOnly": False,
            "directUrl": hd,
        })
    if sd:
        qualities.append({
            "id": "tik_sd",
            "labelAr": "جودة عادية بدون علامة مائية (MP4)" + format_size(d.get("size")),
            "labelEn": "Standard No Watermark (MP4)" + format_size(d.get("size")),
            "badge": "MP4",
            "audioOnly": False,
            "directUrl": sd,
        })
    if music:
        qualities.append({
            "id": "tik_mp3",
            "labelAr": "صوت الفيديو فقط (MP3)",
            "labelEn": "Original Audio Only (MP3)",
            "badge": "MP3",
            "audioOnly": True,
            "directUrl": music,
        })

    if not qualities:
        raise RuntimeError("No TikTok streams found")

    author = d.get("author") or {}
    return {
        "ok": True,
        "url": url,
        "title": d.get("title") or "TikTok Video",
        "platform": "TikTok",
        "uploader": author.get("nickname") or author.get("unique_id") or "",
        "duration": int(d.get("duration") or 0),
        "thumbnail": norm(d.get("cover") or d.get("origin_cover")),
        "qualities": qualities,
    }


def extract_with_ytdlp(url):
    cookies_raw = (os.environ.get("YT_COOKIES_B64") or os.environ.get("YT_COOKIES") or "").strip()
    has_cookies = bool(cookies_raw)

    opts = {
        "quiet": True,
        "no_warnings": True,
        "noplaylist": True,
        "skip_download": True,
        "socket_timeout": 12,
    }
    if has_cookies:
        opts["extractor_args"] = {
            "youtube": {
                "player_client": ["web_safari", "tv_downgraded", "web", "mweb"]
            }
        }
    else:
        opts["extractor_args"] = {
            "youtube": {
                "player_client": ["android_vr", "ios", "tv_embedded", "mweb"]
            }
        }

    if has_cookies:
        cookie_path = os.path.join(tempfile.gettempdir(), "asi_vercel_cookies.txt")
        try:
            # Auto-detect raw Netscape cookies.txt (including Vercel-escaped \n) vs Base64-encoded cookies
            if "# Netscape" in cookies_raw or "\t" in cookies_raw or "\\n" in cookies_raw:
                normalized = cookies_raw.replace("\\r\\n", "\n").replace("\\n", "\n").replace("\r\n", "\n")
                if not normalized.lstrip().startswith("# Netscape"):
                    normalized = "# Netscape HTTP Cookie File\n" + normalized
                cookie_bytes = normalized.encode("utf-8")
            else:
                cookie_bytes = base64.b64decode(cookies_raw)
            with open(cookie_path, "wb") as f:
                f.write(cookie_bytes)
            opts["cookiefile"] = cookie_path
        except Exception:
            pass

    with yt_dlp.YoutubeDL(opts) as ydl:
        info = ydl.extract_info(url, download=False)

    if "entries" in info and info["entries"]:
        info = next((e for e in info["entries"] if e), info)

    formats = info.get("formats") or []
    qualities = []
    seen_labels = set()

    # 1. Muxed direct video+audio streams (MP4 preferred for iPhone Safari!)
    muxed = []
    for f in formats:
        f_url = f.get("url")
        if not f_url or f.get("protocol") in ("mhtml",):
            continue
        vcodec = f.get("vcodec") or "none"
        acodec = f.get("acodec") or "none"
        if vcodec != "none" and acodec != "none":
            height = int(f.get("height") or 0)
            ext = (f.get("ext") or "mp4").lower()
            is_mp4 = 1 if ext == "mp4" else 0
            is_hls = 1 if "m3u8" in (f.get("protocol") or "") or ".m3u8" in f_url else 0
            size = f.get("filesize") or f.get("filesize_approx") or 0
            muxed.append((is_mp4, -is_hls, height, size, f))

    muxed.sort(key=lambda x: (x[0], x[1], x[2]), reverse=True)
    for is_mp4, neg_hls, height, size, f in muxed:
        ext = (f.get("ext") or "mp4").upper()
        badge = f"{height}p" if height > 0 else ext
        key = f"v_{badge}_{ext}"
        if key in seen_labels:
            continue
        seen_labels.add(key)
        hls_tag = " HLS" if neg_hls == -1 else ""
        qualities.append({
            "id": f.get("format_id") or key,
            "labelAr": f"فيديو بالصوت ({badge} {ext}{hls_tag})" + format_size(size),
            "labelEn": f"Video + Audio ({badge} {ext}{hls_tag})" + format_size(size),
            "badge": badge,
            "audioOnly": False,
            "directUrl": f["url"],
        })
        if len(qualities) >= 5:
            break

    # 2. Fallback: direct top-level url (common on Instagram/Facebook/single-file extractors)
    if not qualities and info.get("url"):
        ext = (info.get("ext") or "mp4").upper()
        qualities.append({
            "id": "best_direct",
            "labelAr": f"أعلى جودة متاحة ({ext})",
            "labelEn": f"Best Available Quality ({ext})",
            "badge": ext,
            "audioOnly": False,
            "directUrl": info["url"],
        })

    # 3. Best Audio-Only stream (M4A / MP3)
    audios = []
    for f in formats:
        f_url = f.get("url")
        if not f_url:
            continue
        vcodec = f.get("vcodec") or "none"
        acodec = f.get("acodec") or "none"
        if vcodec == "none" and acodec != "none":
            ext = (f.get("ext") or "m4a").lower()
            is_m4a = 1 if ext in ("m4a", "mp3", "mp4") else 0
            abr = float(f.get("abr") or 0)
            size = f.get("filesize") or f.get("filesize_approx") or 0
            audios.append((is_m4a, abr, size, f))

    if audios:
        audios.sort(key=lambda x: (x[0], x[1]), reverse=True)
        _, abr, size, best_a = audios[0]
        a_ext = (best_a.get("ext") or "m4a").upper()
        qualities.append({
            "id": best_a.get("format_id") or "audio_best",
            "labelAr": f"صوت فقط ({a_ext})" + format_size(size),
            "labelEn": f"Audio Only ({a_ext})" + format_size(size),
            "badge": a_ext,
            "audioOnly": True,
            "directUrl": best_a["url"],
        })

    if not qualities:
        raise RuntimeError("No downloadable streams returned by extractor")

    return {
        "ok": True,
        "url": url,
        "title": info.get("title") or "Video",
        "platform": info.get("extractor_key") or "Social Media",
        "uploader": info.get("uploader") or info.get("channel") or "",
        "duration": int(info.get("duration") or 0),
        "thumbnail": info.get("thumbnail") or "",
        "qualities": qualities,
    }


class handler(BaseHTTPRequestHandler):
    def _send_json(self, status, payload):
        body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "GET, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type")
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(body)

    def do_OPTIONS(self):
        self.send_response(204)
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "GET, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type")
        self.end_headers()

    def do_GET(self):
        parsed = urllib.parse.urlparse(self.path)
        params = urllib.parse.parse_qs(parsed.query)
        raw_url = (params.get("url") or [""])[0].strip()

        u = urllib.parse.urlparse(raw_url)
        if u.scheme not in ("http", "https") or not u.netloc:
            self._send_json(400, {"ok": False, "error": "Invalid or missing URL parameter"})
            return

        lower = raw_url.lower()
        try:
            if "tiktok.com" in lower:
                try:
                    result = fetch_tiktok_fast(raw_url)
                    self._send_json(200, result)
                    return
                except Exception:
                    pass

            result = extract_with_ytdlp(raw_url)
            self._send_json(200, result)
        except Exception as exc:
            self._send_json(500, {"ok": False, "error": str(exc)})
