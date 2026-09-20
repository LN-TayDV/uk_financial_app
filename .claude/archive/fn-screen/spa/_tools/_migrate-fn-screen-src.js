/**
 * Architecture migrate: screen-spec-packs (M###) → fn-screen/src (FIN###)
 * Only *-doc.md + *-content.md in src. Reviews → rules/08-validation/screen-reviews/
 */
const fs = require("fs");
const path = require("path");

const SKILLS = path.resolve(__dirname, "..", "..", "..", "..");
const FROM = path.join(SKILLS, "rules", "09-product-ba", "screen-spec-packs");
const TO_SRC = path.join(SKILLS, "fn-screen", "src");
const TO_REV = path.join(SKILLS, "rules", "08-validation", "screen-reviews");

function ensure(d) {
  fs.mkdirSync(d, { recursive: true });
}

function mToFin(name) {
  // M009 → FIN009 ; M009A → FIN009A
  const m = name.match(/^M(\d{3})([A-Z]?)$/i);
  if (!m) return null;
  return "FIN" + m[1] + (m[2] || "").toUpperCase();
}

ensure(TO_SRC);
ensure(TO_REV);

const dirs = fs.readdirSync(FROM).filter((d) => {
  const p = path.join(FROM, d);
  return fs.statSync(p).isDirectory() && /^M\d{3}/i.test(d);
});

const registry = [];
let docs = 0;
let revs = 0;

dirs.forEach((mCode) => {
  const fin = mToFin(mCode);
  if (!fin) return;
  const srcDir = path.join(FROM, mCode);
  const outDir = path.join(TO_SRC, fin);
  ensure(outDir);

  const docFrom = path.join(srcDir, `${mCode}-doc.md`);
  const contentFrom = path.join(srcDir, `${mCode}-content.md`);
  const reviewFrom = path.join(srcDir, `${mCode}-review.md`);

  if (fs.existsSync(docFrom)) {
    let t = fs.readFileSync(docFrom, "utf8");
    t = t.replace(new RegExp(mCode, "g"), fin);
    fs.writeFileSync(path.join(outDir, `${fin}-doc.md`), t, "utf8");
    docs++;
  }
  if (fs.existsSync(contentFrom)) {
    let t = fs.readFileSync(contentFrom, "utf8");
    t = t.replace(new RegExp(mCode, "g"), fin);
    fs.writeFileSync(path.join(outDir, `${fin}-content.md`), t, "utf8");
    docs++;
  }
  if (fs.existsSync(reviewFrom)) {
    let t = fs.readFileSync(reviewFrom, "utf8");
    t = t.replace(new RegExp(mCode, "g"), fin);
    fs.writeFileSync(path.join(TO_REV, `${fin}-review.md`), t, "utf8");
    revs++;
  }

  // spa id from doc frontmatter-ish
  const docPath = path.join(outDir, `${fin}-doc.md`);
  let spa = "";
  if (fs.existsSync(docPath)) {
    const h = fs.readFileSync(docPath, "utf8");
    spa = ((h.match(/SPA hash:\s*`([^`]+)`/) || [])[1] || "").trim();
  }
  registry.push(`| ${fin} | ${mCode} | ${spa || "—"} |`);
});

// copy meta
["_REGISTRY.md", "_RECURSIVE-DEPTH-5.md"].forEach((f) => {
  const p = path.join(FROM, f);
  if (!fs.existsSync(p)) return;
  let t = fs.readFileSync(p, "utf8");
  t = t.replace(/M(\d{3})/g, "FIN$1");
  t = t.replace(/screen-spec-packs/g, "fn-screen/src");
  fs.writeFileSync(path.join(TO_SRC, "..", f.replace("_", "") === f ? f : f), t, "utf8");
});

fs.writeFileSync(
  path.join(SKILLS, "fn-screen", "_REGISTRY.md"),
  [
    "# fn-screen Registry",
    "",
    "SSOT screen/modal **spec bodies** only. Law: `rules/08-validation/SPA-SCREEN-SPEC-PACK.md`",
    "Reviews: `rules/08-validation/screen-reviews/`",
    "",
    "| FIN | Legacy M | SPA Hash |",
    "|-----|----------|----------|",
    ...registry,
    "",
    `Total surfaces: ${registry.length}`,
  ].join("\n"),
  "utf8"
);

fs.writeFileSync(
  path.join(SKILLS, "fn-screen", "README.md"),
  [
    "# fn-screen",
    "",
    "**Chỉ được chứa `src/`** — tài liệu từng Screen/Modal.",
    "",
    "```",
    "fn-screen/",
    "  src/",
    "    FIN001/",
    "      FIN001-doc.md",
    "      FIN001-content.md",
    "```",
    "",
    "- **Không** Rule / Skill / Prompt / Review / Template trong thư mục này.",
    "- Law & review skills: `rules/08-validation/`",
    "- SPA runtime: `fn-spa/`",
    "- Registry: [`_REGISTRY.md`](./_REGISTRY.md)",
  ].join("\n"),
  "utf8"
);

console.log(JSON.stringify({ surfaces: registry.length, docContentWrites: docs, reviews: revs, to: TO_SRC }, null, 2));
