use tauri::{AppHandle, Manager, PhysicalPosition, PhysicalSize, WebviewUrl, WebviewWindowBuilder};

use crate::state::Exercise;

/// Opens a frameless, transparent, always-on-top blurred overlay window on every connected monitor.
pub fn show_multi_monitor_overlay(app: &AppHandle, exercise: &Exercise, duration_seconds: u32) {
    // Ensure no stale overlay windows remain in memory
    destroy_all_overlays(app);

    let monitors = app.available_monitors().unwrap_or_default();
    let primary_name = app
        .primary_monitor()
        .ok()
        .flatten()
        .and_then(|m| m.name().map(|n| n.to_string()));

    for (idx, monitor) in monitors.iter().enumerate() {
        let is_primary = match (&primary_name, monitor.name()) {
            (Some(p), Some(curr)) => p == curr,
            _ => idx == 0,
        };

        let pos = monitor.position();
        let size = monitor.size();

        let url = format!(
            "index.html?view=overlay&primary={}&type={}&exerciseId={}&duration={}",
            is_primary, exercise.exercise_type, exercise.id, duration_seconds
        );

        let label = format!("overlay-{}", idx);
        let builder = WebviewWindowBuilder::new(app, &label, WebviewUrl::App(url.into()))
            .title("Eye Care Overlay")
            .decorations(false)
            .transparent(true)
            .always_on_top(true)
            .skip_taskbar(true)
            .resizable(false)
            .shadow(false)
            .focused(is_primary);

        if let Ok(window) = builder.build() {
            let _ = window.set_position(PhysicalPosition::new(pos.x, pos.y));
            let _ = window.set_size(PhysicalSize::new(size.width, size.height));
            let _ = window.show();
        }
    }
}

/// Destroys every overlay window cleanly to release WebView memory and prevent leaks.
pub fn destroy_all_overlays(app: &AppHandle) {
    let windows = app.webview_windows();
    for (label, window) in windows {
        if label.starts_with("overlay-") {
            let _ = window.destroy();
        }
    }
}

pub fn show_settings_window(app: &AppHandle) {
    if let Some(win) = app.get_webview_window("settings") {
        let _ = win.show();
        let _ = win.unminimize();
        let _ = win.set_focus();
    }
}
