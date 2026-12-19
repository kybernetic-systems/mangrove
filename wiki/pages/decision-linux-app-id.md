---
description: On Linux, the app ID and the .desktop file are both named systems.kybernetic.mangrove
date: 2026-12-19
deciders:
  - Aadit Shah
aliases:
  - App ID
  - Desktop file name
  - Reverse domain name
---

# Use the identifier as the Linux app ID

On Linux, Mangrove's windows send the identifier, `systems.kybernetic.mangrove`, as their app ID, and the Debian and RPM packages install a `.desktop` file with the same name.

## Context

On KDE Plasma with Wayland, Mangrove's window showed the generic Wayland icon ([#51](https://github.com/kybernetic-systems/mangrove/issues/51)). KDE finds a window's icon through the `.desktop` file whose name exactly matches the window's app ID. The app ID was the executable's name, `mangrove`, and Tauri named the file after `productName`, `Mangrove.desktop`.

What mattered was that the two names match, that they follow the convention for Linux apps, and that people still see the name "Mangrove". Mangrove hadn't been released, so no one had pinned a launcher that a new file name would break.

Other Tauri users have run into this. [tauri-apps/tauri#11300](https://github.com/tauri-apps/tauri/issues/11300) has asked since October 2024 for a file named after the identifier, or a setting for its name. [tauri-apps/tauri#16669](https://github.com/tauri-apps/tauri/issues/16669) reports the missing icon on KDE. The fix proposed for it, [tauri-apps/tauri#16671](https://github.com/tauri-apps/tauri/pull/16671), names the file after the executable, and was still under discussion.

## Options

1. **Name the executable `Mangrove`, with `mainBinaryName`.**
   - Pros: one line of configuration, with nothing else to maintain.
   - Cons: the command becomes `Mangrove`, when Linux commands are usually lowercase, and the file name doesn't follow the [desktop entry specification](https://specifications.freedesktop.org/desktop-entry/latest/file-naming.html), which recommends reverse domain names.
2. **Name the file `mangrove.desktop`, with a template that keeps the displayed name.**
   - Pros: no code, and the command stays lowercase.
   - Cons: the file name doesn't follow the specification, and another program called `mangrove` could use the same one.
3. **Set the app ID to `Mangrove`, to match the file Tauri generates.**
   - Pros: one call in Rust, and no other files.
   - Cons: the file name doesn't follow the specification.
4. **Use the identifier for both, with a `.desktop` file of our own.**
   - Pros: follows the specification, can't clash with another program, matches the identifier in `tauri.conf.json`, and doesn't depend on the executable's name.
   - Cons: needs a call in Rust and a `.desktop` file of our own. Tauri can't rename its file or leave it out, so the packages also carry a hidden one.
5. **Use the identifier for both, by making it the `productName` on Linux.**
   - Pros: Tauri gives its own file the right name, so nothing has to be hidden.
   - Cons: Tauri names the packages after `productName` too, so people would install `systems-kybernetic-mangrove`. No package in Debian stable had a name like that on 19 December 2026.
6. **Turn on `enableGTKAppId`, Tauri's setting for this.**
   - Pros: one line of configuration.
   - Cons: it didn't work. With it on, the app ID was still `mangrove`.
7. **Wait for Tauri to fix it.**
   - Pros: nothing to maintain.
   - Cons: there's no date for it, and changing the name after a release breaks the launchers people have pinned.

## Decision

Option 4. It's the form the specification recommends, the packages keep the name `mangrove`, and the name is best settled before the first release.

## Consequences

- The app ID is set in Rust when Mangrove starts, on Linux only.
- We maintain the `.desktop` file by hand. When Mangrove opens files or links, their types have to be added to it.
- The `.deb` and `.rpm` contain a second, hidden `.desktop` file. When Tauri can name the file itself, ours and the hidden one can go.
- The AppImage is an exception: Tauri requires its file to be called `Mangrove.desktop`, so there our file replaces the contents of Tauri's.
- It was tested in a virtual session of KWin, KDE's window manager, on Wayland ([#53](https://github.com/kybernetic-systems/mangrove/pull/53), [#59](https://github.com/kybernetic-systems/mangrove/pull/59)). Other desktops and X11 weren't tested.
- [Why Mangrove's icon depends on a name](explanation-linux-app-id.md) explains how the parts fit together.
