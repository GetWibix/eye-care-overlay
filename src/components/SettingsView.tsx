import React, { useEffect, useState } from "react";
import { invoke } from "@tauri-apps/api/core";
import { listen } from "@tauri-apps/api/event";
import { enable, disable, isEnabled } from "@tauri-apps/plugin-autostart";
import { Eye, Pause, Play, Save, ShieldCheck, CheckCircle2 } from "lucide-react";
import { AppSettings, Language, TimerSnapshot } from "../types";
import { formatCountdown, getText } from "../i18n";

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
  <label className="flex items-start justify-between gap-4 py-3 cursor-pointer">
    <div className="space-y-0.5">
      <div className="text-sm font-medium text-zinc-100">{label}</div>
      {hint && <div className="text-xs text-zinc-400">{hint}</div>}
    </div>
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={`relative shrink-0 mt-0.5 inline-flex h-6 w-11 items-center rounded-full transition-colors ${
        checked ? "bg-sky-500" : "bg-zinc-700"
      }`}
    >
      <span
        className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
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

  return (
    <div className="min-h-screen bg-obsidian text-zinc-100 p-6 overflow-y-auto h-screen">
      <div className="max-w-2xl mx-auto space-y-6 pb-8">
        {/* Header */}
        <header className="flex items-center justify-between gap-4 border-b border-zinc-800/80 pb-5">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-sky-500/15 border border-sky-400/25 flex items-center justify-center">
              <Eye className="w-6 h-6 text-sky-400" />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight text-zinc-50">{t.appName}</h1>
              <p className="text-xs text-zinc-400">{t.settingsSubtitle}</p>
            </div>
          </div>

          <div className="flex items-center gap-2 bg-zinc-900 border border-zinc-800 rounded-xl p-1">
            {(["ar", "en"] as Language[]).map((lang) => (
              <button
                key={lang}
                onClick={() => updateField("language", lang)}
                className={`px-3 py-1 rounded-lg text-xs font-medium transition-colors ${
                  settings.language === lang
                    ? "bg-sky-500 text-zinc-950"
                    : "text-zinc-400 hover:text-zinc-200"
                }`}
              >
                {lang === "ar" ? "العربية" : "English"}
              </button>
            ))}
          </div>
        </header>

        {/* Status Card */}
        <section className="rounded-2xl bg-surface border border-zinc-800/80 p-5 flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="text-xs text-zinc-400 flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-sky-400" />
              <span>
                {timer.is_paused
                  ? t.pausedLabel
                  : timer.smart_paused
                  ? t.smartPausedLabel
                  : t.remainingLabel}
              </span>
            </div>
            <div className="text-3xl font-bold tabular-nums text-zinc-50">
              {formatCountdown(timer.seconds_until_break)}
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              onClick={handleTogglePause}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-700/70 text-sm text-zinc-200 transition-colors"
            >
              {timer.is_paused ? <Play className="w-4 h-4 text-emerald-400" /> : <Pause className="w-4 h-4 text-amber-400" />}
              <span>{timer.is_paused ? t.resume : t.pauseHour}</span>
            </button>
            <button
              onClick={handleBreakNow}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-sky-500 hover:bg-sky-400 text-zinc-950 text-sm font-semibold transition-colors"
            >
              <Eye className="w-4 h-4" />
              <span>{t.takeBreakNow}</span>
            </button>
          </div>
        </section>

        {/* Intervals */}
        <section className="rounded-2xl bg-surface border border-zinc-800/80 p-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <label className="space-y-1.5">
            <span className="text-xs font-medium text-zinc-300">{t.workInterval}</span>
            <input
              type="number"
              min={1}
              max={180}
              value={settings.work_interval_minutes}
              onChange={(e) => updateField("work_interval_minutes", Math.max(1, Number(e.target.value)))}
              className="w-full rounded-xl bg-zinc-950 border border-zinc-800 px-3.5 py-2 text-sm text-zinc-100 focus:outline-none focus:border-sky-500 tabular-nums"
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
              className="w-full rounded-xl bg-zinc-950 border border-zinc-800 px-3.5 py-2 text-sm text-zinc-100 focus:outline-none focus:border-sky-500 tabular-nums"
            />
          </label>

          <label className="space-y-1.5">
            <span className="text-xs font-medium text-zinc-300">{t.longInterval}</span>
            <input
              type="number"
              min={10}
              max={240}
              value={settings.long_break_interval_minutes}
              onChange={(e) => updateField("long_break_interval_minutes", Math.max(10, Number(e.target.value)))}
              className="w-full rounded-xl bg-zinc-950 border border-zinc-800 px-3.5 py-2 text-sm text-zinc-100 focus:outline-none focus:border-sky-500 tabular-nums"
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
              className="w-full rounded-xl bg-zinc-950 border border-zinc-800 px-3.5 py-2 text-sm text-zinc-100 focus:outline-none focus:border-sky-500 tabular-nums"
            />
          </label>
        </section>

        {/* Toggles */}
        <section className="rounded-2xl bg-surface border border-zinc-800/80 px-5 divide-y divide-zinc-800/70">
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

        {/* Footer */}
        <footer className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs text-zinc-500">{t.closeToTrayHint}</p>
          <div className="flex items-center gap-3">
            {savedNotice && (
              <span className="inline-flex items-center gap-1.5 text-xs text-emerald-400">
                <CheckCircle2 className="w-4 h-4" />
                {t.saved}
              </span>
            )}
            <button
              onClick={handleSave}
              disabled={saving}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-sky-500 hover:bg-sky-400 disabled:opacity-60 text-zinc-950 text-sm font-semibold transition-colors"
            >
              <Save className="w-4 h-4" />
              <span>{saving ? t.saving : t.saveBtn}</span>
            </button>
          </div>
        </footer>
      </div>
    </div>
  );
};
