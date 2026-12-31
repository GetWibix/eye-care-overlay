mod overlay;
mod smart_pause;
mod state;
mod timer;
mod tray;

use std::time::{Duration, Instant};
use tauri::{Manager, WindowEvent};
use tauri_plugin_autostart::MacosLauncher;

use crate::state::{load_exercises, load_settings, persist_settings, AppSettings, AppState, TimerSnapshot};
use crate::timer::{finish_break, snooze_current_break, spawn_timer_loop, start_break_now};

#[tauri::command]
fn get_settings(state: tauri::State<'_, AppState>) -> AppSettings {
    state.settings.lock().unwrap().clone()
}

#[tauri::command]
fn save_settings(
    app: tauri::AppHandle,
    state: tauri::State<'_, AppState>,
    new_settings: AppSettings,
) {
    let clamped = AppSettings {
        work_interval_minutes: new_settings.work_interval_minutes.clamp(1, 180),
        short_break_seconds: new_settings.short_break_seconds.clamp(5, 300),
        long_break_interval_minutes: new_settings.long_break_interval_minutes.clamp(10, 240),
        long_break_seconds: new_settings.long_break_seconds.clamp(30, 600),
        ..new_settings
    };

    persist_settings(&app, &clamped);
    {
        let mut s = state.settings.lock().unwrap();
        let interval_changed = s.work_interval_minutes != clamped.work_interval_minutes;
        *s = clamped.clone();
        if interval_changed {
            let mut rt = state.runtime.lock().unwrap();
            if !rt.in_break {
                rt.seconds_until_break = clamped.work_interval_minutes * 60;
            }
        }
    }
}

#[tauri::command]
fn get_timer_status(state: tauri::State<'_, AppState>) -> TimerSnapshot {
    let settings = state.settings.lock().unwrap().clone();
    let rt = state.runtime.lock().unwrap();
    let long_threshold = settings.long_break_interval_minutes.max(10) * 60;
    TimerSnapshot {
        seconds_until_break: rt.seconds_until_break,
        is_paused: rt.pause_until.is_some(),
        smart_paused: rt.smart_paused,
        in_break: rt.in_break,
        current_break_type: rt.current_break_type.clone(),
        next_is_long: rt.elapsed_since_long_break >= long_threshold,
    }
}

#[tauri::command]
fn trigger_break_now(app: tauri::AppHandle) {
    start_break_now(&app);
}

#[tauri::command]
fn skip_break(app: tauri::AppHandle) {
    finish_break(&app);
}

#[tauri::command]
fn snooze_break(app: tauri::AppHandle) {
    snooze_current_break(&app);
}

#[tauri::command]
fn pause_one_hour(state: tauri::State<'_, AppState>) {
    let mut rt = state.runtime.lock().unwrap();
    rt.pause_until = Some(Instant::now() + Duration::from_secs(3600));
}

#[tauri::command]
fn resume_timer(state: tauri::State<'_, AppState>) {
    let mut rt = state.runtime.lock().unwrap();
    rt.pause_until = None;
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_autostart::init(
            MacosLauncher::LaunchAgent,
            Some(vec!["--hidden"]),
        ))
        .plugin(tauri_plugin_opener::init())
        .plugin(tauri_plugin_updater::Builder::new().build())
        .plugin(tauri_plugin_process::init())
        .invoke_handler(tauri::generate_handler![
            get_settings,
            save_settings,
            get_timer_status,
            trigger_break_now,
            skip_break,
            snooze_break,
            pause_one_hour,
            resume_timer,
        ])
        .setup(|app| {
            let settings = load_settings(app.handle());
            let exercises = load_exercises();
            app.manage(AppState::new(settings, exercises));

            let tray_handles = tray::setup_tray(app.handle())?;
            app.manage(tray_handles);

            // Hide settings window on close so the app continues running silently in the tray
            if let Some(settings_win) = app.get_webview_window("settings") {
                let win_clone = settings_win.clone();
                settings_win.on_window_event(move |event| {
                    if let WindowEvent::CloseRequested { api, .. } = event {
                        api.prevent_close();
                        let _ = win_clone.hide();
                    }
                });
            }

            spawn_timer_loop(app.handle().clone());
            Ok(())
        })
        .run(tauri::generate_context!())
        .expect("error while running Eye Care Overlay");
}
