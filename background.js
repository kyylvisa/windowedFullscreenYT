// Background event page (Firefox) / service worker (Chrome).
//
// It exists for two reasons: runtime.onInstalled, the only place an install
// or update can be noticed, fires here. That is how the welcome tab opens on
// first install, and how the update notice records the version it came from.
'use strict';

// --- Update notice -----------------------------------------------------------
//
// Extensions update silently, so the first a user hears of a change is usually
// the change itself. `lastSeenVersion` is what the popup diffs against to show
// release highlights once; the toolbar dot is how they find out there is
// anything to see without a tab being opened at them.
//
// Kept in storage.local rather than sync on purpose: it is "has this browser
// shown me this yet", not a preference. Syncing it would let one machine eat
// the notice for a second one that has not even updated yet.

const UNREAD_BADGE = '•';

async function rememberVersionForUpdateNotice(previousVersion) {
  const { lastSeenVersion } = await chrome.storage.local.get({ lastSeenVersion: null });
  // Two updates before the popup is ever opened: keep the older mark, so the
  // highlights from the skipped release are still shown.
  if (!lastSeenVersion) await chrome.storage.local.set({ lastSeenVersion: previousVersion });
  chrome.action.setBadgeText({ text: UNREAD_BADGE });
  if (chrome.action.setBadgeBackgroundColor) {
    chrome.action.setBadgeBackgroundColor({ color: '#4da3ff' });
  }
}

chrome.runtime.onInstalled.addListener(({ reason, previousVersion }) => {
  const current = chrome.runtime.getManifest().version;
  if (reason === 'install') {
    // A new user has no "before" to be shown the difference from.
    chrome.storage.local.set({ lastSeenVersion: current });
    // Nothing on YouTube changes until a video is open, so without this a new
    // user has no way to learn the hotkey or that settings exist.
    chrome.tabs.create({ url: 'welcome.html' });
    return;
  }
  if (reason !== 'update' || !previousVersion || previousVersion === current) return;
  rememberVersionForUpdateNotice(previousVersion);
});
