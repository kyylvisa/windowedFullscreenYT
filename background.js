// Background event page (Firefox) / service worker (Chrome).
//
// It exists for one reason: runtime.onInstalled, the only place an install
// can be noticed, fires here. That is how the welcome tab opens on first
// install.
"use strict";

chrome.runtime.onInstalled.addListener(({ reason }) => {
  if (reason !== "install") return;
  // Nothing on YouTube changes until a video is open, so without this a new
  // user has no way to learn the hotkey or that settings exist.
  chrome.tabs.create({ url: "welcome.html" });
});
