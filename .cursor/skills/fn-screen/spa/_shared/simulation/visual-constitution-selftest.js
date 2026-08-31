/**
 * Visual Constitution self-test — loads Visual Design System registry
 * Run: node visual-constitution-selftest.js
 */
var fs = require("fs");
var path = require("path");
var vm = require("vm");

var simDir = __dirname;
var vsDir = path.join(simDir, "..", "visual-system");
var sandbox = {
  console: console,
  document: {
    body: { classList: { add: function () {}, remove: function () {} } },
    getElementById: function () {
      return null;
    },
    addEventListener: function () {},
    readyState: "complete",
  },
  location: { hash: "#HOME-00", search: "" },
  window: null,
  URLSearchParams: URLSearchParams,
  globalThis: null,
};
sandbox.window = sandbox;
sandbox.global = sandbox;
sandbox.globalThis = sandbox;

function load(dir, name) {
  vm.runInNewContext(fs.readFileSync(path.join(dir, name), "utf8"), sandbox, { filename: name });
}

load(vsDir, "registry.js");
load(vsDir, "page-shell.js");
load(simDir, "visual-constitution.js");

var V = sandbox.VisualConstitution;
var fails = 0;
var screens = Object.keys(V.STORIES || {});
if (screens.length < 13) {
  fails++;
  console.error("too few stories", screens.length);
}
screens.forEach(function (id) {
  var s = V.STORIES[id];
  ["question", "message", "signal", "why", "explore"].forEach(function (k) {
    if (!s[k] || String(s[k]).length < 8) {
      fails++;
      console.error(id, k);
    }
  });
  if (s.message.split("·").length > 3) {
    fails++;
    console.error("message too multi-story", id);
  }
});
if (V.levels.join(",") !== "L1,L2,L3,L4") {
  fails++;
  console.error("levels", V.levels);
}
if (!sandbox.VisualSystem || !sandbox.VisualSystem.pageShell) {
  fails++;
  console.error("pageShell missing");
}

console.log(JSON.stringify({ fails: fails, stories: screens.length, levels: V.levels, system: !!sandbox.VisualSystem }));
process.exit(fails ? 1 : 0);
