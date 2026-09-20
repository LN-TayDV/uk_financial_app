#!/usr/bin/env node
/**
 * Node port of build-spa.ps1 — same pipeline, for macOS/Linux (no pwsh here).
 * Build spa/spa.html from FIN Screen Detail packs + shared chrome.
 * SSOT: fn-screen/src/{FIN}/ — section.html · screen.js · screen.css · *-doc · *-content
 * Shared chrome: spa/_shared · spa/_src/{css,chrome,js,rest}
 * Do not edit spa.html by hand.
 *
 *   node _tools/build-spa.js
 */
const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");

const screens = path.resolve(__dirname, "..");
const src = path.join(screens, "_src");
const out = path.join(screens, "spa.html");
const skillsRoot = path.resolve(screens, "..", "..");
const fnSrc = path.join(skillsRoot, "fn-screen", "src");
const regPath = path.join(skillsRoot, "fn-screen", "registry", "FN-SCREEN-REGISTRY.md");

function readUtf8(p) {
  if (!fs.existsSync(p)) throw new Error(`Missing: ${p}`);
  let raw = fs.readFileSync(p);
  if (raw.length >= 3 && raw[0] === 0xef && raw[1] === 0xbb && raw[2] === 0xbf) {
    raw = raw.slice(3);
  }
  return raw.toString("utf8");
}

function loadRegistry(registryPath) {
  const spaToFin = new Map();
  const all = [];
  if (!fs.existsSync(registryPath)) return { spaToFin, all };
  const lines = readUtf8(registryPath).split(/\r?\n/);
  const rowRe = /^\|\s*(FIN\d+[A-Z]?)\s*\|\s*[^|]+\|\s*([^|]+)\|/;
  for (const line of lines) {
    const m = line.match(rowRe);
    if (!m) continue;
    const fin = m[1];
    if (fin === "FIN") continue;
    const spaRaw = m[2].trim();
    let spa = null;
    if (/^[A-Z][A-Z0-9-]*$/.test(spaRaw)) spa = spaRaw;
    const isModal = /FIN\d{3}[A-Z]$/.test(fin);
    if (spa) spaToFin.set(spa, fin);
    all.push({ fin, spa, isModal });
  }
  return { spaToFin, all };
}

function assertScreenDetail(finDir, fin) {
  for (const n of [`${fin}-doc.md`, `${fin}-content.md`, "section.html", "screen.js", "screen.css"]) {
    if (!fs.existsSync(path.join(finDir, n))) {
      throw new Error(`Screen Detail incomplete: ${fin} missing ${n} under fn-screen/src/${fin}/`);
    }
  }
}

const { spaToFin, all: allFins } = loadRegistry(regPath);

for (const row of allFins) {
  assertScreenDetail(path.join(fnSrc, row.fin), row.fin);
}

const sidebar = readUtf8(path.join(src, "chrome", "sidebar.html"));
const appOpen = readUtf8(path.join(src, "chrome", "app-main-open.html"));
let sections = readUtf8(path.join(src, "rest", "sections.html"));
const ext = readUtf8(path.join(src, "rest", "external-scripts.html"));
let title = "Ho tro quyet dinh DN Viet Nam";
const titleFile = path.join(src, "chrome", "title.txt");
if (fs.existsSync(titleFile)) title = readUtf8(titleFile).trim();

const orderPath = path.join(src, "rest", "screen-order.txt");
let order = [];
if (fs.existsSync(orderPath)) {
  order = readUtf8(orderPath)
    .split(/\r?\n/)
    .map((s) => s.trim())
    .filter((s) => s !== "" && !/^\s*#/.test(s));
} else {
  const re = /<!--\s*BUILD:SCREEN:([A-Z0-9-]+)\s*-->/g;
  let m;
  while ((m = re.exec(sections))) order.push(m[1]);
}

if (order.length < 40) throw new Error(`screen-order too short: ${order.length}`);

const scriptTags = [];
const cssTags = [];
let fromFin = 0;
let fromLegacy = 0;

for (const id of order) {
  const fin = spaToFin.get(id);
  let fragPath = null;
  let jsHref = null;
  let cssHref = null;
  const legacyDir = path.join(src, "screens", id);
  const legacySec = path.join(legacyDir, "section.html");
  const legacyJs = path.join(legacyDir, "screen.js");
  const legacyCss = path.join(legacyDir, "screen.css");

  if (fin) {
    const finDir = path.join(fnSrc, fin);
    const finSec = path.join(finDir, "section.html");
    const finJs = path.join(finDir, "screen.js");
    const finCss = path.join(finDir, "screen.css");
    if (fs.existsSync(finSec)) {
      fragPath = finSec;
      fromFin++;
      if (!fs.existsSync(legacyDir)) fs.mkdirSync(legacyDir, { recursive: true });
      fs.copyFileSync(finSec, legacySec);
      if (fs.existsSync(finJs)) {
        fs.copyFileSync(finJs, legacyJs);
        jsHref = `_src/screens/${id}/screen.js`;
      } else if (fs.existsSync(legacyJs)) {
        fs.unlinkSync(legacyJs);
      }
      if (fs.existsSync(finCss)) {
        fs.copyFileSync(finCss, legacyCss);
        cssHref = `_src/screens/${id}/screen.css`;
      } else if (fs.existsSync(legacyCss)) {
        fs.unlinkSync(legacyCss);
      }
    }
  }

  if (!fragPath) {
    if (!fs.existsSync(legacySec)) {
      throw new Error(`Missing section for ${id} (FIN=${fin}) — tried fn-screen/src and _src/screens`);
    }
    fragPath = legacySec;
    fromLegacy++;
    if (fs.existsSync(legacyJs)) jsHref = `_src/screens/${id}/screen.js`;
    if (fs.existsSync(legacyCss)) cssHref = `_src/screens/${id}/screen.css`;
  }

  let frag = readUtf8(fragPath);
  if (fin && !/data-fin=/.test(frag)) {
    const idAttr = `id="${id}"`;
    if (frag.includes(idAttr)) {
      frag = frag.replace(idAttr, `id="${id}" data-fin="${fin}"`);
    }
  }
  const token = `<!-- BUILD:SCREEN:${id} -->`;
  const tokenPilot = `<!-- BUILD:PILOT:${id} -->`;
  if (sections.includes(token)) {
    sections = sections.replace(token, frag.replace(/\s+$/, "") + "\n");
  } else if (sections.includes(tokenPilot)) {
    sections = sections.replace(tokenPilot, frag.replace(/\s+$/, "") + "\n");
  } else {
    throw new Error(`Placeholder missing for ${id} (expected BUILD:SCREEN or BUILD:PILOT)`);
  }

  if (cssHref) cssTags.push(`<link rel="stylesheet" href="${cssHref}" />`);
  if (jsHref) scriptTags.push(`<script src="${jsHref}"></script>`);
}

const leftoverRe = /<!--\s*BUILD:(?:SCREEN|PILOT):([A-Z0-9-]+)\s*-->/g;
const leftover = [...sections.matchAll(leftoverRe)];
if (leftover.length > 0) {
  throw new Error(`Unreplaced placeholders: ${leftover.map((m) => m[1]).join(", ")}`);
}

// Modal Screen Detail packs → templates + per-FIN css/js (not L1 inject)
const modalsRoot = path.join(src, "modals");
if (!fs.existsSync(modalsRoot)) fs.mkdirSync(modalsRoot, { recursive: true });
const modalTplParts = ['<div id="fd-modal-templates" hidden aria-hidden="true">'];
let modalCount = 0;
for (const row of allFins) {
  if (!row.isModal) continue;
  const fin = row.fin;
  const finDir = path.join(fnSrc, fin);
  const destDir = path.join(modalsRoot, fin);
  if (!fs.existsSync(destDir)) fs.mkdirSync(destDir, { recursive: true });
  fs.copyFileSync(path.join(finDir, "section.html"), path.join(destDir, "section.html"));
  fs.copyFileSync(path.join(finDir, "screen.js"), path.join(destDir, "screen.js"));
  fs.copyFileSync(path.join(finDir, "screen.css"), path.join(destDir, "screen.css"));
  cssTags.push(`<link rel="stylesheet" href="_src/modals/${fin}/screen.css" />`);
  scriptTags.push(`<script src="_src/modals/${fin}/screen.js"></script>`);
  const body = readUtf8(path.join(finDir, "section.html")).trim();
  modalTplParts.push(`<template id="fd-tpl-${fin}" data-fin="${fin}">`);
  modalTplParts.push(body);
  modalTplParts.push("</template>");
  modalCount++;
}
modalTplParts.push("</div>");

const parts = [];
parts.push("<!doctype html>");
parts.push('<html lang="vi">');
parts.push("<head>");
parts.push('<meta charset="utf-8" />');
parts.push('<meta name="viewport" content="width=device-width, initial-scale=1" />');
parts.push(`<title>${title}</title>`);
parts.push('<link rel="stylesheet" href="_shared/visual-system/patterns.css" />');
parts.push('<link rel="stylesheet" href="_shared/app-ui.css" />');
parts.push('<link rel="stylesheet" href="_shared/ri-ui.css" />');
parts.push('<link rel="stylesheet" href="_src/css/modals.css" />');
parts.push('<link rel="stylesheet" href="_src/css/spa-product.css" />');
for (const t of cssTags) parts.push(t);
parts.push('<script src="https://cdn.jsdelivr.net/npm/echarts@5.5.1/dist/echarts.min.js"></script>');
parts.push("<script>");
parts.push(
  '(function(){function fdBootHash(){var id=(location.hash||"#HOME-00").slice(1).split("?")[0];var el=document.getElementById(id);if(!el||!el.classList||!el.classList.contains("screen-section"))id="HOME-00";document.querySelectorAll(".screen-section").forEach(function(s){s.classList.toggle("active",s.id===id);});}if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",fdBootHash);else fdBootHash();window.addEventListener("hashchange",fdBootHash);})();'
);
parts.push("</script>");
parts.push("</head>");
parts.push("<body>");
parts.push(sidebar.replace(/\s+$/, ""));
parts.push(appOpen.replace(/\s+$/, ""));
parts.push(sections.replace(/\s+$/, ""));
parts.push(modalTplParts.join("\n").replace(/\s+$/, ""));
parts.push('<script src="_src/js/spa-router.js"></script>');
parts.push('<script src="_src/js/fd-chi-tiet.js"></script>');
parts.push('<script src="_src/js/fd-crud.js"></script>');
for (const t of scriptTags) parts.push(t);
parts.push('<script src="_src/rest/inline.js"></script>');
parts.push(ext.replace(/\s+$/, ""));
parts.push("</body>");
parts.push("</html>");

fs.writeFileSync(out, parts.join("\n"), "utf8");
const len = fs.statSync(out).size;
console.log(
  `Built spa.html (${(len / 1024).toFixed(1)} KB) · ${order.length} L1 · js=${scriptTags.length} css=${cssTags.length} modals=${modalCount} · FIN=${fromFin} legacy=${fromLegacy}`
);
if (fromLegacy > 0) {
  console.warn(`Build used legacy _src/screens for ${fromLegacy} screen(s) — cutover incomplete (Phase C/D).`);
}
if (fromFin < order.length) {
  throw new Error(`Phase D guard: expected all ${order.length} screens from fn-screen/src; got FIN=${fromFin} legacy=${fromLegacy}`);
}
if (cssTags.length < order.length) {
  throw new Error(`Screen Detail guard: expected >= ${order.length} screen.css links; got ${cssTags.length}`);
}

// Gate #27 — Ngôn ngữ nghiệp vụ Việt (SSOT: skills/rules/05-experience/thuat-ngu/)
const gateVn = path.join(skillsRoot, "fn-screen", "_tools", "gate-vn-terms.py");
if (!fs.existsSync(gateVn)) throw new Error(`Gate #27 missing: ${gateVn}`);
console.log("Gate #27 VN-TERMS…");
execFileSync("python3", [gateVn], { stdio: "inherit" });
console.log("Gate #27 PASS");

// Gate #28 — Nội dung dài → nút Chi tiết → modal gạch đầu dòng
const gateChi = path.join(skillsRoot, "fn-screen", "_tools", "gate-chi-tiet.py");
if (!fs.existsSync(gateChi)) throw new Error(`Gate #28 missing: ${gateChi}`);
console.log("Gate #28 CHI-TIET…");
execFileSync("python3", [gateChi], { stdio: "inherit" });
console.log("Gate #28 PASS");

// Gate #29 — Thêm/Sửa/Xóa → modal form (FdCrud)
const gateCrud = path.join(skillsRoot, "fn-screen", "_tools", "gate-crud.py");
if (!fs.existsSync(gateCrud)) throw new Error(`Gate #29 missing: ${gateCrud}`);
console.log("Gate #29 CRUD-MODAL…");
execFileSync("python3", [gateCrud], { stdio: "inherit" });
console.log("Gate #29 PASS");
