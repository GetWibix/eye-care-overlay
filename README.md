# تطبيق استراحة العين الذكي (Eye Care Overlay App)

تطبيق سطح مكتب خفيف يعمل في الخلفية (System Tray) مبني بتقنية **Tauri v2** (Rust + React + TypeScript + Tailwind CSS). يغطي جميع الشاشات المتصلة بطبقة ضبابية داكنة كل 20 دقيقة (أو حسب إعداداتك) لعرض تمرين بسيط لإراحة العين مع دعم كامل للغة العربية (RTL) والوضع الداكن (Dark Mode).

## المميزات المنفّذة
- **محرك مؤقتات في الخلفية (Rust / Tokio):** لا يتأثر بتقليل أولوية واجهة الويب.
- **الاستراحة القصيرة والطويلة:** استراحة قصيرة كل 20 دقيقة (20 ثانية) واستراحة طويلة كل 60 دقيقة (دقيقتين).
- **تغطية جميع الشاشات (Multi-Monitor Blur Overlay):** يستخدم `available_monitors()` لإنشاء نافذة شفافة بدون إطار وفوق الجميع (`always_on_top`) بالإحداثيات الدقيقة لكل شاشة متصلة، مع ضبابية `blur(18px)`.
- **تنظيف الذاكرة (Zero Memory Leaks):** تدمير كامل لنوافذ الـ Overlay (`window.destroy()`) فور انتهاء كل استراحة.
- **أيقونة شريط المهام (System Tray):** عد تنازلي مباشر، بدء استراحة فورية، إيقاف مؤقت لمدة ساعة / استئناف، الإعدادات، وإغلاق التطبيق.
- **وضع لا تزعجني الذكي (Smart Pause):** كشف التطبيقات التي تعمل بوضع ملء الشاشة على Windows عبر `SHQueryUserNotificationState`.
- **إعدادات متكاملة (Settings Window):** مدة العمل والاستراحة، الوضع الصارم (إخفاء التخطي)، زر التأجيل (5 دقائق)، نغمة تنبيه خفيفة غير موسيقية (Web Audio API)، التشغيل التلقائي مع النظام، وتبديل اللغة (العربية RTL / الإنجليزية LTR).

## المتطلبات الأساسية للتشغيل
1. **Node.js** (الإصدار 18 أو أحدث).
2. **Rust & Cargo** (`rustup` من [rustup.rs](https://rustup.rs)).
3. على **Windows**:
   - Microsoft Visual Studio C++ Build Tools.
   - WebView2 Runtime (مثبّت افتراضياً على Windows 10/11).

## تشغيل المشروع محلياً (Development)
```bash
npm install
npm run tauri dev
```
> عند التشغيل، يبدأ التطبيق مباشرة في شريط المهام (System Tray). اضغط بالزر الأيسر على أيقونة العين (أو بالزر الأيمن ثم **الإعدادات**) لفتح نافذة الإعدادات.

## تجميع النسخة النهائية (Production Build)
```bash
npm run tauri build
```
سيتم إنتاج ملف التثبيت (`.msi` / `.exe` على Windows) داخل:
`src-tauri/target/release/bundle/`

## هيكل المشروع
- `src-tauri/src/timer.rs` — محرك المؤقتات الخلفي.
- `src-tauri/src/overlay.rs` — إنشاء وتدمير نوافذ الـ Overlay لجميع الشاشات المتصلة.
- `src-tauri/src/tray.rs` — أيقونة وقائمة شريط المهام.
- `src-tauri/src/smart_pause.rs` — كشف وضع ملء الشاشة (Windows Win32 API).
- `src-tauri/src/state.rs` — حالة التطبيق وحفظ الإعدادات محلياً بصيغة JSON.
- `public/exercises.json` و `src-tauri/src/exercises.json` — قائمة التمارين المدمجة (6 تمارين).
- `src/components/OverlayView.tsx` — واجهة شاشة التغطية الضبابية.
- `src/components/SettingsView.tsx` — نافذة الإعدادات بالوضع الداكن.
