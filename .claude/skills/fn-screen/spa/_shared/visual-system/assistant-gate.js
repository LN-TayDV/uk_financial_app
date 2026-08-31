/**
 * SPA-46 Decision Assistant Gate — Phase 1–3 (Cash · APAR · Cash↔APAR)
 * Run: node assistant-gate.js
 */
var fs = require("fs");
var path = require("path");
var vm = require("vm");

var dir = __dirname;
var spaPath = path.join(dir, "..", "..", "spa.html");
var html = fs.readFileSync(spaPath, "utf8");

var sandbox = { console: console, URLSearchParams: URLSearchParams };
sandbox.window = sandbox;
sandbox.global = sandbox;
sandbox.globalThis = sandbox;
vm.runInNewContext(fs.readFileSync(path.join(dir, "registry.js"), "utf8"), sandbox, {
  filename: "registry.js",
});

var Reg = sandbox.VisualSystemRegistry;
var FOCUS = ["MAIN-CF-01", "MAIN-CF-02", "MAIN-APAR-01", "MAIN-APAR-02"];
var rows = [];
var fails = 0;

function add(screen, check, ok, detail) {
  if (!ok) fails++;
  rows.push({ screen: screen, check: check, result: ok ? "PASS" : "FAIL", detail: detail || "—" });
}

function sectionHtml(id) {
  var start = html.indexOf('id="' + id + '"');
  if (start < 0) return "";
  var from = html.lastIndexOf("<section", start);
  var next = html.indexOf('<section class="screen-section"', from + 10);
  return html.slice(from, next > 0 ? next : from + 8000);
}

FOCUS.forEach(function (id) {
  var story = Reg.STORIES[id];
  var sec = sectionHtml(id);

  add(id, "Business-Question", !!(story && story.question && story.question.indexOf("?") >= 0), (story && story.question) || "missing");

  add(
    id,
    "Insight-First",
    !!(story && story.message && story.message.length > 20),
    story && story.message ? story.message.slice(0, 80) : "missing"
  );

  add(id, "Explanation-Flow", !!(story && story.why && story.why.length > 20), story && story.why ? "why ok" : "missing why");

  var steps = story && story.nextSteps;
  add(
    id,
    "Next-Step-Guidance",
    !!(steps && steps.length >= 1 && steps.every(function (s) {
      return s.intent && s.label && s.href && !/^(CF-|APAR-|CFO-)\d+$/i.test(s.label);
    })),
    steps ? steps.length + " steps" : "missing"
  );

  var bridge = story && story.domainBridge;
  var cross = steps && steps.some(function (s) {
    if (id.indexOf("CF") >= 0) return /APAR/i.test(s.href);
    return /CF-/i.test(s.href);
  });
  add(id, "Domain-Connection", !!(bridge || cross), bridge ? bridge.linkLabel : cross ? "cross nextStep" : "missing");

  add(
    id,
    "Simulation-Meaning",
    !story.rehearsal || !!(story.exploreQuestion && /thử|muốn/i.test(story.exploreQuestion)),
    story.exploreQuestion || (story.rehearsal ? "missing exploreQuestion" : "n/a")
  );

  /* HTML presence */
  add(id, "HTML-Question-or-Explore", /Bạn muốn thử|Điểm cần chú ý|da-next|da-guides|da-cf02-explore/.test(sec), "markup");
  add(id, "HTML-No-ScreenCode-CTA", !/href="#[^"]+">\s*(CF-\d+|APAR-\d+|CFO-\d+)\s*</.test(sec), "cta labels");
});

/* page-shell supports assistant */
var shell = fs.readFileSync(path.join(dir, "page-shell.js"), "utf8");
add("PLATFORM", "PageShell-Assistant", /da-next|domainBridge|exploreQuestion/.test(shell), "page-shell.js");

var out = {
  fails: fails,
  pass: rows.filter(function (r) {
    return r.result === "PASS";
  }).length,
  total: rows.length,
  screens: FOCUS.length,
  rows: rows,
};
console.log(JSON.stringify(out));
process.exit(fails ? 1 : 0);
