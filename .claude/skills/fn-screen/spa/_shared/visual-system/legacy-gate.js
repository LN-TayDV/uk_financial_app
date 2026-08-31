/**
 * SPA-46 Legacy Removal Gate — Phase 1+2
 * Run: node legacy-gate.js
 */
var fs = require("fs");
var path = require("path");

var dir = __dirname;
var design = path.join(dir, "..", "design-language");
var spa = path.join(dir, "..", "..", "spa.html");
var html = fs.readFileSync(spa, "utf8");
var simplify = fs.readFileSync(path.join(dir, "legacy-simplify.js"), "utf8");

var rows = [];
var fails = 0;

function add(check, ok, detail) {
  if (!ok) fails++;
  rows.push({ check: check, result: ok ? "PASS" : "FAIL", detail: detail || "—" });
}

var docs = [
  "SPA-46-LEGACY-EXPERIENCE-AUDIT.md",
  "SPA-46-LEGACY-REMOVAL-REPORT.md",
  "SPA-46-COMPONENT-DEPRECATION-MATRIX.md",
  "SPA-46-OLD-VS-NEW-EXPERIENCE-MAP.md",
];
docs.forEach(function (d) {
  add("Doc-" + d, fs.existsSync(path.join(design, d)), d);
});

add("Legacy-Simplify-Module", /HANDLERS|legacy-collapsed|MOVE_TO_AUDIT/.test(simplify), "legacy-simplify.js");

var tier = ["MAIN-CF-01", "MAIN-CF-02", "MAIN-APAR-01", "MAIN-APAR-02", "MAIN-CFO-02", "MAIN-CFO-04", "MAIN-CFO-05"];
tier.forEach(function (id) {
  add("Handler-" + id, simplify.indexOf('"' + id + '"') >= 0, "simplify handler");
});

add("Spa-Script-Hook", /legacy-simplify\.js/.test(html), "spa.html script include");
add("Spa-Legacy-CSS", /legacy-collapsed|legacy-disclose/.test(html), "spa.html CSS");

add(
  "No-New-Decision-Dashboard",
  !/Decision Dashboard Constitution|decision-dashboard\.js/i.test(html + simplify),
  "no new DD feature"
);

add(
  "Escape-Hatch",
  /legacy=1|density=full/.test(simplify),
  "escape query"
);

var out = {
  fails: fails,
  pass: rows.filter(function (r) {
    return r.result === "PASS";
  }).length,
  total: rows.length,
  rows: rows,
};
console.log(JSON.stringify(out));
process.exit(fails ? 1 : 0);
