// Lookups into YouTube's player controls that content.js depends on, kept out
// of its closure so the tests can run them against a fixture of the bar.

// Theater mode is entered through .ytp-size-button. Accounts in YouTube's
// player controls migration (web_player_controls_incremental_migration with
// theater_mode_button) have that button swapped out of the bar for one the
// page app renders into the same slot:
//   div.ytp-injected-control.ytp-injected-control-theater_mode_button
//     > yt-theater-mode-button > button
// Clicking it toggles the same `theater` attribute on the watch container.
// Issue 848 was this: no .ytp-size-button, so theater mode never engaged.
const WFS_THEATER_BUTTON =
  ".ytp-size-button, .ytp-injected-control-theater_mode_button button";

if (typeof module !== "undefined" && module.exports) {
  module.exports = { WFS_THEATER_BUTTON };
}
