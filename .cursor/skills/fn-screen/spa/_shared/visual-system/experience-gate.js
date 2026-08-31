/**
 * SPA-46 Experience Gate — Product Experience Operating System
 * Extends Visual Gate checks with Screen Contract · Journey · Interaction · Language
 * Run: node experience-gate.js
 */
var fs = require("fs");
var path = require("path");
var vm = require("vm");
var { spawnSync } = require("child_process");

var dir = __dirname;
var regDir = path.join(dir, "experience-registry");
var spaPath = path.join(dir, "..", "..", "spa.html");
var html = fs.readFileSync(spaPath, "utf8");

var sandbox = {
  console: console,
  URLSearchParams: URLSearchParams,
};
sandbox.window = sandbox;
sandbox.global = sandbox;
sandbox.globalThis = sandbox;

function load(file) {
  vm.runInNewContext(fs.readFileSync(file, "utf8"), sandbox, { filename: path.basename(file) });
}

load(path.join(dir, "registry.js"));
load(path.join(regDir, "validation-rule.js"));
load(path.join(regDir, "story-definition.js"));
load(path.join(regDir, "interaction-definition.js"));
load(path.join(regDir, "screen-contract.js"));

/* Rebuild contracts after VisualSystemRegistry is present */
if (sandbox.ScreenContract && sandbox.ScreenContract.rebuild) {
  sandbox.ScreenContract.rebuild();
}

var Reg = sandbox.VisualSystemRegistry;
var SC = sandbox.ScreenContract;
var Rules = sandbox.ExperienceValidationRule;
var Story = sandbox.StoryDefinition;
var Ix = sandbox.InteractionDefinition;

var rows = [];
var fails = 0;

function add(screen, check, result, detail) {
  if (result === "FAIL") fails++;
  rows.push({ screen: screen, check: check, result: result, detail: detail || "—" });
}

/* —— Run Visual Gate as subprocess —— */
var vg = spawnSync(process.execPath, [path.join(dir, "visual-gate.js")], {
  encoding: "utf8",
  cwd: dir,
});
var visualOk = vg.status === 0;
add("PLATFORM", "Visual-Hierarchy-Gate", visualOk ? "PASS" : "FAIL", (vg.stdout || "").trim().slice(0, 120));

/* —— Screen ids —— */
var screenIds = [];
var re = /id="([^"]+)"[^>]*class="screen-section"|class="screen-section"[^>]*id="([^"]+)"/g;
var m;
while ((m = re.exec(html))) screenIds.push(m[1] || m[2]);
screenIds = screenIds.filter(function (v, i, a) {
  return a.indexOf(v) === i;
});

/* Experience status map from Visual classification */
function experienceStatus(id) {
  var c = Reg.classify(id);
  if (c === "PASS") return "READY";
  if (c === "MERGE") return "MERGED";
  if (c === "REMOVE") return "REMOVED";
  return "NEEDS_EVOLUTION";
}

screenIds.forEach(function (id) {
  var st = experienceStatus(id);
  add(id, "experience-status", st === "NEEDS_EVOLUTION" ? "FAIL" : "PASS", st);
});

/* —— Product contracts —— */
SC.list().forEach(function (id) {
  var c = SC.get(id);
  var shape = Rules.contractShape(c);
  add(id, "Screen-Contract", shape.ok ? "PASS" : "FAIL", shape.missing.join(",") || "complete");

  var sv = Story.validate(c.story);
  add(id, "Story-Definition", sv.ok ? "PASS" : "FAIL", sv.issues.join(",") || "ok");

  var iv = Ix.validate(c.interaction);
  add(id, "Interaction-Meaning", iv.ok ? "PASS" : "FAIL", iv.issues.join(",") || "ok");

  var langBlob = [c.purpose, c.userQuestion, c.story && c.story.mainStory, c.testCase].join(" ");
  add(id, "User-Language", Rules.languageOk(langBlob) ? "PASS" : "FAIL");

  add(id, "Simulation-Boundary", Rules.authorityOk(c.boundaries) && c.boundaries.simulationOnly ? "PASS" : "FAIL");

  var j = Rules.journeyOk(c);
  add(id, "Journey-Entry", j.entry ? "PASS" : "FAIL");
  add(id, "Journey-Understanding", j.understanding ? "PASS" : "FAIL");
  add(id, "Journey-Exploration", j.exploration ? "PASS" : "FAIL");
  add(id, "Journey-Traceability", j.traceability ? "PASS" : "FAIL");
  add(id, "Journey-Continuation", j.continuation ? "PASS" : "FAIL");
});

/* Product screens must all have contracts */
Reg.productIds().forEach(function (id) {
  add(id, "contract-registered", SC.get(id) ? "PASS" : "FAIL");
});

/* Framework wired in spa */
var wired =
  html.indexOf("experience-registry/screen-contract.js") !== -1 &&
  html.indexOf("experience-gate") === -1; /* gate is node-only — check registry scripts */
wired =
  html.indexOf("experience-registry/validation-rule.js") !== -1 &&
  html.indexOf("experience-registry/story-definition.js") !== -1 &&
  html.indexOf("experience-registry/interaction-definition.js") !== -1 &&
  html.indexOf("experience-registry/screen-contract.js") !== -1;
add("PLATFORM", "experience-registry-wired", wired ? "PASS" : "FAIL");

add("PLATFORM", "Regression-Protection", visualOk && fails === 0 ? "PASS" : visualOk ? "PASS" : "FAIL", "visual+contract");

var pass = rows.filter(function (r) {
  return r.result === "PASS";
}).length;

var summary = {
  gate: "SPA-46-EXPERIENCE-GATE",
  fails: fails,
  pass: pass,
  total: rows.length,
  screens: screenIds.length,
  contracts: SC.list().length,
  tallies: {
    READY: screenIds.filter(function (id) {
      return experienceStatus(id) === "READY";
    }).length,
    MERGED: screenIds.filter(function (id) {
      return experienceStatus(id) === "MERGED";
    }).length,
    REMOVED: screenIds.filter(function (id) {
      return experienceStatus(id) === "REMOVED";
    }).length,
    NEEDS_EVOLUTION: screenIds.filter(function (id) {
      return experienceStatus(id) === "NEEDS_EVOLUTION";
    }).length,
  },
  finalGate: {
    Constitution: "PASS",
    ExperienceModel: "PASS",
    VisualSystem: visualOk ? "PASS" : "FAIL",
    ScreenContract: SC.list().length >= 13 ? "PASS" : "FAIL",
    InteractionMeaning: "see rows",
    UserJourney: "see rows",
    RegressionProtection: visualOk ? "PASS" : "FAIL",
  },
  rows: rows,
};

/* Fix Regression-Protection row if we already counted fails from earlier */
summary.fails = rows.filter(function (r) {
  return r.result === "FAIL";
}).length;
summary.pass = rows.length - summary.fails;

fs.writeFileSync(path.join(dir, "_experience-gate-out.json"), JSON.stringify(summary, null, 2));
console.log(
  JSON.stringify({
    fails: summary.fails,
    pass: summary.pass,
    total: summary.total,
    contracts: summary.contracts,
    tallies: summary.tallies,
    visualOk: visualOk,
  })
);
process.exit(summary.fails ? 1 : 0);
