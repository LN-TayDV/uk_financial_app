const fs = require("fs");
const path = require("path");
const ROOT = path.join(__dirname, "..", "_src", "screens");

function fix(id) {
  const p = path.join(ROOT, id, "section.html");
  let h = fs.readFileSync(p, "utf8");
  const open = (h.match(/<div\b/gi) || []).length;
  const close = (h.match(/<\/div>/gi) || []).length;
  if (close !== open + 1) {
    console.log(id, "skip", open + "/" + close);
    return;
  }
  /* Prefer remove a lone </div> immediately before </main> */
  let next = h.replace(/\s*<\/div>\s*(<\/main>)/i, "\n    $1");
  if (next === h) {
    next = h.replace(/(<main class="content">)\s*<\/div>\s*/i, "$1\n");
  }
  if (next === h) {
    /* remove first orphan after header */
    next = h.replace(/(<\/header>\s*)<\/div>\s*/i, "$1");
  }
  fs.writeFileSync(p, next, "utf8");
  const o2 = (next.match(/<div\b/gi) || []).length;
  const c2 = (next.match(/<\/div>/gi) || []).length;
  console.log(id, open + "/" + close, "->", o2 + "/" + c2);
}

["MAIN-APAR-01", "MAIN-CF-01"].forEach(fix);
