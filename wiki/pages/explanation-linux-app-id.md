---
description: How a Linux desktop finds Mangrove's icon, and why the names in our packages have to match
aliases:
  - Wayland icon
  - Desktop file
  - .desktop file
  - Window icon
---

# Why Mangrove's icon depends on a name

On Wayland, Mangrove doesn't give the desktop an icon. It gives a name, its app ID, and the desktop looks for an installed `.desktop` file with the same name to find the icon. On KDE Plasma, when the names differ or the file isn't installed, the window shows a generic icon. So our packages install a file named after the app ID that Mangrove sends.

## From a window to its icon

1. Mangrove's window sends its app ID, `systems.kybernetic.mangrove`.[^lib]
2. The desktop looks for `systems.kybernetic.mangrove.desktop` among the installed `.desktop` files. The Wayland protocol suggests choosing an app ID that matches the file's name,[^xdg] and KDE compares them exactly, including their case.[^tauri-issue]
3. That file says `Icon=mangrove`, so the desktop shows the installed icon with that name.[^desktop]

The same file gives the menu entry its name, "Mangrove", and the command to run, `mangrove`.[^desktop] The file's name, the displayed name and the command are independent, which is why they can all be different.

This is how KDE works, where we found the problem. Other desktops can be more forgiving: in a test of another Tauri app whose names didn't match, GNOME 48 on Wayland and Xfce 4.20 on X11 showed the right icon anyway.[^tauri-pr]

## Why the names didn't match

GTK 3, which Tauri uses on Linux, sends the program's name as the app ID. Unless the program sets one, that's the executable's name.[^tauri-pr] Tauri names the `.desktop` file after `productName` instead.[^bundler] So Mangrove sent `mangrove`, its file was `Mangrove.desktop`, and the difference in case was enough for KDE to show the Wayland icon.[^issue]

Tauri has a setting that should help, `enableGTKAppId`. When we tried it, the app ID stayed `mangrove`.[^issue] Mangrove sets the program's name itself instead, to the identifier in `tauri.conf.json`, before Tauri starts GTK.[^lib]

The identifier is the better name to share. The desktop entry specification recommends a reversed domain name that the author controls,[^naming] and ours comes from `kybernetic.systems`. [Use the identifier as the Linux app ID](decision-linux-app-id.md) weighs the alternatives.

On X11, the same name sets the window's class,[^tauri-pr] which our `.desktop` file gives as `StartupWMClass`.[^desktop] We haven't tested X11.

## Why the packages hide a file

The `.deb` and `.rpm` contain two `.desktop` files:

| File                                  | Where it comes from                | What it does                           |
| ------------------------------------- | ---------------------------------- | -------------------------------------- |
| `systems.kybernetic.mangrove.desktop` | Ours, added with Tauri's `files`   | Gives Mangrove its icon and menu entry |
| `Mangrove.desktop`                    | Tauri, filled in from our template | Nothing: it's marked as hidden         |

Both come from the Linux configuration.[^config] Tauri always generates a file named after `productName`, and has no setting to rename it or leave it out.[^bundler] Without the template, people would see Mangrove twice in their menus. The template sets `Hidden=true`,[^hidden] which the specification calls "strictly equivalent to the `.desktop` file not existing at all".[^keys]

Making the identifier the `productName` would avoid the second file, but Tauri names the packages after `productName` too, so the Debian package would be called `systems-kybernetic-mangrove`.[^issue]

The AppImage is different. Tauri links to the file by the name it generated,[^appimage] so there our file takes the place of `Mangrove.desktop`.[^config] Our file also needs its `Categories` line, because the AppImage doesn't build without one.[^pr-name]

## Why you may still see the Wayland icon

The desktop can only find a `.desktop` file that's installed. These don't install one:

- **An AppImage that's only been run.** Its `.desktop` file stays inside it, where the desktop doesn't look.
- **`vpx tauri dev`**, which runs the program without building a package.

Both send the right app ID. Once the `.desktop` file and icon are installed, such as from the `.deb`, both show Mangrove's icon too.[^pr]

## See also

- [What each platform needs](reference-distribution-platforms.md)

[^lib]: [`src-tauri/src/lib.rs`](../../src-tauri/src/lib.rs)

[^xdg]: [XDG shell protocol](https://wayland.app/protocols/xdg-shell), `xdg_toplevel.set_app_id`, read 2026-12-19.

[^tauri-issue]: [tauri-apps/tauri#16669](https://github.com/tauri-apps/tauri/issues/16669), which tested KDE Plasma 6, read 2026-12-19.

[^desktop]: [`systems.kybernetic.mangrove.desktop`](../../src-tauri/linux/systems.kybernetic.mangrove.desktop)

[^tauri-pr]: [tauri-apps/tauri#16671](https://github.com/tauri-apps/tauri/pull/16671), in amrbashir's review and lovelock's comments, read 2026-12-19.

[^bundler]: [`freedesktop/mod.rs`](https://github.com/tauri-apps/tauri/blob/dev/crates/tauri-bundler/src/bundle/linux/freedesktop/mod.rs) in Tauri's bundler, `generate_desktop_file`, read 2026-12-19.

[^issue]: [#51](https://github.com/kybernetic-systems/mangrove/issues/51)

[^naming]: [Desktop Entry Specification, file naming](https://specifications.freedesktop.org/desktop-entry/latest/file-naming.html), read 2026-12-19.

[^config]: [`tauri.linux.conf.json`](../../src-tauri/tauri.linux.conf.json)

[^hidden]: [`hidden.desktop`](../../src-tauri/linux/hidden.desktop)

[^keys]: [Desktop Entry Specification, recognized keys](https://specifications.freedesktop.org/desktop-entry/latest/recognized-keys.html), `Hidden`, read 2026-12-19.

[^appimage]: [`appimage/linuxdeploy.rs`](https://github.com/tauri-apps/tauri/blob/dev/crates/tauri-bundler/src/bundle/linux/appimage/linuxdeploy.rs) in Tauri's bundler, read 2026-12-19.

[^pr]: [#53](https://github.com/kybernetic-systems/mangrove/pull/53), tested in KWin 6.8.4 on Wayland.

[^pr-name]: [#59](https://github.com/kybernetic-systems/mangrove/pull/59)
