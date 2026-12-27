# Window Fullscreen for YouTube

[![CI](https://github.com/MashdorDev/window-fullscreen-for-youtube/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/MashdorDev/window-fullscreen-for-youtube/actions/workflows/ci.yml)
[![Release](https://img.shields.io/github/v/release/MashdorDev/window-fullscreen-for-youtube?label=release)](https://github.com/MashdorDev/window-fullscreen-for-youtube/releases/latest)
[![Mozilla Add-on](https://img.shields.io/amo/v/window-fullscreen-for-youtube?label=firefox)](https://addons.mozilla.org/en-US/firefox/addon/window-fullscreen-for-youtube/)
[![License](https://img.shields.io/github/license/MashdorDev/window-fullscreen-for-youtube)](./LICENSE)

A free, open-source Firefox extension that gives YouTube a real windowed-fullscreen mode — the player fills the browser window without going OS-level fullscreen.

Built for ultrawide and dual-monitor users who lose real estate to YouTube's letterboxing in native fullscreen, and for anyone who wants a bigger player while keeping the browser chrome accessible.

## Showcase

<p align="center">
  <a href="Assets/promo-video.mp4"><img src="Assets/promo-video-poster.jpg" alt="Watch the 20-second demo: the YouTube player filling the browser window while tabs, address bar and taskbar stay visible" width="100%"></a>
</p>

<p align="center"><em>Watch the 20-second demo (click the image).</em></p>

<p align="center">
  <img src="Assets/Firefox/fullwindowed.jpg" alt="Windowed fullscreen — the video fills the entire browser window while the tabs and address bar stay visible" width="100%">
</p>

<p align="center"><em>Windowed fullscreen: the player fills the whole browser window — no OS-level fullscreen, so your tabs, address bar, and taskbar stay put.</em></p>

|                                                                                                                             |                                                                                                                             |
| :-------------------------------------------------------------------------------------------------------------------------: | :-------------------------------------------------------------------------------------------------------------------------: |
| <img src="Assets/Firefox/controls.jpg" alt="Native windowed-fullscreen button in YouTube's player control bar" width="420"> |             <img src="Assets/Firefox/Settings.png" alt="Toggles added inside YouTube's gear menu" width="420">              |
|                  **Native player button** — added right into YouTube's control bar, not a floating widget.                  |                     **Gear-menu toggles** — the common options live inside YouTube's own settings menu.                     |
|    <img src="Assets/Firefox/StickyChat.jpg" alt="Live chat pinned to the right edge in windowed fullscreen" width="420">    | <img src="Assets/Firefox/ScrollableChat.png" alt="Scrollable mode keeps comments and related videos reachable" width="420"> |
|                    **Sticky chat** — live chat pinned to the right edge, with a draggable resize handle.                    |                          **Scrollable mode** — keep the player large and scroll down to comments.                           |
|        <img src="Assets/Firefox/Search.jpg" alt="Hover to reveal YouTube's search bar at the top edge" width="420">         |                <img src="Assets/Firefox/extension.png" alt="The extension's full options page" width="420">                 |
|                           **Hover-to-reveal masthead** — the search bar fades in at the top edge.                           |                           **Options page** — configurable hotkey and granular show/hide controls.                           |

## Features

- **Native player button** in YouTube's own control bar — not a toolbar popup, not a floating widget
- **Rebindable hotkey** (default `Shift+F`): click the key in the popup and press a new one. `Esc` to exit, which can be turned off
- **Auto-toggle** on new video (optional)
- **Scrollable mode** — keep scrolling past the player to reach comments and related videos
- **Granular page-chrome hiding** — toggle masthead, sidebar, comments independently
- **Hover-to-reveal masthead** — search bar fades in when you move the cursor to the top edge
- **Live chat side-panel** — dedicated chat toggle button on live/post-live videos with a draggable resize handle. Choose sticky chat (always pinned to right) or non-sticky (scrolls with the page)
- **Native YouTube integration** — a "Window fullscreen" entry in YouTube's own gear menu, opening a panel built from YouTube's markup
- **Welcome page on first install** — shows the hotkey and where the settings are. Updates do not reopen it
- **Follows your system light/dark preference**, with visible focus rings throughout
- **Smooth transitions** that respect `prefers-reduced-motion`

Every feature is free, forever — no paywall, no subscription, no nag prompts. Open source (MIT). Zero runtime dependencies and no build step; ESLint and Prettier are development-only tooling.

## Privacy

No telemetry, analytics, or data collection: the extension collects and transmits no user, page, video, or diagnostic data. It asks only for the `storage` permission, runs only on youtube.com, keeps settings in the browser's sync storage, and declares `data_collection_permissions: ["none"]` in the manifest. A test guards the shipped code against reintroducing collection or transmission. See the [Privacy Policy](https://docs.dorzairi.com/docs/5a8eb82d-4734-4ca3-8a4c-7d19c06787ce/) for details.

## Install

**Firefox:** [Install from Mozilla Add-ons](https://addons.mozilla.org/en-US/firefox/addon/window-fullscreen-for-youtube/) — reviewed and listed on AMO.

### Development install — Firefox

1. Clone this repo
2. Open `about:debugging` → "This Firefox" → "Load Temporary Add-on"
3. Select `manifest.json` from the cloned folder

## Why this exists

The incumbent extension (YouTube Windowed FullScreen by navi.jador) pioneered the windowed-fullscreen pattern but moved core features behind a paywall in v4.7. The community noticed — the AMO reviews are bimodal, split between users who love the feature and users who feel rug-pulled. This extension ships every previously-paid feature for free, with the source open for inspection.

The original project removed the paywall, but the immediate upstream added opt-in breakage-report telemetry in 0.3.0. This fork removes that telemetry entirely: it collects and transmits no user, page, video, or diagnostic data.

## Settings

Open settings by clicking the toolbar icon (after pinning the extension), or use the **Window fullscreen** entry inside YouTube's gear menu for the common toggles. Settings sync across your signed-in browsers and can be reset to defaults from the same page:

| Setting          | Default   | Description                                                                                                                                                                                            |
| ---------------- | --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `hotkey`         | `Shift+F` | Toggle hotkey, modifier combos supported (e.g. `Ctrl+Alt+W`)                                                                                                                                           |
| `autoToggle`     | off       | Auto-enter windowed fullscreen on each new video                                                                                                                                                       |
| `scrollableMode` | off       | Allow scrolling beneath the player to reach comments                                                                                                                                                   |
| `exitOnEscape`   | on        | Exit windowed fullscreen with `Esc`; off keeps the player enlarged (the hotkey and player button still exit)                                                                                           |
| `stickyChat`     | on        | Pin chat to the right edge (live videos); off = chat scrolls with page                                                                                                                                 |
| `hideMasthead`   | on        | Hide YouTube's top bar (hover to reveal)                                                                                                                                                               |
| `hideSidebar`    | on        | Hide related videos sidebar — only applies in Scrollable mode, where the sidebar is reachable. Stays visible while live chat is open, since chat lives in that column; hides again once you close chat |
| `hideComments`   | on        | Hide comments (ignored in scrollable mode)                                                                                                                                                             |

## Contributing

See [CONTRIBUTING.md](./CONTRIBUTING.md). Active development happens on the `dev` branch; `main` is branch-protected and is what gets published to the stores.

## License

MIT — see [LICENSE](./LICENSE)
