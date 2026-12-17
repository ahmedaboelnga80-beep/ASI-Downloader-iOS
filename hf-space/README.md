---
title: ASI Video Downloader API
emoji: ⬇️
colorFrom: blue
colorTo: indigo
sdk: docker
app_port: 7860
pinned: false
---

# ASI Video Downloader Backend API (Hugging Face Spaces)

Free Docker API powering **ASI Video Downloader for iPhone (iOS)** using FastAPI + `yt-dlp` + `FFmpeg`.

- Health check: `GET /health`
- Video info: `GET /api/info?url=<video_url>`
- Download video/audio: `GET /api/download?url=<video_url>&quality=best|1080|720|480|mp3`
