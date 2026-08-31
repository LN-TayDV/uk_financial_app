/**
 * Rewrite decision timebars: fetch block + business-function labels (R16/R18).
 * Labels = what data changes — not control shape names.
 */
const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..", "_src", "screens");

const MATRIX = {
  "MAIN-CF-01": {
    grains: "W,M,D",
    grain: "W",
    preset: "13W",
    controls: "preset,asOf,range",
    refs: "#12 Quick · #13 Cash ratio",
    aria: "Khối lấy số CF — chuỗi tuần + vị thế ngày",
    rangeKind: "date",
    rangeLabel: "Kỳ dự báo",
    asOfLabel: "Ngày tham chiếu",
    presets: [
      ["4W", "4 tuần"],
      ["13W", "13 tuần", true],
      ["90D", "90 ngày"],
    ],
    from: "2026-03-31",
    to: "2026-06-30",
    asOf: "2026-06-30",
    grainOpts: [
      ["D", "Ngày"],
      ["W", "Tuần", true],
      ["M", "Tháng"],
    ],
    compare: true,
  },
  "MAIN-CF-02": {
    grains: "W,D,M",
    grain: "W",
    preset: "13W",
    controls: "preset,asOf,range",
    refs: "#12 Quick · #173 Runway (tuỳ chọn)",
    aria: "Khối lấy số CF-02 — horizon 13W",
    rangeKind: "date",
    rangeLabel: "Kỳ dự báo",
    asOfLabel: "Ngày tham chiếu",
    presets: [
      ["4W", "4 tuần"],
      ["13W", "13 tuần", true],
      ["90D", "90 ngày"],
    ],
    from: "2026-03-31",
    to: "2026-06-30",
    asOf: "2026-06-30",
    grainOpts: [
      ["D", "Ngày"],
      ["W", "Tuần", true],
      ["M", "Tháng"],
    ],
  },
  "MAIN-CF-03": {
    grains: "Y,Q",
    grain: "Y",
    preset: "5Y",
    controls: "preset,asOf,range",
    refs: "#4 OCF · #10 FCF",
    aria: "Khối lấy số B03 — chuỗi năm",
    rangeKind: "date",
    rangeLabel: "Chuỗi năm",
    asOfLabel: "Ngày tham chiếu",
    presets: [
      ["3Y", "3 năm"],
      ["5Y", "5 năm", true],
    ],
    from: "2022-01-01",
    to: "2026-06-30",
    asOf: "2026-06-30",
    grainOpts: [
      ["Q", "Quý"],
      ["Y", "Năm", true],
    ],
  },
  "MAIN-APAR-01": {
    grains: "M",
    grain: "M",
    preset: "24M",
    controls: "preset,asOf,range",
    refs: "#17 DSO · #97 CCC",
    aria: "Khối lấy số APAR — aging / DSO tháng",
    rangeKind: "month",
    rangeLabel: "Khoảng thời gian",
    asOfLabel: "Ngày tham chiếu",
    presets: [
      ["12M", "12 tháng"],
      ["24M", "24 tháng", true],
    ],
    from: "2024-07",
    to: "2026-06",
    asOf: "2026-06-30",
    grainOpts: [["M", "Tháng", true]],
  },
  "MAIN-APAR-02": {
    grains: "M",
    grain: "M",
    preset: "24M",
    controls: "preset,asOf,range",
    refs: "#19 DPO · #97 CCC",
    aria: "Khối lấy số APAR-02 — DPO / lịch tháng",
    rangeKind: "month",
    rangeLabel: "Khoảng thời gian",
    asOfLabel: "Ngày tham chiếu",
    presets: [
      ["12M", "12 tháng"],
      ["24M", "24 tháng", true],
    ],
    from: "2024-07",
    to: "2026-06",
    asOf: "2026-06-30",
    grainOpts: [["M", "Tháng", true]],
  },
  "MAIN-CFO-01": {
    grains: "Q",
    grain: "Q",
    preset: "8Q",
    controls: "preset,asOf,range",
    refs: "#30 DuPont · #22–25 · #141 EVA",
    aria: "Khối lấy số CFO — chuỗi quý",
    rangeKind: "date",
    rangeLabel: "Khoảng thời gian",
    asOfLabel: "Ngày tham chiếu",
    presets: [
      ["4Q", "4 quý"],
      ["8Q", "8 quý", true],
    ],
    from: "2024-07-01",
    to: "2026-06-30",
    asOf: "2026-06-30",
    grainOpts: [["Q", "Quý", true]],
  },
  "MAIN-CFO-02": {
    grains: "Q",
    grain: "Q",
    preset: "8Q",
    controls: "preset,asOf,range",
    refs: "#399 DSCR · #236 Z″ · #397 Nợ/EBITDA",
    aria: "Khối lấy số CFO-02 — chuỗi quý covenant",
    rangeKind: "date",
    rangeLabel: "Khoảng thời gian",
    asOfLabel: "Ngày tham chiếu",
    presets: [
      ["4Q", "4 quý"],
      ["8Q", "8 quý", true],
    ],
    from: "2024-07-01",
    to: "2026-06-30",
    asOf: "2026-06-30",
    grainOpts: [["Q", "Quý", true]],
  },
  "MAIN-CFO-08": {
    grains: "Q",
    grain: "Q",
    preset: "8Q",
    controls: "preset,asOf,range",
    refs: "#146 SGR · EFN (Pro forma)",
    aria: "Khối lấy số CFO-08 — chuỗi quý EFN",
    rangeKind: "date",
    rangeLabel: "Khoảng thời gian",
    asOfLabel: "Ngày tham chiếu",
    presets: [
      ["4Q", "4 quý"],
      ["8Q", "8 quý", true],
    ],
    from: "2024-07-01",
    to: "2026-06-30",
    asOf: "2026-06-30",
    grainOpts: [["Q", "Quý", true]],
  },
};

function buildBar(id, m) {
  const grainOpts = m.grainOpts
    .map(([v, lab, sel]) => {
      return `            <option value="${v}"${sel ? " selected" : ""}>${lab}</option>`;
    })
    .join("\n");
  const presets = m.presets
    .map(([v, lab, sel]) => {
      const cls = sel ? ' class="btn btn-primary"' : ' class="btn"';
      return `              <button type="button"${cls} data-fd-time-preset="${v}">${lab}</button>`;
    })
    .join("\n");
  const inputType = m.rangeKind === "month" ? "month" : "date";
  const rangeKindAttr = m.rangeKind === "month" ? "month-range" : "date-range";
  const asOfLab = m.asOfLabel || "Ngày tham chiếu";
  const rangeLab = m.rangeLabel || "Khoảng thời gian";
  const compareBlock = m.compare
    ? `
          <div class="fd-timebar__field fd-daterange" data-fd-ctrl="compare" data-fd-ctrl-name="Hai mốc so sánh" data-fd-ctrl-kind="date-pair" data-fd-time-show="COMPARE" hidden>
            <span class="fd-timebar__label">Hai mốc so sánh</span>
            <div class="fd-daterange__inputs">
              <label>
                <input type="date" data-fd-time="compareA" value="2026-06-30" aria-label="Mốc A" />
              </label>
              <span class="sep" aria-hidden="true">vs</span>
              <label>
                <input type="date" data-fd-time="compareB" value="2025-06-30" aria-label="Mốc B" />
              </label>
            </div>
          </div>`
    : "";

  return `      <div
        class="period-bar fd-timebar"
        data-fd-timebar
        data-fd-l1="keep"
        data-fd-row="2"
        data-fd-fetch="1"
        data-fd-grains="${m.grains}"
        data-fd-default-grain="${m.grain}"
        data-fd-default-mode="RANGE"
        data-fd-default-preset="${m.preset}"
        data-fd-formula-refs="${m.refs}"
        data-fd-controls="${m.controls}"
        data-fd-label-preset="Kỳ xem nhanh"
        data-fd-label-asof="${asOfLab}"
        data-fd-label-range="${rangeLab}"
        aria-label="${m.aria}">
        <div class="fd-timebar__fetch" data-fd-time-fetch>
          <div class="fd-timebar__field" data-fd-ctrl="preset" data-fd-ctrl-name="Kỳ xem nhanh" data-fd-ctrl-kind="chip" data-fd-time-show="RANGE">
            <span class="fd-timebar__label">Kỳ xem nhanh</span>
            <div class="fd-timebar__presets" role="group" aria-label="Kỳ xem nhanh — đổi cửa sổ chuỗi và Position">
${presets}
            </div>
          </div>
          <label class="fd-timebar__field fd-timebar__grain" data-fd-ctrl="grain" data-fd-ctrl-name="Đơn vị kỳ" data-fd-ctrl-kind="select">
            <span class="fd-timebar__label">Đơn vị kỳ</span>
            <select data-fd-time="grain" aria-label="Đơn vị kỳ — grain cột chuỗi">
${grainOpts}
            </select>
          </label>
          <label class="fd-timebar__field" data-fd-ctrl="mode" data-fd-ctrl-name="Cách lấy số" data-fd-ctrl-kind="select" hidden>
            <span class="fd-timebar__label">Cách lấy số</span>
            <select data-fd-time="mode" aria-label="Cách lấy số">
              <option value="SINGLE">Một mốc</option>
              <option value="RANGE" selected>Theo chuỗi</option>
              <option value="COMPARE">So sánh</option>
            </select>
          </label>
          <label class="fd-timebar__field" data-fd-ctrl="asOf" data-fd-ctrl-name="${asOfLab}" data-fd-ctrl-kind="date">
            <span class="fd-timebar__label">${asOfLab}</span>
            <input type="date" data-fd-time="asOf" value="${m.asOf}" aria-label="${asOfLab} — số vị thế tại mốc" />
          </label>
          <div class="fd-timebar__field fd-daterange" data-fd-ctrl="range" data-fd-ctrl-name="${rangeLab}" data-fd-ctrl-kind="${rangeKindAttr}" data-fd-time-show="RANGE">
            <span class="fd-timebar__label">${rangeLab}</span>
            <div class="fd-daterange__inputs">
              <label>
                <input type="${inputType}" data-fd-time="from" value="${m.from}" aria-label="Đầu ${rangeLab}" />
              </label>
              <span class="sep" aria-hidden="true">→</span>
              <label>
                <input type="${inputType}" data-fd-time="to" value="${m.to}" aria-label="Cuối ${rangeLab}" />
              </label>
            </div>
          </div>${compareBlock}
          <button type="button" class="btn btn-primary fd-timebar__apply" data-fd-time-apply data-fd-ctrl-name="Áp dụng" data-fd-ctrl-kind="button" title="Commit timebar — làm mới toàn bộ số/chart trên màn">Áp dụng</button>
        </div>
        <p class="fd-timebar__status" data-fd-time-status data-fd-ctrl-kind="text" aria-live="polite"></p>
      </div>`;
}

function replaceTimebar(html, barHtml) {
  const marker = "data-fd-timebar";
  const idx = html.indexOf(marker);
  if (idx < 0) return null;
  let start = html.lastIndexOf("<div", idx);
  if (start < 0) return null;
  let i = start;
  let depth = 0;
  let end = -1;
  while (i < html.length) {
    if (html.startsWith("<div", i)) {
      depth++;
      i = html.indexOf(">", i) + 1;
      continue;
    }
    if (html.startsWith("</div>", i)) {
      depth--;
      i += 6;
      if (depth === 0) {
        end = i;
        break;
      }
      continue;
    }
    i++;
  }
  if (end < 0) return null;
  return html.slice(0, start) + barHtml + html.slice(end);
}

let ok = 0;
const fail = [];
for (const id of Object.keys(MATRIX)) {
  const file = path.join(ROOT, id, "section.html");
  if (!fs.existsSync(file)) {
    fail.push(id + ": missing");
    continue;
  }
  const html = fs.readFileSync(file, "utf8");
  const next = replaceTimebar(html, buildBar(id, MATRIX[id]));
  if (!next) {
    fail.push(id + ": replace failed");
    continue;
  }
  fs.writeFileSync(file, next, "utf8");
  ok++;
}
console.log(JSON.stringify({ ok, fail }, null, 2));
