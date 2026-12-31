/// Detects whether a fullscreen game, video, or presentation is currently active.
/// Implemented with Win32 SHQueryUserNotificationState on Windows (zero polling overhead).
/// Ready to be extended for macOS/Linux in future releases.
pub fn is_fullscreen_busy() -> bool {
    #[cfg(target_os = "windows")]
    {
        use windows_sys::Win32::UI::Shell::{
            SHQueryUserNotificationState, QUNS_BUSY, QUNS_PRESENTATION_MODE,
            QUNS_RUNNING_D3D_FULL_SCREEN,
        };
        unsafe {
            let mut state = 0i32;
            if SHQueryUserNotificationState(&mut state) == 0 {
                return state == QUNS_BUSY
                    || state == QUNS_RUNNING_D3D_FULL_SCREEN
                    || state == QUNS_PRESENTATION_MODE;
            }
        }
        false
    }

    #[cfg(not(target_os = "windows"))]
    {
        false
    }
}
