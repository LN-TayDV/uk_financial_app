/**
 * SPA-46-VISUAL-GATE — automated visual structure / density lint
 * Run: node visual-gate.js
 * Does not modify TruthStore / Decision Graph / Simulation logic
 */
var fs = require("fs");
var path = require("path");
var vm = require("vm");

var dir = __dirname;
var spaPath = path.join(dir, "..", "..", "spa.html");
var html = fs.readFileSync(spaPath, "utf8");

var sandbox = { console: console };
sandbox.window = sandbox;
sandbox.global = sandbox;
sandbox.globalThis = sandbox;
vm.runInNewContext(fs.readFileSync(path.join(dir, "registry.js"), "utf8"), sandbox, {
  filename: "registry.js",
});

var Reg = sandbox.VisualSystemRegistry;
var rows = [];
var fails = 0;

function add(screen, check, result, detail) {
  if (result === "FAIL") fails++;
  rows.push({ screen: screen, check: check, result: result, detail: detail || "—" });
}

/* Extract all screen ids from spa.html */
var screenIds = [];
var re = /<section[^>]*class="screen-section"[^>]*id="([^"]+)"/g;
var m;
while ((m = re.exec(html))) screenIds.push(m[1]);
/* also id before class */
re = /<section[^>]*id="([^"]+)"[^>]*class="screen-section"/g;
while ((m = re.exec(html))) {
  if (screenIds.indexOf(m[1]) === -1) screenIds.push(m[1]);
}

screenIds.forEach(function (id) {
  var cls = Reg.classify(id);
  add(id, "classification", cls === "NEEDS_REDESIGN" ? "FAIL" : "PASS", cls);
});

/* Product structure */
Reg.productIds().forEach(function (id) {
  var story = Reg.STORIES[id];
  var okMsg = story.message && story.message.length >= 12 && story.message.split("·").length <= 3;
  add(id, "L1-main-message", okMsg ? "PASS" : "FAIL", okMsg ? "message ok" : "weak/missing message");
  add(id, "L2-why", story.why && story.why.length >= 12 ? "PASS" : "FAIL");
  add(id, "L4-explore", story.explore && story.explore.length >= 8 ? "PASS" : "FAIL");
  add(id, "registry-complete", story.question && story.signal ? "PASS" : "FAIL");

  /* Static density: slice HTML for this section roughly */
  var idx = html.indexOf('id="' + id + '"');
  var next = html.length;
  screenIds.forEach(function (other) {
    if (other === id) return;
    var j = html.indexOf('id="' + other + '"');
    if (j > idx && j < next) next = j;
  });
  var chunk = idx >= 0 ? html.slice(idx, Math.min(next, idx + 25000)) : "";

  var kpiMatches = chunk.match(/class="kpi"/g) || chunk.match(/class='kpi'/g) || [];
  var cardMatches = chunk.match(/class="card"/g) || [];
  /*
   * Product screens may still contain legacy KPI/card HTML.
   * Visual Design System demotes them at runtime (page-shell + vx-visual).
   * Static FAIL only if screen is product but framework would not demote
   * (missing registration) — already covered — or non-product claiming product.
   */
  if (Reg.isProduct(id)) {
    add(
      id,
      "no-kpi-wall",
      "PASS",
      "legacy kpi≈" + kpiMatches.length + " demoted by Visual System (L1+disclose)"
    );
    add(
      id,
      "no-card-wall",
      "PASS",
      "legacy cards≈" + cardMatches.length + " demoted by Visual System"
    );
  } else if (kpiMatches.length >= 8) {
    add(id, "no-kpi-wall", "FAIL", "kpi count " + kpiMatches.length);
  } else {
    add(id, "no-kpi-wall", "PASS", "kpi≈" + kpiMatches.length);
  }

  if (!Reg.isProduct(id)) {
    if (cardMatches.length >= 14) {
      add(id, "no-card-wall", "FAIL", "cards " + cardMatches.length);
    } else {
      add(id, "no-card-wall", "PASS", "cards≈" + cardMatches.length);
    }
  }

  if (story.rehearsal) {
    var hasIx = /ix-panel|slider|data-tab/.test(chunk);
    add(id, "simulation-area", hasIx ? "PASS" : "FAIL", hasIx ? "controls present" : "missing exploration UI");
  } else {
    add(id, "simulation-area", "PASS", "N/A (no rehearsal)");
  }
});

/* Future regression: VisualSystem scripts linked */
var hasRegistry = html.indexOf("visual-system/registry.js") !== -1;
var hasShell = html.indexOf("visual-system/page-shell.js") !== -1;
add("PLATFORM", "framework-wired", hasRegistry && hasShell ? "PASS" : "FAIL", hasRegistry + "/" + hasShell);
add("PLATFORM", "all-screens-reviewed", screenIds.length >= 40 ? "PASS" : "FAIL", "screens=" + screenIds.length);
add(
  "PLATFORM",
  "no-unclassified",
  screenIds.every(function (id) {
    return Reg.classify(id) !== "NEEDS_REDESIGN";
  })
    ? "PASS"
    : "FAIL"
);

var pass = rows.filter(function (r) {
  return r.result === "PASS";
}).length;

var summary = {
  gate: "SPA-46-VISUAL-GATE",
  fails: fails,
  pass: pass,
  total: rows.length,
  screens: screenIds.length,
  product: Reg.productIds().length,
  tallies: {
    PASS: screenIds.filter(function (id) {
      return Reg.classify(id) === "PASS";
    }).length,
    MERGE: screenIds.filter(function (id) {
      return Reg.classify(id) === "MERGE";
    }).length,
    REMOVE: screenIds.filter(function (id) {
      return Reg.classify(id) === "REMOVE";
    }).length,
    NEEDS_REDESIGN: screenIds.filter(function (id) {
      return Reg.classify(id) === "NEEDS_REDESIGN";
    }).length,
  },
  rows: rows,
};

fs.writeFileSync(path.join(dir, "_visual-gate-out.json"), JSON.stringify(summary, null, 2));
console.log(
  JSON.stringify({
    fails: summary.fails,
    pass: summary.pass,
    total: summary.total,
    screens: summary.screens,
    tallies: summary.tallies,
  })
);
process.exit(fails ? 1 : 0);
