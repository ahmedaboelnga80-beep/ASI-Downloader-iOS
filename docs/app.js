const STRINGS = {
  ar: {
    subtitle: "تحميل فيديوهات السوشيال ميديا للآيفون",
    pwaHint: "أضف التطبيق للشاشة الرئيسية للآيفون: اضغط مشاركة ⬆ ثم \"Add to Home Screen\"",
    urlLabel: "الصق رابط أي فيديو من السوشيال ميديا:",
    paste: "لصق الرابط",
    fetch: "جلب الفيديو",
    qualityLabel: "اختر الجودة أو صيغة الصوت:",
    downloadNow: "تحميل وحفظ الفيديو الآن",
    openDirect: "فتح الرابط المباشر في Safari",
    platformsTitle: "المنصات الجاهزة مباشرة + عبر الخادم",
    shortcutTitle: "⚡ اختصار الآيفون (التحميل من زر Share مباشرة)",
    shortcutDesc: "أضف اختصاراً في تطبيق Shortcuts على الآيفون ليظهر ASI داخل قائمة المشاركة في تيك توك وإنستجرام ويوتيوب:",
    copyShortcut: "نسخ رابط الاختصار للآيفون",
    historyTitle: "سجل التحميلات",
    clearAll: "مسح السجل",
    settingsGeneral: "المظهر واللغة",
    setLang: "لغة الواجهة",
    setTheme: "الوضع الداكن (Dark Mode)",
    setApiTitle: "خادم استخراج إضافي (اختياري — لإنستجرام وفيسبوك)",
    setApiDesc: "تيك توك، يوتيوب، X (تويتر)، ريديت والروابط المباشرة تعمل تلقائياً بدون أي إعداد! ولإضافة إنستجرام وفيسبوك و+1000 موقع، يمكنك تشغيل خادمك المجاني بضغطة واحدة على Render ووضع رابطه هنا:",
    setApiLabel: "رابط الخادم (اختياري):",
    setModeLabel: "نوع المحرك:",
    save: "حفظ الإعدادات",
    nativeTitle: "📱 نسخة iOS الأصلية (SwiftUI .ipa)",
    nativeDesc: "يحتوي هذا المستودع العام أيضاً على تطبيق الآيفون الأصلي بلغة SwiftUI مع Share Extension وحفظ مباشر في ألبوم الصور (Photos).",
    openGithub: "فتح المشروع على GitHub",
    tabHome: "تحميل",
    tabDownloads: "التحميلات",
    tabSettings: "الإعدادات",
    emptyHistory: "لا توجد تحميلات بعد — الصق أي رابط فيديو وابدأ!",
    invalidUrl: "يرجى إدخال أو لصق رابط صحيح يبدأ بـ http أو https",
    fetching: "جاري جلب الفيديو والجودات المتاحة...",
    retryingProxy: "جاري استخدام مسار متوافق مع متصفح الآيفون (Safari)...",
    readyOk: "✓ تم جلب الفيديو بنجاح! اختر الجودة واضغط تحميل.",
    directReady: "✓ تم اكتشاف رابط ملف مباشر جاهز للتحميل فوراً!",
    needBackendOther: "منصات تيك توك ويوتيوب و X وريديت تعمل مباشرة بدون خادم. أما هذه المنصة (مثل إنستجرام/فيسبوك) فتحتاج ربط خادم yt-dlp المجاني في الإعدادات (متاح بضغطة زر على Render).",
    preparingSave: "جاري تجهيز ملف الفيديو للحفظ على الآيفون...",
    downloadStarted: "✓ تم تجهيز الفيديو! لو فتح للتشغيل في Safari اضغط مشاركة ⬆ ثم Save to Files أو Save Video.",
    ytBlockedPublic: "يوتيوب حظر السيرفرات العامة المجانية مؤقتاً على هذا الفيديو (حماية ضد البوتات). الحل الدائم: اربط خادم yt-dlp المجاني الخاص بك من تبويب الإعدادات (زر Deploy on Render)، أو استخدم نسخة ASI للأندرويد/الويندوز.",
    copiedShortcut: "✓ تم نسخ رابط الاختصار للحافظة!",
    savedApi: "✓ تم حفظ إعدادات الخادم بنجاح!",
    openAgain: "فتح / تحميل مجدداً",
    langBtn: "EN"
  },
  en: {
    subtitle: "Social Media Video Downloader for iPhone",
    pwaHint: "Install on iPhone Home Screen: tap Share ⬆ then \"Add to Home Screen\"",
    urlLabel: "Paste any social media video link:",
    paste: "Paste Link",
    fetch: "Fetch Video",
    qualityLabel: "Choose Quality or Audio Format:",
    downloadNow: "Download & Save Video",
    openDirect: "Open Direct Video Link in Safari",
    platformsTitle: "Instant Built-In & Server Platforms",
    shortcutTitle: "⚡ iPhone Share Sheet Shortcut",
    shortcutDesc: "Create a 2-step Apple Shortcut so tapping Share in TikTok, Instagram, or YouTube opens ASI Downloader directly:",
    copyShortcut: "Copy iPhone Shortcut Base URL",
    historyTitle: "Download History",
    clearAll: "Clear History",
    settingsGeneral: "Appearance & Language",
    setLang: "Interface Language",
    setTheme: "Dark Mode",
    setApiTitle: "Extra Extractor Server (Optional — Instagram & Facebook)",
    setApiDesc: "TikTok, YouTube, X (Twitter), Reddit & direct links work automatically out-of-the-box! To also enable Instagram, Facebook & 1000+ sites, deploy the free backend in 1 click on Render and paste its URL here:",
    setApiLabel: "Server API Endpoint (Optional):",
    setModeLabel: "Engine Type:",
    save: "Save Settings",
    nativeTitle: "📱 Native iOS App (SwiftUI .ipa)",
    nativeDesc: "This public GitHub repo also includes the full native SwiftUI iPhone app with iOS Share Extension and direct Photos Camera Roll saving.",
    openGithub: "Open Project on GitHub",
    tabHome: "Download",
    tabDownloads: "Downloads",
    tabSettings: "Settings",
    emptyHistory: "No downloads yet — paste any video link to get started!",
    invalidUrl: "Please enter or paste a valid http/https link.",
    fetching: "Fetching video info and available download qualities...",
    retryingProxy: "Switching to iPhone Safari-compatible route...",
    readyOk: "✓ Video ready! Pick your quality and tap Download.",
    directReady: "✓ Direct media file detected — ready to download immediately!",
    needBackendOther: "TikTok, YouTube, X, and Reddit work automatically with zero setup. For this platform (e.g. Instagram/Facebook), add your free 1-click Render yt-dlp backend URL in Settings.",
    preparingSave: "Preparing video file for iPhone Save Sheet...",
    downloadStarted: "✓ Video ready! If it opens in Safari player, tap Share ⬆ -> Save Video / Save to Files.",
    ytBlockedPublic: "YouTube temporarily blocked public shared servers on this video (bot protection). Permanent fix: connect your free private yt-dlp backend from Settings (1-click Render deploy), or use the ASI Windows/Android app.",
    copiedShortcut: "✓ Shortcut URL copied to clipboard!",
    savedApi: "✓ Backend settings saved!",
    openAgain: "Download Again",
    langBtn: "عربي"
  }
};

const PIPED_INSTANCES = [
  "https://api.piped.private.coffee",
  "https://pipedapi.ducks.party"
];

const DEFAULT_VERCEL_API = "https://asi-downloader-ios.vercel.app";

let state = {
  lang: localStorage.getItem("asi_ios_lang") || "ar",
  dark: localStorage.getItem("asi_ios_dark") !== "false",
  apiUrl: localStorage.getItem("asi_ios_api_url") || "",
  apiMode: localStorage.getItem("asi_ios_api_mode") || "vercel",
  history: JSON.parse(localStorage.getItem("asi_ios_history") || "[]"),
  currentMeta: null,
  selectedQuality: ""
};

function t(key) {
  return (STRINGS[state.lang] || STRINGS.ar)[key] || key;
}

function extractUrl(raw) {
  if (!raw) return null;
  const match = raw.match(/https?:\/\/[^\s"'<>]+/i);
  return match ? match[0].replace(/[.,)\];!]+$/, "") : null;
}

function detectPlatform(url) {
  const u = (url || "").toLowerCase();
  if (u.includes("youtube.com") || u.includes("youtu.be")) return "YouTube";
  if (u.includes("tiktok.com")) return "TikTok";
  if (u.includes("facebook.com") || u.includes("fb.watch")) return "Facebook";
  if (u.includes("instagram.com")) return "Instagram";
  if (u.includes("x.com") || u.includes("twitter.com")) return "X (Twitter)";
  if (u.includes("reddit.com") || u.includes("redd.it")) return "Reddit";
  if (u.includes("pinterest.com") || u.includes("pin.it")) return "Pinterest";
  if (u.includes("vimeo.com")) return "Vimeo";
  if (u.includes("soundcloud.com")) return "SoundCloud";
  if (/\.(mp4|mov|webm|mkv|mp3|m4a|wav|zip|pdf)(\?|$)/i.test(u)) return "Direct File";
  return "Social Video";
}

function isDirectFileUrl(url) {
  return /\.(mp4|mov|m4v|webm|mkv|mp3|m4a|wav|aac|zip|rar|pdf|jpg|png)(\?|$)/i.test(url);
}

function extractYouTubeId(url) {
  try {
    const u = new URL(url);
    if (u.hostname.includes("youtu.be")) return u.pathname.slice(1).split("/")[0];
    if (u.pathname.startsWith("/shorts/")) return u.pathname.split("/")[2];
    if (u.pathname.startsWith("/live/")) return u.pathname.split("/")[2];
    if (u.pathname.startsWith("/embed/")) return u.pathname.split("/")[2];
    const v = u.searchParams.get("v");
    if (v) return v;
  } catch { }
  const m = (url || "").match(/(?:v=|youtu\.be\/|\/shorts\/|\/live\/|\/embed\/)([a-zA-Z0-9_-]{11})/);
  return m ? m[1] : null;
}

function formatBytes(bytes) {
  if (!bytes || bytes <= 0) return "";
  const mb = bytes / (1024 * 1024);
  if (mb >= 1) return ` (~${mb.toFixed(1)} MB)`;
  return ` (~${(bytes / 1024).toFixed(0)} KB)`;
}

function formatDuration(sec) {
  if (!sec || sec <= 0) return "";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

function setStatus(text, type = "") {
  const el = document.getElementById("statusMsg");
  el.textContent = text;
  el.className = "status-msg " + type;
}

function normalizeUrl(baseOrigin, maybeRelative) {
  if (!maybeRelative) return "";
  if (maybeRelative.startsWith("http://") || maybeRelative.startsWith("https://")) return maybeRelative;
  if (maybeRelative.startsWith("//")) return "https:" + maybeRelative;
  if (maybeRelative.startsWith("/")) return baseOrigin + maybeRelative;
  return maybeRelative;
}

/**
 * Safari/iOS-safe JSON fetch with automatic WebKit CORS fallback!
 * Fixes iOS Safari "TypeError: Load failed" caused by strict WebKit CORS / Access-Control-Allow-Credentials checks.
 */
async function fetchWithTimeout(url, timeoutMs = 11000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, {
      method: "GET",
      mode: "cors",
      credentials: "omit",
      cache: "no-store",
      signal: controller.signal
    });
  } finally {
    clearTimeout(timer);
  }
}

async function smartFetchJson(targetUrl, allowProxyFallback = false) {
  const encoded = encodeURIComponent(targetUrl);

  const strategies = [
    {
      name: "direct",
      run: async () => {
        const res = await fetchWithTimeout(targetUrl, 12000);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return await res.json();
      }
    }
  ];

  if (allowProxyFallback) {
    strategies.push({
      name: "allorigins-raw",
      run: async () => {
        setStatus(t("retryingProxy"));
        const res = await fetchWithTimeout(`https://api.allorigins.win/raw?url=${encoded}`, 10000);
        if (!res.ok) throw new Error(`Proxy HTTP ${res.status}`);
        return JSON.parse(await res.text());
      }
    });
  }

  let lastErr = null;
  for (const s of strategies) {
    try {
      return await s.run();
    } catch (e) {
      lastErr = e;
    }
  }
  throw lastErr || new Error(t("ytBlockedPublic"));
}

// ============================================================
// Built-in Zero-Setup Extractors (TikTok, YouTube, X, Reddit)
// ============================================================

async function extractTikTok(url) {
  const apiUrl = `https://www.tikwm.com/api/?url=${encodeURIComponent(url)}&hd=1`;
  const json = await smartFetchJson(apiUrl, false);
  if (!json || json.code !== 0 || !json.data) {
    throw new Error((json && json.msg) || "Could not extract TikTok video");
  }
  const d = json.data;
  const origin = "https://www.tikwm.com";
  const hdUrl = normalizeUrl(origin, d.hdplay);
  const sdUrl = normalizeUrl(origin, d.play);
  const musicUrl = normalizeUrl(origin, d.music);
  const coverUrl = normalizeUrl(origin, d.cover || d.origin_cover);

  const qualities = [];
  if (hdUrl) {
    qualities.push({
      id: "tik_hd",
      labelAr: "جودة عالية HD بدون علامة مائية (MP4)" + formatBytes(d.hd_size),
      labelEn: "HD No Watermark (MP4)" + formatBytes(d.hd_size),
      badge: "HD MP4",
      audioOnly: false,
      directUrl: hdUrl
    });
  }
  if (sdUrl) {
    qualities.push({
      id: "tik_sd",
      labelAr: "جودة عادية بدون علامة مائية (MP4)" + formatBytes(d.size),
      labelEn: "Standard No Watermark (MP4)" + formatBytes(d.size),
      badge: "MP4",
      audioOnly: false,
      directUrl: sdUrl
    });
  }
  if (musicUrl) {
    qualities.push({
      id: "tik_mp3",
      labelAr: "صوت الفيديو فقط (MP3)",
      labelEn: "Original Audio Only (MP3)",
      badge: "MP3",
      audioOnly: true,
      directUrl: musicUrl
    });
  }
  if (!qualities.length) throw new Error("No downloadable TikTok streams found");

  return {
    url,
    title: d.title || "TikTok Video",
    platform: "TikTok",
    duration: Number(d.duration || 0),
    uploader: (d.author && (d.author.nickname || d.author.unique_id)) || "",
    thumbnail: coverUrl,
    qualities
  };
}

async function extractYouTube(url) {
  const videoId = extractYouTubeId(url);
  if (!videoId) throw new Error("Invalid YouTube video ID");

  let data = null;
  let lastErr = null;
  for (const base of PIPED_INSTANCES) {
    try {
      const json = await smartFetchJson(`${base}/streams/${encodeURIComponent(videoId)}`, false);
      if (json && (json.videoStreams || json.audioStreams)) {
        data = json;
        break;
      }
    } catch (e) {
      lastErr = e;
    }
  }
  if (!data) {
    // Still fetch real title & thumbnail via official oEmbed so user gets clear feedback instead of raw HTTP 500
    try {
      const metaJson = await smartFetchJson(`https://noembed.com/embed?url=${encodeURIComponent(url)}`, false);
      if (metaJson && metaJson.title) {
        renderPreview({
          url,
          title: metaJson.title,
          platform: "YouTube",
          duration: 0,
          uploader: metaJson.author_name || "",
          thumbnail: metaJson.thumbnail_url || `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
          qualities: []
        });
      }
    } catch { }
    throw new Error(t("ytBlockedPublic"));
  }

  const qualities = [];
  const allVideo = (data.videoStreams || []).filter(s => s && s.url);
  const muxedMp4 = allVideo.filter(s => !s.videoOnly && ((s.mimeType || "").includes("mp4") || s.format === "MP4" || s.format === "MPEG_4"));
  const chosenVideos = muxedMp4.length ? muxedMp4 : allVideo.filter(s => !s.videoOnly);

  chosenVideos.forEach((s, idx) => {
    qualities.push({
      id: `yt_v_${idx}`,
      labelAr: `فيديو جاهز بالصوت (${s.quality || "MP4"})` + formatBytes(s.contentLength),
      labelEn: `Video + Audio (${s.quality || "MP4"})` + formatBytes(s.contentLength),
      badge: s.quality || "MP4",
      audioOnly: false,
      directUrl: s.url
    });
  });

  if (data.hls && !qualities.length) {
    qualities.push({
      id: "yt_hls",
      labelAr: "بث Safari عالي الجودة (HLS)",
      labelEn: "Safari High Quality Stream (HLS)",
      badge: "HLS",
      audioOnly: false,
      directUrl: data.hls
    });
  }

  const audios = (data.audioStreams || [])
    .filter(s => s && s.url)
    .sort((a, b) => (b.bitrate || 0) - (a.bitrate || 0));
  if (audios.length) {
    const bestA = audios.find(a => (a.mimeType || "").includes("mp4")) || audios[0];
    qualities.push({
      id: "yt_audio",
      labelAr: `صوت فقط (${bestA.quality || "M4A"})` + formatBytes(bestA.contentLength),
      labelEn: `Audio Only (${bestA.quality || "M4A"})` + formatBytes(bestA.contentLength),
      badge: "AUDIO",
      audioOnly: true,
      directUrl: bestA.url
    });
  }

  if (!qualities.length) throw new Error(t("ytBlockedPublic"));

  return {
    url,
    title: data.title || "YouTube Video",
    platform: "YouTube",
    duration: Number(data.duration || 0),
    uploader: data.uploader || "",
    thumbnail: data.thumbnailUrl || "",
    qualities
  };
}

async function extractTwitterX(url) {
  const m = url.match(/(?:twitter\.com|x\.com)\/([^/]+)\/status\/(\d+)/i);
  if (!m) throw new Error("Invalid X/Twitter post URL");
  const data = await smartFetchJson(`https://api.vxtwitter.com/${m[1]}/status/${m[2]}`, false);
  const vids = (data.media_extended || []).filter(x => x.type === "video" || x.type === "gif");
  if (!vids.length) throw new Error("No video found in this X post");

  const qualities = vids.map((v, idx) => ({
    id: `x_${idx}`,
    labelAr: vids.length > 1 ? `فيديو #${idx + 1} (MP4)` : "أعلى جودة متاحة (MP4)",
    labelEn: vids.length > 1 ? `Video #${idx + 1} (MP4)` : "Best Available Quality (MP4)",
    badge: "MP4",
    audioOnly: false,
    directUrl: v.url
  }));

  return {
    url,
    title: (data.text || "X Video").slice(0, 90),
    platform: "X (Twitter)",
    duration: Math.round((vids[0].duration_millis || 0) / 1000),
    uploader: data.user_name || m[1],
    thumbnail: vids[0].thumbnail_url || "",
    qualities
  };
}

async function extractReddit(url) {
  const clean = url.split("?")[0].replace(/\/+$/, "");
  const arr = await smartFetchJson(`${clean}.json`, true);
  const post = arr && arr[0] && arr[0].data && arr[0].data.children && arr[0].data.children[0] && arr[0].data.children[0].data;
  const rv = post && post.secure_media && post.secure_media.reddit_video;
  if (!rv || !rv.fallback_url) throw new Error("No hosted video found in this Reddit post");

  return {
    url,
    title: post.title || "Reddit Video",
    platform: "Reddit",
    duration: Number(rv.duration || 0),
    uploader: post.author ? `u/${post.author}` : "",
    thumbnail: post.thumbnail && post.thumbnail.startsWith("http") ? post.thumbnail : "",
    qualities: [
      {
        id: "reddit_mp4",
        labelAr: `فيديو Reddit (${rv.height || 720}p MP4)`,
        labelEn: `Reddit Video (${rv.height || 720}p MP4)`,
        badge: `${rv.height || 720}p`,
        audioOnly: false,
        directUrl: rv.fallback_url
      }
    ]
  };
}

// ============================================================
// UI Rendering & Actions
// ============================================================

function applyLocalizationAndTheme() {
  document.documentElement.lang = state.lang;
  document.documentElement.dir = state.lang === "ar" ? "rtl" : "ltr";
  document.body.className = state.dark ? "dark" : "light";

  document.getElementById("btnLang").textContent = t("langBtn");
  document.getElementById("btnTheme").textContent = state.dark ? "☀" : "☾";
  document.getElementById("chkDark").checked = state.dark;
  document.getElementById("apiEndpointInput").value = state.apiUrl;
  document.getElementById("apiModeSelect").value = state.apiMode;

  const map = {
    "t-subtitle": "subtitle",
    "t-pwa-hint": "pwaHint",
    "t-url-label": "urlLabel",
    "t-paste": "paste",
    "t-fetch": "fetch",
    "t-quality-label": "qualityLabel",
    "t-download-now": "downloadNow",
    "t-open-direct": "openDirect",
    "t-platforms-title": "platformsTitle",
    "t-shortcut-title": "shortcutTitle",
    "t-shortcut-desc": "shortcutDesc",
    "t-copy-shortcut": "copyShortcut",
    "t-history-title": "historyTitle",
    "t-clear-all": "clearAll",
    "t-settings-general": "settingsGeneral",
    "t-set-lang": "setLang",
    "t-set-theme": "setTheme",
    "t-set-api-title": "setApiTitle",
    "t-set-api-desc": "setApiDesc",
    "t-set-api-label": "setApiLabel",
    "t-set-mode-label": "setModeLabel",
    "t-save": "save",
    "t-native-title": "nativeTitle",
    "t-native-desc": "nativeDesc",
    "t-open-github": "openGithub",
    "t-tab-home": "tabHome",
    "t-tab-downloads": "tabDownloads",
    "t-tab-settings": "tabSettings"
  };

  Object.entries(map).forEach(([id, key]) => {
    const el = document.getElementById(id);
    if (el) el.textContent = t(key);
  });

  renderQualities();
  renderHistory();
}

function updateSelectedMediaLinks() {
  const meta = state.currentMeta;
  const player = document.getElementById("inlinePlayer");
  const openDirect = document.getElementById("btnOpenDirect");
  if (!meta) {
    player.hidden = true;
    openDirect.hidden = true;
    return;
  }
  const chosen = (meta.qualities || []).find(q => q.id === state.selectedQuality) || meta.qualities[0];
  if (chosen && chosen.directUrl) {
    openDirect.href = chosen.directUrl;
    openDirect.hidden = false;
    if (!chosen.audioOnly) {
      player.src = chosen.directUrl;
      player.poster = meta.thumbnail || "";
      player.hidden = false;
    } else {
      player.removeAttribute("src");
      player.hidden = true;
    }
  }
}

function renderQualities() {
  const grid = document.getElementById("qualityGrid");
  const qualities = (state.currentMeta && state.currentMeta.qualities) || [];
  grid.innerHTML = "";

  qualities.forEach((q) => {
    const div = document.createElement("div");
    div.className = "quality-opt" + (state.selectedQuality === q.id ? " selected" : "");
    const label = state.lang === "ar" ? (q.labelAr || q.label) : (q.labelEn || q.label);
    div.innerHTML = `
      <span>${label}</span>
      <span class="quality-badge ${q.audioOnly ? "audio" : ""}">${q.badge}</span>
    `;
    div.addEventListener("click", () => {
      state.selectedQuality = q.id;
      renderQualities();
      updateSelectedMediaLinks();
    });
    grid.appendChild(div);
  });
}

function renderPreview(meta) {
  state.currentMeta = meta;
  state.selectedQuality = (meta.qualities && meta.qualities[0] && meta.qualities[0].id) || "";
  const card = document.getElementById("previewCard");
  card.hidden = false;

  const thumb = document.getElementById("previewThumb");
  if (meta.thumbnail) {
    thumb.src = meta.thumbnail;
    thumb.hidden = false;
  } else {
    thumb.hidden = true;
  }

  document.getElementById("previewTitle").textContent = meta.title || meta.platform;
  document.getElementById("previewPlatform").textContent = meta.platform;
  const durEl = document.getElementById("previewDuration");
  const durStr = formatDuration(meta.duration);
  durEl.textContent = durStr;
  durEl.hidden = !durStr;
  document.getElementById("previewUploader").textContent = meta.uploader || "";
  const dlBtn = document.getElementById("btnDownloadNow");
  const hasQualities = Boolean(meta.qualities && meta.qualities.length);
  dlBtn.hidden = !hasQualities;
  renderQualities();
  updateSelectedMediaLinks();
}

function renderHistory() {
  const list = document.getElementById("downloadsList");
  if (!state.history.length) {
    list.innerHTML = `<div class="empty-box">${t("emptyHistory")}</div>`;
    return;
  }
  list.innerHTML = "";
  state.history.forEach((item) => {
    const el = document.createElement("div");
    el.className = "dl-item";
    el.innerHTML = `
      <div class="dl-title">${item.title}</div>
      <div class="dl-meta">
        <span>${item.platform} • ${item.quality}</span>
        <span>${new Date(item.date).toLocaleDateString()}</span>
      </div>
      <a class="btn secondary full-btn" href="${item.downloadUrl}" target="_blank" rel="noopener noreferrer">⬇ ${t("openAgain")}</a>
    `;
    list.appendChild(el);
  });
}

function addToHistory(entry) {
  state.history = [entry, ...state.history].slice(0, 50);
  localStorage.setItem("asi_ios_history", JSON.stringify(state.history));
  renderHistory();
}

async function fetchVideo() {
  const raw = document.getElementById("urlInput").value;
  const url = extractUrl(raw);
  if (!url) {
    setStatus(t("invalidUrl"), "error");
    return;
  }
  document.getElementById("urlInput").value = url;
  const platform = detectPlatform(url);

  if (isDirectFileUrl(url)) {
    setStatus(t("directReady"), "ok");
    renderPreview({
      url,
      title: decodeURIComponent(url.split("/").pop().split("?")[0] || "ASI_Video.mp4"),
      platform: "Direct File",
      duration: 0,
      uploader: "",
      thumbnail: "",
      qualities: [{ id: "direct", labelAr: "الملف الأصلي المباشر", labelEn: "Original Direct File", badge: "DIRECT", audioOnly: false, directUrl: url }]
    });
    return;
  }

  setStatus(t("fetching"));
  document.getElementById("previewCard").hidden = true;

  // 2. Try same-origin Vercel Serverless API (/api/extract), user-configured backend, or default live Vercel API!
  const isVercelHost = location.hostname.endsWith(".vercel.app");
  const extractApiBase = state.apiUrl
    ? state.apiUrl.replace(/\/+$/, "")
    : (isVercelHost ? location.origin : DEFAULT_VERCEL_API);

  if (extractApiBase) {
    try {
      const useExtractRoute = !state.apiUrl || state.apiMode === "vercel";
      const endpoint = useExtractRoute
        ? `${extractApiBase}/api/extract?url=${encodeURIComponent(url)}`
        : `${extractApiBase}/api/info?url=${encodeURIComponent(url)}`;
      const data = await smartFetchJson(endpoint, false);
      if (data && data.qualities && data.qualities.length) {
        setStatus(t("readyOk"), "ok");
        renderPreview({
          url,
          title: data.title || `${platform} Video`,
          platform: data.platform || platform,
          duration: data.duration || 0,
          uploader: data.uploader || "",
          thumbnail: data.thumbnail || "",
          qualities: data.qualities
        });
        return;
      } else if (data && data.title && state.apiUrl && state.apiMode === "asi-ytdlp") {
        setStatus(t("readyOk"), "ok");
        renderPreview({
          url,
          title: data.title || `${platform} Video`,
          platform: data.platform || platform,
          duration: data.duration || 0,
          uploader: data.uploader || "",
          thumbnail: data.thumbnail || "",
          qualities: [
            { id: "best", labelAr: "أعلى جودة متاحة (MP4)", labelEn: "Best Available (MP4)", badge: "BEST", audioOnly: false, directUrl: `${extractApiBase}/api/download?url=${encodeURIComponent(url)}&quality=best` },
            { id: "1080", labelAr: "1080p Full HD (MP4)", labelEn: "1080p Full HD (MP4)", badge: "1080p", audioOnly: false, directUrl: `${extractApiBase}/api/download?url=${encodeURIComponent(url)}&quality=1080` },
            { id: "720", labelAr: "720p HD (MP4)", labelEn: "720p HD (MP4)", badge: "720p", audioOnly: false, directUrl: `${extractApiBase}/api/download?url=${encodeURIComponent(url)}&quality=720` },
            { id: "mp3", labelAr: "صوت فقط (MP3)", labelEn: "Audio Only (MP3)", badge: "MP3", audioOnly: true, directUrl: `${extractApiBase}/api/download?url=${encodeURIComponent(url)}&quality=mp3` }
          ]
        });
        return;
      }
    } catch {
      // Fall back smoothly to direct built-in extractors below!
    }
  }

  try {
    let meta = null;
    if (platform === "TikTok") {
      meta = await extractTikTok(url);
    } else if (platform === "YouTube") {
      meta = await extractYouTube(url);
    } else if (platform === "X (Twitter)") {
      meta = await extractTwitterX(url);
    } else if (platform === "Reddit") {
      meta = await extractReddit(url);
    } else {
      setStatus(t("needBackendOther"), "error");
      return;
    }

    setStatus(t("readyOk"), "ok");
    renderPreview(meta);
  } catch (err) {
    const rawMsg = (err && err.message) || "";
    const friendly = /load failed|failed to fetch|abort|network|http 500/i.test(rawMsg)
      ? t("ytBlockedPublic")
      : rawMsg;
    setStatus("⚠ " + friendly, "error");
  }
}

async function triggerDownload() {
  const meta = state.currentMeta;
  if (!meta) return;

  const chosen = (meta.qualities || []).find(q => q.id === state.selectedQuality) || meta.qualities[0];
  if (!chosen || !chosen.directUrl) return;

  const ext = chosen.audioOnly ? "mp3" : "mp4";
  const fileName = `${(meta.title || "ASI_Video").replace(/[\\/:*?"<>|\r\n]+/g, "_").slice(0, 50)}.${ext}`;

  addToHistory({
    title: meta.title,
    platform: meta.platform,
    quality: chosen.badge,
    downloadUrl: chosen.directUrl,
    date: Date.now()
  });

  // On iPhone Safari, try Web Share API with File (opens native iOS "Save Video" to Photos!)
  const isIos = /iphone|ipad|ipod/i.test(navigator.userAgent);
  if (isIos && navigator.canShare) {
    try {
      setStatus(t("preparingSave"));
      const resp = await fetchWithTimeout(chosen.directUrl, 20000);
      if (resp.ok) {
        const blob = await resp.blob();
        const file = new File([blob], fileName, { type: chosen.audioOnly ? "audio/mpeg" : "video/mp4" });
        if (navigator.canShare({ files: [file] })) {
          await navigator.share({ files: [file], title: meta.title });
          setStatus(t("downloadStarted"), "ok");
          return;
        }
      }
    } catch {
      // Fall back cleanly to direct Safari download link below
    }
  }

  // Standard direct download / Safari file save
  const a = document.createElement("a");
  a.href = chosen.directUrl;
  a.target = "_blank";
  a.rel = "noopener noreferrer";
  a.download = fileName;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setStatus(t("downloadStarted"), "ok");
}

function switchTab(tabName) {
  document.querySelectorAll(".tab-view").forEach(v => v.classList.remove("active"));
  document.querySelectorAll(".tab-item").forEach(b => b.classList.remove("active"));
  document.getElementById(`tab-${tabName}`).classList.add("active");
  document.querySelector(`.tab-item[data-tab="${tabName}"]`).classList.add("active");
}

function init() {
  applyLocalizationAndTheme();

  const isIos = /iphone|ipad|ipod/i.test(navigator.userAgent);
  const isStandalone = window.navigator.standalone === true;
  if (isIos && !isStandalone && !localStorage.getItem("asi_ios_hide_banner")) {
    document.getElementById("iosInstallBanner").hidden = false;
  }

  document.getElementById("btnDismissBanner").addEventListener("click", () => {
    document.getElementById("iosInstallBanner").hidden = true;
    localStorage.setItem("asi_ios_hide_banner", "1");
  });

  document.querySelectorAll(".tab-item").forEach((btn) => {
    btn.addEventListener("click", () => switchTab(btn.dataset.tab));
  });

  const urlInput = document.getElementById("urlInput");
  const clearBtn = document.getElementById("btnClear");
  const platBadge = document.getElementById("platformBadge");

  urlInput.addEventListener("input", () => {
    const val = urlInput.value.trim();
    clearBtn.hidden = !val;
    const u = extractUrl(val);
    if (u) {
      platBadge.textContent = "✓ " + detectPlatform(u);
      platBadge.hidden = false;
    } else {
      platBadge.hidden = true;
    }
  });

  clearBtn.addEventListener("click", () => {
    urlInput.value = "";
    clearBtn.hidden = true;
    platBadge.hidden = true;
    document.getElementById("previewCard").hidden = true;
    setStatus("");
  });

  document.getElementById("btnPaste").addEventListener("click", async () => {
    try {
      const clip = await navigator.clipboard.readText();
      const extracted = extractUrl(clip) || clip;
      urlInput.value = extracted;
      urlInput.dispatchEvent(new Event("input"));
      if (extractUrl(extracted)) fetchVideo();
    } catch {
      urlInput.focus();
    }
  });

  document.getElementById("btnFetch").addEventListener("click", fetchVideo);
  document.getElementById("btnDownloadNow").addEventListener("click", triggerDownload);

  const toggleLang = () => {
    state.lang = state.lang === "ar" ? "en" : "ar";
    localStorage.setItem("asi_ios_lang", state.lang);
    applyLocalizationAndTheme();
  };
  document.getElementById("btnLang").addEventListener("click", toggleLang);
  document.getElementById("btnLangSetting").addEventListener("click", toggleLang);

  const toggleTheme = () => {
    state.dark = !state.dark;
    localStorage.setItem("asi_ios_dark", String(state.dark));
    applyLocalizationAndTheme();
  };
  document.getElementById("btnTheme").addEventListener("click", toggleTheme);
  document.getElementById("chkDark").addEventListener("change", (e) => {
    state.dark = e.target.checked;
    localStorage.setItem("asi_ios_dark", String(state.dark));
    applyLocalizationAndTheme();
  });

  document.getElementById("btnSaveApi").addEventListener("click", () => {
    state.apiUrl = document.getElementById("apiEndpointInput").value.trim();
    state.apiMode = document.getElementById("apiModeSelect").value;
    localStorage.setItem("asi_ios_api_url", state.apiUrl);
    localStorage.setItem("asi_ios_api_mode", state.apiMode);
    const msg = document.getElementById("apiSavedMsg");
    msg.textContent = t("savedApi");
    msg.className = "status-msg ok";
  });

  document.getElementById("btnClearHistory").addEventListener("click", () => {
    state.history = [];
    localStorage.removeItem("asi_ios_history");
    renderHistory();
  });

  document.getElementById("btnCopyShortcutUrl").addEventListener("click", async () => {
    const base = window.location.origin + window.location.pathname + "?url=";
    try {
      await navigator.clipboard.writeText(base);
      setStatus(t("copiedShortcut"), "ok");
    } catch {
      prompt("Copy Shortcut URL:", base);
    }
  });

  const params = new URLSearchParams(window.location.search);
  const sharedUrl = params.get("url");
  if (sharedUrl) {
    const extracted = extractUrl(sharedUrl);
    if (extracted) {
      urlInput.value = extracted;
      urlInput.dispatchEvent(new Event("input"));
      fetchVideo();
    }
  }

  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  }
}

init();
