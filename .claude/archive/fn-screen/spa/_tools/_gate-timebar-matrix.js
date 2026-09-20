/**
 * Gate R16–R18 — timebar matrix + fetch-block structure (static audit on _src).
 */
const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..", "_src", "screens");
const EXPECT = {
  "HOME-00": { controls: "preset,asOf", presets: ["4Q", "8Q"] },
  "MAIN-CF-01": { controls: "preset,asOf,range", presets: ["4W", "13W", "90D"] },
  "MAIN-CF-02": { controls: "preset,asOf,range", presets: ["4W", "13W", "90D"] },
  "MAIN-CF-03": { controls: "preset,asOf,range", presets: ["3Y", "5Y"] },
  "MAIN-APAR-01": { controls: "preset,asOf,range", presets: ["12M", "24M"], month: true },
  "MAIN-APAR-02": { controls: "preset,asOf,range", presets: ["12M", "24M"], month: true },
  "MAIN-CFO-01": { controls: "preset,asOf,range", presets: ["4Q", "8Q"] },
  "MAIN-CFO-02": { controls: "preset,asOf,range", presets: ["4Q", "8Q"], ban: ["24M"] },
  "MAIN-CFO-08": { controls: "preset,asOf,range", presets: ["4Q", "8Q"] },
};

let fail = 0;
const rows = [];

for (const id of Object.keys(EXPECT)) {
  const file = path.join(ROOT, id, "section.html");
  const html = fs.readFileSync(file, "utf8");
  const exp = EXPECT[id];
  const issues = [];
  if (!/data-fd-timebar/.test(html)) issues.push("no timebar");
  if (!/fd-timebar__fetch|data-fd-time-fetch/.test(html)) issues.push("no fetch block");
  if (!new RegExp('data-fd-controls="' + exp.controls + '"').test(html)) {
    issues.push("controls mismatch");
  }
  for (const p of exp.presets) {
    if (!new RegExp('data-fd-time-preset="' + p + '"').test(html)) issues.push("missing preset " + p);
  }
  if (exp.ban) {
    for (const b of exp.ban) {
      if (new RegExp('data-fd-time-preset="' + b + '"').test(html)) issues.push("banned preset " + b);
    }
  }
  if (exp.month && !/type="month"/.test(html)) issues.push("need month inputs");
  if (!/data-fd-ctrl-name=/.test(html)) issues.push("missing ctrl names");
  if (!/data-fd-time-apply/.test(html)) issues.push("missing Apply");
  if (!/data-fd-time-status/.test(html)) issues.push("missing status");
  if (!/Kỳ xem nhanh/.test(html)) issues.push("missing biz label Kỳ xem nhanh");
  if (!/Ngày tham chiếu/.test(html)) issues.push("missing biz label Ngày tham chiếu");
  if (/data-fd-ctrl-name="Từ → Đến"|fd-timebar__label">Từ → Đến/.test(html)) {
    issues.push("technical label Từ → Đến");
  }
  if (/data-fd-ctrl-name="Preset kỳ"|fd-timebar__label">Preset/.test(html)) {
    issues.push("technical label Preset");
  }
  /* mode must be hidden or not in controls */
  if (/data-fd-controls="[^"]*mode/.test(html)) issues.push("mode in controls (should be hidden)");
  const ok = issues.length === 0;
  if (!ok) fail++;
  rows.push({ id, ok, issues });
}

console.log(JSON.stringify({ fail, pass: rows.length - fail, rows }, null, 2));
process.exit(fail ? 1 : 0);
