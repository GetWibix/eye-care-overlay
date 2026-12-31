import { Language } from "./types";

export const translations = {
  ar: {
    appName: "استراحة العين الذكي",
    settingsSubtitle: "حماية هادئة لعينيك طوال اليوم في الخلفية",
    shortBreakBadge: "استراحة قصيرة",
    longBreakBadge: "استراحة طويلة",
    skipBtn: "تخطي",
    snoozeBtn: "تأجيل 5 دقائق",
    remainingLabel: "الاستراحة القادمة خلال",
    pausedLabel: "مؤقت الاستراحة متوقف مؤقتاً",
    smartPausedLabel: "متوقف تلقائياً (ملء الشاشة)",
    takeBreakNow: "ابدأ استراحة الآن",
    pauseHour: "إيقاف لمدة ساعة",
    resume: "استئناف",
    workInterval: "مدة العمل بين الاستراحات القصيرة (دقيقة)",
    shortDuration: "مدة الاستراحة القصيرة (ثانية)",
    longInterval: "مدة العمل للاستراحة الطويلة (دقيقة)",
    longDuration: "مدة الاستراحة الطويلة (ثانية)",
    strictMode: "الوضع الصارم (إخفاء زر التخطي)",
    strictModeHint: "يشجعك على إتمام الاستراحة بالكامل قبل العودة للعمل.",
    allowSnooze: "إظهار زر التأجيل (5 دقائق)",
    soundEnabled: "نغمة تنبيه خفيفة (غير موسيقية)",
    soundEnabledHint: "نبضة صوتية قصيرة جداً عند بدء وانتهاء الاستراحة.",
    smartPause: "وضع لا تزعجني الذكي (Smart Pause)",
    smartPauseHint: "إيقاف المؤقت تلقائياً عند تشغيل الألعاب أو الفيديو بملء الشاشة.",
    showAllMonitors: "إظهار بطاقة التمرين على جميع الشاشات",
    showAllMonitorsHint: "عند التعطيل، تظهر البطاقة في الشاشة الرئيسية والتضبيب في البقية.",
    autostart: "التشغيل التلقائي مع بدء النظام",
    language: "اللغة / Language",
    saved: "تم حفظ الإعدادات",
    saving: "جارٍ الحفظ...",
    saveBtn: "حفظ الإعدادات",
    closeToTrayHint: "إغلاق هذه النافذة يُبقي التطبيق يعمل في شريط المهام.",
    secondsUnit: "ث",
    minutesUnit: "د",
  },
  en: {
    appName: "Eye Care Overlay",
    settingsSubtitle: "Quiet, background protection for your eyes all day",
    shortBreakBadge: "Micro-Break",
    longBreakBadge: "Long Break",
    skipBtn: "Skip",
    snoozeBtn: "Snooze 5 min",
    remainingLabel: "Next break in",
    pausedLabel: "Timer is paused",
    smartPausedLabel: "Auto-paused (Fullscreen)",
    takeBreakNow: "Take a break now",
    pauseHour: "Pause for 1 hour",
    resume: "Resume",
    workInterval: "Work interval between micro-breaks (minutes)",
    shortDuration: "Micro-break duration (seconds)",
    longInterval: "Interval for long breaks (minutes)",
    longDuration: "Long break duration (seconds)",
    strictMode: "Strict Mode (hide Skip button)",
    strictModeHint: "Encourages completing each break before returning to work.",
    allowSnooze: "Show Snooze button (5 min)",
    soundEnabled: "Gentle notification tone (non-musical)",
    soundEnabledHint: "A very brief soft pulse at break start and end.",
    smartPause: "Smart Pause (Do Not Disturb)",
    smartPauseHint: "Automatically pauses the timer during fullscreen games or video.",
    showAllMonitors: "Show exercise card on all monitors",
    showAllMonitorsHint: "When off, the card appears on the primary monitor with blur on all.",
    autostart: "Launch at system startup",
    language: "Language / اللغة",
    saved: "Settings saved",
    saving: "Saving...",
    saveBtn: "Save Settings",
    closeToTrayHint: "Closing this window keeps the app running in the system tray.",
    secondsUnit: "s",
    minutesUnit: "m",
  },
} as const;

export function formatCountdown(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export function getText(lang: Language) {
  return translations[lang] ?? translations.ar;
}
