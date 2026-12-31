use std::time::{Duration, Instant};
use tauri::menu::{Menu, MenuItem, PredefinedMenuItem};
use tauri::tray::{MouseButton, MouseButtonState, TrayIconBuilder, TrayIconEvent};
use tauri::{AppHandle, Manager};

use crate::overlay::show_settings_window;
use crate::state::AppState;
use crate::timer::{format_mmss, start_break_now};

pub struct TrayHandles {
    pub status_item: MenuItem<tauri::Wry>,
    pub break_now_item: MenuItem<tauri::Wry>,
    pub pause_item: MenuItem<tauri::Wry>,
    pub settings_item: MenuItem<tauri::Wry>,
    pub quit_item: MenuItem<tauri::Wry>,
}

pub fn setup_tray(app: &AppHandle) -> tauri::Result<TrayHandles> {
    let status_item = MenuItem::with_id(app, "status", "الاستراحة القادمة خلال: 20:00", false, None::<&str>)?;
    let sep1 = PredefinedMenuItem::separator(app)?;
    let break_now_item = MenuItem::with_id(app, "break_now", "ابدأ استراحة الآن", true, None::<&str>)?;
    let pause_item = MenuItem::with_id(app, "pause_toggle", "إيقاف مؤقت لمدة ساعة", true, None::<&str>)?;
    let sep2 = PredefinedMenuItem::separator(app)?;
    let settings_item = MenuItem::with_id(app, "settings", "الإعدادات", true, None::<&str>)?;
    let quit_item = MenuItem::with_id(app, "quit", "إغلاق التطبيق", true, None::<&str>)?;

    let menu = Menu::with_items(
        app,
        &[
            &status_item,
            &sep1,
            &break_now_item,
            &pause_item,
            &sep2,
            &settings_item,
            &quit_item,
        ],
    )?;

    let mut builder = TrayIconBuilder::with_id("main-tray")
        .menu(&menu)
        .show_menu_on_left_click(false)
        .tooltip("Eye Care Overlay")
        .on_menu_event(|app, event| match event.id.as_ref() {
            "break_now" => {
                start_break_now(app);
            }
            "pause_toggle" => {
                let state = app.state::<AppState>();
                let mut rt = state.runtime.lock().unwrap();
                if rt.pause_until.is_some() {
                    rt.pause_until = None;
                } else {
                    rt.pause_until = Some(Instant::now() + Duration::from_secs(3600));
                }
            }
            "settings" => {
                show_settings_window(app);
            }
            "quit" => {
                app.exit(0);
            }
            _ => {}
        })
        .on_tray_icon_event(|tray, event| {
            if let TrayIconEvent::Click {
                button: MouseButton::Left,
                button_state: MouseButtonState::Up,
                ..
            } = event
            {
                show_settings_window(tray.app_handle());
            }
        });

    if let Some(icon) = app.default_window_icon() {
        builder = builder.icon(icon.clone());
    }

    builder.build(app)?;

    Ok(TrayHandles {
        status_item,
        break_now_item,
        pause_item,
        settings_item,
        quit_item,
    })
}

pub fn update_tray_labels(
    handles: &TrayHandles,
    lang: &str,
    seconds_until_break: u32,
    is_paused: bool,
    smart_paused: bool,
) {
    let time_str = format_mmss(seconds_until_break);

    if lang == "en" {
        let status = if is_paused {
            "Status: Paused".to_string()
        } else if smart_paused {
            "Status: Auto-paused (Fullscreen)".to_string()
        } else {
            format!("Next break in: {}", time_str)
        };
        let _ = handles.status_item.set_text(status);
        let _ = handles.break_now_item.set_text("Take a break now");
        let _ = handles
            .pause_item
            .set_text(if is_paused { "Resume" } else { "Pause for 1 hour" });
        let _ = handles.settings_item.set_text("Settings");
        let _ = handles.quit_item.set_text("Quit");
    } else {
        let status = if is_paused {
            "الحالة: متوقف مؤقتاً".to_string()
        } else if smart_paused {
            "الحالة: متوقف تلقائياً (ملء الشاشة)".to_string()
        } else {
            format!("الاستراحة القادمة خلال: {}", time_str)
        };
        let _ = handles.status_item.set_text(status);
        let _ = handles.break_now_item.set_text("ابدأ استراحة الآن");
        let _ = handles
            .pause_item
            .set_text(if is_paused { "استئناف" } else { "إيقاف مؤقت لمدة ساعة" });
        let _ = handles.settings_item.set_text("الإعدادات");
        let _ = handles.quit_item.set_text("إغلاق التطبيق");
    }
}
