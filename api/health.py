import base64
import json
import os
from http.server import BaseHTTPRequestHandler
import yt_dlp


def count_cookie_lines():
    raw = (os.environ.get("YT_COOKIES_B64") or os.environ.get("YT_COOKIES") or "").strip()
    if not raw:
        return 0
    try:
        if "# Netscape" in raw or "\t" in raw or "\\n" in raw:
            text = raw.replace("\\r\\n", "\n").replace("\\n", "\n")
        else:
            text = base64.b64decode(raw).decode("utf-8", errors="ignore")
        return sum(1 for line in text.splitlines() if line.strip() and not line.lstrip().startswith("#"))
    except Exception:
        return -1


class handler(BaseHTTPRequestHandler):
    def _send_cors(self):
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "GET, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type")

    def do_OPTIONS(self):
        self.send_response(204)
        self._send_cors()
        self.end_headers()

    def do_GET(self):
        c_lines = count_cookie_lines()
        body = json.dumps({
            "ok": True,
            "service": "ASI Video Downloader Serverless API (Vercel)",
            "yt_dlp": yt_dlp.version.__version__,
            "yt_cookies_loaded": c_lines > 0,
            "yt_cookie_entries": c_lines,
        }).encode("utf-8")
        self.send_response(200)
        self._send_cors()
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(body)
