// node --test
//
// The shipped extension targets Firefox only. Guard against Chrome manifest
// fields, store links, and browser branches creeping back into shipped files.

const test = require("node:test");
const assert = require("node:assert");
const fs = require("node:fs");
const path = require("node:path");

const ROOT = path.join(__dirname, "..");
const { ignoreFiles } = require("../web-ext-config.cjs");

function shippedFiles() {
  return fs
    .readdirSync(ROOT, { withFileTypes: true })
    .filter((entry) => entry.isFile() && /\.(?:js|html|json)$/.test(entry.name))
    .map((entry) => entry.name)
    .filter(
      (name) =>
        !ignoreFiles.includes(name) &&
        !ignoreFiles.includes(name.split("/")[0]),
    )
    .sort();
}

test("the manifest targets Firefox background scripts only", () => {
  const manifest = JSON.parse(
    fs.readFileSync(path.join(ROOT, "manifest.json"), "utf8"),
  );
  assert.deepEqual(manifest.background, { scripts: ["background.js"] });
  assert.equal(manifest.background.service_worker, undefined);
  assert.ok(manifest.browser_specific_settings.gecko.id);
});

test("shipped files contain no Chrome-only store or extension references", () => {
  const banned = [
    "data-chrome",
    "chromewebstore.google.com",
    "chrome-extension://",
  ];
  for (const name of shippedFiles()) {
    const content = fs
      .readFileSync(path.join(ROOT, name), "utf8")
      .toLowerCase();
    for (const value of banned) {
      assert.ok(
        !content.includes(value),
        name + " contains Chrome-only reference: " + value,
      );
    }
  }
});

test("the ReadFollow link points directly at the Firefox add-on page", () => {
  const html = fs.readFileSync(path.join(ROOT, "options.html"), "utf8");
  assert.match(
    html,
    /<a\b[^>]*href="https:\/\/addons\.mozilla\.org\/firefox\/addon\/readfollow-text-to-speech-with\/"[^>]*>Get ReadFollow/,
  );
  assert.ok(!html.includes("readfollow-store"));
});
