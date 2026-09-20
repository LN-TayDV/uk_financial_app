const fs = require("fs");
const path = require("path");
const skills = path.resolve(__dirname, "..", "..", "..", "..");
const src = path.join(skills, "fn-screen", "src");
const outDir = path.join(skills, "rules", "08-validation");
const revDir = path.join(outDir, "screen-reviews");
fs.mkdirSync(revDir, { recursive: true });
const dirs = fs.readdirSync(src).filter((d) => fs.statSync(path.join(src, d)).isDirectory()).sort();
const rows = dirs.map((fin) => {
  const doc = path.join(src, fin, fin + "-doc.md");
  let spa = "—";
  if (fs.existsSync(doc)) {
    const h = fs.readFileSync(doc, "utf8");
    const m = h.match(/SPA hash:\s*`([^`]+)`/);
    if (m) spa = m[1];
  }
  return "| " + fin + " | " + fin.replace(/^FIN/, "M") + " | " + spa + " |";
});
const out = [
  "# FN-SCREEN Registry",
  "",
  "SSOT bodies: `fn-screen/src/{FIN}/` — chỉ `*-doc.md` + `*-content.md`.",
  "Law: `SPA-SCREEN-SPEC-PACK.md` · Reviews: `screen-reviews/`.",
  "",
  "| FIN | Legacy M | SPA Hash |",
  "|-----|----------|----------|",
  ...rows,
  "",
  "Total: " + rows.length,
];
fs.writeFileSync(path.join(outDir, "FN-SCREEN-REGISTRY.md"), out.join("\n"));
console.log("registry", rows.length);
