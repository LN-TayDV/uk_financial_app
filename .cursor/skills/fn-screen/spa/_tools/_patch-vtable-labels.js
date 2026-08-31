/**
 * Add data-fd-vtable-label on viz blocks that lack it — derive from .card-h / aria-label.
 * Idempotent. Targets decision packs with many tables.
 */
const fs = require("fs");
const path = require("path");
const root = path.join(__dirname, "..", "_src", "screens");
const targets = [
  "MAIN-APAR-01",
  "MAIN-APAR-02",
  "MAIN-CF-01",
  "MAIN-CF-02",
  "MAIN-CFO-01",
  "MAIN-CFO-02",
  "MAIN-CFO-05",
];

function shorten(t) {
  return String(t || "")
    .replace(/\s+/g, " ")
    .replace(/\s*DATA-\d+.*$/i, "")
    .replace(/\s*[·•].*$/, "")
    .replace(/\s+Dải:.*$/i, "")
    .replace(/&amp;/g, "&")
    .trim()
    .slice(0, 42);
}

const OPEN_RE =
  /<(div|section)(\s+)(?![^>]*\bdata-fd-vtable-label\b)([^>]*\b(?:fd-viz-pair|fd-table-chart|fd-board-stack|fd-viz-spark)\b[^>]*)>/gi;

targets.forEach((id) => {
  const p = path.join(root, id, "section.html");
  if (!fs.existsSync(p)) return;
  let h = fs.readFileSync(p, "utf8");
  let added = 0;
  h = h.replace(OPEN_RE, (full, tag, sp, rest, offset) => {
    const slice = h.slice(offset, offset + 900);
    const mh = slice.match(/<div class="card-h">([^<]+)/);
    const ma = slice.match(/aria-label="([^"]+)"/);
    const lab = shorten((mh && mh[1]) || (ma && ma[1]) || "");
    if (!lab) return full;
    added++;
    return `<${tag}${sp}data-fd-vtable-label="${lab.replace(/"/g, "&quot;")}" ${rest}>`;
  });
  fs.writeFileSync(p, h);
  console.log(id, "+labels", added);
});
