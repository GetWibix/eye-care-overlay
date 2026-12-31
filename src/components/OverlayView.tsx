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
        <div className="relative w-full max-w-md overflow-hidden rounded-[2rem] border border-white/15 bg-white/[0.07] p-8 shadow-[0_24px_80px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.18)] backdrop-blur-2xl backdrop-saturate-150">
          {/* Glass glow accents */}
          <div className="pointer-events-none absolute -top-24 left-1/2 h-52 w-80 -translate-x-1/2 rounded-full bg-sky-400/25 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -right-16 h-52 w-52 rounded-full bg-indigo-500/25 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-28 -left-16 h-48 w-48 rounded-full bg-cyan-400/15 blur-3xl" />
          <div className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent" />

          <div className="relative flex flex-col items-center gap-5 text-center">
            <span className="rounded-full border border-sky-300/25 bg-sky-400/10 px-3.5 py-1 text-xs font-medium text-sky-200 shadow-[inset_0_1px_0_rgba(255,255,255,0.18)] backdrop-blur-xl">
              {breakType === "long" ? t.longBreakBadge : t.shortBreakBadge}
            </span>

            <ExerciseIcon exerciseId={exerciseId} />

            <div className="space-y-2">
              <h1 className="text-2xl font-bold tracking-tight text-white drop-shadow-sm">
                {exercise ? (lang === "ar" ? exercise.title : exercise.title_en) : t.appName}
              </h1>
              <p className="mx-auto max-w-sm text-sm leading-relaxed text-zinc-200/90">
                {exercise ? (lang === "ar" ? exercise.instruction : exercise.instruction_en) : ""}
              </p>
            </div>

            <div className="relative my-1 flex h-36 w-36 items-center justify-center rounded-full bg-white/[0.04] shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-xl">
              <svg className="h-full w-full -rotate-90" viewBox="0 0 128 128">
                <circle
                  cx="64"
                  cy="64"
                  r={radius}
                  fill="none"
                  stroke="rgba(255,255,255,0.12)"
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
                  style={{ filter: "drop-shadow(0 0 6px rgba(56,189,248,0.65))" }}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-3xl font-semibold tabular-nums text-white drop-shadow-sm">
                  {formatCountdown(remaining)}
                </span>
              </div>
            </div>

            <div className="flex w-full items-center justify-center gap-3 pt-1">
              {settings?.allow_snooze !== false && (
                <button
                  onClick={handleSnooze}
                  className="glass-button inline-flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium text-zinc-100"
                >
                  <Clock className="h-4 w-4 text-zinc-300" />
                  <span>{t.snoozeBtn}</span>
                </button>
              )}
              {!settings?.strict_mode && (
                <button
                  onClick={handleSkip}
                  className="glass-button inline-flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium text-zinc-200"
                >
                  <SkipForward className="h-4 w-4 text-zinc-300" />
                  <span>{t.skipBtn}</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
