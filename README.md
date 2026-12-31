<div align="center">

# 👁️ استراحة العين الذكي · Eye Care Overlay

**تطبيق سطح مكتب خفيف يحمي عينيك — بواجهة زجاجية عصرية (Glassmorphism)**
*Lightweight desktop eye-care app with a modern glassmorphism UI*

[![Build](https://github.com/GetWibix/eye-care-overlay/actions/workflows/build.yml/badge.svg)](https://github.com/GetWibix/eye-care-overlay/actions/workflows/build.yml)
[![Version](https://img.shields.io/badge/version-1.0.0-38bdf8?style=for-the-badge&logo=rocket&logoColor=white)](https://github.com/GetWibix/eye-care-overlay/releases)
[![License](https://img.shields.io/badge/license-PolyForm%20Noncommercial%201.0.0-f59e0b?style=for-the-badge&logo=creativecommons&logoColor=white)](LICENSE)
![Platform](https://img.shields.io/badge/platform-Windows%20%7C%20Linux%20%7C%20macOS-6366f1?style=for-the-badge&logo=tauri&logoColor=white)
[![Tauri](https://img.shields.io/badge/Tauri-v2-24C8DB?style=for-the-badge&logo=tauri&logoColor=white)](https://tauri.app)
[![React](https://img.shields.io/badge/React-18-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev)
[![Rust](https://img.shields.io/badge/Rust-2021-000000?style=for-the-badge&logo=rust&logoColor=white)](https://www.rust-lang.org)

[![Download for Windows](https://img.shields.io/badge/⬇%20Download-Windows%20Installer-38bdf8?style=for-the-badge&logo=windows&logoColor=white)](https://github.com/GetWibix/eye-care-overlay/releases/latest)
[![Latest Release](https://img.shields.io/badge/Latest%20Release-v1.0.0-6366f1?style=for-the-badge&logo=github&logoColor=white)](https://github.com/GetWibix/eye-care-overlay/releases/latest)

[العربية](#-العربية) · [English](#-english)

### 🧰 لغات وتقنيات المشروع · Languages & Tech Stack

<img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg" width="46" height="46" alt="TypeScript" title="TypeScript" />
<img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/rust/rust-original.svg" width="46" height="46" alt="Rust" title="Rust" />
<img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg" width="46" height="46" alt="React" title="React" />
<img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tauri/tauri-original.svg" width="46" height="46" alt="Tauri" title="Tauri v2" />
<img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg" width="46" height="46" alt="Tailwind CSS" title="Tailwind CSS" />
<img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vitejs/vitejs-original.svg" width="46" height="46" alt="Vite" title="Vite" />
<img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg" width="46" height="46" alt="HTML5" title="HTML5" />
<img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg" width="46" height="46" alt="CSS3" title="CSS3" />

</div>

---

## 📸 لقطات الشاشة · Screenshots

<div align="center">

| نافذة الإعدادات · Settings | شاشة الاستراحة · Break Overlay |
| :---: | :---: |
| <img src="docs/screenshots/settings.png" width="380" alt="Settings window with glassmorphism UI" /> | <img src="docs/screenshots/overlay.png" width="480" alt="Glassmorphism break overlay" /> |

</div>

---

## ⬇️ التحميل · Download

<div align="center">

[![Download for Windows](https://img.shields.io/badge/⬇%20تحميل%20النسخة-Download%20for%20Windows-38bdf8?style=for-the-badge&logo=windows&logoColor=white)](https://github.com/GetWibix/eye-care-overlay/releases/latest)
[![All Releases](https://img.shields.io/badge/كل%20الإصدارات-All%20Releases-6366f1?style=for-the-badge&logo=github&logoColor=white)](https://github.com/GetWibix/eye-care-overlay/releases)

</div>

- 🪟 **Windows:** [Eye.Care.Overlay_1.0.0_x64-setup.exe](https://github.com/GetWibix/eye-care-overlay/releases/download/v1.0.0/Eye.Care.Overlay_1.0.0_x64-setup.exe) — مثبت NSIS مخصص يدعم العربية والفرنسية والإنجليزية.
- 🐧 **Linux:** [.deb](https://github.com/GetWibix/eye-care-overlay/releases/download/v1.0.0/Eye.Care.Overlay_1.0.0_amd64.deb) · [.AppImage](https://github.com/GetWibix/eye-care-overlay/releases/download/v1.0.0/Eye.Care.Overlay_1.0.0_amd64.AppImage) · [.rpm](https://github.com/GetWibix/eye-care-overlay/releases/download/v1.0.0/Eye.Care.Overlay-1.0.0-1.x86_64.rpm)
- 🍎 **macOS:** [Eye.Care.Overlay_1.0.0_universal.dmg](https://github.com/GetWibix/eye-care-overlay/releases/download/v1.0.0/Eye.Care.Overlay_1.0.0_universal.dmg)
- 📦 **إصدارات جديدة:** يتم بناؤها تلقائياً عبر GitHub Actions عند دفع وسم إصدار جديد (`v*`) وتُنشر في [صفحة الإصدارات](https://github.com/GetWibix/eye-care-overlay/releases).

---

## 🇸🇦 العربية

### نظرة عامة
تطبيق سطح مكتب خفيف يعمل في الخلفية (System Tray) مبني بتقنية **Tauri v2** (Rust + React + TypeScript + Tailwind CSS). يغطي جميع الشاشات المتصلة بطبقة ضبابية داكنة كل 20 دقيقة (أو حسب إعداداتك) لعرض تمرين بسيط لإراحة العين، مع دعم كامل للغة العربية (RTL) وواجهة زجاجية حديثة.

### ✨ المميزات
- 🧠 **محرك مؤقتات في الخلفية (Rust / Tokio):** لا يتأثر بتقليل أولوية واجهة الويب.
- ⏱️ **استراحة قصيرة وطويلة:** استراحة قصيرة كل 20 دقيقة (20 ثانية) واستراحة طويلة كل 60 دقيقة (دقيقتين) — قابلة للتخصيص.
- 🖥️ **تغطية جميع الشاشات (Multi-Monitor Blur Overlay):** يستخدم `available_monitors()` لإنشاء نافذة شفافة بدون إطار وفوق الجميع (`always_on_top`) بالإحداثيات الدقيقة لكل شاشة، مع ضبابية `blur`.
- 🧹 **تنظيف الذاكرة (Zero Memory Leaks):** تدمير كامل لنوافذ الـ Overlay (`window.destroy()`) فور انتهاء كل استراحة.
- 📌 **أيقونة شريط المهام (System Tray):** عد تنازلي مباشر، بدء استراحة فورية، إيقاف مؤقت لمدة ساعة / استئناف، الإعدادات، وإغلاق التطبيق.
- 🤫 **وضع لا تزعجني الذكي (Smart Pause):** كشف التطبيقات التي تعمل بوضع ملء الشاشة على Windows عبر `SHQueryUserNotificationState`.
- ⚙️ **إعدادات متكاملة:** مدة العمل والاستراحة، الوضع الصارم (إخفاء التخطي)، زر التأجيل (5 دقائق)، نغمة تنبيه خفيفة (Web Audio API)، التشغيل التلقائي مع النظام، وتبديل اللغة (العربية RTL / الإنجليزية LTR).
- 💎 **واجهة زجاجية عصرية (Glassmorphism):** خلفية Aurora متحركة، بطاقات ضبابية شفافة، توهجات ناعمة، وأزرار متدرجة.
- 🔗 **رابط المطور:** شريط سفلي يعرض الإصدار وزر **WAXBIX.COM** يفتح المتصفح الافتراضي عبر `tauri-plugin-opener`.

### 📋 المتطلبات · Requirements
1. **Node.js** (الإصدار 18 أو أحدث).
2. **Rust & Cargo** (عبر [rustup.rs](https://rustup.rs)).
3. على **Windows**:
   - Microsoft Visual Studio C++ Build Tools.
   - WebView2 Runtime (مثبّت افتراضياً على Windows 10/11).
4. على **Linux**: مكتبات `webkit2gtk-4.1` و`gtk+-3.0` و`libayatana-appindicator3` (لأيقونة شريط المهام).

### 🚀 التشغيل محلياً (Development)
```bash
npm install
npm run tauri dev
```
> عند التشغيل، يبدأ التطبيق مباشرة في شريط المهام (System Tray). اضغط على أيقونة العين لفتح نافذة الإعدادات.

للتحكم في منفذ التطوير (مثلاً `22223`):
```bash
npm run tauri dev -- --config '{"build":{"devUrl":"http://localhost:22223","beforeDevCommand":"npm run dev -- --port 22223 --strictPort"}}'
```

### 📦 التجميع النهائي (Production Build)
```bash
npm run tauri build
```
سيتم إنتاج ملف التثبيت (`.msi` / `.exe` على Windows) داخل: `src-tauri/target/release/bundle/`.

### 🤖 البناء التلقائي عبر GitHub Actions
يحتوي المستودع على سير العمل `.github/workflows/build.yml` لبناء المثبتات لجميع المنصات (Windows / Linux / macOS):
- **يدوياً:** من تبويب **Actions** → **Build Desktop App** → **Run workflow**، ثم حمّل الملفات من قسم **Artifacts**.
- **عند الإصدار:** ادفع وسم إصدار (مثال `git tag v1.0.1 && git push origin v1.0.1`) ليتم بناء المثبتات وإنشاء **Draft Release** تلقائياً.
- **عبر GitHub CLI:**
```bash
gh workflow run build.yml
gh run watch
```

### 🗂️ هيكل المشروع
- `src-tauri/src/timer.rs` — محرك المؤقتات الخلفي.
- `src-tauri/src/overlay.rs` — إنشاء وتدمير نوافذ الـ Overlay لجميع الشاشات المتصلة.
- `src-tauri/src/tray.rs` — أيقونة وقائمة شريط المهام.
- `src-tauri/src/smart_pause.rs` — كشف وضع ملء الشاشة (Windows Win32 API).
- `src-tauri/src/state.rs` — حالة التطبيق وحفظ الإعدادات محلياً بصيغة JSON.
- `public/exercises.json` و `src-tauri/src/exercises.json` — قائمة التمارين المدمجة (6 تمارين).
- `src/components/OverlayView.tsx` — واجهة شاشة التغطية الضبابية.
- `src/components/SettingsView.tsx` — نافذة الإعدادات الزجاجية مع الفوتر.
- `src/index.css` — أنماط الزجاج (Glassmorphism) والخلفية المتحركة.
- `docs/screenshots/` — لقطات الشاشة المستخدمة في README.

### 📜 الترخيص · License
حقوق النشر © 2026 GetWibix. جميع الحقوق محفوظة.

هذا المشروع مرخّص بموجب **PolyForm Noncommercial License 1.0.0** — النص الكامل في ملف [LICENSE](LICENSE).

- ✅ **مسموح:** استخدام التطبيق وتعديله ومشاركته من قبل العامة لأي غرض غير تجاري (شخصي، تعليمي، خيري، أو بحثي).
- ❌ **ممنوع:** أي استخدام تجاري، بما في ذلك بيع التطبيق أو الكود أو إدراجه ضمن منتج أو خدمة مدفوعة.
- 📌 عند إعادة التوزيع يجب الإبقاء على إشعار حقوق النشر واسم الترخيص.
- ⚠️ ملاحظة: هذا ترخيص «متاح المصدر» (Source-Available) وليس ترخيصاً مفتوح المصدر بالمعنى الرسمي (OSI).

---

## 🇬🇧 English

### Overview
A lightweight desktop app that lives in the **System Tray**, built with **Tauri v2** (Rust + React + TypeScript + Tailwind CSS). Every 20 minutes (or your custom interval) it covers all connected monitors with a dark blurred overlay showing a simple eye-rest exercise — with full Arabic (RTL) support and a modern glassmorphism UI.

### ✨ Features
- 🧠 **Background timer engine (Rust / Tokio):** unaffected by webview throttling.
- ⏱️ **Short & long breaks:** short break every 20 min (20 s), long break every 60 min (2 min) — fully customizable.
- 🖥️ **Multi-monitor blur overlay:** uses `available_monitors()` to create frameless, always-on-top transparent windows at each monitor's exact bounds with `blur`.
- 🧹 **Zero memory leaks:** overlay windows are fully destroyed (`window.destroy()`) when a break ends.
- 📌 **System tray:** live countdown, take a break now, pause for one hour / resume, settings, and quit.
- 🤫 **Smart Pause:** detects fullscreen apps on Windows via `SHQueryUserNotificationState`.
- ⚙️ **Full settings:** work/break durations, strict mode (hides skip), snooze button (5 min), gentle non-musical alert tone (Web Audio API), launch at startup, and language switch (Arabic RTL / English LTR).
- 💎 **Modern glassmorphism UI:** animated aurora backdrop, frosted translucent cards, soft glows, and gradient buttons.
- 🔗 **Developer credit:** footer showing the version and a **WAXBIX.COM** button that opens your default browser via `tauri-plugin-opener`.

### 📋 Requirements
1. **Node.js** (v18 or newer).
2. **Rust & Cargo** (via [rustup.rs](https://rustup.rs)).
3. On **Windows**:
   - Microsoft Visual Studio C++ Build Tools.
   - WebView2 Runtime (preinstalled on Windows 10/11).
4. On **Linux**: `webkit2gtk-4.1`, `gtk+-3.0`, and `libayatana-appindicator3` (for the tray icon).

### 🚀 Development
```bash
npm install
npm run tauri dev
```
> On launch the app starts directly in the system tray. Click the eye icon to open the settings window.

To run the dev server on a custom port (e.g. `22223`):
```bash
npm run tauri dev -- --config '{"build":{"devUrl":"http://localhost:22223","beforeDevCommand":"npm run dev -- --port 22223 --strictPort"}}'
```

### 📦 Production Build
```bash
npm run tauri build
```
Installers (`.msi` / `.exe` on Windows) are generated under `src-tauri/target/release/bundle/`.

### 🤖 Automated Build via GitHub Actions
The repository includes `.github/workflows/build.yml` to build installers for all platforms (Windows / Linux / macOS):
- **Manually:** go to the **Actions** tab → **Build Desktop App** → **Run workflow**, then download the files from **Artifacts**.
- **On release:** push a version tag (e.g. `git tag v1.0.1 && git push origin v1.0.1`) to build installers and automatically create a **Draft Release**.
- **Via GitHub CLI:**
```bash
gh workflow run build.yml
gh run watch
```

### 🗂️ Project Structure
- `src-tauri/src/timer.rs` — background timer engine.
- `src-tauri/src/overlay.rs` — creates/destroys overlay windows on every connected monitor.
- `src-tauri/src/tray.rs` — system tray icon and menu.
- `src-tauri/src/smart_pause.rs` — fullscreen detection (Windows Win32 API).
- `src-tauri/src/state.rs` — app state and JSON settings persistence.
- `public/exercises.json` & `src-tauri/src/exercises.json` — bundled exercise list (6 exercises).
- `src/components/OverlayView.tsx` — blurred break overlay UI.
- `src/components/SettingsView.tsx` — glass settings window with footer.
- `src/index.css` — glassmorphism styles and animated backdrop.
- `docs/screenshots/` — screenshots used in this README.

### 📜 License
Copyright © 2026 GetWibix. All rights reserved.

Licensed under the **PolyForm Noncommercial License 1.0.0** — see the full text in [LICENSE](LICENSE).

- ✅ **Allowed:** anyone may use, modify, and share the app for noncommercial purposes (personal, educational, charitable, or research).
- ❌ **Prohibited:** any commercial use, including selling the app or its code, or including it in a paid product or service.
- 📌 Redistributions must keep the copyright notice and license name.
- ⚠️ Note: this is a **source-available** license, not an OSI-approved open-source license.

---

<div align="center">

### 👨‍💻 Developer · المطور

Made with ❤️ by **[WAXBIX.COM](https://waxbix.com)**

[![Website](https://img.shields.io/badge/WAXBIX.COM-000000?style=for-the-badge&logo=googlechrome&logoColor=38bdf8)](https://waxbix.com)
![Version](https://img.shields.io/badge/v1.0.0-38bdf8?style=for-the-badge)

</div>
