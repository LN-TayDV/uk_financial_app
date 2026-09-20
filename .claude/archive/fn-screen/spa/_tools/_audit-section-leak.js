/** Detect premature </main> / content outside main / unclosed btn-row before </main> */
const fs = require("fs");
const path = require("path");
const ROOT = path.join(__dirname, "..", "_src", "screens");
const bad = [];

for (const id of fs.readdirSync(ROOT)) {
  const p = path.join(ROOT, id, "section.html");
  if (!fs.existsSync(p)) continue;
  const h = fs.readFileSync(p, "utf8");
  const issues = [];
  const mainOpen = h.search(/<main[\s>]/i);
  const mainClose = h.search(/<\/main>/i);
  const secClose = h.lastIndexOf("</section>");
  if (mainOpen < 0) issues.push("NO_MAIN");
  if (mainClose < 0) issues.push("NO_MAIN_CLOSE");
  if (mainOpen >= 0 && mainClose >= 0) {
    const afterMain = h.slice(mainClose + 7, secClose > mainClose ? secClose : h.length);
    /* Significant markup after </main> before </section> (except whitespace/comments) */
    const significant = afterMain
      .replace(/<!--[\s\S]*?-->/g, "")
      .replace(/<script[\s\S]*?<\/script>/gi, "")
      .trim();
    if (significant.length > 40) {
      /* modal outside main is OK if still in section — but btn-row leak is not */
      if (/btn-row|Làm mới|class="card"|class="panel"|dd-section|fd-primary/i.test(significant)) {
        issues.push("LEAK_AFTER_MAIN");
      } else if (/modalMask|modalBox/.test(significant) && significant.length > 80) {
        issues.push("MODAL_AFTER_MAIN"); /* warn — move inside section ok */
      }
    }
    /* </main> immediately after unclosed btn-row open */
    const before = h.slice(Math.max(0, mainClose - 180), mainClose);
    if (/<div class="btn-row"[^>]*>[\s\S]*?<button[\s\S]*$/i.test(before) && !/<\/div>\s*$/.test(before.trim())) {
      issues.push("BTNROW_UNCLOSED_BEFORE_MAIN");
    }
  }
  const openDiv = (h.match(/<div\b/gi) || []).length;
  const closeDiv = (h.match(/<\/div>/gi) || []).length;
  if (openDiv !== closeDiv) issues.push("DIV_" + openDiv + "/" + closeDiv);
  if (issues.length) bad.push({ id, issues });
}
console.log(JSON.stringify({ count: bad.length, bad }, null, 2));
process.exit(bad.length ? 1 : 0);
