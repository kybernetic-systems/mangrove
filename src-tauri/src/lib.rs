#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    let context = tauri::generate_context!();

    // GTK sends this name to the desktop as the window's app ID. The desktop
    // finds the window's icon in the .desktop file with the same name. GTK
    // reads the name when it starts, so set it before Tauri starts GTK.
    #[cfg(target_os = "linux")]
    glib::set_prgname(Some(context.config().identifier.as_str()));

    tauri::Builder::default()
        .run(context)
        .expect("error while running tauri application");
}
