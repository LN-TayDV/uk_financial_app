#!/usr/bin/env node
/**
 * Audit 48 SPA screens against the decision grammar (SPA-REFERENCE-UX / Screen Role Map):
 * dd-header, dd-position (5-col), fd-primary-focus (1 CTA), Sim modal, chart-table pairing (evidence),
 * data-dd-role stamp. Read-only — prints a gap table grouped by role.
 *
 *   node _tools/_audit-decision-grammar.js
 */
const fs = require("fs");
const path = require("path");

const spaDir = path.resolve(__dirname, "..");
const src = path.join(spaDir, "_src");
const skillsRoot = path.resolve(spaDir, "..", "..");
const fnSrc = path.join(skillsRoot, "fn-screen", "src");
const regPath = path.join(skillsRoot, "fn-screen", "registry", "FN-SCREEN-REGISTRY.md");

function readUtf8(p) {
  let raw = fs.readFileSync(p);
  if (raw.length >= 3 && raw[0] === 0xef && raw[1] === 0xbb && raw[2] === 0xbf) raw = raw.slice(3);
  return raw.toString("utf8");
}

function loadRegistry() {
  const spaToFin = new Map();
  const lines = readUtf8(regPath).split(/\r?\n/);
  const rowRe = /^\|\s*(FIN\d+[A-Z]?)\s*\|\s*[^|]+\|\s*([^|]+)\|/;
  for (const line of lines) {
    const m = line.match(rowRe);
    if (!m) continue;
    const fin = m[1];
    if (fin === "FIN") continue;
    const spaRaw = m[2].trim();
    if (/^[A-Z][A-Z0-9-]*$/.test(spaRaw)) spaToFin.set(spaRaw, fin);
  }
  return spaToFin;
}

const order = readUtf8(path.join(src, "rest", "screen-order.txt"))
  .split(/\r?\n/)
  .map((s) => s.trim())
  .filter((s) => s !== "" && !/^\s*#/.test(s));

const spaToFin = loadRegistry();

// Nav group per SPA-IA-PLACEMENT §2/§4 (approx from Screen Role Map / IA doc)
const NAV_GROUP = {
  "HOME-00": "home",
  "MAIN-CF-01": "cf", "MAIN-CF-02": "cf", "MAIN-CF-03": "cf", "MAIN-CF-04": "defer",
  "MAIN-APAR-01": "apar", "MAIN-APAR-02": "apar",
  "MAIN-CFO-01": "cfo", "MAIN-CFO-02": "cfo", "MAIN-CFO-05": "cfo", "MAIN-CFO-08": "cfo",
  "MAIN-CFO-04": "rehearsal",
  "MAIN-CFO-03": "defer", "MAIN-CFO-06": "defer", "MAIN-CFO-07": "defer", "MAIN-CFO-09": "defer",
  "MAIN-DATA-01": "intake", "MAIN-DATA-02": "intake", "MAIN-DATA-03": "intake",
  "MAIN-DATA-04": "intake", "MAIN-DATA-05": "intake", "MAIN-DATA-06": "intake",
  "MAIN-GOV-01": "intake", "SET-SYS-05": "intake",
  "SET-CF-01": "set-cf", "SET-CF-02": "set-cf", "SET-CF-03": "defer",
  "SET-APAR-01": "set-apar",
  "SET-CFO-01": "set-cfo", "SET-CFO-02": "set-cfo", "SET-CFO-03": "set-cfo", "SET-CFO-04": "set-cfo",
  "SET-DATA-01": "set-data", "SET-DATA-02": "set-data", "SET-DATA-03": "set-data",
  "SET-SYS-01": "set-sys", "SET-SYS-02": "set-sys", "SET-SYS-03": "set-sys", "SET-SYS-04": "set-sys", "SET-SYS-07": "set-sys",
  "MAIN-FORM-01": "set-form", "MAIN-FORM-02": "set-form", "SET-FORM-01": "set-form", "SET-FORM-02": "set-form",
  "MAIN-SIIF-00": "defer",
  "UI-EXPLAIN": "(none)", "UI-PERIOD-BAR": "(none)", "OBSERVE-00": "(none)",
};

function readSection(id) {
  const fin = spaToFin.get(id);
  if (fin) {
    const p = path.join(fnSrc, fin, "section.html");
    if (fs.existsSync(p)) return { html: readUtf8(p), fin };
  }
  const legacy = path.join(src, "screens", id, "section.html");
  if (fs.existsSync(legacy)) return { html: readUtf8(legacy), fin: fin || null };
  return { html: null, fin: fin || null };
}

function checkOne(id) {
  const { html, fin } = readSection(id);
  if (html == null) return { id, fin, missing: true };

  const role = (html.match(/data-dd-role="([^"]+)"/) || [])[1] || null;
  const hasHeader = /class="dd-header"/.test(html);
  const hasQuestionH1 = /dd-header__?kicker|dd-header/.test(html) && /<h1/.test(html);
  const hasPosition = /class="[^"]*dd-position/.test(html);
  const hasPrimaryFocus = /fd-primary-focus/.test(html);

  // Scope "1 CTA chính" check to the actual L1 action row (fd-primary-focus__actions),
  // not the whole page — timebar/time-preset/local sub-panel buttons are separate concerns.
  const actionsBlockMatch = html.match(/<div class="fd-primary-focus__actions">([\s\S]*?)<\/div>/);
  const actionsBlock = actionsBlockMatch ? actionsBlockMatch[1] : "";
  const primaryBtnCount = (actionsBlock.match(/btn-primary/g) || []).length;
  // Raw hash-jump inside that same L1 action row = real Focus Pattern violation.
  const hashJumpInActionsRow = /href="#(MAIN|SET)-[A-Z0-9-]+"/.test(actionsBlock);

  const hasSimModal = /data-fd-open-sim|data-fd-sim-panel/.test(html);
  const hasChart = /chart-host|ech-|echarts/.test(html);
  const hasTable = /<table/.test(html);
  const hasTabs = /class="tabs"/.test(html);
  // Whole-page hash-jump, excluding the always-allowed period badge (#SET-SYS-05 chrome anchor).
  const bodyForHashCheck = html.replace(/href="#SET-SYS-05"/g, "");
  const hasHashJumpAnywhere = /href="#(MAIN|SET)-[A-Z0-9-]+"/.test(bodyForHashCheck);
  const hasExplain = /data-fd-explain|openUiExplain|UI-EXPLAIN/.test(html);
  const hasGuide = /data-fd-guide/.test(html);

  return {
    id, fin, missing: false, role,
    hasHeader, hasQuestionH1, hasPosition, hasPrimaryFocus, primaryBtnCount,
    hasSimModal, hasChart, hasTable, hasTabs, hashJumpInActionsRow, hasHashJumpAnywhere, hasExplain, hasGuide,
  };
}

const results = order.map(checkOne);

const byGroup = {};
for (const r of results) {
  const g = NAV_GROUP[r.id] || "?";
  (byGroup[g] = byGroup[g] || []).push(r);
}

const DECISION_ROLES = new Set(["decision", "decision-drill", "rehearsal"]);

console.log("=== GAP REPORT — decision grammar, 48 SPA screens ===\n");
for (const g of Object.keys(byGroup).sort()) {
  console.log(`## nav:${g}`);
  for (const r of byGroup[g]) {
    if (r.missing) { console.log(`  ${r.id.padEnd(16)} MISSING section.html (fin=${r.fin})`); continue; }
    const flags = [];
    if (!r.role) flags.push("NO-ROLE");
    if (DECISION_ROLES.has(r.role)) {
      if (!r.hasHeader) flags.push("no-dd-header");
      if (!r.hasPosition) flags.push("no-dd-position");
      if (!r.hasPrimaryFocus) flags.push("no-primary-focus");
      if (r.hasPrimaryFocus && r.primaryBtnCount === 0) flags.push("no-btn-primary(CTA)-in-focus-row");
      if (r.hasPrimaryFocus && r.primaryBtnCount > 1) flags.push(`multi-btn-primary(${r.primaryBtnCount})-in-focus-row`);
      if (r.hasChart && !r.hasTable) flags.push("chart-without-table");
      if (r.hashJumpInActionsRow) flags.push("HASH-JUMP-in-L1-action-row(violates focus pattern)");
    }
    if (r.role === "setting" || r.role === "intake") {
      if (r.hasSimModal) flags.push("fake-Sim-on-setting/intake");
    }
    const tag = flags.length ? flags.join(" | ") : "ok";
    console.log(`  ${r.id.padEnd(16)} role=${(r.role || "-").padEnd(15)} fin=${(r.fin || "-").padEnd(9)} ${tag}`);
  }
  console.log("");
}

const flagged = results.filter((r) => {
  if (r.missing) return true;
  if (!r.role) return true;
  if (DECISION_ROLES.has(r.role)) {
    return !r.hasHeader || !r.hasPosition || !r.hasPrimaryFocus ||
      (r.hasPrimaryFocus && (r.primaryBtnCount === 0 || r.primaryBtnCount > 1)) ||
      (r.hasChart && !r.hasTable) || r.hashJumpInActionsRow;
  }
  if ((r.role === "setting" || r.role === "intake") && r.hasSimModal) return true;
  return false;
});
console.log(`=== TOTAL FLAGGED: ${flagged.length} / ${results.length} ===`);
console.log(flagged.map((r) => r.id).join(", "));
