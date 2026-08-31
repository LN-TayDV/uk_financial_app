/**
 * Gate smoke R16–R18 on decision _src screens (static markup + markers).
 * Usage: node screens/_tools/_gate-l1-bone.js
 */
const fs = require("fs");
const path = require("path");
const root = path.join(__dirname, "..", "_src", "screens");
const ids = fs.readdirSync(root).filter((d) => {
  const p = path.join(root, d, "section.html");
  if (!fs.existsSync(p)) return false;
  const h = fs.readFileSync(p, "utf8");
  return /data-dd-role="[^"]*decision/.test(h) || d === "HOME-00";
});
const report = [];
ids.forEach((id) => {
  const h = fs.readFileSync(path.join(root, id, "section.html"), "utf8");
  const issues = [];
  if (/data-fd-timebar/.test(h)) {
    const m = h.match(/data-fd-controls="([^"]*)"/);
    if (!m) issues.push("R18 missing data-fd-controls");
    else if (/\bmode\b/.test(m[1]) && /MAIN-CF-|MAIN-CFO-|MAIN-APAR-/.test(id)) {
      issues.push("R18 mode in controls (prefer hide for fixed RANGE)");
    }
  }
  if (/CT neo|formulas-map|RANGE · Position/i.test(h.replace(/data-fd-formula-refs[^>]*>/g, ">"))) {
    /* only flag visible-ish jargon in status/meta lines */
    if (/fd-timebar__status[^>]*>[^<]*(CT neo|formulas-map)/i.test(h)) issues.push("R16 jargon in status");
  }
  /* R16/R17: không còn meta kỳ/phạm vi/nguồn tĩnh dưới H1 */
  if (/dd-header__meta/.test(h) || /Kỳ\s*dữ liệu\s*:/.test(h)) {
    issues.push("R16/R17 static period meta under H1 (use timebar/status only)");
  }
  /* Vùng 2 bắt buộc trên HOME + ma trận Decision */
  if (/^HOME-00$|^MAIN-CF-0[123]$|^MAIN-APAR-0[12]$|^MAIN-CFO-0[128]$/.test(id)) {
    if (!/data-fd-timebar/.test(h)) issues.push("R18 missing Vùng2 timebar under H1");
  }
  if (id === "HOME-00") {
    if (/id="home-dd-actions"[^>]*\bhidden\b/.test(h)) {
      issues.push("HOME Vùng1 #home-dd-actions still hidden");
    }
    if (!/aria-label="Thao tác dữ liệu"/.test(h) && !/data-fd-timebar/.test(h)) {
      issues.push("HOME missing Vùng2");
    }
  }
  /* R16 — museum / builder-note on Decision L1 */
  if (
    /Chế độ KT|FILING_2COL|G4:\s*dual|UI-PERIOD-BAR|Sang màn liên quan|waterfall bên dưới|kiểm chứng vị thế ở trên|bảng RANGE 5Y/i.test(
      h
    )
  ) {
    issues.push("R16 museum/builder jargon on L1");
  }
  if (/class="dd-note"/i.test(h) && /data-dd-role="[^"]*decision/i.test(h)) {
    issues.push("R16 dd-note still on Decision L1");
  }
  report.push({ id, ok: issues.length === 0, issues });
});
const bad = report.filter((r) => !r.ok);
console.log(JSON.stringify({ checked: report.length, fail: bad.length, bad }, null, 2));
process.exit(bad.length ? 1 : 0);
