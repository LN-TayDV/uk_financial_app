/**
 * One-shot recursive audit — R5/R16/R18/R20/R21 smells across _src screens.
 * Usage: node screens/_tools/_audit-r-recursive.js
 *
 * Lesson (wave 7): ignore hidden/parked markup; chrome UI-PERIOD-BAR ≠ MAIN timebar;
 * R21 labels optional when .card-h / panel id exists (runtime derives).
 */
const fs = require("fs");
const path = require("path");
const root = path.join(__dirname, "..", "_src", "screens");
const screens = fs.readdirSync(root).filter((d) => fs.statSync(path.join(root, d)).isDirectory());
const findings = [];

function stripHiddenBlocks(html) {
  return html
    .replace(/<[^>]+(?:\bhidden\b|aria-hidden\s*=\s*["']true["'])[^>]*>[\s\S]*?<\/[^>]+>/gi, "")
    .replace(/<!--[\s\S]*?-->/g, "");
}

screens.forEach((id) => {
  const p = path.join(root, id, "section.html");
  if (!fs.existsSync(p)) return;
  const h = fs.readFileSync(p, "utf8");
  const role = (h.match(/data-dd-role="([^"]+)"/) || [])[1] || "?";
  const issues = [];
  const visible = stripHiddenBlocks(h);

  /* R5 — chỉ L1 visible; HOME hub được phép; bỏ qua nút trong khối hidden/park */
  if (/decision/.test(role) && id !== "HOME-00") {
    const jump = [];
    const re = /<a[^>]*class="[^"]*btn[^"]*"[^>]*href="#(MAIN-[^"]+)"/g;
    let m;
    while ((m = re.exec(h))) {
      const ctx = h.slice(Math.max(0, m.index - 350), m.index);
      if (/\bhidden\b|aria-hidden\s*=\s*["']true["']|data-fd-park/.test(ctx)) continue;
      jump.push(m[1]);
    }
    if (jump.length) {
      issues.push("R5 L1-ish btn→#" + jump.slice(0, 4).join(","));
    }
  }

  /* R18 — MAIN timebar only (chrome period bar có thể khác contract) */
  if (h.includes("data-fd-timebar") && role !== "chrome" && !/^UI-/.test(id)) {
    if (!/data-fd-l1\s*=\s*["']keep["']/.test(h)) issues.push("R18 timebar missing data-fd-l1=keep");
    if (!/data-fd-row\s*=\s*["']2["']/.test(h)) issues.push("R18 timebar missing data-fd-row=2");
  }

  if (/CT neo|RANGE · Position/.test(visible)) issues.push("R16 jargon candidate");

  /* R21 — thiếu nhãn tường minh *và* không có card-h / panel id để derive */
  const tables = (h.match(/<table/g) || []).length;
  if (tables >= 4 && /decision/.test(role) && !h.includes("data-fd-vtable-label")) {
    const canDerive = /class="card-h"|id="panel-/.test(h);
    if (!canDerive) issues.push("R21 multi-table without label/derive (n=" + tables + ")");
  }

  if (issues.length) findings.push({ id, role, issues });
});

console.log(JSON.stringify({ screenCount: screens.length, hitCount: findings.length, findings }, null, 2));
