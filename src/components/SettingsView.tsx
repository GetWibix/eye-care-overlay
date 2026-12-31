import React, { useEffect, useState } from "react";
import { invoke } from "@tauri-apps/api/core";
import { listen } from "@tauri-apps/api/event";
import { enable, disable, isEnabled } from "@tauri-apps/plugin-autostart";
import { openUrl } from "@tauri-apps/plugin-opener";
import { Eye, Pause, Play, Save, ShieldCheck, CheckCircle2 } from "lucide-react";
import { AppSettings, Language, TimerSnapshot } from "../types";
import { formatCountdown, getText } from "../i18n";
import { version } from "../../package.json";
import { UpdateCard } from "./UpdateCard";

const DEFAULT_SETTINGS: AppSettings = {
  work_interval_minutes: 20,
  short_break_seconds: 20,
  long_break_interval_minutes: 60,
  long_break_seconds: 120,
  strict_mode: false,
  allow_snooze: true,
  sound_enabled: true,
  smart_pause: true,
  autostart: false,
  show_card_all_monitors: false,
  language: "ar",
};

interface ToggleRowProps {
  label: string;
  hint?: string;
  checked: boolean;
  onChange: (val: boolean) => void;
}

const ToggleRow: React.FC<ToggleRowProps> = ({ label, hint, checked, onChange }) => (
  <label className="flex items-start justify-between gap-4 py-[0.9rem] cursor-pointer">
    <div className="space-y-0.5">
      <div className="text-sm font-medium text-zinc-100">{label}</div>
      {hint && <div className="text-xs leading-relaxed text-zinc-400">{hint}</div>}
    </div>
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={`relative shrink-0 mt-0.5 inline-flex h-6 w-11 items-center rounded-full border transition-all duration-300 ${
        checked
          ? "border-sky-300/50 bg-gradient-to-r from-sky-400 to-cyan-300 shadow-[0_0_18px_rgba(56,189,248,0.45)]"
          : "border-white/10 bg-white/10"
      }`}
    >
      <span
        className={`inline-block h-4 w-4 transform rounded-full bg-white shadow-[0_2px_6px_rgba(0,0,0,0.4)] transition-transform duration-300 ${
          checked
            ? document.documentElement.dir === "rtl"
              ? "-translate-x-6"
              : "translate-x-6"
            : document.documentElement.dir === "rtl"
            ? "-translate-x-1"
            : "translate-x-1"
        }`}
      />
    </button>
  </label>
);

export const SettingsView: React.FC = () => {
  const [settings, setSettings] = useState<AppSettings>(DEFAULT_SETTINGS);
  const [timer, setTimer] = useState<TimerSnapshot>({
    seconds_until_break: 1200,
    is_paused: false,
    smart_paused: false,
    in_break: false,
    current_break_type: "short",
    next_is_long: false,
  });
  const [saving, setSaving] = useState(false);
  const [savedNotice, setSavedNotice] = useState(false);

  const applyDir = (lang: Language) => {
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = lang;
  };

  useEffect(() => {
    invoke<AppSettings>("get_settings")
      .then(async (s) => {
        try {
          const auto = await isEnabled();
          s.autostart = auto;
        } catch {
          // Ignore in browser preview
        }
        setSettings(s);
        applyDir(s.language);
      })
      .catch(() => {});

    invoke<TimerSnapshot>("get_timer_status")
      .then(setTimer)
      .catch(() => {});

    let unlisten: (() => void) | undefined;
    listen<TimerSnapshot>("timer-tick", (event) => {
      setTimer(event.payload);
    }).then((fn) => {
      unlisten = fn;
    });

    return () => {
      if (unlisten) unlisten();
    };
  }, []);

  const t = getText(settings.language);

  const updateField = <K extends keyof AppSettings>(key: K, value: AppSettings[K]) => {
    setSettings((prev) => {
      const next = { ...prev, [key]: value };
      if (key === "language") {
        applyDir(value as Language);
      }
      return next;
    });
    setSavedNotice(false);
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      if (settings.autostart) {
        await enable().catch(() => {});
      } else {
        await disable().catch(() => {});
      }
      await invoke("save_settings", { newSettings: settings });
      setSavedNotice(true);
      setTimeout(() => setSavedNotice(false), 2500);
    } finally {
      setSaving(false);
    }
  };

  const handleBreakNow = () => invoke("trigger_break_now");
  const handleTogglePause = () =>
    timer.is_paused ? invoke("resume_timer") : invoke("pause_one_hour");

  const handleOpenDeveloper = async () => {
    try {
      await openUrl("https://waxbix.com");
    } catch {
      // Browser preview fallback
      window.open("https://waxbix.com", "_blank", "noopener,noreferrer");
    }
  };

  return (
    <div className="glass-scroll relative h-screen overflow-y-auto text-zinc-100">
      {/* Aurora glass backdrop */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden bg-[#070b14]">
        <div className="animate-aurora absolute -left-28 -top-36 h-[26rem] w-[26rem] rounded-full bg-sky-500/30 blur-[120px]" />
        <div className="animate-aurora absolute -right-28 top-1/4 h-[30rem] w-[30rem] rounded-full bg-indigo-500/25 blur-[130px] [animation-delay:-5s]" />
        <div className="animate-aurora absolute -bottom-36 left-1/4 h-[26rem] w-[26rem] rounded-full bg-fuchsia-500/20 blur-[130px] [animation-delay:-9s]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.08),transparent_55%)]" />
        <div className="absolute inset-0 opacity-[0.035] [background-image:linear-gradient(rgba(255,255,255,0.8)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.8)_1px,transparent_1px)] [background-size:52px_52px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-2xl space-y-5 px-6 py-7 pb-10">
        {/* Header */}
        <header className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/15 bg-gradient-to-br from-sky-400/30 to-indigo-500/20 shadow-[0_8px_28px_rgba(56,189,248,0.28)] backdrop-blur-xl">
              <Eye className="h-6 w-6 text-sky-200" />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight text-white drop-shadow-sm">{t.appName}</h1>
              <p className="text-xs text-zinc-400">{t.settingsSubtitle}</p>
            </div>
          </div>

          <div className="glass-panel flex items-center gap-1 rounded-2xl p-1">
            {(["ar", "en"] as Language[]).map((lang) => (
              <button
                key={lang}
                onClick={() => updateField("language", lang)}
                className={`rounded-xl px-3 py-1.5 text-xs font-medium transition-all duration-200 ${
                  settings.language === lang
                    ? "bg-gradient-to-r from-sky-400 to-cyan-300 text-slate-950 shadow-[0_4px_16px_rgba(56,189,248,0.4)]"
                    : "text-zinc-300 hover:bg-white/10 hover:text-white"
                }`}
              >
                {lang === "ar" ? "العربية" : "English"}
              </button>
            ))}
          </div>
        </header>

        {/* Status Card */}
        <section className="glass-panel relative flex flex-wrap items-center justify-between gap-5 overflow-hidden rounded-3xl p-5 sm:p-6">
          <div className="pointer-events-none absolute -right-10 -top-16 h-44 w-44 rounded-full bg-sky-400/20 blur-3xl" />
          <div className="relative space-y-1.5">
            <div className="flex items-center gap-1.5 text-xs text-zinc-300">
              <ShieldCheck className="h-3.5 w-3.5 text-sky-300" />
              <span>
                {timer.is_paused
                  ? t.pausedLabel
                  : timer.smart_paused
                  ? t.smartPausedLabel
                  : t.remainingLabel}
              </span>
            </div>
            <div className="text-4xl font-bold tabular-nums tracking-tight text-white">
              {formatCountdown(timer.seconds_until_break)}
            </div>
          </div>

          <div className="relative flex flex-wrap items-center gap-2.5">
            <button
              onClick={handleTogglePause}
              className="glass-button inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm text-zinc-100"
            >
              {timer.is_paused ? (
                <Play className="h-4 w-4 text-emerald-300" />
              ) : (
                <Pause className="h-4 w-4 text-amber-300" />
              )}
              <span>{timer.is_paused ? t.resume : t.pauseHour}</span>
            </button>
            <button
              onClick={handleBreakNow}
              className="glass-button-primary inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-950"
            >
              <Eye className="h-4 w-4" />
              <span>{t.takeBreakNow}</span>
            </button>
          </div>
        </section>

        {/* Intervals */}
        <section className="glass-panel grid grid-cols-1 gap-4 rounded-3xl p-5 sm:grid-cols-2 sm:p-6">
          <label className="space-y-1.5">
            <span className="text-xs font-medium text-zinc-300">{t.workInterval}</span>
            <input
              type="number"
              min={1}
              max={180}
              value={settings.work_interval_minutes}
              onChange={(e) => updateField("work_interval_minutes", Math.max(1, Number(e.target.value)))}
              className="glass-input w-full rounded-xl px-3.5 py-2.5 text-sm tabular-nums text-zinc-100"
            />
          </label>

          <label className="space-y-1.5">
            <span className="text-xs font-medium text-zinc-300">{t.shortDuration}</span>
            <input
              type="number"
              min={5}
              max={300}
              value={settings.short_break_seconds}
              onChange={(e) => updateField("short_break_seconds", Math.max(5, Number(e.target.value)))}
              className="glass-input w-full rounded-xl px-3.5 py-2.5 text-sm tabular-nums text-zinc-100"
            />
          </label>

          <label className="space-y-1.5">
            <span className="text-xs font-medium text-zinc-300">{t.longInterval}</span>
            <input
              type="number"
              min={10}
              max={240}
              value={settings.long_break_interval_minutes}
              onChange={(e) =>
                updateField("long_break_interval_minutes", Math.max(10, Number(e.target.value)))
              }
              className="glass-input w-full rounded-xl px-3.5 py-2.5 text-sm tabular-nums text-zinc-100"
            />
          </label>

          <label className="space-y-1.5">
            <span className="text-xs font-medium text-zinc-300">{t.longDuration}</span>
            <input
              type="number"
              min={30}
              max={600}
              value={settings.long_break_seconds}
              onChange={(e) => updateField("long_break_seconds", Math.max(30, Number(e.target.value)))}
              className="glass-input w-full rounded-xl px-3.5 py-2.5 text-sm tabular-nums text-zinc-100"
            />
          </label>
        </section>

        {/* Toggles */}
        <section className="glass-panel divide-y divide-white/[0.07] rounded-3xl px-5 sm:px-6">
          <ToggleRow
            label={t.strictMode}
            hint={t.strictModeHint}
            checked={settings.strict_mode}
            onChange={(v) => updateField("strict_mode", v)}
          />
          <ToggleRow
            label={t.allowSnooze}
            checked={settings.allow_snooze}
            onChange={(v) => updateField("allow_snooze", v)}
          />
          <ToggleRow
            label={t.soundEnabled}
            hint={t.soundEnabledHint}
            checked={settings.sound_enabled}
            onChange={(v) => updateField("sound_enabled", v)}
          />
          <ToggleRow
            label={t.smartPause}
            hint={t.smartPauseHint}
            checked={settings.smart_pause}
            onChange={(v) => updateField("smart_pause", v)}
          />
          <ToggleRow
            label={t.showAllMonitors}
            hint={t.showAllMonitorsHint}
            checked={settings.show_card_all_monitors}
            onChange={(v) => updateField("show_card_all_monitors", v)}
          />
          <ToggleRow
            label={t.autostart}
            checked={settings.autostart}
            onChange={(v) => updateField("autostart", v)}
          />
        </section>

        <UpdateCard language={settings.language} />
        {/* Footer actions */}
        <footer className="space-y-4 pt-1">
          <div className="glass-panel flex flex-wrap items-center justify-between gap-3 rounded-2xl px-5 py-4">
            <p className="max-w-xs text-xs leading-relaxed text-zinc-400">{t.closeToTrayHint}</p>
            <div className="flex items-center gap-3">
              {savedNotice && (
                <span className="inline-flex items-center gap-1.5 text-xs text-emerald-300">
                  <CheckCircle2 className="h-4 w-4" />
                  {t.saved}
                </span>
              )}
              <button
                onClick={handleSave}
                disabled={saving}
                className="glass-button-primary inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-slate-950"
              >
                <Save className="h-4 w-4" />
                <span>{saving ? t.saving : t.saveBtn}</span>
              </button>
            </div>
          </div>

          {/* Credits bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 px-1 text-[11px] text-zinc-500">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.85)]" />
              {settings.language === "ar" ? "الإصدار" : "Version"} v{version}
            </span>
            <span>
              {settings.language === "ar" ? "المطور" : "Developed by"}{" "}
              <button
                type="button"
                onClick={handleOpenDeveloper}
                className="inline-flex items-center gap-1 font-semibold tracking-wide text-zinc-300 underline decoration-white/20 underline-offset-4 transition-colors hover:text-sky-300 hover:decoration-sky-300/60"
              >
                WAXBIX.COM
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-3 w-3"
                  aria-hidden="true"
                >
                  <path d="M7 17 17 7" />
                  <path d="M7 7h10v10" />
                </svg>
              </button>
            </span>
          </div>
        </footer>
      </div>
    </div>
  );
};
