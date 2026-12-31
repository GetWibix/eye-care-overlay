import React from "react";

interface Props {
  exerciseId: string;
}

/** Calm, flicker-free vector visual tailored to each exercise. */
export const ExerciseIcon: React.FC<Props> = ({ exerciseId }) => {
  switch (exerciseId) {
    case "ex-conscious-blink":
      return (
        <div className="w-20 h-20 flex items-center justify-center rounded-2xl bg-sky-500/10 border border-sky-400/20">
          <svg viewBox="0 0 64 64" className="w-12 h-12 text-sky-400 animate-blink-calm" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M6 32c6-12 16-18 26-18s20 6 26 18c-6 12-16 18-26 18S12 44 6 32z" />
            <circle cx="32" cy="32" r="8" fill="currentColor" fillOpacity="0.25" />
            <circle cx="32" cy="32" r="3.5" fill="currentColor" />
          </svg>
        </div>
      );
    case "ex-figure-eight":
      return (
        <div className="w-20 h-20 flex items-center justify-center rounded-2xl bg-sky-500/10 border border-sky-400/20">
          <svg viewBox="0 0 80 48" className="w-14 h-10 text-sky-400" fill="none">
            <path
              id="fig8"
              d="M40 24 C30 8, 8 8, 8 24 C8 40, 30 40, 40 24 C50 8, 72 8, 72 24 C72 40, 50 40, 40 24"
              stroke="currentColor"
              strokeOpacity="0.4"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <circle r="4" fill="#38bdf8" className="animate-figure-eight" style={{ offsetPath: 'path("M40 24 C30 8, 8 8, 8 24 C8 40, 30 40, 40 24 C50 8, 72 8, 72 24 C72 40, 50 40, 40 24")' }} />
          </svg>
        </div>
      );
    case "ex-palming":
      return (
        <div className="w-20 h-20 flex items-center justify-center rounded-2xl bg-amber-500/10 border border-amber-400/20">
          <svg viewBox="0 0 64 64" className="w-12 h-12 text-amber-300 animate-gentle-pulse" fill="none" stroke="currentColor" strokeWidth="2.2">
            <circle cx="32" cy="32" r="18" strokeOpacity="0.35" />
            <circle cx="32" cy="32" r="11" strokeOpacity="0.65" />
            <circle cx="32" cy="32" r="5" fill="currentColor" fillOpacity="0.8" />
          </svg>
        </div>
      );
    case "ex-near-far":
      return (
        <div className="w-20 h-20 flex items-center justify-center rounded-2xl bg-emerald-500/10 border border-emerald-400/20">
          <svg viewBox="0 0 64 64" className="w-12 h-12 text-emerald-400" fill="none" stroke="currentColor" strokeWidth="2.2">
            <circle cx="22" cy="32" r="6" fill="currentColor" fillOpacity="0.25" />
            <circle cx="46" cy="32" r="11" strokeDasharray="3 3" className="animate-gentle-pulse" />
            <line x1="28" y1="32" x2="35" y2="32" strokeOpacity="0.5" />
          </svg>
        </div>
      );
    case "ex-eye-massage":
      return (
        <div className="w-20 h-20 flex items-center justify-center rounded-2xl bg-indigo-500/10 border border-indigo-400/20">
          <svg viewBox="0 0 64 64" className="w-12 h-12 text-indigo-300 animate-gentle-pulse" fill="none" stroke="currentColor" strokeWidth="2.2">
            <ellipse cx="22" cy="32" rx="9" ry="6" />
            <ellipse cx="42" cy="32" rx="9" ry="6" />
            <path d="M12 24c4-6 14-6 18-1M34 23c4-5 14-5 18 1" strokeOpacity="0.7" strokeLinecap="round" />
          </svg>
        </div>
      );
    default:
      return (
        <div className="w-20 h-20 flex items-center justify-center rounded-2xl bg-sky-500/10 border border-sky-400/20">
          <svg viewBox="0 0 64 64" className="w-12 h-12 text-sky-400 animate-gentle-pulse" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M6 32c6-12 16-18 26-18s20 6 26 18c-6 12-16 18-26 18S12 44 6 32z" />
            <circle cx="32" cy="32" r="9" />
            <circle cx="32" cy="32" r="3.5" fill="currentColor" />
          </svg>
        </div>
      );
  }
};
