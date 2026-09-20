/**
 * Vietnamese Decision SPA self-test
 * Run: node vietnamese-decision-spa-selftest.js
 */
var fs = require("fs");
var path = require("path");
var vm = require("vm");

var dir = __dirname;
var sandbox = {
  console: console,
  document: {
    body: { classList: { add: function () {}, remove: function () {}, toggle: function () {} } },
    getElementById: function () {
      return null;
    },
    querySelector: function () {
      return null;
    },
    querySelectorAll: function () {
      return [];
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
sandbox.globalThis = sandbox;
sandbox.global = sandbox;

vm.runInNewContext(
  fs.readFileSync(path.join(dir, "vietnamese-decision-spa.js"), "utf8"),
  sandbox,
  { filename: "vietnamese-decision-spa.js" }
);

var V = sandbox.VietnameseDecisionSpa;
var expected = [
  "HOME-00",
  "OBSERVE-00",
  "MAIN-CF-01",
  "MAIN-CF-02",
  "MAIN-APAR-01",
  "MAIN-APAR-02",
  "MAIN-CFO-02",
  "MAIN-CFO-04",
  "MAIN-CFO-05",
  "SET-CFO-03",
  "MAIN-DATA-02",
  "MAIN-GOV-01",
  "SET-SYS-05",
];
var fails = 0;
expected.forEach(function (id) {
  if (!V.isProduct(id)) {
    fails++;
    console.error("missing product", id);
  }
});
if (Object.keys(V.PRODUCT).length !== expected.length) {
  fails++;
  console.error("product count", Object.keys(V.PRODUCT).length);
}
if (!V.JOURNEY_STEPS || V.JOURNEY_STEPS.length !== 7) {
  fails++;
  console.error("journey steps", V.JOURNEY_STEPS && V.JOURNEY_STEPS.length);
}
/* off-path */
if (V.isProduct("MAIN-FORM-01") || V.isProduct("MAIN-CFO-03")) {
  fails++;
  console.error("off-path wrongly included");
}

console.log(JSON.stringify({ fails: fails, product: expected.length, journey: 7 }));
process.exit(fails ? 1 : 0);
