/**
 * Remove static .dd-header__meta (period/scope/source under H1) from all _src screens.
 * SSOT for window = timebar + [data-fd-time-status].
 */
const fs = require("fs");
const path = require("path");
const root = path.join(__dirname, "..", "_src", "screens");
let filesChanged = 0;
let blocks = 0;
const leftover = [];

for (const id of fs.readdirSync(root)) {
  const p = path.join(root, id, "section.html");
  if (!fs.existsSync(p)) continue;
  let h = fs.readFileSync(p, "utf8");
  const before = h;
  const re = /\s*<div class="dd-header__meta">[\s\S]*?<\/div>/g;
  const matches = h.match(re);
  if (matches) blocks += matches.length;
  h = h.replace(re, "");
  if (h !== before) {
    fs.writeFileSync(p, h, "utf8");
    filesChanged++;
  }
  const after = fs.readFileSync(p, "utf8");
  if (/dd-header__meta/.test(after) || /Kỳ dữ liệu:/.test(after)) leftover.push(id);
}

console.log(JSON.stringify({ filesChanged, blocksRemoved: blocks, leftover }, null, 2));
process.exit(leftover.length ? 1 : 0);
