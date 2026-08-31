/**
 * Restore corrupted section.html from fn-spa staged copy when UTF-8 broke.
 * Then re-apply timebar fetch rewrite for decision screens.
 */
const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");

const LIVE = path.join(__dirname, "..", "_src", "screens");
const STAGED = path.join(
  __dirname,
  "..",
  "..",
  "..",
  "..",
  "fn-spa",
  "screens",
  "_src",
  "screens"
);

const CONG = "C\u00F4ng ty"; // Công ty

function stripBom(buf) {
  if (buf[0] === 0xef && buf[1] === 0xbb && buf[2] === 0xbf) return buf.slice(3);
  return buf;
}

function isCorrupt(t) {
  if (t.includes("\uFFFD")) return true;
  if (t.includes("`n        class")) return true;
  if (/Demo ABC/.test(t) && !t.includes(CONG)) return true;
  // known mojibake from PowerShell Set-Content
  if (t.includes("C\u00c3\u008ang") || t.indexOf("C\u00c3") >= 0 && !t.includes(CONG)) {
    if (/Demo ABC/.test(t)) return true;
  }
  return false;
}

function looksGood(t) {
  return t.includes(CONG) && !t.includes("\uFFFD");
}

const restored = [];
const stillBad = [];
let skippedOk = 0;

if (!fs.existsSync(STAGED)) {
  console.error("No staged path", STAGED);
  process.exit(1);
}

for (const id of fs.readdirSync(LIVE)) {
  const liveFile = path.join(LIVE, id, "section.html");
  const stagedFile = path.join(STAGED, id, "section.html");
  if (!fs.existsSync(liveFile)) continue;
  const liveText = stripBom(fs.readFileSync(liveFile)).toString("utf8");
  if (!isCorrupt(liveText)) {
    skippedOk++;
    continue;
  }
  if (!fs.existsSync(stagedFile)) {
    stillBad.push({ id, reason: "corrupt + no staged" });
    continue;
  }
  const stagedText = stripBom(fs.readFileSync(stagedFile)).toString("utf8");
  if (!looksGood(stagedText)) {
    stillBad.push({ id, reason: "staged also bad" });
    continue;
  }
  fs.writeFileSync(liveFile, stagedText, { encoding: "utf8" });
  restored.push(id);
}

console.log(JSON.stringify({ restored, stillBad, skippedOk }, null, 2));

const rewrite = path.join(__dirname, "_rewrite-timebar-fetch.js");
if (fs.existsSync(rewrite) && restored.length) {
  execFileSync(process.execPath, [rewrite], { stdio: "inherit" });
}

// verify decision screens still have Cong ty after rewrite
const check = ["MAIN-CF-01", "MAIN-CF-02", "MAIN-APAR-02"];
for (const id of check) {
  const t = fs.readFileSync(path.join(LIVE, id, "section.html"), "utf8");
  console.log(id, "cong=", t.includes(CONG), "fetch=", t.includes("fd-timebar__fetch"));
}
