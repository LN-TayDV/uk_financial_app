/**
 * Repair section.html corrupted by greedy museum strip:
 * - ORPHAN_TOPBAR: <header class="topbar">\n</div> without crumbs/main
 * - NO_MAIN / LIKELY_LEAK: content spills outside screen-section → breaks whole SPA
 */
const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..", "_src", "screens");
const LEGACY = path.join(__dirname, "..", "_legacy");
const BUNDLE = path.join(__dirname, "..", "_bundle", "decision-analytics-bundle.html");

const CRUMBS = {
  "MAIN-GOV-01": "Quản trị → Chốt số kỳ",
  "MAIN-CF-04": "Dòng tiền → FX / Hedge",
  "MAIN-CFO-03": "Phân tích CFO → NPV / IRR",
  "MAIN-CFO-06": "Phân tích CFO → M&A",
  "MAIN-CFO-07": "Phân tích CFO → Định giá",
  "MAIN-CFO-09": "Phân tích CFO → Cổ tức",
  "MAIN-DATA-01": "Nạp dữ liệu → Trung tâm",
  "MAIN-DATA-02": "Nạp dữ liệu → BCTC",
  "MAIN-DATA-03": "Nạp dữ liệu → Công nợ",
  "MAIN-DATA-04": "Nạp dữ liệu → Ngân hàng",
  "MAIN-DATA-05": "Nạp dữ liệu → Tham số",
  "MAIN-DATA-06": "Nạp dữ liệu → Kiểm tra chất lượng",
};

function topbarHtml(id, crumbTail) {
  return (
    '    <header class="topbar">\n' +
    '      <div class="crumbs"><strong>Công ty TNHH Demo ABC</strong> · ' +
    crumbTail +
    "</div>\n" +
    '      <div class="right">\n' +
    '        <span class="badge badge-cert">Minh họa</span>\n' +
    "      </div>\n" +
    "    </header>\n" +
    '    <main class="content">\n'
  );
}

function extractBundleSection(id) {
  if (!fs.existsSync(BUNDLE)) return null;
  const html = fs.readFileSync(BUNDLE, "utf8");
  const re = new RegExp(
    '<section[^>]*id="' + id + '"[^>]*>([\\s\\S]*?)</section>',
    "i"
  );
  const m = html.match(re);
  if (!m) return null;
  let body = m[1];
  /* Prefer main.content inner if present */
  const mainM = body.match(/<main[^>]*class="[^"]*content[^"]*"[^>]*>([\s\S]*)<\/main>/i);
  if (mainM) return mainM[1].trim();
  const main2 = body.match(/<main[^>]*>([\s\S]*)<\/main>/i);
  if (main2) return main2[1].trim();
  /* Strip legacy topbar/page-title chrome from bundle body */
  body = body.replace(/<header class="topbar">[\s\S]*?<\/header>/i, "");
  body = body.replace(/<div class="page-title">[\s\S]*?<\/div>\s*/i, "");
  return body.trim();
}

function extractLegacyMain(id) {
  const p = path.join(LEGACY, id + ".html");
  if (!fs.existsSync(p)) return null;
  const html = fs.readFileSync(p, "utf8");
  const m = html.match(/<main class="content">([\s\S]*)<\/main>/i);
  return m ? m[1].trim() : null;
}

function repairOrphanTopbar(id, html) {
  const crumb = CRUMBS[id] || id;
  const orphanRe = /<header class="topbar">\s*<\/div>\s*/i;
  if (!orphanRe.test(html)) return null;

  let h = html.replace(orphanRe, topbarHtml(id, crumb));

  /* Ensure single </main> before </section> */
  const hasOpenMain = /<main[\s>]/.test(h);
  const closeMainCount = (h.match(/<\/main>/g) || []).length;
  if (hasOpenMain && closeMainCount === 0) {
    h = h.replace(/\s*<\/section>\s*$/i, "\n    </main>\n  </section>\n");
  }
  /* Drop stray orphan closing divs right after topbar open was fixed */
  h = h.replace(
    /(<main class="content">)\s*<\/div>\s*/i,
    "$1\n"
  );
  return h;
}

function repairEmptyStub(id, html) {
  /* DATA stubs that lost almost all body */
  const inner = html
    .replace(/<section[^>]*>/i, "")
    .replace(/<\/section>/i, "")
    .replace(/<header class="topbar">[\s\S]*?<\/header>/i, "")
    .replace(/<\/?main[^>]*>/gi, "")
    .replace(/<\/div>/g, "")
    .trim();
  const tooEmpty = inner.length < 200 || !/<table|<div class="card"|<div class="tabs"|dropzone|form-grid/i.test(inner);

  if (!tooEmpty && /<main[\s>]/.test(html) && !/<header class="topbar">\s*<\/div>/.test(html)) {
    return null;
  }

  let body = extractLegacyMain(id) || extractBundleSection(id);
  if (!body) {
    /* Minimal safe stub so SPA does not leak */
    body =
      '      <header class="dd-header">\n' +
      '        <h1>' +
      id +
      "</h1>\n" +
      "      </header>\n" +
      '      <p class="toolbar-note">Nội dung màn đang khôi phục — không ảnh hưởng màn Decision khác.</p>\n';
  }

  const roleM = html.match(/data-dd-role="([^"]+)"/);
  const role = roleM ? roleM[1] : "intake";
  const clsM = html.match(/class="([^"]*screen-section[^"]*)"/);
  const cls = clsM ? clsM[1] : "screen-section dd-unified";

  return (
    '<section class="' +
    cls +
    '" id="' +
    id +
    '" data-dd-role="' +
    role +
    '">\n' +
    topbarHtml(id, CRUMBS[id] || id) +
    body +
    "\n    </main>\n  </section>\n"
  );
}

function balanceDivs(html) {
  const open = (html.match(/<div\b/gi) || []).length;
  const close = (html.match(/<\/div>/gi) || []).length;
  if (open === close) return html;
  if (close === open + 1) {
    /* Remove one stray </div> near top after header/main */
    return html.replace(
      /(<main class="content">[\s\S]{0,80}?)<\/div>\s*/,
      "$1"
    );
  }
  if (open === close + 1) {
    return html.replace(/\s*<\/main>/i, "\n      </div>\n    </main>");
  }
  return html;
}

const report = [];
for (const id of fs.readdirSync(ROOT)) {
  const p = path.join(ROOT, id, "section.html");
  if (!fs.existsSync(p)) continue;
  let html = fs.readFileSync(p, "utf8");
  const before = html;
  let how = [];

  const orphan = /<header class="topbar">\s*<\/div>/i.test(html);
  const noMain = !/<main[\s>]/.test(html);
  const tiny = html.length < 400;

  if (tiny || (noMain && /MAIN-DATA-/.test(id))) {
    const rebuilt = repairEmptyStub(id, html);
    if (rebuilt) {
      html = rebuilt;
      how.push("rebuild-stub");
    }
  } else if (orphan || noMain) {
    const fixed = repairOrphanTopbar(id, html);
    if (fixed) {
      html = fixed;
      how.push("orphan-topbar");
    }
    if (!/<main[\s>]/.test(html)) {
      const rebuilt = repairEmptyStub(id, html);
      if (rebuilt) {
        html = rebuilt;
        how.push("rebuild-fallback");
      }
    }
  }

  const bal = balanceDivs(html);
  if (bal !== html) {
    html = bal;
    how.push("balance-div");
  }

  if (html !== before) {
    fs.writeFileSync(p, html, "utf8");
    report.push({ id, how, len: html.length });
  }
}

console.log(JSON.stringify({ repaired: report.length, report }, null, 2));
