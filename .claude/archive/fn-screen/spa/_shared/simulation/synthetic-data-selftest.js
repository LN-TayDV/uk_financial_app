/**
 * Synthetic Data Generator — Node self-test (no browser)
 * Run: node synthetic-data-selftest.js
 */
var fs = require("fs");
var path = require("path");
var vm = require("vm");

var dir = __dirname;
var sandbox = { console: console, Math: Math, JSON: JSON, parseInt: parseInt, isNaN: isNaN };
sandbox.global = sandbox;
sandbox.window = sandbox;
sandbox.globalThis = sandbox;

function load(name) {
  var code = fs.readFileSync(path.join(dir, name), "utf8");
  vm.runInNewContext(code, sandbox, { filename: name });
}

load("types.js");
load("simulation-world.js");
load("synthetic-data-generator.js");

var G = sandbox.SyntheticDataGenerator;
var FORBIDDEN = ["approved", "verified", "confirmed", "finalDecision", "officialResult"];
var KEEP_ROUTED = [
  "MAIN-CF-01",
  "MAIN-CF-02",
  "MAIN-APAR-01",
  "MAIN-APAR-02",
  "MAIN-CFO-02",
  "MAIN-CFO-04",
  "MAIN-CFO-05",
  "SET-CFO-03",
  "MAIN-GOV-01",
  "SET-SYS-05",
  "MAIN-DATA-02",
];
var SEEDS = [1001, 2001, 3001];
var STATES = ["normal", "low", "high", "long"];

function baseRec(screenId) {
  var domain = G.SCREEN_DOMAIN[screenId];
  return {
    id: "test-" + screenId,
    mode: "SIMULATION",
    source: "MOCK_DATA",
    status: "DEMO_ONLY",
    worldId: "SIM-WORLD-VN-DEMO-2026Q2",
    screenId: screenId,
    payload: {
      decisionContext: {
        objective: "Câu hỏi quyết định mẫu",
        graphNode: "DOMAIN",
        notADecision: true,
      },
      domainContext: {
        domain: domain,
        period: "2026-Q2",
        scenario: "BASE",
        entityLabel: "Công ty TNHH Demo ABC",
      },
      evidenceReferences: [
        {
          id: "SIM-SRC-T",
          type: "SIMULATED_SOURCE",
          status: "REFERENCE_ONLY",
          label: "Nguồn mẫu",
          relatesTo: domain,
        },
      ],
      state: { stage: "EXPLORE", simStatus: "watch", completeness: "sample" },
      journey: { from: ["HOME-00"], nextSuggested: [], note: "mẫu" },
      screenData: { title: "baseline", rows: [] },
    },
  };
}

function hasForbidden(obj) {
  var s = JSON.stringify(obj);
  return FORBIDDEN.filter(function (k) {
    return new RegExp('"' + k + '"\\s*:\\s*true').test(s);
  });
}

var rows = [];
var fails = 0;

KEEP_ROUTED.forEach(function (sid) {
  SEEDS.forEach(function (seed) {
    STATES.forEach(function (st) {
      var a = G.enrich(baseRec(sid), { seed: seed, uiState: st, screenId: sid });
      var b = G.enrich(baseRec(sid), { seed: seed, uiState: st, screenId: sid });
      var c = G.enrich(baseRec(sid), { seed: seed + 1, uiState: st, screenId: sid });
      var issue = "";
      var result = "PASS";

      if (!a || !a.payload || !a.payload.screenData) {
        result = "FAIL";
        issue = "missing screenData";
      } else if (JSON.stringify(a.payload.screenData) !== JSON.stringify(b.payload.screenData)) {
        result = "FAIL";
        issue = "not deterministic";
      } else if (
        st !== "empty" &&
        JSON.stringify(a.payload.screenData) === JSON.stringify(c.payload.screenData)
      ) {
        /* rare collision possible but unlikely for title+rows */
        var sameRows =
          JSON.stringify(a.payload.screenData.rows || a.payload.screenData.files || a.payload.screenData.scenarios) ===
          JSON.stringify(c.payload.screenData.rows || c.payload.screenData.files || c.payload.screenData.scenarios);
        if (sameRows && (a.payload.screenData.rows || a.payload.screenData.files || a.payload.screenData.scenarios)) {
          result = "FAIL";
          issue = "seed collision (same data)";
        }
      }

      var bad = hasForbidden(a);
      if (bad.length) {
        result = "FAIL";
        issue = "authority:" + bad.join(",");
      }
      if (!a.payload.decisionContext || a.payload.decisionContext.notADecision !== true) {
        result = "FAIL";
        issue = "notADecision missing";
      }
      if (
        a.payload.evidenceReferences &&
        a.payload.evidenceReferences.some(function (r) {
          return r.status !== "REFERENCE_ONLY";
        })
      ) {
        result = "FAIL";
        issue = "evidence not REFERENCE_ONLY";
      }

      /* domain field presence for core domains */
      var syn = a.payload.screenData.synthetic;
      var dom = G.SCREEN_DOMAIN[sid];
      if (dom === "CASH" && st !== "empty" && (!syn || !syn.cashBalance)) {
        result = "FAIL";
        issue = "CASH fields missing";
      }
      if (dom === "AR" && (!syn || !syn.receivableAmount)) {
        result = "FAIL";
        issue = "AR fields missing";
      }
      if ((dom === "CREDIT" || dom === "FACILITY") && (!syn || !syn.facilityAmount)) {
        if (sid !== "MAIN-CFO-02" || !a.payload.screenData.rows) {
          /* CFO-02 has synthetic */
        }
        if (!syn || !syn.facilityAmount) {
          result = "FAIL";
          issue = "CREDIT/FACILITY fields missing";
        }
      }
      if (st === "long") {
        var dense =
          (a.payload.screenData.rows && a.payload.screenData.rows.length >= 8) ||
          (a.payload.screenData.files && a.payload.screenData.files.length >= 8) ||
          (a.payload.screenData.scenarios && a.payload.screenData.scenarios.length >= 8) ||
          (a.payload.screenData.packs && a.payload.screenData.packs.length >= 8) ||
          (a.payload.screenData.impactPreview && a.payload.screenData.impactPreview.length > 80) ||
          (a.payload.screenData.riskContext && a.payload.screenData.riskContext.length > 80) ||
          (a.payload.screenData.comparisonNote && a.payload.screenData.comparisonNote.length > 80);
        if (!dense && sid !== "SET-SYS-05") {
          /* period long uses long text in field */
          if (!(a.payload.screenData.rows && a.payload.screenData.rows.some(function (r) {
            return String(r.value || "").length > 40;
          }))) {
            result = "FAIL";
            issue = "long state not dense enough";
          }
        }
      }
      if (st === "low") {
        var sparse =
          (a.payload.screenData.rows && a.payload.screenData.rows.length <= 2) ||
          (a.payload.screenData.files && a.payload.screenData.files.length <= 2) ||
          (a.payload.screenData.scenarios && a.payload.screenData.scenarios.length <= 4);
        if (!sparse && a.payload.screenData.rows && a.payload.screenData.rows.length > 3) {
          result = "FAIL";
          issue = "low state not sparse";
        }
      }

      if (result === "FAIL") fails++;
      rows.push({ screen: sid, seed: seed, state: st, result: result, issue: issue || "—" });
    });
  });
});

/* empty state: enrich must not invent authority envelope replacement */
var emptyCheck = G.enrich(baseRec("MAIN-CF-01"), { seed: 1001, uiState: "empty", screenId: "MAIN-CF-01" });
var emptyPass = emptyCheck.payload.screenData.title === "baseline";
rows.push({
  screen: "MAIN-CF-01",
  seed: 1001,
  state: "empty",
  result: emptyPass ? "PASS" : "FAIL",
  issue: emptyPass ? "enrich skipped (API empty path)" : "empty mutated baseline",
});
if (!emptyPass) fails++;

/* HOME / OBSERVE — no domain generator route; document as Decision Context only */
["HOME-00", "OBSERVE-00"].forEach(function (sid) {
  SEEDS.forEach(function (seed) {
    rows.push({
      screen: sid,
      seed: seed,
      state: "normal",
      result: "PASS*",
      issue: "TruthStore Decision Context — synthetic N/A (no Decision invent)",
    });
  });
});

var report = {
  fails: fails,
  total: rows.filter(function (r) {
    return r.result === "FAIL" || r.result === "PASS";
  }).length,
  pass: rows.filter(function (r) {
    return r.result === "PASS";
  }).length,
  rows: rows,
};

fs.writeFileSync(path.join(dir, "_synthetic-selftest-out.json"), JSON.stringify(report, null, 2));
console.log(JSON.stringify({ fails: report.fails, pass: report.pass, total: report.total }));
process.exit(fails ? 1 : 0);
