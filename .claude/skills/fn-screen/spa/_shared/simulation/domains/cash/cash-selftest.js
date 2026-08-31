/**
 * Cash Domain self-test — Reference Domain
 * Run: node cash-selftest.js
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
};
sandbox.window = sandbox;
sandbox.global = sandbox;
sandbox.globalThis = sandbox;

function load(name) {
  vm.runInNewContext(fs.readFileSync(path.join(dir, name), "utf8"), sandbox, { filename: name });
}

load("cash-simulation-world.js");

var W = sandbox.CashSimulationWorld;
var fails = 0;
var rows = [];

function check(name, ok, detail) {
  if (!ok) fails++;
  rows.push({ name: name, result: ok ? "PASS" : "FAIL", detail: detail || "—" });
}

var base = W.applyAssumptions({});
var delayed = W.applyAssumptions({ paymentDelayDays: 15 });
var costly = W.applyAssumptions({ costIncreasePct: 12 });
var stress = W.forecastFromScenario("stressap");
var calm = W.forecastFromScenario("coso");

check("series-length", base.series && base.series.length >= 6, base.series.length);
check("base-not-decision", base.notADecision === true && base.mode === "SIMULATION");
check(
  "delay-lowers-balance",
  delayed.metrics.lowBn < base.metrics.lowBn || delayed.metrics.cashBn <= base.metrics.cashBn,
  delayed.metrics.lowBn + " vs " + base.metrics.lowBn
);
check("cost-raises-pressure", costly.metrics.pressure >= base.metrics.pressure, costly.metrics.pressure);
check("stress-worse-than-base", stress.metrics.lowBn < calm.metrics.lowBn, stress.metrics.lowBn);
check("explanation-vi", /mô phỏng|Nếu|thu|chi/i.test(base.explanation) && base.explanation.length > 40);
check(
  "no-architecture-leak",
  !/ScenarioState|TruthStore|Adapter|InteractionEngine|Domain Model/i.test(base.explanation)
);
check(
  "no-authority",
  !/"approved"\s*:\s*true/.test(JSON.stringify(delayed)) && delayed.notADecision === true
);
check("trend-cause", !!(base.trendCause && base.trendCause.length > 20));
check("table-fields", base.series[1].inflow != null && base.series[1].outflow != null && base.series[1].delta != null);

var pos = W.positionFromEngineInputs({ inflowDelayDays: 10, expenseBumpPct: 5 });
check("engine-input-bridge", pos.assumptions.paymentDelayDays === 10 && pos.metrics.cashBn != null);

var out = { fails: fails, pass: rows.filter(function (r) { return r.result === "PASS"; }).length, rows: rows };
fs.writeFileSync(path.join(dir, "_cash-selftest-out.json"), JSON.stringify(out, null, 2));
console.log(JSON.stringify({ fails: out.fails, pass: out.pass, total: rows.length }));
process.exit(fails ? 1 : 0);
