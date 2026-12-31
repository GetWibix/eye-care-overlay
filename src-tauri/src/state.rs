use serde::{Deserialize, Serialize};
use std::fs;
use std::path::PathBuf;
use std::sync::Mutex;
use std::time::Instant;
use tauri::{AppHandle, Manager};

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct Exercise {
    pub id: String,
    #[serde(rename = "type")]
    pub exercise_type: String,
    pub title: String,
    pub instruction: String,
    pub title_en: String,
    pub instruction_en: String,
    pub duration_seconds: u32,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct AppSettings {
    pub work_interval_minutes: u32,
    pub short_break_seconds: u32,
    pub long_break_interval_minutes: u32,
    pub long_break_seconds: u32,
    pub strict_mode: bool,
    pub allow_snooze: bool,
    pub sound_enabled: bool,
    pub smart_pause: bool,
    pub autostart: bool,
    pub show_card_all_monitors: bool,
    pub language: String,
}

impl Default for AppSettings {
    fn default() -> Self {
        Self {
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
            language: "ar".to_string(),
        }
    }
}

#[derive(Debug, Clone, Serialize)]
pub struct TimerSnapshot {
    pub seconds_until_break: u32,
    pub is_paused: bool,
    pub smart_paused: bool,
    pub in_break: bool,
    pub current_break_type: String,
    pub next_is_long: bool,
}

#[derive(Debug, Clone, Serialize)]
pub struct BreakTickPayload {
    pub remaining_seconds: u32,
    pub total_seconds: u32,
}

pub struct RuntimeState {
    pub seconds_until_break: u32,
    pub elapsed_since_long_break: u32,
    pub pause_until: Option<Instant>,
    pub smart_paused: bool,
    pub in_break: bool,
    pub break_remaining: u32,
    pub break_total: u32,
    pub current_break_type: String,
    pub short_exercise_idx: usize,
    pub long_exercise_idx: usize,
}

pub struct AppState {
    pub settings: Mutex<AppSettings>,
    pub runtime: Mutex<RuntimeState>,
    pub exercises: Vec<Exercise>,
}

impl AppState {
    pub fn new(settings: AppSettings, exercises: Vec<Exercise>) -> Self {
        let initial_seconds = settings.work_interval_minutes.max(1) * 60;
        Self {
            settings: Mutex::new(settings),
            runtime: Mutex::new(RuntimeState {
                seconds_until_break: initial_seconds,
                elapsed_since_long_break: 0,
                pause_until: None,
                smart_paused: false,
                in_break: false,
                break_remaining: 0,
                break_total: 0,
                current_break_type: "short".to_string(),
                short_exercise_idx: 0,
                long_exercise_idx: 0,
            }),
            exercises,
        }
    }

    pub fn next_exercise(&self, is_long: bool) -> Exercise {
        let target_type = if is_long { "long" } else { "short" };
        let pool: Vec<&Exercise> = self
            .exercises
            .iter()
            .filter(|e| e.exercise_type == target_type)
            .collect();

        let mut rt = self.runtime.lock().unwrap();
        let idx = if is_long {
            let i = rt.long_exercise_idx % pool.len().max(1);
            rt.long_exercise_idx = rt.long_exercise_idx.wrapping_add(1);
            i
        } else {
            let i = rt.short_exercise_idx % pool.len().max(1);
            rt.short_exercise_idx = rt.short_exercise_idx.wrapping_add(1);
            i
        };

        pool[idx].clone()
    }
}

pub fn load_exercises() -> Vec<Exercise> {
    let raw = include_str!("exercises.json");
    serde_json::from_str(raw).unwrap_or_default()
}

fn settings_path(app: &AppHandle) -> Option<PathBuf> {
    let dir = app.path().app_config_dir().ok()?;
    let _ = fs::create_dir_all(&dir);
    Some(dir.join("settings.json"))
}

pub fn load_settings(app: &AppHandle) -> AppSettings {
    if let Some(path) = settings_path(app) {
        if let Ok(content) = fs::read_to_string(path) {
            if let Ok(parsed) = serde_json::from_str::<AppSettings>(&content) {
                return parsed;
            }
        }
    }
    AppSettings::default()
}

pub fn persist_settings(app: &AppHandle, settings: &AppSettings) {
    if let Some(path) = settings_path(app) {
        if let Ok(json) = serde_json::to_string_pretty(settings) {
            let _ = fs::write(path, json);
        }
    }
}
