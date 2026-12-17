const STRINGS = {
  ar: {
    subtitle: "تحميل فيديوهات السوشيال ميديا للآيفون",
    pwaHint: "أضف التطبيق للشاشة الرئيسية للآيفون: اضغط مشاركة ⬆ ثم \"Add to Home Screen\"",
    urlLabel: "الصق رابط أي فيديو من السوشيال ميديا:",
    paste: "لصق الرابط",
    fetch: "جلب الفيديو",
    qualityLabel: "اختر الجودة أو صيغة الصوت:",
    downloadNow: "تحميل وحفظ الفيديو الآن",
    platformsTitle: "المنصات المدعومة (+1000 موقع)",
    shortcutTitle: "⚡ اختصار الآيفون (التحميل من زر Share مباشرة)",
    shortcutDesc: "أضف اختصاراً في تطبيق Shortcuts على الآيفون ليظهر ASI داخل قائمة المشاركة في تيك توك وإنستجرام ويوتيوب:",
    copyShortcut: "نسخ رابط الاختصار للآيفون",
    historyTitle: "سجل التحميلات",
    clearAll: "مسح السجل",
    settingsGeneral: "المظهر واللغة",
    setLang: "لغة الواجهة",
    setTheme: "الوضع الداكن (Dark Mode)",
    setApiTitle: "خادم استخراج الفيديوهات (yt-dlp / Cobalt API)",
    setApiDesc: "الروابط المباشرة (MP4/MP3) تُحمّل فوراً على الآيفون. ولتحميل فيديوهات السوشيال ميديا، أدخل رابط خادم yt-dlp الخاص بك (مرفق في مجلد backend/) أو رابط Cobalt API:",
    setApiLabel: "رابط الخادم (API Endpoint):",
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
    fetching: "جاري تحليل الرابط وجلب الجودات المتاحة...",
    directReady: "تم اكتشاف رابط ملف مباشر جاهز للتحميل فوراً!",
    needBackend: "لتحميل روابط السوشيال ميديا مباشرة على الآيفون، أضف رابط خادم yt-dlp / Cobalt في تبويب الإعدادات (راجع ملف backend/ للتشغيل المجاني في دقيقة).",
    downloadStarted: "✓ تم تجهيز رابط التحميل — اضغط حفظ في Safari (Save to Files / Save Video).",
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
    platformsTitle: "Supported Platforms (1000+ Sites)",
    shortcutTitle: "⚡ iPhone Share Sheet Shortcut",
    shortcutDesc: "Create a 2-step Apple Shortcut so tapping Share in TikTok, Instagram, or YouTube opens ASI Downloader directly:",
    copyShortcut: "Copy iPhone Shortcut Base URL",
    historyTitle: "Download History",
    clearAll: "Clear History",
    settingsGeneral: "Appearance & Language",
    setLang: "Interface Language",
    setTheme: "Dark Mode",
    setApiTitle: "Video Extraction Backend (yt-dlp / Cobalt API)",
    setApiDesc: "Direct media links (MP4/MP3) download instantly. For social platforms (YouTube, TikTok, Instagram, Facebook, X), connect your free self-hosted backend (included in backend/) or any Cobalt API URL:",
    setApiLabel: "Server API Endpoint:",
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
    fetching: "Analyzing video link and fetching available qualities...",
    directReady: "Direct media file detected — ready to download immediately!",
    needBackend: "To extract social media streams directly on iPhone, set your yt-dlp / Cobalt API URL in Settings (free 1-click backend included in backend/).",
    downloadStarted: "✓ Download ready! Save it via Safari (Save to Files / Save Video).",
    copiedShortcut: "✓ Shortcut URL copied to clipboard!",
    savedApi: "✓ Backend settings saved!",
    openAgain: "Download Again",
    langBtn: "عربي"
  }
};

const DEFAULT_QUALITIES = [
  { id: "best", labelAr: "أعلى جودة متاحة (MP4)", labelEn: "Best Available Quality (MP4)", badge: "BEST", audioOnly: false },
  { id: "1080", labelAr: "1080p Full HD (MP4)", labelEn: "1080p Full HD (MP4)", badge: "1080p", audioOnly: false },
  { id: "720", labelAr: "720p HD (MP4)", labelEn: "720p HD (MP4)", badge: "720p", audioOnly: false },
  { id: "480", labelAr: "480p SD (MP4)", labelEn: "480p SD (MP4)", badge: "480p", audioOnly: false },
  { id: "mp3", labelAr: "صوت فقط (MP3)", labelEn: "Audio Only (MP3)", badge: "MP3", audioOnly: true }
];

let state = {
  lang: localStorage.getItem("asi_ios_lang") || "ar",
  dark: localStorage.getItem("asi_ios_dark") !== "false",
  apiUrl: localStorage.getItem("asi_ios_api_url") || "",
  apiMode: localStorage.getItem("asi_ios_api_mode") || "asi-ytdlp",
  history: JSON.parse(localStorage.getItem("asi_ios_history") || "[]"),
  currentMeta: null,
  selectedQuality: "best"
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

function renderQualities() {
  const grid = document.getElementById("qualityGrid");
  const qualities = (state.currentMeta && state.currentMeta.qualities) || DEFAULT_QUALITIES;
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
    });
    grid.appendChild(div);
  });
}

function renderPreview(meta) {
  state.currentMeta = meta;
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
  renderQualities();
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
      <a class="btn secondary full-btn" href="${item.downloadUrl}" target="_blank" rel="noopener">⬇ ${t("openAgain")}</a>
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
      direct: true,
      qualities: [{ id: "direct", labelAr: "الملف الأصلي المباشر", labelEn: "Original Direct File", badge: "DIRECT", audioOnly: false }]
    });
    state.selectedQuality = "direct";
    renderQualities();
    return;
  }

  if (!state.apiUrl) {
    setStatus(t("needBackend"), "error");
    renderPreview({
      url,
      title: `${platform} Video`,
      platform,
      duration: 0,
      uploader: "",
      thumbnail: "",
      qualities: DEFAULT_QUALITIES
    });
    return;
  }

  setStatus(t("fetching"));
  try {
    const base = state.apiUrl.replace(/\/+$/, "");
    if (state.apiMode === "asi-ytdlp") {
      const res = await fetch(`${base}/api/info?url=${encodeURIComponent(url)}`);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      setStatus("", "ok");
      renderPreview({
        url,
        title: data.title || `${platform} Video`,
        platform: data.platform || platform,
        duration: data.duration || 0,
        uploader: data.uploader || "",
        thumbnail: data.thumbnail || "",
        qualities: DEFAULT_QUALITIES
      });
    } else {
      setStatus("", "ok");
      renderPreview({
        url,
        title: `${platform} Video`,
        platform,
        duration: 0,
        uploader: "",
        thumbnail: "",
        qualities: DEFAULT_QUALITIES
      });
    }
  } catch (err) {
    setStatus(err.message || "Failed to fetch video info", "error");
  }
}

async function triggerDownload() {
  const meta = state.currentMeta;
  if (!meta) return;

  if (meta.direct) {
    window.open(meta.url, "_blank");
    addToHistory({ title: meta.title, platform: meta.platform, quality: "DIRECT", downloadUrl: meta.url, date: Date.now() });
    setStatus(t("downloadStarted"), "ok");
    return;
  }

  if (!state.apiUrl) {
    setStatus(t("needBackend"), "error");
    switchTab("settings");
    return;
  }

  const base = state.apiUrl.replace(/\/+$/, "");
  const q = state.selectedQuality;

  try {
    setStatus(t("fetching"));
    let finalUrl = "";

    if (state.apiMode === "asi-ytdlp") {
      finalUrl = `${base}/api/download?url=${encodeURIComponent(meta.url)}&quality=${encodeURIComponent(q)}`;
      window.location.href = finalUrl;
    } else {
      const res = await fetch(`${base}/`, {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify({
          url: meta.url,
          videoQuality: q === "best" ? "max" : q,
          downloadMode: q === "mp3" ? "audio" : "auto",
          audioFormat: "mp3"
        })
      });
      const data = await res.json();
      if (!data || !data.url) throw new Error((data && data.error && data.error.code) || "Extraction error");
      finalUrl = data.url;
      window.open(finalUrl, "_blank");
    }

    addToHistory({
      title: meta.title,
      platform: meta.platform,
      quality: q.toUpperCase(),
      downloadUrl: finalUrl,
      date: Date.now()
    });
    setStatus(t("downloadStarted"), "ok");
  } catch (err) {
    setStatus(err.message || "Download failed", "error");
  }
}

function switchTab(tabName) {
  document.querySelectorAll(".tab-view").forEach(v => v.classList.remove("active"));
  document.querySelectorAll(".tab-item").forEach(b => b.classList.remove("active"));
  document.getElementById(`tab-${tabName}`).classList.add("active");
  document.querySelector(`.tab-item[data-tab="${tabName}"]`).classList.add("active");
}

function init() {
  applyLocalizationAndTheme();

  // Show iOS Add-to-Home-Screen hint on Safari mobile if not standalone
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

  // Handle deep-linked URL from iPhone Apple Shortcut (?url=...)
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
