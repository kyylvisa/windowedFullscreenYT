(() => {
  "use strict";

  const DEFAULTS = {
    hotkey: "Shift+F",
    autoToggle: false,
    scrollableMode: false,
    stickyChat: true,
    hideMasthead: true,
    hideSidebar: true,
    hideComments: true,
    exitOnEscape: true,
  };

  const CHECKBOX_KEYS = [
    "autoToggle",
    "scrollableMode",
    "stickyChat",
    "hideMasthead",
    "hideSidebar",
    "hideComments",
    "exitOnEscape",
  ];

  const hotkeyBtn = document.getElementById("hotkey");
  const resetBtn = document.getElementById("reset");
  const statusEl = document.getElementById("status");

  function showStatus(msg) {
    statusEl.textContent = msg;
    clearTimeout(showStatus._t);
    showStatus._t = setTimeout(() => {
      statusEl.textContent = "";
    }, 1500);
  }

  function load() {
    chrome.storage.sync.get(DEFAULTS, (settings) => {
      renderHotkey(settings.hotkey || DEFAULTS.hotkey);
      for (const key of CHECKBOX_KEYS) {
        const el = document.getElementById(key);
        if (el) el.checked = !!settings[key];
      }
    });
  }

  function save(partial) {
    chrome.storage.sync.set(partial, () => showStatus("Saved"));
  }

  // --- Hotkey recorder ----------------------------------------------------
  //
  // Read back, not typed: the binding has to survive content.js's matchesHotkey,
  // and a field people type into invites "Ctrl-Shift-F", "control+f" and other
  // spellings that parse to nothing and fail silently on the page.

  // Held down while choosing, so they are never the binding themselves.
  const MODIFIER_KEYS = ["Shift", "Control", "Alt", "Meta", "AltGraph"];
  // Tab has to keep moving focus for anyone driving this page by keyboard, and
  // Space cannot round-trip: content.js splits the stored string on '+' and
  // drops empty parts, so ' ' would come back as no key at all.
  const RESERVED_KEYS = { Tab: "Tab", " ": "Space" };

  let hotkey = DEFAULTS.hotkey;
  let recording = false;

  function renderHotkey(value) {
    hotkey = value;
    hotkeyBtn.textContent = value;
    hotkeyBtn.setAttribute(
      "aria-label",
      "Toggle hotkey, " + value + ". Activate, then press a new combination.",
    );
  }

  function stopRecording() {
    recording = false;
    hotkeyBtn.classList.remove("recording", "rejected");
    hotkeyBtn.textContent = hotkey;
  }

  function reject(message) {
    hotkeyBtn.classList.add("rejected");
    hotkeyBtn.textContent = message;
  }

  function comboFrom(e) {
    const parts = [];
    if (e.ctrlKey) parts.push("Ctrl");
    if (e.altKey) parts.push("Alt");
    if (e.shiftKey) parts.push("Shift");
    if (e.metaKey) parts.push("Meta");
    // Single characters are stored uppercase to read like a keycap; parsing on
    // the page lowercases both sides, so the case is presentation only.
    const key = wfsEventKey(e);
    parts.push(key.length === 1 ? key.toUpperCase() : key);
    return parts.join("+");
  }

  hotkeyBtn.addEventListener("click", () => {
    if (recording) {
      stopRecording();
      return;
    }
    recording = true;
    hotkeyBtn.classList.add("recording");
    hotkeyBtn.textContent = "Press a key";
  });

  hotkeyBtn.addEventListener("keydown", (e) => {
    // Not recording yet: let Enter and Space activate the button normally.
    if (!recording) return;
    e.preventDefault();
    if (e.key === "Escape") {
      stopRecording();
      return;
    }
    if (MODIFIER_KEYS.includes(e.key)) return;
    if (RESERVED_KEYS[e.key]) {
      reject(RESERVED_KEYS[e.key] + " is reserved");
      return;
    }
    const combo = comboFrom(e);
    stopRecording();
    renderHotkey(combo);
    save({ hotkey: combo });
  });

  hotkeyBtn.addEventListener("blur", () => {
    if (recording) stopRecording();
  });

  for (const key of CHECKBOX_KEYS) {
    const el = document.getElementById(key);
    if (!el) continue;
    el.addEventListener("change", () => save({ [key]: el.checked }));
  }

  resetBtn.addEventListener("click", () => {
    chrome.storage.sync.set(DEFAULTS, () => {
      load();
      showStatus("Reset to defaults");
    });
  });

  chrome.storage.onChanged.addListener((changes, area) => {
    if (area !== "sync") return;
    for (const k in changes) {
      if (k === "hotkey") {
        if (!recording)
          renderHotkey(changes.hotkey.newValue || DEFAULTS.hotkey);
      } else if (CHECKBOX_KEYS.includes(k)) {
        const el = document.getElementById(k);
        if (el) el.checked = !!changes[k].newValue;
      }
    }
  });

  // Send people to the store for the browser they are in.
  const readfollowStore = document.getElementById("readfollow-store");
  const isFirefox = chrome.runtime.getURL("").startsWith("moz-extension:");
  readfollowStore.href =
    readfollowStore.dataset[isFirefox ? "firefox" : "chrome"];

  load();
})();
