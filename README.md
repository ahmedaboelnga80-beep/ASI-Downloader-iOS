# ASI Video Downloader — iPhone (iOS) Edition

النسخة العامة الخاصة بـ **الآيفون (iPhone / iPad)** من **ASI Download Manager** لتحميل الفيديوهات من منصات السوشيال ميديا (تيك توك، يوتيوب، إنستجرام، فيسبوك، إكس، ريديت، وغيرها +1000 موقع) بلغة عربية (RTL) وإنجليزية (LTR) ومظهر عصري داكن وفاتح.

Public iPhone (iOS) Edition of **ASI Download Manager** — includes BOTH a live **iPhone Web App (PWA)** hosted on GitHub Pages AND a full **Native SwiftUI iOS App + Share Sheet Extension**!

---

## 1. الاستخدام الفوري على الآيفون بدون تحميل من المتجر (Live iPhone PWA)

افتح الرابط التالي من متصفح **Safari** على الآيفون:
**`https://ahmedaboelnga80-beep.github.io/ASI-Downloader-iOS/`**

1. اضغط على زر **المشاركة (Share ⬆)** أسفل Safari.
2. اختر **Add to Home Screen (إضافة إلى الشاشة الرئيسية)** — سيظهر التطبيق بلوجو ASI على شاشة الآيفون وكأنه تطبيق أصلي!
3. انسخ أي رابط فيديو والصقه بضغطة واحدة، أو أضف اختصار **Apple Shortcuts** ليظهر ASI داخل قائمة Share في تيك توك وإنستجرام ويوتيوب مباشرة.

---

## 2. تطبيق الآيفون الأصلي (Native SwiftUI App + Share Extension)

موجود بالكامل داخل مجلد `ios-app/`:
- واجهة **SwiftUI** أصلية لـ iOS 16+ (عربي RTL / إنجليزي LTR + Dark / Light).
- اكتشاف تلقائي للروابط المنسوخة في الحافظة (`UIPasteboard`).
- **Share Extension** أصلية (`ShareViewController.swift`) لاستقبال الروابط مباشرة من زر المشاركة في تيك توك ويوتيوب وإنستجرام وفيسبوك وإكس.
- حفظ مباشر للفيديوهات في ألبوم الصور بالآيفون (**Photos Gallery** عبر `PHPhotoLibrary`) وتطبيق **Files**.
- لبناء ملف **`.ipa`** تلقائياً مجاناً بدون جهاز Mac: انسخ الملف `ci/build-ipa.yml` إلى `.github/workflows/build-ipa.yml` من واجهة GitHub وشغّل **Actions -> Build iOS Unsigned IPA** لتثبيته عبر **AltStore / SideStore / Sideloadly / TrollStore**.

---

## 3. خادم استخراج فيديوهات السوشيال ميديا (`backend/`)

لأن نظام iOS لا يسمح بتشغيل ملفات `yt-dlp` التنفيذية داخل Safari، أرفقنا خادم `FastAPI + yt-dlp + FFmpeg` جاهز بالكامل داخل مجلد `backend/` مع `Dockerfile` و `render.yaml` لتشغيله مجاناً بضغطة واحدة على Render / Railway / Docker، ثم وضع رابطه في إعدادات تطبيق الآيفون (أو استخدام أي رابط Cobalt API).
