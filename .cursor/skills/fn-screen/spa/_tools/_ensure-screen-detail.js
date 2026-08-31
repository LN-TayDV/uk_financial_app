/**
 * Ensure every FIN in FN-SCREEN-REGISTRY has Screen Detail pack:
 *   {FIN}-doc.md · {FIN}-content.md · section.html · screen.js · screen.css
 * Does not overwrite non-empty existing files (except append changelog once).
 */
const fs = require("fs");
const path = require("path");

const spaRoot = path.resolve(__dirname, "..");
const skillsRoot = path.resolve(spaRoot, "../..");
const fnSrc = path.join(skillsRoot, "fn-screen", "src");
const regPath = path.join(skillsRoot, "fn-screen", "registry", "FN-SCREEN-REGISTRY.md");

function read(p) {
  return fs.readFileSync(p, "utf8");
}

function ensureDir(d) {
  if (!fs.existsSync(d)) fs.mkdirSync(d, { recursive: true });
}

function parseRegistry(text) {
  const rows = [];
  for (const line of text.split(/\r?\n/)) {
    const m = line.match(/^\|\s*(FIN\d+[A-Z]?)\s*\|\s*([^|]+)\|\s*([^|]+)\|/);
    if (!m) continue;
    const fin = m[1];
    const legacy = m[2].trim();
    const spa = m[3].trim();
    if (fin === "FIN") continue;
    rows.push({
      fin,
      legacy,
      spa: spa === "—" || spa === "-" || spa === "" ? null : spa,
      isModal: /[A-Z]$/.test(fin) && !/^FIN\d{3}$/.test(fin),
    });
  }
  // Fix isModal: FIN001A matches FIN\d+[A-Z]
  return rows.map((r) => ({
    ...r,
    isModal: /FIN\d{3}[A-Z]$/.test(r.fin),
  }));
}

function parentFin(fin) {
  const m = fin.match(/^(FIN\d{3})([A-Z])$/);
  return m ? m[1] : null;
}

function modalLetter(fin) {
  const m = fin.match(/^(FIN\d{3})([A-Z])$/);
  return m ? m[2] : null;
}

function modalRole(letter) {
  return (
    {
      A: "Kết quả",
      B: "Mô phỏng / Sim",
      C: "Số kiểm chứng",
      D: "Hướng dẫn · Nguồn",
    }[letter] || "Modal pack"
  );
}

function stubJs(fin, spa, isModal) {
  const target = isModal
    ? `modal pack ${fin} (parent surface)`
    : `L1 #${spa || "?"}`;
  return `/* ${fin} — screen.js (Screen Detail)\n * Surface: ${target}\n * Shared chrome/tokens live in fn-screen/spa/; keep behavior local to this FIN.\n */\n(function () {\n  "use strict";\n  /* reserved — add FIN-local behavior here */\n})();\n`;
}

function stubCss(fin, spa, isModal) {
  const sel = isModal
    ? `[data-fin="${fin}"]`
    : spa
      ? `#${spa}[data-fin="${fin}"], #${spa}`
      : `[data-fin="${fin}"]`;
  return `/* ${fin} — screen.css (Screen Detail · layout/spacing local)\n * Shared tokens/chrome: fn-screen/spa/_src/css · _shared/\n * Do not style other FINs from this file.\n */\n${sel} {\n  /* local layout hooks */\n}\n\n${sel} .fd-screen-detail__body,\n${sel} .fd-mflow__live {\n  /* modal/main live frame spacing — override locally if needed */\n}\n`;
}

function stubModalSection(fin, parent, letter, parentSpa) {
  const role = modalRole(letter);
  const spaParent = parentSpa || parent;
  return `<div class="fd-screen-detail fd-screen-detail--modal" data-fin="${fin}" data-surface="modal" data-parent-fin="${parent}" data-parent-spa="${spaParent}" data-modal-role="${letter}">
  <header class="fd-screen-detail__head">
    <p class="fd-screen-detail__kicker">${fin} · ${role}</p>
    <h2 class="fd-screen-detail__title">${role}</h2>
  </header>
  <div class="fd-mflow__live fd-screen-detail__body" data-fd-modal-body>
    <!-- SSOT body for ${fin}. Runtime may hoist L1 park packs until fully migrated. -->
    <p class="dd-note">Pack <strong>${fin}</strong> — xem <code>${fin}-content.md</code>.</p>
  </div>
</div>
`;
}

function ensureDataFinOnMain(html, fin, spa) {
  if (/data-fin=/.test(html)) return html;
  if (spa && html.includes(`id="${spa}"`)) {
    return html.replace(`id="${spa}"`, `id="${spa}" data-fin="${fin}"`);
  }
  if (/^<section\b/.test(html.trim())) {
    return html.replace(/<section\b/, `<section data-fin="${fin}"`);
  }
  return html;
}

function touchChangelog(docPath, fin, note) {
  if (!fs.existsSync(docPath)) return;
  let t = read(docPath);
  const marker = "<!-- screen-detail-pack -->";
  if (t.includes(marker)) return;
  const block = `\n${marker}\n## Changelog\n- 2026-07-26: Screen Detail pack — ${note}\n`;
  t = t.trimEnd() + block + "\n";
  fs.writeFileSync(docPath, t, "utf8");
}

function main() {
  const rows = parseRegistry(read(regPath));
  const byFin = new Map(rows.map((r) => [r.fin, r]));
  let created = { js: 0, css: 0, section: 0, dataFin: 0, changelog: 0 };
  const incomplete = [];

  for (const row of rows) {
    const dir = path.join(fnSrc, row.fin);
    ensureDir(dir);
    const doc = path.join(dir, `${row.fin}-doc.md`);
    const content = path.join(dir, `${row.fin}-content.md`);
    const section = path.join(dir, "section.html");
    const js = path.join(dir, "screen.js");
    const css = path.join(dir, "screen.css");

    if (!fs.existsSync(doc) || !fs.existsSync(content)) {
      incomplete.push(`${row.fin}: missing doc/content`);
      continue;
    }

    if (row.isModal) {
      if (!fs.existsSync(section)) {
        const pFin = parentFin(row.fin);
        const letter = modalLetter(row.fin);
        const parent = byFin.get(pFin);
        fs.writeFileSync(
          section,
          stubModalSection(row.fin, pFin, letter, parent && parent.spa),
          "utf8"
        );
        created.section++;
      }
    } else {
      if (!fs.existsSync(section)) {
        incomplete.push(`${row.fin}: missing section.html (Main)`);
        continue;
      }
      const html0 = read(section);
      const html1 = ensureDataFinOnMain(html0, row.fin, row.spa);
      if (html1 !== html0) {
        fs.writeFileSync(section, html1, "utf8");
        created.dataFin++;
      }
    }

    if (!fs.existsSync(js)) {
      fs.writeFileSync(js, stubJs(row.fin, row.spa, row.isModal), "utf8");
      created.js++;
    }
    if (!fs.existsSync(css)) {
      fs.writeFileSync(css, stubCss(row.fin, row.spa, row.isModal), "utf8");
      created.css++;
    }

    const note = row.isModal
      ? `added section.html + screen.js + screen.css (modal ${row.fin})`
      : `added screen.js/css; data-fin on L1`;
    const before = fs.existsSync(doc) ? read(doc) : "";
    touchChangelog(doc, row.fin, note);
    if (fs.existsSync(doc) && read(doc) !== before) created.changelog++;
  }

  // verify
  let ok = 0;
  const bad = [];
  for (const row of rows) {
    const dir = path.join(fnSrc, row.fin);
    const need = [
      `${row.fin}-doc.md`,
      `${row.fin}-content.md`,
      "section.html",
      "screen.js",
      "screen.css",
    ];
    const lack = need.filter((n) => !fs.existsSync(path.join(dir, n)));
    if (lack.length) bad.push(`${row.fin}: ${lack.join(",")}`);
    else ok++;
  }

  console.log(
    JSON.stringify(
      {
        registry: rows.length,
        ok,
        created,
        bad: bad.slice(0, 20),
        incomplete,
      },
      null,
      2
    )
  );
  if (bad.length) process.exit(1);
}

main();
