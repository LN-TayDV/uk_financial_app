/**
 * Decision Rehearsal self-test (Node)
 * Run: node interaction-selftest.js
 * Covers InteractionEngine kinds + DomainAdapters screen contracts
 */
var fs = require("fs");
var path = require("path");
var vm = require("vm");

var dir = __dirname;
var sandbox = { console: console, Math: Math, JSON: JSON, parseInt: parseInt, isNaN: isNaN, Number: Number, Object: Object };
sandbox.global = sandbox;
sandbox.window = sandbox;
sandbox.globalThis = sandbox;

function load(name) {
  vm.runInNewContext(fs.readFileSync(path.join(dir, name), "utf8"), sandbox, { filename: name });
}

load("scenario-state.js");
load("interaction-engine.js");
load("domain-adapters.js");

var E = sandbox.InteractionEngine;
var S = sandbox.ScenarioState;
var A = sandbox.DomainAdapters;
var FORBIDDEN = ["approved", "verified", "confirmed", "finalDecision"];
var rows = [];
var fails = 0;

function pushRow(screen, element, userQuestion, action, impact, explanationOk, result, issue) {
  if (result === "FAIL") fails++;
  rows.push({
    screen: screen,
    userQuestion: userQuestion,
    action: action,
    impact: impact,
    explanation: explanationOk ? "business VI" : "missing/leak",
    result: result,
    issue: issue || "—",
    element: element,
  });
}

function check(name, action, expectChange) {
  var before = JSON.stringify(E.recalculate(action.kind, action.before).outcome.metrics);
  var after = E.recalculate(action.kind, action.after);
  var afterM = JSON.stringify(after.outcome.metrics);
  var changed = before !== afterM;
  var bad = FORBIDDEN.filter(function (k) {
    return new RegExp('"' + k + '"\\s*:\\s*true').test(JSON.stringify(after));
  });
  var hasExplain = after.explanation && after.explanation.length > 20;
  var leak = after.explanation && /TruthStore|Scenario Catalog|Decision Context|InteractionEngine|Domain Adapter|ScenarioState/i.test(after.explanation);
  var result = "PASS";
  var issue = "—";
  if (!changed && expectChange) {
    result = "FAIL";
    issue = "no metric change";
  }
  if (bad.length) {
    result = "FAIL";
    issue = "authority:" + bad.join(",");
  }
  if (!hasExplain) {
    result = "FAIL";
    issue = "missing business explanation";
  }
  if (leak) {
    result = "FAIL";
    issue = "architecture leak in explanation";
  }
  pushRow(
    action.screen,
    name,
    action.question || action.label,
    action.label,
    expectChange ? "outcome updates" : "stable",
    hasExplain && !leak,
    result,
    issue
  );
}

/* —— Prior PASS set —— */
check("DSO slider", {
  screen: "MAIN-CFO-04",
  kind: "wc",
  question: "Nếu đổi kỳ thu tiền?",
  label: "Increase DSO 45→60",
  before: { dso: 45, dpo: 30, debtPct: 60 },
  after: { dso: 60, dpo: 30, debtPct: 60 },
}, true);

check("DPO slider", {
  screen: "MAIN-CFO-04",
  kind: "wc",
  question: "Nếu đổi kỳ trả NCC?",
  label: "Increase DPO 30→45",
  before: { dso: 45, dpo: 30, debtPct: 60 },
  after: { dso: 45, dpo: 45, debtPct: 60 },
}, true);

check("Debt slider", {
  screen: "MAIN-CFO-04",
  kind: "wc",
  question: "Nếu tăng tỷ lệ nợ/vốn?",
  label: "Debt 60→75%",
  before: { dso: 45, dpo: 30, debtPct: 60 },
  after: { dso: 45, dpo: 30, debtPct: 75 },
}, true);

check("EBIT stress", {
  screen: "MAIN-CFO-04",
  kind: "apv",
  question: "Nếu EBIT stress nặng hơn?",
  label: "EBIT stress −15→−30",
  before: { ebitStressPct: -15 },
  after: { ebitStressPct: -30 },
}, true);

check("Lease years", {
  screen: "MAIN-CFO-04",
  kind: "lease",
  question: "Thuê vs mua — đổi kỳ hạn?",
  label: "Lease years 5→8",
  before: { leaseYears: 5, leaseRatePct: 8 },
  after: { leaseYears: 8, leaseRatePct: 8 },
}, true);

check("Revenue delta", {
  screen: "MAIN-CFO-04",
  kind: "leverage",
  question: "Nếu doanh thu đổi?",
  label: "Revenue +10%",
  before: { revDeltaPct: 0 },
  after: { revDeltaPct: 10 },
}, true);

check("CF scenario tab", {
  screen: "MAIN-CF-02",
  kind: "cash",
  question: "Kịch bản nào làm thanh khoản căng?",
  label: "Switch Cơ sở → Stress AP",
  before: { scenario: "coso" },
  after: { scenario: "stressap" },
}, true);

check("AR delay", {
  screen: "MAIN-APAR-01",
  kind: "ar",
  question: "Nếu khách trả chậm thêm?",
  label: "Extra delay 0→15 days",
  before: { extraDelayDays: 0 },
  after: { extraDelayDays: 15 },
}, true);

check("Credit util", {
  screen: "MAIN-CFO-02",
  kind: "credit",
  question: "Nếu tăng sử dụng hạn mức?",
  label: "Util 72→90%",
  before: { utilPct: 72 },
  after: { utilPct: 90 },
}, true);

/* —— Domain expansion —— */
check("Cash position", {
  screen: "MAIN-CF-01",
  kind: "cash-position",
  question: "Nếu tiền vào chậm / chi tăng?",
  label: "Inflow delay 0→14 + expense +10%",
  before: { inflowDelayDays: 0, expenseBumpPct: 0 },
  after: { inflowDelayDays: 14, expenseBumpPct: 10 },
}, true);

check("AP pull", {
  screen: "MAIN-APAR-02",
  kind: "ap",
  question: "Nếu phải trả dồn sớm?",
  label: "Pay pull 0→10 days",
  before: { payPullDays: 0 },
  after: { payPullDays: 10 },
}, true);

check("Funding need", {
  screen: "MAIN-CFO-05",
  kind: "funding",
  question: "Nếu nhu cầu vốn tăng?",
  label: "Funding need 0→12 tỷ",
  before: { fundingNeedBn: 0 },
  after: { fundingNeedBn: 12 },
}, true);

check("Facility util", {
  screen: "SET-CFO-03",
  kind: "facility",
  question: "Nếu tăng dùng sổ hạn mức?",
  label: "Facility util 40→80%",
  before: { facilityUtilPct: 40 },
  after: { facilityUtilPct: 80 },
}, true);

check("Governance focus", {
  screen: "MAIN-GOV-01",
  kind: "governance",
  question: "Điều gì đang được theo dõi?",
  label: "Focus sources → preview",
  before: { focusStep: "sources" },
  after: { focusStep: "preview" },
}, true);

check("Period span", {
  screen: "SET-SYS-05",
  kind: "period",
  question: "Đang so sánh kỳ nào?",
  label: "Span QoQ → YoY",
  before: { compareSpan: "qoq" },
  after: { compareSpan: "yoy" },
}, true);

/* ScenarioState wiring */
S.reset("MAIN-CFO-04", { perspective: "wc", inputs: { dso: 45, dpo: 30, debtPct: 60 } });
var applied = E.applyToState("wc", { dso: 55, dpo: 30, debtPct: 60 });
var st = S.get();
var stateOk =
  st.notADecision === true &&
  st.mode === "SIMULATION" &&
  st.explanation === applied.explanation &&
  st.inputs.dso === 55;
pushRow(
  "MAIN-CFO-04",
  "ScenarioState",
  "Shared state stores outcome",
  "applyToState",
  "state stores outcome",
  true,
  stateOk ? "PASS" : "FAIL",
  stateOk ? "—" : "state mismatch"
);

/* DomainAdapters: every listed screen has a contract + engine kind */
var expectedScreens = [
  "MAIN-CF-01",
  "MAIN-CF-02",
  "MAIN-APAR-01",
  "MAIN-APAR-02",
  "MAIN-CFO-02",
  "MAIN-CFO-05",
  "SET-CFO-03",
  "MAIN-CFO-04",
  "MAIN-GOV-01",
  "SET-SYS-05",
];
var adapterOk = true;
var adapterIssue = "—";
expectedScreens.forEach(function (id) {
  var c = A.get(id);
  if (!c) {
    adapterOk = false;
    adapterIssue = "missing contract " + id;
  }
});
var listed = A.list();
if (listed.length !== expectedScreens.length) {
  adapterOk = false;
  adapterIssue = "list length " + listed.length;
}
pushRow(
  "PLATFORM",
  "DomainAdapters",
  "Same interaction model across domains",
  "list contracts",
  "10 screen contracts",
  true,
  adapterOk ? "PASS" : "FAIL",
  adapterIssue
);

/* No duplicated screen calculation — engine owns all kinds used by adapters */
var kinds = {};
expectedScreens.forEach(function (id) {
  var c = A.get(id);
  if (c.kind) kinds[c.kind] = true;
  if (c.kindFromPerspective) {
    ["wc", "apv", "lease", "leverage"].forEach(function (k) {
      kinds[k] = true;
    });
  }
});
var kindOk = true;
var kindIssue = "—";
Object.keys(kinds).forEach(function (k) {
  var r = E.recalculate(k, {});
  if (!r.explanation || r.explanation.indexOf("Chưa có công thức") === 0) {
    kindOk = false;
    kindIssue = "missing kind " + k;
  }
});
pushRow(
  "PLATFORM",
  "InteractionEngine",
  "No screen-specific calculation",
  "all adapter kinds resolve",
  "engine kinds wired",
  true,
  kindOk ? "PASS" : "FAIL",
  kindIssue
);

var out = { fails: fails, pass: rows.filter(function (r) { return r.result === "PASS"; }).length, rows: rows };
fs.writeFileSync(path.join(dir, "_interaction-selftest-out.json"), JSON.stringify(out, null, 2));
console.log(JSON.stringify({ fails: out.fails, pass: out.pass, total: rows.length }));
process.exit(fails ? 1 : 0);
