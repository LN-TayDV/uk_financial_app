/** Audit _src screen sections for broken HTML structure */
const fs = require("fs");
const path = require("path");
const ROOT = path.join(__dirname, "..", "_src", "screens");
const bad = [];
for (const id of fs.readdirSync(ROOT)) {
  const p = path.join(ROOT, id, "section.html");
  if (!fs.existsSync(p)) continue;
  const h = fs.readFileSync(p, "utf8");
  const hasMain = /<main[\s>]/.test(h);
  const openDiv = (h.match(/<div\b/gi) || []).length;
  const closeDiv = (h.match(/<\/div>/gi) || []).length;
  const openSec = (h.match(/<section\b/gi) || []).length;
  const closeSec = (h.match(/<\/section>/gi) || []).length;
  const orphanTop = /<header class="topbar">\s*<\/div>/.test(h);
  const mainBeforeHeader =
    hasMain && h.indexOf("<main") < h.indexOf('class="topbar"') && h.indexOf('class="topbar"') > 0;
  const issues = [];
  if (!hasMain) issues.push("NO_MAIN");
  if (orphanTop) issues.push("ORPHAN_TOPBAR");
  if (openDiv !== closeDiv) issues.push("DIV_" + openDiv + "/" + closeDiv);
  if (openSec !== closeSec) issues.push("SEC_" + openSec + "/" + closeSec);
  if (mainBeforeHeader) issues.push("MAIN_BEFORE_TOPBAR");
  /* content outside main: tabs as sibling of broken header */
  if (orphanTop || !hasMain) issues.push("LIKELY_LEAK");
  if (issues.length) bad.push({ id, issues, len: h.length });
}
console.log(JSON.stringify({ count: bad.length, bad }, null, 2));
process.exit(bad.length ? 1 : 0);
