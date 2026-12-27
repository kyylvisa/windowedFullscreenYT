// node --test
//
// No shipped code may collect or transmit user, page, video, or diagnostic
// data. The file set is derived from what actually ships: the root
// JS/HTML/JSON files that web-ext-config.cjs does not ignore, so test/,
// tools/, docs/, and repo-only material are never scanned.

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

// `data_collection` is deliberately absent: manifest.json legitimately keeps
// the data_collection_permissions key, set to {"required": ["none"]}.
const BANNED = [
  "fetch(",
  "XMLHttpRequest",
  "sendBeacon",
  "WebSocket",
  "glitchtip",
  "sentry",
  "healthReporting",
  "technicalAndInteraction",
  "wfsCrumb",
  "wfsReport",
  "wfs-event",
  "Breakage reports",
  "Tell the developer when YouTube breaks this",
];

test("the shipped file set is the root files web-ext does not ignore", () => {
  const files = shippedFiles();
  assert.ok(files.length > 0, "no shipped files found");
  for (const expected of [
    "manifest.json",
    "background.js",
    "content.js",
    "options.html",
  ]) {
    assert.ok(files.includes(expected), expected + " should ship");
  }
  for (const excluded of ["package.json", "web-ext-config.cjs"]) {
    assert.ok(!files.includes(excluded), excluded + " must not ship");
  }
});

test("no shipped file collects or transmits data", () => {
  for (const name of shippedFiles()) {
    const content = fs
      .readFileSync(path.join(ROOT, name), "utf8")
      .toLowerCase();
    for (const banned of BANNED) {
      assert.ok(
        !content.includes(banned.toLowerCase()),
        name + " contains banned telemetry string: " + banned,
      );
    }
  }
});

test("the manifest declares no data collection", () => {
  const manifest = JSON.parse(
    fs.readFileSync(path.join(ROOT, "manifest.json"), "utf8"),
  );
  assert.deepEqual(manifest.data_collection_permissions, {
    required: ["none"],
  });
  assert.deepEqual(
    manifest.browser_specific_settings.gecko.data_collection_permissions,
    { required: ["none"] },
  );
});
