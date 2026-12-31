use std::time::{Duration, Instant};
use tauri::{AppHandle, Emitter, Manager};

use crate::overlay::{destroy_all_overlays, show_multi_monitor_overlay};
use crate::smart_pause::is_fullscreen_busy;
use crate::state::{AppState, BreakTickPayload, TimerSnapshot};
use crate::tray::{update_tray_labels, TrayHandles};

pub fn format_mmss(seconds: u32) -> String {
    let m = seconds / 60;
    let s = seconds % 60;
    format!("{:02}:{:02}", m, s)
}

pub fn start_break_now(app: &AppHandle) {
    let state = app.state::<AppState>();
    let settings = state.settings.lock().unwrap().clone();

    let is_long = {
        let rt = state.runtime.lock().unwrap();
        let long_threshold = settings.long_break_interval_minutes.max(10) * 60;
        rt.elapsed_since_long_break >= long_threshold
    };

    let duration = if is_long {
        settings.long_break_seconds.max(30)
    } else {
        settings.short_break_seconds.max(5)
    };

    let exercise = state.next_exercise(is_long);

    {
        let mut rt = state.runtime.lock().unwrap();
        rt.in_break = true;
        rt.break_remaining = duration;
        rt.break_total = duration;
        rt.current_break_type = if is_long { "long" } else { "short" }.to_string();
        if is_long {
            rt.elapsed_since_long_break = 0;
        }
    }

    show_multi_monitor_overlay(app, &exercise, duration);
}

pub fn finish_break(app: &AppHandle) {
    destroy_all_overlays(app);
    let state = app.state::<AppState>();
    let settings = state.settings.lock().unwrap().clone();
    let mut rt = state.runtime.lock().unwrap();
    rt.in_break = false;
    rt.break_remaining = 0;
    rt.seconds_until_break = settings.work_interval_minutes.max(1) * 60;
}

pub fn snooze_current_break(app: &AppHandle) {
    destroy_all_overlays(app);
    let state = app.state::<AppState>();
    let mut rt = state.runtime.lock().unwrap();
    rt.in_break = false;
    rt.break_remaining = 0;
    rt.seconds_until_break = 5 * 60;
}

pub fn spawn_timer_loop(app: AppHandle) {
    tauri::async_runtime::spawn(async move {
        let mut interval = tokio::time::interval(Duration::from_secs(1));

        loop {
            interval.tick().await;

            let state = app.state::<AppState>();
            let settings = state.settings.lock().unwrap().clone();

            let mut trigger_break = false;
            let mut end_break = false;
            let mut break_tick: Option<BreakTickPayload> = None;

            let snapshot = {
                let mut rt = state.runtime.lock().unwrap();

                // Check if 1-hour pause expired
                if let Some(until) = rt.pause_until {
                    if Instant::now() >= until {
                        rt.pause_until = None;
                    }
                }
                let is_paused = rt.pause_until.is_some();

                // Smart Pause detection when enabled and not currently in break
                let smart_paused = if settings.smart_pause && !rt.in_break && !is_paused {
                    is_fullscreen_busy()
                } else {
                    false
                };
                rt.smart_paused = smart_paused;

                if rt.in_break {
                    if rt.break_remaining > 1 {
                        rt.break_remaining -= 1;
                        break_tick = Some(BreakTickPayload {
                            remaining_seconds: rt.break_remaining,
                            total_seconds: rt.break_total,
                        });
                    } else {
                        end_break = true;
                    }
                } else if !is_paused && !smart_paused {
                    rt.elapsed_since_long_break = rt.elapsed_since_long_break.saturating_add(1);
                    if rt.seconds_until_break > 1 {
                        rt.seconds_until_break -= 1;
                    } else {
                        rt.seconds_until_break = 0;
                        trigger_break = true;
                    }
                }

                let long_threshold = settings.long_break_interval_minutes.max(10) * 60;
                TimerSnapshot {
                    seconds_until_break: rt.seconds_until_break,
                    is_paused,
                    smart_paused,
                    in_break: rt.in_break,
                    current_break_type: rt.current_break_type.clone(),
                    next_is_long: rt.elapsed_since_long_break >= long_threshold,
                }
            };

            if let Some(payload) = break_tick {
                let _ = app.emit("break-tick", payload);
            }

            if end_break {
                finish_break(&app);
            } else if trigger_break {
                start_break_now(&app);
            }

            // Update tray menu & emit snapshot to settings window
            if let Some(tray_handles) = app.try_state::<TrayHandles>() {
                update_tray_labels(
                    &tray_handles,
                    &settings.language,
                    snapshot.seconds_until_break,
                    snapshot.is_paused,
                    snapshot.smart_paused,
                );
            }
            let _ = app.emit("timer-tick", snapshot);
        }
    });
}
