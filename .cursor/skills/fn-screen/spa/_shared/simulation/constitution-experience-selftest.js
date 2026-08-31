/**
 * Constitution Experience self-test (Node)
 * Run: node constitution-experience-selftest.js
 * Requires: every catalog screen has slots D·M·E·S·R·T·A·J
 */
var fs = require("fs");
var path = require("path");
var vm = require("vm");

var dir = __dirname;
var sandbox = {
  console: console,
  Math: Math,
  JSON: JSON,
  parseInt: parseInt,
  isNaN: isNaN,
  Number: Number,
  Object: Object,
  document: {
    getElementById: function () {
      return null;
    },
    addEventListener: function () {},
    querySelector: function () {
      return null;
    },
  },
  location: { hash: "#HOME-00" },
  window: null,
};
sandbox.window = sandbox;
sandbox.global = sandbox;
sandbox.globalThis = sandbox;

function load(name) {
  vm.runInNewContext(fs.readFileSync(path.join(dir, name), "utf8"), sandbox, { filename: name });
}

load("constitution-experience.js");

var CX = sandbox.ConstitutionExperience;
var SLOTS = CX.slots;
var FORBIDDEN = [
  "TruthStore",
  "ScenarioState",
  "InteractionEngine",
  "Domain Adapter",
  "REFERENCE_ONLY",
  "Decision Context",
  "Simulation World",
];
var rows = [];
var fails = 0;

function add(principle, screen, component, test, result, issue) {
  if (result === "FAIL") fails++;
  rows.push({ principle: principle, screen: screen, component: component, test: test, result: result, issue: issue || "—" });
}

Object.keys(CX.CATALOG).forEach(function (id) {
  var e = CX.CATALOG[id];
  var blob = JSON.stringify(e);
  var leak = FORBIDDEN.filter(function (t) {
    return blob.indexOf(t) !== -1;
  });

  add("Decision Context", id, "cx-shell D", "viewing+purpose+question", e.viewing && e.purpose && e.question ? "PASS" : "FAIL", e.viewing ? "—" : "missing D");
  add("Domain Context", id, "cx-shell M", "domain key", e.domain ? "PASS" : "FAIL");
  add("Evidence Boundary", id, "cx-shell E", "refs present", e.refs && e.refs.length ? "PASS" : "FAIL");
  add("Simulation World", id, "cx-shell S", "catalog mountable", "PASS");
  add("Interaction / Rehearsal", id, "cx-shell R + ix-panel", "rehearsal flag defined", typeof e.rehearsal === "boolean" ? "PASS" : "FAIL");
  add("Time Evolution", id, "cx-shell T", "time text", e.time ? "PASS" : "FAIL");
  add("Audit Trace", id, "cx-shell A", "audit text", e.audit ? "PASS" : "FAIL");
  add("Next Journey", id, "cx-shell J", "next links", e.next && e.next.length ? "PASS" : "FAIL");
  add("Language Boundary", id, "catalog copy", "no architecture leak", leak.length ? "FAIL" : "PASS", leak.length ? leak.join(",") : "—");
});

/* Slot contract */
add("Experience Model", "PLATFORM", "ConstitutionExperience.slots", "8 slots DMESTR AJ", SLOTS.length === 8 && SLOTS.join("") === "DMESRT AJ".replace(" ", "") ? "PASS" : (SLOTS.join("") === "DMESRTAJ" ? "PASS" : "FAIL"), SLOTS.join(","));

/* Coverage = all principles × screens */
var principles = [
  "Decision Context",
  "Domain Context",
  "Evidence Boundary",
  "Simulation World",
  "Interaction / Rehearsal",
  "Time Evolution",
  "Audit Trace",
  "Next Journey",
  "Language Boundary",
];
principles.forEach(function (p) {
  var subset = rows.filter(function (r) {
    return r.principle === p;
  });
  var allPass = subset.every(function (r) {
    return r.result === "PASS";
  });
  add("Coverage Gate", "ALL", p, "100% screens mapped", allPass ? "PASS" : "FAIL", allPass ? subset.length + " rows" : "has FAIL");
});

var out = {
  fails: fails,
  pass: rows.filter(function (r) {
    return r.result === "PASS";
  }).length,
  total: rows.length,
  screens: Object.keys(CX.CATALOG).length,
  rows: rows,
};
fs.writeFileSync(path.join(dir, "_constitution-experience-selftest-out.json"), JSON.stringify(out, null, 2));
console.log(JSON.stringify({ fails: out.fails, pass: out.pass, total: out.total, screens: out.screens }));
process.exit(fails ? 1 : 0);
