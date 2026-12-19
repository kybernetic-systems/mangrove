---
description: The accounts, signing, build computer and names that each platform needs to distribute Mangrove
aliases:
  - Platforms
  - App stores
  - CrabNebula Cloud
  - AUR
  - Flathub
  - Snap
---

# What each platform needs

Distributing Mangrove needs something different on each platform: an account, a signing key or certificate, a certain computer to build on, and the right names. This page lists them for the platforms in [Tauri's distribution guide](https://v2.tauri.app/distribute/), and what our setup already covers.

Mangrove has only been built and run on Linux. [#54](https://github.com/kybernetic-systems/mangrove/issues/54) adds builds for Windows and macOS.

## Names

| Name                                | Value                                     |
| ----------------------------------- | ----------------------------------------- |
| Identifier                          | `systems.kybernetic.mangrove`             |
| `productName`                       | `Mangrove`                                |
| Linux app ID and `.desktop` file    | `systems.kybernetic.mangrove`             |
| Debian and RPM package, and command | `mangrove`                                |
| Publisher                           | Not set                                   |
| Category                            | `Utility` on Linux, and not set elsewhere |

The identifier and `productName` come from `tauri.conf.json`, and are the same on every platform.[^conf] [Use the identifier as the Linux app ID](decision-linux-app-id.md) gives the reasons for the names on Linux. Tauri makes the package names from `productName`, in lowercase.[^pr-name] The category on Linux comes from our `.desktop` file.[^desktop]

When no publisher is set, Tauri uses the second part of the identifier, `kybernetic`.[^ms-store]

## Linux

Build on the oldest system you want to support. Building on a newer one can raise the version of glibc that the app needs, and it may then fail on older systems.[^debian]

### Debian and RPM packages

- **Account:** none mentioned.[^debian][^rpm]
- **Signing:** Tauri can sign the RPM package with a GPG key, given in `TAURI_SIGNING_RPM_KEY`.[^rpm] Its page on Debian packages doesn't mention signing.[^debian]
- **Build on:** Linux.
- **Our setup:** both packages build, are called `mangrove`, and install our `.desktop` file.[^pr-name] They also install a hidden one, `Mangrove.desktop`: see [Why Mangrove's icon depends on a name](explanation-linux-app-id.md).

### AppImage

- **Account:** none mentioned.[^appimage]
- **Signing:** possible, but an AppImage doesn't check its own signature, so it doesn't show whether the file was changed.[^sign-linux]
- **Build on:** Linux. An AppImage for ARM needs an ARM computer or an emulator.[^appimage]
- **Our setup:** it builds. Running it doesn't install its `.desktop` file, so KDE can't find its icon.

### AUR

- **Account:** an AUR account with an SSH key.[^aur]
- **Signing:** none mentioned.[^aur]
- **Names:** you choose the package's name in the `PKGBUILD`. Tauri's example unpacks the `.deb` as it is,[^aur] so the files keep their names.
- **Our setup:** the `.deb` has the files it needs.[^pr] There's no `PKGBUILD` yet.

### Flathub

- **Account:** a GitHub account, because an app is submitted as a pull request.[^flatpak]
- **Signing:** none mentioned.[^flatpak]
- **Names:** the app ID uses a reversed domain name that the author controls, and matches the ID in the app's metainfo file.[^flathub] Tauri's example names the `.desktop` file and the icon after the identifier.[^flatpak]
- **Source:** an app whose source is available has to be built entirely from that source,[^flathub] so a manifest that repackages our `.deb` isn't enough.
- **AI:** Flathub's policy on generative AI limits what Claude can do:[^flathub]
  - The manifest can't contain anything AI-generated or AI-assisted.
  - AI tools can't open the submission's pull request, or write its commit messages, description or replies.
  - AI-generated code and documentation in the app have to be disclosed, with which parts and roughly how much. Reviewers decide whether to accept them.
- **Our setup:** the identifier and our `.desktop` file have the right names. The icon is called `mangrove`,[^desktop] so it has to be renamed, and there's no metainfo file yet.

> [!WARNING]
> Tauri's example for closed-source apps takes the `.desktop` file named after `productName` from the `.deb`.[^flatpak] In ours, that's the hidden one, so Mangrove wouldn't appear in menus. Use `systems.kybernetic.mangrove.desktop` instead.

### Snap

- **Account:** an Ubuntu One account, and a name registered on Snapcraft.[^snap]
- **Signing:** none mentioned.[^snap]
- **Names:** Snap renames `.desktop` files when it installs them, unless the snap lists their names in `desktop-file-ids`.[^snapd-names] The rules in Snap's source code don't allow a snap to set that by default,[^snapd-rules] so it seems to need the store's approval.
- **Our setup:** nothing yet. Without `desktop-file-ids`, the file's name wouldn't match the app ID. As on Flathub, use `systems.kybernetic.mangrove.desktop`, not the hidden `Mangrove.desktop`.

## Windows

### Installers

- **Account:** none mentioned for the installers themselves.[^windows]
- **Signing:** a certificate. An unsigned app runs, but Windows shows a SmartScreen warning when it's downloaded with a browser, and Smart App Control on Windows 11, when it's on, blocks unknown unsigned apps. A newly signed app can still show the SmartScreen warning until it builds up a reputation.[^sign-windows]
- **Build on:** Windows for the `.msi`. The `-setup.exe` can also be built on Linux or macOS, with caveats.[^windows]
- **Our setup:** not built yet. By default, the installer downloads WebView2 when it's missing.[^windows]

### Microsoft Store

- **Account:** a Microsoft account, enrolled as a developer, either as an individual or as a company.[^ms-store]
- **Signing:** required.[^sign-windows]
- **Names:** the publisher and `productName` have to be different.[^ms-store]
- **Installer:** it has to include WebView2's offline installer, and handle updates itself.[^ms-store]
- **Our setup:** the publisher Tauri would use, `kybernetic`, differs from "Mangrove".

## macOS

### Disk image

- **Account:** an Apple Developer account, at $99 a year. The free plan can't notarize an app.[^sign-macos]
- **Signing:** a Developer ID Application certificate, and notarization.[^sign-macos]
- **Build on:** a Mac.[^dmg]
- **Our setup:** not built yet.

### App Store

- **Account:** the Apple Developer Program.[^app-store]
- **Signing:** an Apple Distribution certificate for the app,[^sign-macos] and a Mac Installer Distribution certificate for its installer. It also needs a Mac App Store Connect provisioning profile.[^app-store]
- **Build on:** a Mac.[^app-store]
- **Names:** the bundle ID registered with Apple has to match the identifier.[^app-store]
- **App:** it has to run in Apple's sandbox, have a category, and declare its use of encryption.[^app-store]
- **Our setup:** no category or sandbox settings yet.

## iOS

- **Account:** the Apple Developer Program.[^app-store]
- **Signing:** an Apple Distribution certificate and an App Store Connect provisioning profile. Xcode can manage both automatically.[^sign-ios]
- **Build on:** a Mac with Xcode.[^app-store]
- **Names:** the bundle ID registered with Apple has to match the identifier.[^app-store]
- **Our setup:** there's no iOS project yet. [#56](https://github.com/kybernetic-systems/mangrove/issues/56) covers the icons, which have an alpha channel.

## Android

- **Account:** a Play Console developer account,[^play] with a one-time fee of US$25.[^play-fee]
- **Testing:** a personal account created after 13 November 2023 needs a closed test first, with at least 12 testers for 14 days in a row.[^play-testing]
- **Signing:** a Java keystore.[^sign-android]
- **Upload:** the first one has to be made by hand, on the Play Console website.[^play]
- **Version:** Tauri works out the version code from the version, as `major*1000000 + minor*1000 + patch`.[^play]
- **Our setup:** there's no Android project yet. [#56](https://github.com/kybernetic-systems/mangrove/issues/56) covers the icon: Android shows the middle 66 of its 108 dp,[^adaptive] and our tree fills the whole area.

## CrabNebula Cloud

[CrabNebula Cloud](https://v2.tauri.app/distribute/crabnebula-cloud/) distributes apps and works with Tauri's updater.[^cn] We haven't decided to use it: [#55](https://github.com/kybernetic-systems/mangrove/issues/55) covers that.

- **Account:** an organization and an app. "At this time", an organization's name can't be changed.[^cn-start]
- **Cost:** free for everyone.[^cn-billing]
- **Downloads:** there's no fixed limit.[^cn-billing]
- **Old releases:** a release with no downloads for 90 days is removed, except the latest in each channel.[^cn-billing]
- **Formats:** its docs list `.deb`, `.rpm`, AppImage, Pacman, `.dmg`, NSIS and WiX as the common ones.[^cn-upload]
- **Uploading:** `cn release upload` finds the packages with `--framework tauri`, or takes one with `--file`.[^cn-upload]

The pages we read don't answer these questions:

- **Not found:** which package its update address returns on Linux when a release has several. The documented address contains the system and the processor, but not the kind of package.[^cn-updates] An uploaded package can be marked with its kind, such as `linux-aarch64-appimage`.[^cn-upload] Tauri's updater can put the kind in the address, as `{{bundle_type}}`,[^updater-source] so an address that includes it may work. That's an inference, to be tested in #55.
- **Not found:** whether it signs apps for Windows or macOS, or submits them to app stores.

## Updates

Tauri's updater needs every update to be signed with a key of its own, and this can't be turned off.[^updater] It's separate from the certificates above.

When the key is lost, people who have already installed the app can't be sent any more updates.[^updater]

[^conf]: [`tauri.conf.json`](../../src-tauri/tauri.conf.json)

[^desktop]: [`systems.kybernetic.mangrove.desktop`](../../src-tauri/linux/systems.kybernetic.mangrove.desktop)

[^pr]: [#53](https://github.com/kybernetic-systems/mangrove/pull/53)

[^pr-name]: [#59](https://github.com/kybernetic-systems/mangrove/pull/59)

[^debian]: [Debian](https://v2.tauri.app/distribute/debian/), read 2026-12-19.

[^rpm]: [RPM](https://v2.tauri.app/distribute/rpm/), read 2026-12-19.

[^appimage]: [AppImage](https://v2.tauri.app/distribute/appimage/), read 2026-12-19.

[^sign-linux]: [Linux code signing](https://v2.tauri.app/distribute/sign/linux/), read 2026-12-19.

[^aur]: [AUR](https://v2.tauri.app/distribute/aur/), read 2026-12-19.

[^flatpak]: [Flathub](https://v2.tauri.app/distribute/flatpak/), read 2026-12-19.

[^flathub]: [Flathub's requirements](https://docs.flathub.org/docs/for-app-authors/requirements), read 2026-12-19.

[^snap]: [Snapcraft](https://v2.tauri.app/distribute/snapcraft/), read 2026-12-19.

[^snapd-names]: [`wrappers/desktop.go`](https://github.com/canonical/snapd/blob/master/wrappers/desktop.go) in snapd, read 2026-12-19.

[^snapd-rules]: [`interfaces/builtin/desktop.go`](https://github.com/canonical/snapd/blob/master/interfaces/builtin/desktop.go) in snapd, `desktopBaseDeclarationPlugs`, read 2026-12-19.

[^windows]: [Windows installer](https://v2.tauri.app/distribute/windows-installer/), read 2026-12-19.

[^ms-store]: [Microsoft Store](https://v2.tauri.app/distribute/microsoft-store/), read 2026-12-19.

[^sign-windows]: [Windows code signing](https://v2.tauri.app/distribute/sign/windows/), read 2026-12-19.

[^dmg]: [DMG](https://v2.tauri.app/distribute/dmg/), read 2026-12-19.

[^sign-macos]: [macOS code signing](https://v2.tauri.app/distribute/sign/macos/), read 2026-12-19.

[^app-store]: [App Store](https://v2.tauri.app/distribute/app-store/), read 2026-12-19.

[^sign-ios]: [iOS code signing](https://v2.tauri.app/distribute/sign/ios/), read 2026-12-19.

[^play]: [Google Play](https://v2.tauri.app/distribute/google-play/), read 2026-12-19.

[^play-fee]: [Get started with Play Console](https://support.google.com/googleplay/android-developer/answer/6112435), step 3, read 2026-12-19.

[^play-testing]: [App testing requirements for new personal developer accounts](https://support.google.com/googleplay/android-developer/answer/14151465), read 2026-12-19.

[^sign-android]: [Android code signing](https://v2.tauri.app/distribute/sign/android/), read 2026-12-19.

[^adaptive]: [Adaptive icons](https://developer.android.com/develop/ui/views/launch/icon_design_adaptive), read 2026-12-19.

[^cn]: [CrabNebula Cloud](https://v2.tauri.app/distribute/crabnebula-cloud/), read 2026-12-19.

[^cn-start]: [Get started with CrabNebula Cloud](https://docs.crabnebula.dev/cloud), read 2026-12-19.

[^cn-billing]: [CrabNebula Cloud billing](https://docs.crabnebula.dev/cloud/org-management/billing/), read 2026-12-19.

[^cn-upload]: [Upload assets](https://docs.crabnebula.dev/cloud/cli/upload-assets/), read 2026-12-19.

[^cn-updates]: [Auto-updates with Tauri](https://docs.crabnebula.dev/cloud/auto-updates/tauri/), read 2026-12-19.

[^updater-source]: [`updater.rs`](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/updater/src/updater.rs) in Tauri's updater, read 2026-12-19.

[^updater]: [Updater](https://v2.tauri.app/plugin/updater/), read 2026-12-19.
