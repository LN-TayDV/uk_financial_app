/**
 * R16 — Strip museum / builder / tech jargon from L1 markup (all _src screens).
 * Removes copy from DOM (not CSS-only hide). Keeps business alerts (rewritten VN).
 */
const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..", "_src", "screens");
const DECISION_RE = /data-dd-role="[^"]*(decision|rehearsal|drill)/i;
const HOME_RE = /id="HOME-00"/;

/* Only strip note *paragraphs* — never greedy <div>…</div> (corrupts chrome). */
const MUSEUM_P_RE =
  /<p[^>]*(?:dd-note|toolbar-note|fd-coach|biz-read--coach)[^>]*>[\s\S]*?<\/p>/gi;

const TECH_INLINE_RE =
  /<p[^>]*(?:style="[^"]*font-size:\s*0\.85rem[^"]*")[^>]*>[\s\S]*?(?:Chế độ KT|FILING|G4:|UI-PERIOD|dual view|ViewMode|periodId)[\s\S]*?<\/p>/gi;

/* Short copy only — max ~400 chars between tags; no nested block tags */
const SANG_MAN_RE =
  /<(?:p|span)[^>]*>[^<]{0,400}?Sang màn[^<]{0,120}?(?:menu trái|liên quan)[^<]{0,200}?<\/(?:p|span)>/gi;

const RI_META_TECH_RE =
  /<div class="ri-meta-row">[\s\S]*?(?:G4|DATA-0|Nạp BCTC|periodId|FILING)[\s\S]*?<\/div>/gi;

const RADAR_BANNER_RE = /<div class="radar-banner[^"]*">[\s\S]*?<\/div>/gi;

const EMPTY_BTN_ROW_RE = /<div class="btn-row">\s*<\/div>/gi;
const EMPTY_SIM_ACTIONS_RE = /<div data-fd-sim-actions[^>]*>\s*<\/div>/gi;

function isDecisionLike(html) {
  return DECISION_RE.test(html) || HOME_RE.test(html);
}

function rewriteCashMismatch(html) {
  /* CF-03 style: keep one VN business warning, strip menu/path jargon */
  return html.replace(
    /<div class="banner-warn"[^>]*>[\s\S]*?lệch số dư[\s\S]*?<\/div>/gi,
    '<div class="banner-warn" role="status">Tiền cuối kỳ báo cáo LCTT đang lệch số dư tiền khả dụng ~43,7 tỷ — cần đối chiếu.</div>'
  );
}

function stripCf03Chrome(html) {
  if (!/id="MAIN-CF-03"/.test(html)) return html;
  /* Second period-bar = ViewMode/FILING museum — park by removing from L1 bone */
  html = html.replace(
    /<div class="period-bar">\s*<label>Kỳ báo cáo[\s\S]*?Xuất PDF \(2 cột\)<\/button>\s*<\/div>/i,
    ""
  );
  html = html.replace(/<p id="cf03-note"[^>]*>[\s\S]*?<\/p>/i, "");
  html = html.replace(
    /<div class="card-h">B03 · RANGE 5Y[\s\S]*?<\/div>/i,
    '<div class="card-h">Chuỗi LCTT theo năm</div>'
  );
  html = html.replace(
    /title="PDF luôn xuất FILING[^"]*"/gi,
    'title="Xuất PDF"'
  );
  /* CAGR toolbar under table = business insight — keep but strip builder phrasing if any */
  html = html.replace(
    /<p class="toolbar-note"[^>]*data-fd-cf03-range[^>]*>[\s\S]*?<\/p>/i,
    '<p class="fd-biz-insight" data-fd-cf03-range>CAGR 2022→2025: tiền thuần HĐKD <strong class="pos">+18,8%/năm</strong> · lưu chuyển tiền thuần <strong class="pos">+8,3%/năm</strong> — HĐKD tăng nhanh hơn dòng thuần vì HĐĐT/HĐTC dùng nhiều tiền hơn.</p>'
  );
  return html;
}

function stripSelectTechLabels(html) {
  /* Rename ViewMode options that leak FILING/RANGE jargon on L1 if bar remains */
  html = html.replace(/>RANGE 5Y — insight \(mặc định\)</g, ">Chuỗi 5 năm<");
  html = html.replace(/>FILING 2 cột — mẫu nộp</g, ">Mẫu nộp 2 cột<");
  html = html.replace(/Hiển thị \(ViewMode\)/g, "Cách xem");
  return html;
}

function stripDecisionMuseum(html, id) {
  let h = html;
  const before = h;

  h = stripCf03Chrome(h);
  h = rewriteCashMismatch(h);
  h = stripSelectTechLabels(h);

  /* Remove museum note paragraphs */
  h = h.replace(MUSEUM_P_RE, "");
  h = h.replace(TECH_INLINE_RE, "");
  h = h.replace(SANG_MAN_RE, "");
  h = h.replace(RI_META_TECH_RE, "");
  h = h.replace(RADAR_BANNER_RE, "");

  /* ri-meta-row leftovers that are only source jargon */
  h = h.replace(
    /<div class="ri-meta-row">[\s\S]*?<\/div>/gi,
    function (block) {
      if (/G4|DATA-0|UI-PERIOD|periodId|FILING|Nạp BCTC|formulas-map|CT neo/i.test(block)) {
        return "";
      }
      return block;
    }
  );

  /* Empty wrappers */
  h = h.replace(EMPTY_BTN_ROW_RE, "");
  h = h.replace(EMPTY_SIM_ACTIONS_RE, "");
  h = h.replace(/<div class="btn-row">\s*<\/div>/gi, "");

  /* Collapse excess blank lines */
  h = h.replace(/\n{3,}/g, "\n\n");

  return { html: h, changed: h !== before };
}

function stripIntakeLight(html) {
  let h = html;
  const before = h;
  /* Remove "Sang màn: menu trái" everywhere */
  h = h.replace(SANG_MAN_RE, "");
  h = h.replace(
    /<p class="dd-note">Sang màn liên quan:[\s\S]*?<\/p>/gi,
    ""
  );
  h = h.replace(
    /<span class="sep">·<\/span>\s*<span>Sang màn: menu trái<\/span>/gi,
    ""
  );
  /* Strip dd-note that are pure nav museum */
  h = h.replace(
    /<p class="dd-note">[\s\S]*?(?:Sang màn|menu trái|bên dưới|RANGE|FILING|UI-PERIOD|ViewMode|periodId)[\s\S]*?<\/p>/gi,
    ""
  );
  h = h.replace(/\n{3,}/g, "\n\n");
  return { html: h, changed: h !== before };
}

const report = [];
let files = 0;

for (const id of fs.readdirSync(ROOT)) {
  const p = path.join(ROOT, id, "section.html");
  if (!fs.existsSync(p)) continue;
  let html = fs.readFileSync(p, "utf8");
  let result;
  if (isDecisionLike(html) || /^MAIN-CF|^MAIN-APAR|^MAIN-CFO|^HOME-/.test(id)) {
    result = stripDecisionMuseum(html, id);
  } else if (/^MAIN-DATA|^MAIN-GOV|^MAIN-FORM|^OBSERVE|^UI-/.test(id)) {
    result = stripIntakeLight(html);
  } else if (/^SET-/.test(id)) {
    /* SET: only strip Sang màn + periodId dump paragraphs at top */
    result = stripIntakeLight(html);
    if (/periodId|UI-PERIOD-BAR|data-fd-timebar/.test(result.html)) {
      let h = result.html;
      h = h.replace(TECH_INLINE_RE, "");
      h = h.replace(
        /<p class="dd-note"[^>]*>[\s\S]*?periodId[\s\S]*?<\/p>/gi,
        ""
      );
      result = { html: h, changed: result.changed || h !== result.html };
    }
  } else {
    result = stripIntakeLight(html);
  }

  if (result.changed) {
    fs.writeFileSync(p, result.html, "utf8");
    files++;
    report.push(id);
  }
}

/* Gate smoke: decision screens must not contain museum tokens on L1 copy */
const ban =
  /Chế độ KT|FILING_2COL|G4:\s*dual|UI-PERIOD-BAR|Sang màn liên quan|bảng RANGE 5Y|waterfall bên dưới|kiểm chứng vị thế ở trên|ViewMode|dd-header__meta|Kỳ dữ liệu:/i;
const fails = [];
for (const id of fs.readdirSync(ROOT)) {
  if (!/^HOME-|^MAIN-CF|^MAIN-APAR|^MAIN-CFO-0[128]/.test(id) && id !== "MAIN-CF-03") continue;
  const h = fs.readFileSync(path.join(ROOT, id, "section.html"), "utf8");
  if (ban.test(h)) fails.push(id);
}

console.log(
  JSON.stringify(
    { filesChanged: files, screens: report, gateFail: fails },
    null,
    2
  )
);
process.exit(fails.length ? 1 : 0);
