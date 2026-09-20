/**
 * FdMoney — đơn vị tiền VND gọn cho CFO SPA.
 * Bộ chung: tỷ (≥1e9) · triệu (≥1e6) · nghìn (≥1e3) · số nguyên.
 * Ví dụ: 82.500.000.000 → 82,5 tỷ · 420.000.000 → 420 triệu
 */
(function (global) {
  "use strict";

  var FULL_VND_RE = /^([+−\-]?\s*)(\d{1,3}(?:\.\d{3})+)(\s*₫)?$/;
  var ALREADY_COMPACT_RE = /tỷ|triệu|nghìn|%|ngày|tuần/i;

  function parseGroupedVnd(text) {
    var t = String(text || "")
      .replace(/\s+/g, " ")
      .trim();
    if (!t || ALREADY_COMPACT_RE.test(t)) return null;
    var m = t.match(FULL_VND_RE);
    if (!m) return null;
    var signCh = (m[1] || "").trim();
    var digits = m[2].replace(/\./g, "");
    if (!/^\d+$/.test(digits)) return null;
    /* Ít nhất đến hàng triệu (có ≥2 nhóm .xxx) mới coi là tiền cần rút gọn */
    if ((m[2].match(/\./g) || []).length < 2) return null;
    var n = parseInt(digits, 10);
    if (!isFinite(n)) return null;
    if (signCh === "-" || signCh === "−") n = -n;
    if (signCh === "+") {
      /* giữ dấu + khi format */
      return { value: n, forcePlus: true };
    }
    return { value: n, forcePlus: false };
  }

  function formatDec(x) {
    var r = Math.round(x * 10) / 10;
    if (Math.abs(r - Math.round(r)) < 1e-9) return String(Math.round(r));
    return String(r).replace(".", ",");
  }

  function formatVndCompact(n, opts) {
    opts = opts || {};
    if (n == null || !isFinite(n)) return "";
    var neg = n < 0;
    var abs = Math.abs(n);
    var body;
    if (abs >= 1e9) body = formatDec(abs / 1e9) + " tỷ";
    else if (abs >= 1e6) body = formatDec(abs / 1e6) + " triệu";
    else if (abs >= 1e3) body = formatDec(abs / 1e3) + " nghìn";
    else body = String(Math.round(abs));
    if (neg) return "−" + body;
    if (opts.forcePlus && n > 0) return "+" + body;
    return body;
  }

  function compactText(text) {
    var parsed = parseGroupedVnd(text);
    if (!parsed) return null;
    return formatVndCompact(parsed.value, { forcePlus: parsed.forcePlus });
  }

  function setCompact(el, compact, original) {
    if (el.children.length === 0) {
      el.textContent = compact;
    } else if (
      el.children.length === 1 &&
      (el.children[0].tagName === "STRONG" || el.children[0].tagName === "B") &&
      el.childNodes.length <= 2
    ) {
      el.children[0].textContent = compact;
    } else {
      /* Thay text node tiền; giữ badge / nút */
      var replaced = false;
      Array.prototype.slice.call(el.childNodes).forEach(function (node) {
        if (replaced) return;
        if (node.nodeType !== 3) return;
        var next = compactText(node.nodeValue);
        if (next == null) return;
        node.nodeValue = next;
        replaced = true;
      });
      if (!replaced) el.textContent = compact;
    }
    el.setAttribute("data-fd-money-compact", "1");
    if (original && !el.getAttribute("title")) el.setAttribute("title", original);
  }

  function compactIn(root) {
    if (!root || !root.querySelectorAll) return 0;
    var count = 0;
    root
      .querySelectorAll("td.num, th.num, .val.num, span.num, div.num, .kpi .val")
      .forEach(function (el) {
        if (el.getAttribute("data-fd-money") === "raw") return;
        if (el.getAttribute("data-fd-money-compact") === "1") return;
        if (el.closest("input, textarea, select, [contenteditable='true']")) return;
        if (el.querySelector("input, button, a.btn, select")) return;
        var original = (el.textContent || "").replace(/\s+/g, " ").trim();
        var compact = compactText(original);
        if (compact == null) return;
        setCompact(el, compact, original);
        count++;
      });
    return count;
  }

  /** Rút gọn nhãn cột dài — tránh nowrap phình width */
  var HEADER_SHORT = [
    [/tiết kiệm\s*ck\s*sớm/i, "CK sớm"],
    [/tổng phải trả/i, "Phải trả"],
    [/tổng phải thu/i, "Phải thu"],
    [/chu kỳ chuyển đổi tiền/i, "CCC"],
    [/đã chốt/i, "Chốt"],
    [/số dư sau gd/i, "Số dư"],
    [/đối chiếu/i, "ĐC"],
    [/thu dự kiến/i, "Thu"],
    [/chi dự kiến/i, "Chi"],
    [/số dư cuối/i, "Số dư"],
    [/δ tuần/i, "Δ"],
    [/nội dung phiếu/i, "Nội dung"],
    [/% hạn mức/i, "% HM"],
  ];

  function shortenHeader(text) {
    var t = String(text || "").replace(/\s+/g, " ").trim();
    for (var i = 0; i < HEADER_SHORT.length; i++) {
      if (HEADER_SHORT[i][0].test(t)) return HEADER_SHORT[i][1];
    }
    return t;
  }

  function classifyCol(headerText, sampleCell) {
    var h = String(headerText || "")
      .toLowerCase()
      .replace(/\s+/g, " ")
      .trim();
    var sample = String(sampleCell || "")
      .replace(/\s+/g, " ")
      .trim();
    if (/^(chốt|đã chốt)$/i.test(h) || sample === "✓" || sample === "…") return "flag";
    if (/thao tác|chọn|đưa vào/.test(h)) return "flag";
    if (/^(δ|Δ|Δ%|yoy|dpo|dso|dpd|tt|ccc)$/i.test(h) || h === "δ" || h === "Δ") return "xs";
    if (/%/.test(h) || /%$/.test(sample)) return "pct";
    /* Ngày / kỳ: đo đủ "30/06/2026" · "Ngày GD" */
    if (/ngày|tháng|hạn tt|hạn ph|^kỳ$|hạn/.test(h) || /^\d{1,2}\/\d{1,2}(\/\d{2,4})?/.test(sample)) {
      return "date";
    }
    /* Cột tuần / nhãn kỳ: giữ đủ "Tuần 12 (10–16/03)" */
    if (/^tuần$/.test(h) || /^tuần\s+\d+/i.test(sample) || /tuần\s+\d+\s*\(/i.test(sample)) return "week";
    if (/mã|số hđ|^hđ$|nguồn|^đc$|đối chiếu/.test(h)) return "code";
    if (
      /thu|chi|nợ|trả|tiền|tiết kiệm|ck sớm|phải thu|phải trả|số dư|npv|capex|fcfe/.test(h) ||
      /tỷ|triệu|nghìn/.test(sample) ||
      FULL_VND_RE.test(sample)
    ) {
      return "money";
    }
    if (/nội dung|tên|ncc|khách|mô tả|chỉ số/.test(h)) return "text";
    if (/^\d{1,3}$/.test(sample) || /^[+−\-]?\d{1,3}$/.test(sample)) return "xs";
    return "auto";
  }

  /* Cột cố định tối thiểu; week/money/date đo theo text dài nhất trong cột */
  var COL_WIDTH = {
    flag: "2.2rem",
    xs: "2.4rem",
    pct: "2.8rem",
    date: "5.6rem",
    code: "4.2rem",
    week: "9.5rem",
    money: "5.6rem",
    text: "12rem",
    auto: "3.8rem",
  };

  var _measureCanvas = null;
  function measureTextPx(text, font) {
    try {
      if (!_measureCanvas) _measureCanvas = document.createElement("canvas");
      var ctx = _measureCanvas.getContext("2d");
      if (!ctx) return 0;
      ctx.font = font || "13px system-ui, Segoe UI, sans-serif";
      return ctx.measureText(String(text || "")).width;
    } catch (e) {
      return String(text || "").length * 7.5;
    }
  }

  /** Width cột đo theo text dài nhất (+ header) — dùng cho week & money */
  function contentColWidthPx(table, colIndex, headerText, opts) {
    opts = opts || {};
    var font = opts.bold ? "650 13px system-ui, Segoe UI, sans-serif" : "13px system-ui, Segoe UI, sans-serif";
    var longest = String(headerText || "").trim();
    var longestPx = measureTextPx(longest, font);
    var body = table.tBodies[0];
    if (body) {
      var limit = Math.min(body.rows.length, 40);
      for (var r = 0; r < limit; r++) {
        var cell = body.rows[r].cells[colIndex];
        if (!cell) continue;
        var t = (cell.textContent || "").replace(/\s+/g, " ").trim();
        if (!t || t === "—" || t === "…" || t === "...") continue;
        var tw = measureTextPx(t, font);
        if (tw > longestPx) {
          longest = t;
          longestPx = tw;
        }
      }
    }
    var need = Math.ceil(longestPx + (opts.pad || 14));
    var minPx = opts.min || 72;
    var maxPx = opts.max || 180;
    return Math.max(minPx, Math.min(need, maxPx));
  }

  function moneyColWidthPx(table, colIndex, headerText) {
    /* "−2,18 tỷ" · "420 triệu" · "+12,8 tỷ" — không được cắt giữa số */
    return contentColWidthPx(table, colIndex, headerText, { min: 96, max: 168, pad: 22, bold: true });
  }

  function weekColWidthPx(table, colIndex, headerText) {
    /* "Tuần 27 (24–30/06)" ~ 150–170px */
    return contentColWidthPx(table, colIndex, headerText, { min: 128, max: 200, pad: 16, bold: true });
  }

  function dateColWidthPx(table, colIndex, headerText) {
    /* "30/06/2026" · "Ngày GD" */
    return contentColWidthPx(table, colIndex, headerText, { min: 88, max: 120, pad: 14, bold: true });
  }

  function colHasFocusTag(table, colIndex) {
    var body = table && table.tBodies[0];
    if (!body) return false;
    for (var r = 0; r < body.rows.length; r++) {
      var cell = body.rows[r].cells[colIndex];
      if (cell && cell.querySelector && cell.querySelector(".fd-focus-tag")) return true;
    }
    return false;
  }

  function textColWidthPx(table, colIndex, headerText) {
    var focus = colHasFocusTag(table, colIndex);
    var h = String(headerText || "").toLowerCase();
    var isNoiDung = /nội dung|mô tả/.test(h);
    /* Nội dung giao dịch: ưu tiên rộng; Ưu tiên+tag: rộng hơn nữa */
    return contentColWidthPx(table, colIndex, headerText, {
      min: focus ? 260 : isNoiDung ? 200 : 140,
      max: focus ? 360 : isNoiDung ? 420 : 280,
      pad: focus ? 36 : isNoiDung ? 24 : 18,
      bold: true,
    });
  }

  function stampCellTitles(table) {
    if (!table) return;
    table.querySelectorAll("tbody td").forEach(function (td) {
      if (td.querySelector("button, a, input, select, textarea")) return;
      var t = (td.textContent || "").replace(/\s+/g, " ").trim();
      if (!t || t === "—" || t === "…" || t === "...") return;
      if (!td.getAttribute("title")) td.setAttribute("title", t);
    });
  }

  /**
   * Modal/cặp: khóa width cột tiền·ngày·tuần theo px đo được (không chia % → không bị ellipsis số).
   * Cột text/code/auto chia phần còn lại.
   */
  function applyColPercents(cg, kinds, measuredPx) {
    var locked = { money: true, week: true, date: true };
    var flexWeights = {
      flag: 0.35,
      xs: 0.45,
      pct: 0.55,
      code: 0.7,
      text: 2.4,
      auto: 0.85,
      money: 1.1,
      week: 1.55,
      date: 0.95,
    };
    var flexIdx = [];
    var sumFlex = 0;
    Array.prototype.forEach.call(cg.children, function (col, i) {
      var k = kinds[i];
      var px = measuredPx[i] || 0;
      if (locked[k] && px) {
        col.style.width = px + "px";
        col.style.minWidth = px + "px";
        col.style.maxWidth = "none";
      } else {
        flexIdx.push(i);
        sumFlex += flexWeights[k] || 1;
      }
    });
    if (!flexIdx.length || sumFlex <= 0) return;
    flexIdx.forEach(function (i) {
      var col = cg.children[i];
      var k = kinds[i];
      var w = flexWeights[k] || 1;
      col.style.width = ((w / sumFlex) * 100).toFixed(2) + "%";
      if (k === "text" && measuredPx[i]) {
        col.style.minWidth = measuredPx[i] + "px";
      } else {
        col.style.minWidth = "";
      }
      col.style.maxWidth = "";
    });
  }

  function resetColFit(table) {
    if (!table) return;
    table.removeAttribute("data-fd-cols-fit");
    table.classList.remove("fd-cols-fit");
    var old = table.querySelector(":scope > colgroup");
    if (old) old.remove();
    table.querySelectorAll("th, td").forEach(function (el) {
      if (!el.className) return;
      el.className = String(el.className)
        .replace(/\bcol--\w+\b/g, "")
        .replace(/\s+/g, " ")
        .trim();
    });
  }

  function fitTable(table, force) {
    if (!table || !table.tHead) return false;
    if (force) resetColFit(table);
    if (table.getAttribute("data-fd-cols-fit") === "1") return false;
    if (table.closest("[data-fd-cols-skip]")) return false;
    var headRow = table.tHead.rows[0];
    if (!headRow) return false;
    var ths = Array.prototype.slice.call(headRow.cells);
    if (ths.length < 2) return false;
    var bodyRow = null;
    if (table.tBodies[0]) {
      for (var r = 0; r < table.tBodies[0].rows.length; r++) {
        var row = table.tBodies[0].rows[r];
        if (row.cells.length === ths.length && !/…|\.\.\./.test(row.textContent || "")) {
          bodyRow = row;
          break;
        }
      }
      if (!bodyRow) bodyRow = table.tBodies[0].rows[0] || null;
    }

    var old = table.querySelector(":scope > colgroup");
    if (old) old.remove();
    var cg = document.createElement("colgroup");
    var kinds = [];
    var measuredPx = [];
    ths.forEach(function (th, i) {
      var raw = (th.textContent || "").replace(/\s+/g, " ").trim();
      var short = shortenHeader(raw);
      if (short !== raw) {
        th.textContent = short;
        if (!th.getAttribute("title")) th.setAttribute("title", raw);
      }
      var sample = bodyRow && bodyRow.cells[i] ? (bodyRow.cells[i].textContent || "").trim() : "";
      var kind = classifyCol(short, sample);
      kinds.push(kind);
      var col = document.createElement("col");
      col.className = "col--" + kind;
      var px = 0;
      if (kind === "money") {
        px = moneyColWidthPx(table, i, short);
        col.style.width = px + "px";
        col.style.minWidth = px + "px";
      } else if (kind === "week") {
        px = weekColWidthPx(table, i, short);
        col.style.width = px + "px";
        col.style.minWidth = px + "px";
      } else if (kind === "date") {
        px = dateColWidthPx(table, i, short);
        col.style.width = px + "px";
        col.style.minWidth = px + "px";
      } else if (kind === "text") {
        px = textColWidthPx(table, i, short);
        col.style.width = px + "px";
        col.style.minWidth = px + "px";
      } else {
        col.style.width = COL_WIDTH[kind] || COL_WIDTH.auto;
      }
      measuredPx[i] = px;
      cg.appendChild(col);
      th.classList.add("col--" + kind);
      table.querySelectorAll("tbody tr").forEach(function (tr) {
        if (tr.cells[i]) tr.cells[i].classList.add("col--" + kind);
      });
    });
    table.insertBefore(cg, table.firstChild);
    table.classList.add("fd-cols-fit");
    table.setAttribute("data-fd-cols-fit", "1");

    var inDialog = !!table.closest(".fd-dialog, dialog");
    var paired = !!table.closest(".fd-viz-pair, .fd-sim-board, .fd-chart-pair, .fd-board-stack");
    var colCount = kinds.length;

    /*
     * Modal / cặp: table width = 100% khung panel (hoặc 100% nửa cặp).
     * Cột tiền khóa px; cột chữ chia phần còn lại.
     */
    if (inDialog || paired) {
      applyColPercents(cg, kinds, measuredPx);
      table.style.width = "100%";
      table.style.maxWidth = "";
      /* Tổng min cột — hẹp panel thì cuộn ngang, không cắt số tiền */
      var minTotal = 0;
      measuredPx.forEach(function (px, i) {
        var k = kinds[i];
        if (k === "money" || k === "week" || k === "date" || k === "text") minTotal += px || 0;
        else minTotal += 48;
      });
      if (minTotal > 0) table.style.minWidth = minTotal + "px";
      table.classList.remove("fd-table-lone");
    } else {
      /* L1: theo nội dung, tối đa 100% — không cap rem (tránh thanh cuộn ngang) */
      table.style.width = "max-content";
      table.style.maxWidth = "100%";
      table.style.minWidth = "";
      table.classList.remove("fd-table-lone");
    }
    stampCellTitles(table);
    return true;
  }

  function fitTablesIn(root) {
    if (!root || !root.querySelectorAll) return 0;
    var n = 0;
    var inDialog = !!(root.closest && root.closest(".fd-dialog, dialog"));
    root.querySelectorAll("table.data, table.dd-impact, table.dd-position").forEach(function (table) {
      /* Modal: đo lại sau compact — tránh giữ width cũ / cắt Thu·Chi */
      if (inDialog || (table.closest && table.closest(".fd-dialog, dialog"))) {
        fitTable(table, true);
        n++;
        return;
      }
      if (fitTable(table)) n++;
    });
    return n;
  }

  function presentNumbers(root) {
    compactIn(root);
    fitTablesIn(root);
    if (root && root.querySelectorAll) {
      root.querySelectorAll("table.data, table.dd-impact, table.dd-position").forEach(stampCellTitles);
    }
  }

  global.FdMoney = {
    parse: parseGroupedVnd,
    format: formatVndCompact,
    compactText: compactText,
    compactIn: compactIn,
    fitTablesIn: fitTablesIn,
    present: presentNumbers,
    UNITS: [
      { id: "ty", label: "tỷ", factor: 1e9, min: 1e9 },
      { id: "trieu", label: "triệu", factor: 1e6, min: 1e6 },
      { id: "nghin", label: "nghìn", factor: 1e3, min: 1e3 },
    ],
  };
})(typeof window !== "undefined" ? window : globalThis);

