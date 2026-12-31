export type BreakType = "short" | "long";
export type Language = "ar" | "en";

export interface Exercise {
  id: string;
  type: BreakType;
  title: string;
  instruction: string;
  title_en: string;
  instruction_en: string;
  duration_seconds: number;
}

export interface AppSettings {
  work_interval_minutes: number;
  short_break_seconds: number;
  long_break_interval_minutes: number;
  long_break_seconds: number;
  strict_mode: boolean;
  allow_snooze: boolean;
  sound_enabled: boolean;
  smart_pause: boolean;
  autostart: boolean;
  show_card_all_monitors: boolean;
  language: Language;
}

export interface TimerSnapshot {
  seconds_until_break: number;
  is_paused: boolean;
  smart_paused: boolean;
  in_break: boolean;
  current_break_type: BreakType;
  next_is_long: boolean;
}

export interface BreakTickPayload {
  remaining_seconds: number;
  total_seconds: number;
}
