import React, { useEffect, useMemo, useRef, useState } from "react";
import { invoke } from "@tauri-apps/api/core";
import { listen } from "@tauri-apps/api/event";
import { Clock, SkipForward } from "lucide-react";
import { AppSettings, BreakTickPayload, BreakType, Exercise } from "../types";
import { formatCountdown, getText } from "../i18n";
import { ExerciseIcon } from "./ExerciseIcon";
import { useNotificationTone } from "../hooks/useSound";

export const OverlayView: React.FC = () => {
  const params = useMemo(() => new URLSearchParams(window.location.search), []);
  const isPrimary = params.get("primary") !== "false";
  const breakType = (params.get("type") as BreakType) || "short";
  const exerciseId = params.get("exerciseId") || "ex-20-20-20";
  const initialDuration = Math.max(5, Number(params.get("duration") || 20));

  const [settings, setSettings] = useState<AppSettings | null>(null);
  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [remaining, setRemaining] = useState<number>(initialDuration);
  const [total, setTotal] = useState<number>(initialDuration);
  const playedEndRef = useRef(false);
  const { playTone } = useNotificationTone();

  useEffect(() => {
    invoke<AppSettings>("get_settings").then((s) => {
      setSettings(s);
      document.documentElement.dir = s.language === "ar" ? "rtl" : "ltr";
      document.documentElement.lang = s.language;
      if (isPrimary && s.sound_enabled) {
        playTone("start");
      }
    }).catch(() => {});

    fetch("/exercises.json")
      .then((res) => res.json())
      .then((data: Exercise[]) => setExercises(data))
      .catch(() => {});
  }, [isPrimary, playTone]);

  useEffect(() => {
    let unlisten: (() => void) | undefined;
    listen<BreakTickPayload>("break-tick", (event) => {
      setRemaining(event.payload.remaining_seconds);
      setTotal(event.payload.total_seconds);
      if (
        event.payload.remaining_seconds <= 1 &&
        !playedEndRef.current &&
        isPrimary &&
        settings?.sound_enabled
      ) {
        playedEndRef.current = true;
        playTone("end");
      }
    }).then((fn) => {
      unlisten = fn;
    });
    return () => {
      if (unlisten) unlisten();
    };
  }, [isPrimary, playTone, settings?.sound_enabled]);

  const lang = settings?.language ?? "ar";
  const t = getText(lang);

  const exercise = useMemo(() => {
    return exercises.find((e) => e.id === exerciseId) ?? exercises.find((e) => e.type === breakType);
  }, [exercises, exerciseId, breakType]);

  const showCard = isPrimary || Boolean(settings?.show_card_all_monitors);

  const progress = total > 0 ? Math.max(0, Math.min(1, remaining / total)) : 0;
  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - progress);

  const handleSkip = async () => {
    await invoke("skip_break");
  };

  const handleSnooze = async () => {
    await invoke("snooze_break");
  };

  return (
    <div className="overlay-backdrop w-screen h-screen flex items-center justify-center p-6 select-none">
      {showCard && (
        <div className="w-full max-w-md rounded-3xl bg-zinc-950/90 border border-zinc-800/80 shadow-2xl p-8 flex flex-col items-center text-center gap-5">
          <span className="px-3.5 py-1 rounded-full text-xs font-medium bg-sky-500/15 text-sky-300 border border-sky-400/20">
            {breakType === "long" ? t.longBreakBadge : t.shortBreakBadge}
          </span>

          <ExerciseIcon exerciseId={exerciseId} />

          <div className="space-y-2">
            <h1 className="text-2xl font-bold text-zinc-50 tracking-tight">
              {exercise ? (lang === "ar" ? exercise.title : exercise.title_en) : t.appName}
            </h1>
            <p className="text-sm leading-relaxed text-zinc-300 max-w-sm">
              {exercise ? (lang === "ar" ? exercise.instruction : exercise.instruction_en) : ""}
            </p>
          </div>

          <div className="relative w-36 h-36 flex items-center justify-center my-1">
            <svg className="w-full h-full -rotate-90" viewBox="0 0 128 128">
              <circle
                cx="64"
                cy="64"
                r={radius}
                fill="none"
                stroke="#27272a"
                strokeWidth="7"
              />
              <circle
                cx="64"
                cy="64"
                r={radius}
                fill="none"
                stroke="#38bdf8"
                strokeWidth="7"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={dashOffset}
                className="transition-all duration-700 ease-linear"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-3xl font-semibold tabular-nums text-zinc-50">
                {formatCountdown(remaining)}
              </span>
            </div>
          </div>

          <div className="flex items-center justify-center gap-3 w-full pt-1">
            {settings?.allow_snooze !== false && (
              <button
                onClick={handleSnooze}
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-700/70 text-zinc-200 text-sm font-medium transition-colors"
              >
                <Clock className="w-4 h-4 text-zinc-400" />
                <span>{t.snoozeBtn}</span>
              </button>
            )}
            {!settings?.strict_mode && (
              <button
                onClick={handleSkip}
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-zinc-900/60 hover:bg-zinc-800 border border-zinc-800 text-zinc-300 text-sm font-medium transition-colors"
              >
                <SkipForward className="w-4 h-4 text-zinc-400" />
                <span>{t.skipBtn}</span>
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
