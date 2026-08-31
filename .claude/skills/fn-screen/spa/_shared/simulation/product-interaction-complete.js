/**
 * Product Interaction Completion — Full SPA Experience phase
 * Wires period chrome, HOME journey dedupe, chart sync from Cash world,
 * AR aging visual feedback, honest settings save feedback.
 * Does NOT write TruthStore. Does NOT expand domains.
 */
(function (global) {
  "use strict";

  var PERIOD_KEY = "spa.periodId";
  var TIME_KEY = "spa.timeContext";

  function $(id) {
    return document.getElementById(id);
  }

  function fmt(n) {
    return String(n).replace(".", ",");
  }

  function periodLabel(id) {
    var map = {
      "2026-Q1": "Quý I/2026",
      "2026-Q2": "Quý II/2026",
      "2026-Q3": "Quý III/2026",
      "2026-06": "Tháng 06/2026",
    };
    return map[id] || id;
  }

  function grainLabel(g) {
    return { D: "Ngày", W: "Tuần", M: "Tháng", Q: "Quý", Y: "Năm" }[g] || g;
  }

  function modeLabel(m) {
    return { SINGLE: "Ảnh tại ngày/kỳ", RANGE: "Chuỗi thời gian", COMPARE: "So 2 mốc" }[m] || m;
  }

  function parseISODate(s) {
    if (!s || !/^\d{4}-\d{2}-\d{2}$/.test(s)) return null;
    var p = s.split("-");
    return new Date(+p[0], +p[1] - 1, +p[2]);
  }

  function toISODate(d) {
    if (!d || isNaN(d.getTime())) return "";
    var m = d.getMonth() + 1;
    var day = d.getDate();
    return d.getFullYear() + "-" + (m < 10 ? "0" : "") + m + "-" + (day < 10 ? "0" : "") + day;
  }

  function formatVNDate(iso) {
    var d = parseISODate(iso);
    if (!d) return iso || "—";
    var day = d.getDate();
    var m = d.getMonth() + 1;
    return (day < 10 ? "0" : "") + day + "/" + (m < 10 ? "0" : "") + m + "/" + d.getFullYear();
  }

  function defaultTimeContext() {
    return {
      periodId: "2026-Q2",
      grain: "W",
      mode: "RANGE",
      asOf: "2026-06-30",
      from: "2026-03-31",
      to: "2026-06-30",
      compareA: "2026-06-30",
      compareB: "2025-06-30",
      preset: "13W",
    };
  }

  function loadTimeContext() {
    var base = defaultTimeContext();
    try {
      var raw = sessionStorage.getItem(TIME_KEY);
      if (raw) {
        var o = JSON.parse(raw);
        Object.keys(o).forEach(function (k) {
          if (o[k] != null && o[k] !== "") base[k] = o[k];
        });
      }
      var p = sessionStorage.getItem(PERIOD_KEY);
      if (p) base.periodId = p;
    } catch (e) {}
    return base;
  }

  function saveTimeContext(ctx) {
    try {
      sessionStorage.setItem(TIME_KEY, JSON.stringify(ctx));
      if (ctx.periodId) sessionStorage.setItem(PERIOD_KEY, ctx.periodId);
    } catch (e) {}
  }

  function statusText(ctx) {
    var grain = grainLabel(ctx.grain);
    if (ctx.mode === "RANGE") {
      var span =
        ctx.preset === "4W"
          ? "4 tuần gần nhất"
          : ctx.preset === "13W"
            ? "13 tuần gần nhất"
            : ctx.preset === "90D"
              ? "90 ngày gần nhất"
              : ctx.preset === "12M"
                ? "12 tháng gần nhất"
                : ctx.preset === "24M"
                  ? "24 tháng gần nhất"
                  : ctx.preset === "4Q"
                    ? "4 quý gần nhất"
                    : ctx.preset === "8Q"
                      ? "8 quý gần nhất"
                      : ctx.preset === "3Y"
                        ? "3 năm gần nhất"
                        : ctx.preset === "5Y"
                          ? "5 năm gần nhất"
                          : "từ " + formatVNDate(ctx.from) + " đến " + formatVNDate(ctx.to);
      return "Đang xem " + span + " · số vị thế tại " + formatVNDate(ctx.asOf || ctx.to);
    }
    if (ctx.mode === "COMPARE") {
      return "So sánh " + formatVNDate(ctx.compareA) + " với " + formatVNDate(ctx.compareB);
    }
    return "Ảnh số tại " + formatVNDate(ctx.asOf) + (grain ? " · theo " + grain.toLowerCase() : "");
  }

  function applyPreset(ctx, preset) {
    var to = parseISODate(ctx.asOf || ctx.to) || parseISODate("2026-06-30");
    var from = new Date(to.getTime());
    if (preset === "4W") from.setDate(from.getDate() - 7 * 4);
    else if (preset === "13W") from.setDate(from.getDate() - 7 * 13);
    else if (preset === "90D") from.setDate(from.getDate() - 90);
    else if (preset === "12M") from.setMonth(from.getMonth() - 12);
    else if (preset === "24M") from.setMonth(from.getMonth() - 24);
    else if (preset === "4Q") from.setMonth(from.getMonth() - 12);
    else if (preset === "8Q") from.setMonth(from.getMonth() - 24);
    else if (preset === "3Y") from.setFullYear(from.getFullYear() - 3);
    else if (preset === "5Y") from.setFullYear(from.getFullYear() - 5);
    else return ctx;
    ctx.preset = preset;
    ctx.from = toISODate(from);
    ctx.to = toISODate(to);
    ctx.mode = "RANGE";
    if (preset === "90D") ctx.grain = "D";
    else if (preset.indexOf("W") >= 0) ctx.grain = "W";
    else if (preset.indexOf("Q") >= 0) ctx.grain = "Q";
    else if (preset.indexOf("Y") >= 0) ctx.grain = "Y";
    else if (preset.indexOf("M") >= 0) ctx.grain = "M";
    return ctx;
  }

  function ymKey(iso) {
    if (!iso || iso.length < 7) return "";
    return iso.slice(0, 7);
  }

  function inYmRange(ym, fromYm, toYm) {
    if (!ym || ym.indexOf("…") >= 0) return false;
    if (fromYm && ym < fromYm) return false;
    if (toYm && ym > toYm) return false;
    return true;
  }

  /** Ma trận R18 — controls theo nhóm màn (SSOT runtime) */
  function matrixControlsForSection(sectionId) {
    if (!sectionId) return null;
    if (/^MAIN-CF-0[12]$/.test(sectionId)) return "preset,asOf,range";
    if (sectionId === "MAIN-CF-03") return "preset,asOf,range";
    if (/^MAIN-APAR-0[12]$/.test(sectionId)) return "preset,asOf,range";
    if (/^MAIN-CFO-0[128]$/.test(sectionId)) return "preset,asOf,range";
    if (sectionId === "HOME-00") return "preset,asOf";
    return null;
  }

  /** Nhãn chức năng nghiệp vụ (R16) — không đặt tên theo kiểu control */
  function bizTimebarLabels(bar) {
    var section = bar && bar.closest && bar.closest(".screen-section");
    var id = (section && section.id) || "";
    var range =
      bar.getAttribute("data-fd-label-range") ||
      (/^MAIN-CF-0[12]$/.test(id)
        ? "Kỳ dự báo"
        : id === "MAIN-CF-03"
          ? "Chuỗi năm"
          : "Khoảng thời gian");
    var asOf = bar.getAttribute("data-fd-label-ngay-tham-chieu") || bar.getAttribute("data-fd-label-asof") || "Ngày tham chiếu";
    var preset = bar.getAttribute("data-fd-label-preset") || "Kỳ xem nhanh";
    return {
      preset: preset,
      asOf: asOf,
      range: range,
      grain: "Đơn vị kỳ",
      mode: "Cách lấy số",
      compare: "Hai mốc so sánh",
      apply: "Áp dụng",
    };
  }

  function setFieldBizLabel(field, name) {
    if (!field || !name) return;
    field.setAttribute("data-fd-ctrl-name", name);
    var lab = field.querySelector(":scope > .fd-timebar__label");
    if (!lab) {
      lab = document.createElement("span");
      lab.className = "fd-timebar__label";
      field.insertBefore(lab, field.firstChild);
    }
    lab.textContent = name;
    /* Bỏ cap «Từ»/«Đến» — chỉ aria trên input */
    field.querySelectorAll(".fd-daterange__cap").forEach(function (cap) {
      var wrap = cap.parentNode;
      var inp = wrap && wrap.querySelector("input, select");
      if (inp && !inp.getAttribute("aria-label")) {
        var t = (cap.textContent || "").replace(/\s+/g, " ").trim();
        if (/^Từ$/i.test(t) || /Mốc A/i.test(t)) inp.setAttribute("aria-label", "Đầu khoảng");
        else if (/^Đến$/i.test(t) || /Mốc B/i.test(t)) inp.setAttribute("aria-label", "Cuối khoảng");
        else inp.setAttribute("aria-label", t);
      }
      cap.remove();
    });
  }

  /**
   * R18 layout — một khối lấy số: Kỳ xem nhanh · Ngày tham chiếu · Khoảng thời gian · Áp dụng.
   * Nhãn = chức năng đổi dữ liệu (không «Từ→Đến» / Preset kỹ thuật).
   */
  function composeTimebarFetchBlock(bar) {
    if (!bar) return;
    var names = bizTimebarLabels(bar);
    var fetch =
      bar.querySelector(":scope > .fd-timebar__fetch, :scope > [data-fd-time-fetch]") || null;
    if (!fetch) {
      fetch = document.createElement("div");
      fetch.className = "fd-timebar__fetch";
      fetch.setAttribute("data-fd-time-fetch", "");
      bar.insertBefore(fetch, bar.firstChild);
    }
    function ensureField(ctrl, name, kind, el) {
      if (!el) return null;
      var field = el.closest("[data-fd-ctrl='" + ctrl + "']") || el;
      if (!field.getAttribute("data-fd-ctrl")) field.setAttribute("data-fd-ctrl", ctrl);
      if (kind) field.setAttribute("data-fd-ctrl-kind", kind);
      field.classList.add("fd-timebar__field");
      setFieldBizLabel(field, name);
      if (field.parentNode !== fetch) fetch.appendChild(field);
      return field;
    }

    if (bar.getAttribute("data-fd-fetch-composed") !== "1") {
      var preset =
        bar.querySelector('[data-fd-ctrl="preset"]') ||
        bar.querySelector(".fd-timebar__presets");
      ensureField("preset", names.preset, "chip", preset);

      var grain =
        bar.querySelector('[data-fd-ctrl="grain"]') ||
        bar.querySelector(".fd-timebar__grain") ||
        (function () { var g = bar.querySelector('[data-fd-time="grain"]'); return g ? g.closest("label") : null; })();
      ensureField("grain", names.grain, "select", grain);

      var mode =
        bar.querySelector('[data-fd-ctrl="mode"]') ||
        (function () { var m = bar.querySelector('[data-fd-time="mode"]'); return m ? m.closest("label") : null; })();
      ensureField("mode", names.mode, "select", mode);

      var asOf =
        bar.querySelector('[data-fd-ctrl="asOf"]') ||
        (function () { var a = bar.querySelector('[data-fd-time="ngay-tham-chieu"], [data-fd-time="asOf"]'); return a ? a.closest("label") : null; })();
      ensureField("asOf", names.asOf, "date", asOf);

      var range =
        bar.querySelector('[data-fd-ctrl="range"]') ||
        bar.querySelector(".fd-timebar__range");
      var rangeKind =
        range && range.querySelector('input[type="month"]') ? "month-range" : "date-range";
      ensureField("range", names.range, rangeKind, range);

      var compare =
        bar.querySelector('[data-fd-ctrl="compare"]') ||
        bar.querySelector(".fd-timebar__compare");
      ensureField("compare", names.compare, "date-pair", compare);

      var applyBtn = bar.querySelector("[data-fd-time-apply]");
      if (applyBtn) {
        applyBtn.classList.add("fd-timebar__apply", "btn", "btn-primary");
        applyBtn.setAttribute("data-fd-ctrl-name", names.apply);
        applyBtn.setAttribute("data-fd-ctrl-kind", "button");
        if (!applyBtn.getAttribute("title")) {
          applyBtn.setAttribute("title", "Commit timebar — làm mới toàn bộ số/chart trên màn");
        }
        if (applyBtn.parentNode !== fetch) fetch.appendChild(applyBtn);
      }

      var status = bar.querySelector("[data-fd-time-status]");
      if (status) {
        status.classList.add("fd-timebar__status");
        status.removeAttribute("data-fd-ctrl-name");
        status.setAttribute("data-fd-ctrl-kind", "text");
        if (status.parentNode !== bar) bar.appendChild(status);
        else if (status.previousElementSibling !== fetch) bar.appendChild(status);
      }

      bar.querySelectorAll(".fd-timebar__row").forEach(function (row) {
        if (!row.querySelector("[data-fd-ctrl], [data-fd-time], [data-fd-time-apply], [data-fd-time-preset]")) {
          row.remove();
        } else if (row.parentNode === bar) {
          while (row.firstChild) fetch.appendChild(row.firstChild);
          row.remove();
        }
      });

      bar.setAttribute("data-fd-fetch", "1");
      bar.setAttribute("data-fd-fetch-composed", "1");
      bar.classList.add("fd-timebar--fetch");
    }

    /* Luôn đồng bộ nhãn chức năng (kể cả HTML cũ) */
    setFieldBizLabel(bar.querySelector('[data-fd-ctrl="preset"]'), names.preset);
    setFieldBizLabel(bar.querySelector('[data-fd-ctrl="asOf"]'), names.asOf);
    setFieldBizLabel(bar.querySelector('[data-fd-ctrl="range"]'), names.range);
    setFieldBizLabel(bar.querySelector('[data-fd-ctrl="grain"]'), names.grain);
    setFieldBizLabel(bar.querySelector('[data-fd-ctrl="mode"]'), names.mode);
    setFieldBizLabel(bar.querySelector('[data-fd-ctrl="compare"]'), names.compare);
    var presetsHost = bar.querySelector(".fd-timebar__presets");
    if (presetsHost) presetsHost.setAttribute("aria-label", names.preset + " — đổi cửa sổ chuỗi và Position");
  }

  function applyControlGrammar(bar, ctx) {
    if (!bar) return;
    var section = bar.closest(".screen-section");
    var matrix = matrixControlsForSection(section && section.id);
    if (matrix) bar.setAttribute("data-fd-controls", matrix);

    composeTimebarFetchBlock(bar);

    var raw = (bar.getAttribute("data-fd-controls") || "").trim();
    /* default: không dump — chỉ asOf+status nếu thiếu khai báo */
    var allow = raw
      ? raw.split(/[\s,]+/).filter(Boolean)
      : ["asOf"];
    function on(name) {
      return allow.indexOf(name) >= 0;
    }
    function setCtrl(el, show) {
      if (!el) return;
      el.hidden = !show;
      if (show) el.classList.remove("fd-ctrl-hidden");
      else el.classList.add("fd-ctrl-hidden");
    }

    var modeLab =
      bar.querySelector('[data-fd-ctrl="mode"]') ||
      (function () { var m = bar.querySelector('[data-fd-time="mode"]'); return m ? m.closest(".fd-timebar__field, label") : null; })();
    var asOfLab =
      bar.querySelector('[data-fd-ctrl="asOf"]') ||
      (function () { var a = bar.querySelector('[data-fd-time="ngay-tham-chieu"], [data-fd-time="asOf"]'); return a ? a.closest(".fd-timebar__field, label") : null; })();
    var rangeEl = bar.querySelector('[data-fd-ctrl="range"]');
    var compareEl = bar.querySelector('[data-fd-ctrl="compare"]');
    var presetEl = bar.querySelector('[data-fd-ctrl="preset"]');
    var grainLab =
      bar.querySelector('[data-fd-ctrl="grain"]') ||
      bar.querySelector(".fd-timebar__grain");
    var applyBtn = bar.querySelector("[data-fd-time-apply]");

    setCtrl(modeLab, on("mode"));
    setCtrl(asOfLab, on("asOf"));
    setCtrl(presetEl, on("preset") && ctx.mode === "RANGE");
    /* Grain: chỉ khi khai báo grain VÀ >1 lựa chọn */
    var grainsAttr = (bar.getAttribute("data-fd-grains") || "").split(/[\s,]+/).filter(Boolean);
    var showGrain = on("grain") && grainsAttr.length > 1;
    setCtrl(grainLab, showGrain);

    var showRange = on("range") && ctx.mode === "RANGE";
    var showCompare = on("compare") && ctx.mode === "COMPARE";
    setCtrl(rangeEl, showRange);
    setCtrl(compareEl, showCompare);
    if (applyBtn) setCtrl(applyBtn, true);

    if (!on("mode") && ctx.mode !== "RANGE" && ctx.mode !== "COMPARE") {
      ctx.mode = "RANGE";
    }
    if (!on("mode") && modeLab) {
      setCtrl(modeLab, false);
      var modeSel = bar.querySelector('[data-fd-time="mode"]');
      if (modeSel) modeSel.value = "RANGE";
      ctx.mode = "RANGE";
    }

    /* Grain M → month picker (APAR) */
    var from = bar.querySelector('[data-fd-time="from"]');
    var to = bar.querySelector('[data-fd-time="to"]');
    if (from && to) {
      var useMonth = ctx.grain === "M" || (rangeEl && rangeEl.getAttribute("data-fd-ctrl-kind") === "month-range");
      [from, to].forEach(function (inp) {
        if (!inp) return;
        if (useMonth && inp.type !== "month") {
          inp.type = "month";
          if (inp.value && inp.value.length >= 7) inp.value = inp.value.slice(0, 7);
        } else if (!useMonth && inp.type === "month") {
          inp.type = "date";
          if (inp.value && inp.value.length === 7) inp.value = inp.value + "-01";
        }
      });
      if (useMonth) {
        if (from && ctx.from) from.value = ymKey(ctx.from);
        if (to && ctx.to) to.value = ymKey(ctx.to);
      }
      if (rangeEl) {
        rangeEl.setAttribute("data-fd-ctrl-kind", useMonth ? "month-range" : "date-range");
        var biz = bizTimebarLabels(bar);
        setFieldBizLabel(rangeEl, biz.range);
      }
    }

    if (rangeEl && !rangeEl.classList.contains("fd-daterange")) {
      rangeEl.classList.add("fd-daterange");
    }

    /* Preset đang chọn → range đồng bộ (readonly secondary) */
    var hasPreset = !!(ctx.preset && on("preset") && ctx.mode === "RANGE");
    if (rangeEl) {
      rangeEl.classList.toggle("fd-timebar__range--synced", hasPreset);
      rangeEl.querySelectorAll("input").forEach(function (inp) {
        inp.readOnly = !!hasPreset;
        inp.setAttribute("aria-readonly", hasPreset ? "true" : "false");
      });
    }
  }

  function syncTimebarDom(bar, ctx) {
    if (!bar) return;
    var g = bar.querySelector('[data-fd-time="grain"]');
    var m = bar.querySelector('[data-fd-time="mode"]');
    var asOf = bar.querySelector('[data-fd-time="ngay-tham-chieu"], [data-fd-time="asOf"]');
    var from = bar.querySelector('[data-fd-time="from"]');
    var to = bar.querySelector('[data-fd-time="to"]');
    var a = bar.querySelector('[data-fd-time="compareA"]');
    var b = bar.querySelector('[data-fd-time="compareB"]');
    if (g && ctx.grain) g.value = ctx.grain;
    if (m && ctx.mode) m.value = ctx.mode;
    if (asOf && ctx.asOf) asOf.value = ctx.asOf;
    if (from && ctx.from) {
      from.value = from.type === "month" ? ymKey(ctx.from) : ctx.from;
    }
    if (to && ctx.to) {
      to.value = to.type === "month" ? ymKey(ctx.to) : ctx.to;
    }
    if (a && ctx.compareA) a.value = ctx.compareA;
    if (b && ctx.compareB) b.value = ctx.compareB;
    bar.querySelectorAll("[data-fd-time-show]").forEach(function (el) {
      var modes = (el.getAttribute("data-fd-time-show") || "").split(",");
      var show = modes.indexOf(ctx.mode) >= 0;
      el.hidden = !show;
    });
    bar.querySelectorAll("[data-fd-time-preset]").forEach(function (btn) {
      var on = btn.getAttribute("data-fd-time-preset") === ctx.preset;
      btn.classList.toggle("btn-primary", on);
      if (!on) btn.classList.add("btn");
    });
    var st = bar.querySelector("[data-fd-time-status]");
    if (st) st.textContent = statusText(ctx);
    bar.querySelectorAll("[data-fd-formula-note]").forEach(function (el) {
      el.hidden = true;
      el.textContent = "";
    });
    applyControlGrammar(bar, ctx);
    bar.classList.remove("fd-timebar--dirty");
  }

  function readTimebarDom(bar, ctx) {
    var next = Object.assign({}, ctx);
    var g = bar.querySelector('[data-fd-time="grain"]');
    var m = bar.querySelector('[data-fd-time="mode"]');
    var asOf = bar.querySelector('[data-fd-time="ngay-tham-chieu"], [data-fd-time="asOf"]');
    var from = bar.querySelector('[data-fd-time="from"]');
    var to = bar.querySelector('[data-fd-time="to"]');
    var a = bar.querySelector('[data-fd-time="compareA"]');
    var b = bar.querySelector('[data-fd-time="compareB"]');
    if (g) next.grain = g.value;
    if (m) next.mode = m.value;
    if (asOf && asOf.value) next.asOf = asOf.value;
    if (from && from.value) next.from = from.type === "month" && from.value.length === 7 ? from.value + "-01" : from.value;
    if (to && to.value) {
      if (to.type === "month" && to.value.length === 7) {
        /* end of month-ish: keep YYYY-MM-28 safe for filters */
        next.to = to.value + "-28";
      } else next.to = to.value;
    }
    if (a && a.value) next.compareA = a.value;
    if (b && b.value) next.compareB = b.value;
    if (next.mode === "RANGE" && next.to && next.asOf !== next.to) {
      /* keep asOf as snapshot; to follows asOf when user edits asOf on apply */
    }
    return next;
  }

  function paintCf01SeriesFilter(ctx) {
    var table = document.querySelector("#MAIN-CF-01 #panel-overview table.data");
    if (!table) return;
    var rows = table.querySelectorAll("tbody tr");
    if (!rows.length) return;
    var keep = rows.length;
    if (ctx.preset === "4W") keep = 4;
    else if (ctx.preset === "13W") keep = 13;
    else if (ctx.preset === "90D") keep = Math.min(rows.length, 13);
    var start = Math.max(0, rows.length - keep);
    rows.forEach(function (tr, i) {
      tr.hidden = i < start;
      tr.style.opacity = i < start ? "0.35" : "";
    });
    var caption = document.querySelector("#MAIN-CF-01 .fd-chart-caption");
    if (caption && ctx.mode === "RANGE") {
      caption.setAttribute("data-fd-range-cap", "1");
      caption.textContent =
        "Số dư theo kỳ (tỷ đồng) · dải " +
        (ctx.preset || formatVNDate(ctx.from) + "→" + formatVNDate(ctx.to));
    }
    document.querySelectorAll("#MAIN-CF-01 [data-fd-asof-label]").forEach(function (el) {
      el.textContent = formatVNDate(ctx.asOf);
    });
    document.querySelectorAll("#MAIN-CF-01 [data-fd-range-label]").forEach(function (el) {
      el.textContent =
        ctx.mode === "RANGE"
          ? "Dải xem: " + (ctx.preset || formatVNDate(ctx.from) + " → " + formatVNDate(ctx.to))
          : ctx.mode === "COMPARE"
            ? "So: " + formatVNDate(ctx.compareA) + " vs " + formatVNDate(ctx.compareB)
            : "Ảnh tại: " + formatVNDate(ctx.asOf);
    });
  }

  function paintCf03YearFilter(ctx) {
    var table = document.querySelector("#MAIN-CF-03 table.data");
    if (!table) return;
    var heads = table.querySelectorAll("thead th[data-period-col]");
    if (!heads.length) return;
    var fromY = (ctx.from || "").slice(0, 4);
    var toY = (ctx.to || ctx.asOf || "").slice(0, 4);
    var showIdx = [];
    heads.forEach(function (th, i) {
      var y = (th.getAttribute("data-period-col") || "").slice(0, 4);
      var on = !fromY || !toY || (y >= fromY && y <= toY);
      th.hidden = !on;
      if (on) showIdx.push(i);
    });
    table.querySelectorAll("tbody tr").forEach(function (tr) {
      var cells = tr.querySelectorAll("td");
      /* col0 = label; period cols start at 1 */
      heads.forEach(function (th, i) {
        var td = cells[i + 1];
        if (!td) return;
        var y = (th.getAttribute("data-period-col") || "").slice(0, 4);
        var on = !fromY || !toY || (y >= fromY && y <= toY);
        td.hidden = !on;
        if (on) td.removeAttribute("hidden");
        else td.setAttribute("hidden", "");
      });
    });
    var note = document.querySelector("#MAIN-CF-03 [data-fd-cf03-range]");
    if (note && ctx.mode === "RANGE") {
      note.textContent =
        "Cột năm trong dải " +
        (ctx.preset || fromY + "→" + toY) +
        " · neo #4 OCF · #10 FCF";
    }
  }

  function paintAparSeriesFilter(ctx) {
    var fromYm = ymKey(ctx.from);
    var toYm = ymKey(ctx.to || ctx.asOf);
    if (ctx.mode !== "RANGE") {
      fromYm = "";
      toYm = "";
    }
    document
      .querySelectorAll(
        "#MAIN-APAR-01 #apar01-series-body tr[data-period], #MAIN-APAR-01 #panel-trend24 tbody tr[data-period], #MAIN-APAR-02 table.data tbody tr[data-period]"
      )
      .forEach(function (tr) {
        var ym = tr.getAttribute("data-period") || "";
        var on = !fromYm || inYmRange(ym, fromYm, toYm);
        tr.hidden = !on;
      });
    document.querySelectorAll("#MAIN-APAR-01 [data-fd-range-label], #MAIN-APAR-02 [data-fd-range-label]").forEach(function (el) {
      el.textContent =
        ctx.mode === "RANGE"
          ? "Dải: " + (ctx.preset || formatVNDate(ctx.from) + " → " + formatVNDate(ctx.to))
          : "Ảnh tại: " + formatVNDate(ctx.asOf);
    });
  }

  function paintTimeSeriesViews(ctx) {
    paintCf01SeriesFilter(ctx);
    paintCf03YearFilter(ctx);
    paintAparSeriesFilter(ctx);
  }

  /**
   * Áp dụng timebar → làm mới toàn bộ dữ liệu màn đang xem.
   * Filter chuỗi · charts · money · fit layout.
   */
  function refreshScreenDataAfterApply(section, ctx) {
    paintTimeSeriesViews(ctx || loadTimeContext());
    if (!section) {
      section =
        document.querySelector("section.screen-section.is-active") ||
        document.querySelector("section.screen-section:target");
    }
    if (section) {
      try {
        if (global.FdMoney && typeof global.FdMoney.present === "function") {
          global.FdMoney.present(section);
        }
      } catch (e0) {}
      /* meta kỳ dưới H1 đã gỡ — status chỉ qua [data-fd-time-status] */
    }
    try {
      window.dispatchEvent(new Event("resize"));
    } catch (e1) {}
    try {
      window.dispatchEvent(
        new CustomEvent("fd:data-refresh", {
          detail: {
            sectionId: section && section.id,
            ctx: ctx || loadTimeContext(),
            source: "time-apply",
          },
        })
      );
    } catch (e2) {}
    if (global.ProductModals && typeof global.ProductModals.refresh === "function") {
      try {
        global.ProductModals.refresh();
      } catch (e3) {}
    }
  }

  function notifyModals(ctx) {
    var note =
      "Kỳ/dải Main đã đổi (" +
      statusText(ctx) +
      "). Sim đang mở vẫn dùng giả định local — đóng/mở lại để neo context mới.";
    document.querySelectorAll("[data-fd-sim-panel], .fd-sim-modal, #fd-sim-root").forEach(function () {});
    var live = document.getElementById("fd-time-modal-live");
    if (!live) {
      live = document.createElement("p");
      live.id = "fd-time-modal-live";
      live.className = "toolbar-note";
      live.setAttribute("data-fd-time-modal-note", "1");
      live.hidden = true;
      document.body.appendChild(live);
    }
    live.textContent = note;
    if (document.body.classList.contains("fd-sim-open") || document.querySelector(".fd-modal-open, [data-fd-sim-open]")) {
      live.hidden = false;
    }
  }

  var FdTimeContext = {
    get: loadTimeContext,
    set: function (partial, source) {
      var ctx = Object.assign(loadTimeContext(), partial || {});
      saveTimeContext(ctx);
      applyPeriod(ctx.periodId);
      document.querySelectorAll("[data-fd-timebar]").forEach(function (bar) {
        syncTimebarDom(bar, ctx);
      });
      paintTimeSeriesViews(ctx);
      notifyModals(ctx);
      try {
        window.dispatchEvent(
          new CustomEvent("fd:time-change", {
            detail: Object.assign({}, ctx, { source: source || "set" }),
          })
        );
      } catch (e) {}
      return ctx;
    },
  };
  function fixHome() {
    var home = $("HOME-00");
    if (!home) return;
    home.classList.add("dd-home");
    ["di-decision-journey", "px-home-product", "vn-home-journey"].forEach(function (id) {
      var el = $(id);
      if (!el) return;
      el.hidden = true;
      el.setAttribute("aria-hidden", "true");
      el.setAttribute("data-fd-dedupe", "1");
    });
    var brief = $("di-home-brief");
    if (brief) {
      brief.hidden = true;
      brief.setAttribute("aria-hidden", "true");
    }
    var details = $("home-ops-illustration");
    if (details) {
      details.open = false;
      details.removeAttribute("open");
      details.hidden = true;
      details.setAttribute("aria-hidden", "true");
      details.setAttribute("data-fd-dd", "1");
    }
  }

  function paintArDashboard(view) {
    if (!view || !view.metrics) return;
    var m = view.metrics;
    var overdue = m.overduePct;
    var dso = m.dsoDays;
    var total = m.totalArBn;
    var overdueStr = fmt(overdue) + "%";
    var gap = Math.round((overdue - 30) * 10) / 10;
    var overdueEl = $("apar01-pos-overdue");
    if (overdueEl) overdueEl.textContent = overdueStr;
    var gapEl = $("apar01-pos-overdue-gap");
    if (gapEl) {
      gapEl.textContent = (gap >= 0 ? "+" : "") + fmt(gap) + " đv";
      gapEl.className = "num " + (gap > 0 ? "neg" : "pos");
    }
    var stEl = $("apar01-pos-overdue-status");
    if (stEl) {
      stEl.textContent = overdue > 40 ? "Cảnh báo" : overdue > 30 ? "Cần theo dõi" : "Ổn";
      stEl.className = overdue > 30 ? "neg" : "pos";
    }
    var totalEl = $("apar01-pos-total");
    if (totalEl && total != null) totalEl.textContent = fmt(total) + " tỷ";
    var dsoEl = $("apar01-pos-dso");
    if (dsoEl && dso != null) dsoEl.textContent = dso + " ngày";
    var dsoGap = dso != null ? Math.round((dso - 35) * 10) / 10 : null;
    var dsoGapEl = $("apar01-pos-dso-gap");
    if (dsoGapEl && dsoGap != null) {
      dsoGapEl.textContent = (dsoGap >= 0 ? "+" : "") + fmt(dsoGap) + " ngày";
      dsoGapEl.className = "num " + (dsoGap > 0 ? "neg" : "pos");
    }
    var dsoSt = $("apar01-pos-dso-status");
    if (dsoSt && dso != null) {
      dsoSt.textContent = dso > 40 ? "Cảnh báo" : dso > 35 ? "Cần theo dõi" : "Ổn";
      dsoSt.className = dso > 35 ? "neg" : "pos";
    }
    var sim = $("apar01-overdue-sim");
    if (sim) sim.textContent = overdueStr;
    var dsoSim = $("apar01-dso-sim");
    if (dsoSim && dso != null) dsoSim.textContent = dso + " ngày";
    var seriesBody = $("apar01-series-body");
    if (seriesBody && view.series && view.series.length) {
      seriesBody.innerHTML = view.series
        .map(function (row, i) {
          var last = i === view.series.length - 1;
          var o = fmt(row.overduePct) + "%";
          var d = row.dso + " ngày";
          return (
            "<tr><td>" +
            row.label +
            '</td><td class="num">' +
            (last ? "<strong>" + o + "</strong>" : o) +
            '</td><td class="num">' +
            (last ? "<strong>" + d + "</strong>" : d) +
            "</td></tr>"
          );
        })
        .join("");
    }
    var impact = $("apar01-impact-explain");
    if (impact && view.explanation) {
      impact.innerHTML = '<p class="toolbar-note" style="margin:0.45rem 0 0">' + view.explanation + "</p>";
    }
  }

  /* —— 4. AR aging visual feedback from slider —— */
  function bindArFeedback() {
    var slider = $("apar01-slider-delay");
    if (!slider || slider.getAttribute("data-fd-ar")) return;
    slider.setAttribute("data-fd-ar", "1");
    function run() {
      var delay = parseInt(slider.value, 10) || 0;
      var view =
        global.ArMockWorld && ArMockWorld.fromDelay
          ? ArMockWorld.fromDelay(delay)
          : {
              metrics: {
                overduePct: Math.min(85, Math.round((45 + delay * 0.55) * 10) / 10),
                dsoDays: Math.max(28, Math.round((37 + delay * 0.35) * 10) / 10),
                totalArBn: Math.round((28.45 + delay * 0.04) * 10) / 10,
              },
              series: [],
              explanation: "",
              assumptions: { paymentDelayDays: delay },
            };
      paintArDashboard(view);
      var base =
        global.ArMockWorld && ArMockWorld.fromDelay
          ? ArMockWorld.fromDelay(0)
          : { metrics: { overduePct: 45, dsoDays: 37, totalArBn: 28.45 } };
      var impactBody = $("apar01-impact-body");
      if (impactBody && base.metrics && view.metrics) {
        var bm = base.metrics;
        var am = view.metrics;
        function drow(name, b, a, unit) {
          var diff = Math.round((a - b) * 10) / 10;
          var cls = diff > 0 ? "neg" : diff < 0 ? "pos" : "";
          var sign = diff > 0 ? "+" : "";
          return (
            "<tr><td>" +
            name +
            '</td><td class="num">' +
            fmt(b) +
            unit +
            '</td><td class="num"><strong>' +
            fmt(a) +
            unit +
            '</strong></td><td class="num ' +
            cls +
            '">' +
            sign +
            fmt(diff) +
            unit +
            "</td></tr>"
          );
        }
        impactBody.innerHTML =
          drow("Tỷ lệ quá hạn", bm.overduePct, am.overduePct, "%") +
          drow("DSO", bm.dsoDays, am.dsoDays, " ngày") +
          drow("Tổng phải thu", bm.totalArBn, am.totalArBn, " tỷ") +
          "<tr><td>Rủi ro</td><td>" +
          (bm.overduePct > 40 ? "Cảnh báo" : "Theo dõi") +
          "</td><td><strong>" +
          (am.overduePct > 40 ? "Cảnh báo" : am.overduePct > 30 ? "Theo dõi" : "Ổn") +
          "</strong></td><td>" +
          (am.overduePct > bm.overduePct ? "Xấu hơn" : am.overduePct < bm.overduePct ? "Tốt hơn" : "Không đổi") +
          "</td></tr>";
      }
      var strip = $("apar01-evidence-strip");
      if (strip) {
        strip.innerHTML =
          '<div class="fd-evidence">' +
          '<div class="fd-evidence__item"><span>Quá hạn mô phỏng</span><strong class="neg">' +
          fmt(view.metrics.overduePct) +
          "%</strong></div>" +
          '<div class="fd-evidence__item"><span>Chậm thêm</span><strong>' +
          delay +
          " ngày</strong></div>" +
          '<div class="fd-evidence__item"><span>DSO mô phỏng</span><strong>' +
          (view.metrics.dsoDays != null ? view.metrics.dsoDays + " ngày" : "—") +
          "</strong></div>" +
          '<div class="fd-evidence__item"><span>Ảnh hưởng</span><strong>Tiền về chậm → đáy CF thấp hơn</strong></div>' +
          "</div>";
      }
      document.querySelectorAll("#apar01-aging-rows tr").forEach(function (tr, idx) {
        if (delay >= 10 && idx % 2 === 0) tr.style.outline = "1px solid #f79009";
        else tr.style.outline = "";
      });
    }
    slider.addEventListener("input", run);
    run();
  }

  /* —— 2. Period chrome —— */
  function applyPeriod(periodId) {
    if (!periodId) return;
    try {
      sessionStorage.setItem(PERIOD_KEY, periodId);
    } catch (e) {}
    var short = periodId;
    var vn = periodLabel(periodId);
    document.querySelectorAll(".topbar .right a.badge, .topbar .right > .badge").forEach(function (el) {
      if (/Q\d|2026-|✎/.test(el.textContent || "")) {
        if (el.tagName === "A") el.textContent = short + " ✎";
        else el.textContent = short;
        el.title = "Kỳ đang xem: " + vn;
      }
    });
    document.querySelectorAll("[data-dd-period]").forEach(function (el) {
      el.textContent = vn;
    });
    var label = $("period-current-label");
    if (label) label.textContent = vn;
    var impact = $("period-impact-explain");
    if (impact) {
      var note = impact.querySelector("[data-fd-period]") || document.createElement("p");
      note.setAttribute("data-fd-period", "1");
      note.className = "toolbar-note";
      note.textContent =
        "Kỳ đang xem toàn app (minh họa): " +
        vn +
        " — đổi kỳ không chốt số; Position/snapshot dùng periodId+asOf; chuỗi dùng RANGE.";
      if (!note.parentNode) impact.appendChild(note);
    }
    if (global.SimulationWorld && SimulationWorld.setPeriod) {
      try {
        SimulationWorld.setPeriod(periodId);
      } catch (e2) {}
    }
  }

  function bindTimebars() {
    document.querySelectorAll("[data-fd-timebar]").forEach(function (bar) {
      if (bar.getAttribute("data-fd-bound")) return;
      bar.setAttribute("data-fd-bound", "1");
      var markDirty = function () {
        bar.classList.add("fd-timebar--dirty");
        var st = bar.querySelector("[data-fd-time-status]");
        if (st && st.textContent.indexOf("chưa áp dụng") < 0) {
          st.textContent = st.textContent + " · chưa áp dụng";
        }
      };
      bar.querySelectorAll("[data-fd-time]").forEach(function (el) {
        el.addEventListener("change", function () {
          /* Chỉnh range tay → bỏ preset (range không còn secondary sync) */
          var key = el.getAttribute("data-fd-time");
          if (key === "from" || key === "to") {
            var ctxEdit = readTimebarDom(bar, loadTimeContext());
            ctxEdit.preset = "";
            syncTimebarDom(bar, ctxEdit);
          }
          markDirty();
        });
      });
      var modeSel = bar.querySelector('[data-fd-time="mode"]');
      if (modeSel) {
        modeSel.addEventListener("change", function () {
          var ctx = readTimebarDom(bar, loadTimeContext());
          syncTimebarDom(bar, ctx);
          bar.classList.add("fd-timebar--dirty");
        });
      }
      bar.querySelectorAll("[data-fd-time-preset]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var ctx = readTimebarDom(bar, loadTimeContext());
          applyPreset(ctx, btn.getAttribute("data-fd-time-preset"));
          syncTimebarDom(bar, ctx);
          bar.classList.add("fd-timebar--dirty");
        });
      });
      var applyBtn = bar.querySelector("[data-fd-time-apply]");
      if (applyBtn) {
        applyBtn.addEventListener("click", function () {
          var ctx = readTimebarDom(bar, loadTimeContext());
          if (ctx.mode === "RANGE" && ctx.asOf) ctx.to = ctx.asOf;
          var section = bar.closest(".screen-section");
          FdTimeContext.set(ctx, "timebar-apply:" + ((section && section.id) || "unknown"));
          bar.classList.remove("fd-timebar--dirty");
          refreshScreenDataAfterApply(section, ctx);
        });
      }
      /* Seed bar from data-fd-default-* without overwriting global periodId */
      var seed = Object.assign({}, loadTimeContext());
      var dg = bar.getAttribute("data-fd-default-grain");
      var dm = bar.getAttribute("data-fd-default-mode");
      var dp = bar.getAttribute("data-fd-default-preset");
      if (dg) seed.grain = dg;
      if (dm) seed.mode = dm;
      if (dp) applyPreset(seed, dp);
      syncTimebarDom(bar, seed);
    });
    window.addEventListener("fd:time-change", function () {
      paintTimeSeriesViews(loadTimeContext());
    });
    paintTimeSeriesViews(loadTimeContext());
  }

  function bindPeriod() {
    var sel = $("set-sys05-period");
    if (!sel) {
      applyPeriod((loadTimeContext().periodId) || "2026-Q2");
      return;
    }
    var saved = null;
    try {
      saved = sessionStorage.getItem(PERIOD_KEY);
    } catch (e) {}
    if (saved) {
      for (var i = 0; i < sel.options.length; i++) {
        if (sel.options[i].value === saved) sel.selectedIndex = i;
      }
    }
    var asOfEl = $("set-sys05-asof");
    var grainEl = $("set-sys05-grain");
    var ctx0 = loadTimeContext();
    if (asOfEl && ctx0.asOf) asOfEl.value = ctx0.asOf;
    if (grainEl && ctx0.grain) {
      for (var gi = 0; gi < grainEl.options.length; gi++) {
        if (grainEl.options[gi].value === ctx0.grain) grainEl.selectedIndex = gi;
      }
    }
    if (!sel.getAttribute("data-fd-bound")) {
      sel.setAttribute("data-fd-bound", "1");
      sel.addEventListener("change", function () {
        FdTimeContext.set({ periodId: sel.value }, "sys05-change");
      });
    }
    var save = $("set-sys05-save");
    if (save && !save.getAttribute("data-fd-bound")) {
      save.setAttribute("data-fd-bound", "1");
      save.addEventListener("click", function () {
        var patch = { periodId: sel.value };
        if (asOfEl && asOfEl.value) patch.asOf = asOfEl.value;
        if (grainEl) patch.grain = grainEl.value;
        FdTimeContext.set(patch, "sys05-save");
        save.textContent = "Đã áp dụng kỳ";
        setTimeout(function () {
          save.textContent = "Áp dụng kỳ";
        }, 1600);
      });
    }
    var cancel = $("set-sys05-cancel");
    if (cancel && !cancel.getAttribute("data-fd-bound")) {
      cancel.setAttribute("data-fd-bound", "1");
      cancel.addEventListener("click", function () {
        var c = loadTimeContext();
        sel.value = c.periodId || "2026-Q2";
        if (asOfEl) asOfEl.value = c.asOf;
        if (grainEl) grainEl.value = c.grain;
      });
    }
    applyPeriod(sel.value || saved || "2026-Q2");
  }

  /* —— 3. Cash charts from simulation series —— */
  function paintCashChart(hostId, view) {
    if (!global.echarts || !view || !view.series) return;
    var host = $(hostId);
    if (!host) return;
    var chart = echarts.getInstanceByDom(host) || echarts.init(host);
    var labels = view.series.map(function (r) {
      return r.label;
    });
    var bals = view.series.map(function (r) {
      return r.balance;
    });
    var safety = (view.metrics && view.metrics.safetyBn) || 100;
    if (hostId === "ech-chart-18" && window.FdDecisionFixtures && window.FdDecisionFixtures.policy) {
      safety = window.FdDecisionFixtures.policy().cf02MinCashBn;
    }
    var floorLabel =
      hostId === "ech-chart-18" && window.FdDecisionFixtures && window.FdDecisionFixtures.policy
        ? "D " + window.FdDecisionFixtures.policy().cf02MinCashDisplay
        : "An toàn";
    chart.setOption(
      {
        grid: { left: 48, right: 16, top: 24, bottom: 28 },
        tooltip: { trigger: "axis" },
        xAxis: { type: "category", data: labels, axisLabel: { fontSize: 10 } },
        yAxis: { type: "value", scale: true, axisLabel: { fontSize: 10 } },
        series: [
          {
            name: "Số dư (tỷ)",
            type: "line",
            data: bals,
            smooth: true,
            showSymbol: true,
            lineStyle: { width: 2, color: "#0a5c45" },
            itemStyle: { color: "#0a5c45" },
            markLine: {
              silent: true,
              data: [{ yAxis: safety, name: floorLabel }],
              lineStyle: { color: "#b42318", type: "dashed" },
              label: { formatter: floorLabel, fontSize: 10 },
            },
          },
        ],
      },
      true
    );
  }

  function syncCashCharts() {
    if (!global.CashSimulationWorld) return;
    var inflow = $("cf01-slider-inflow");
    var expense = $("cf01-slider-expense");
    var view = CashSimulationWorld.positionFromEngineInputs({
      inflowDelayDays: inflow ? parseInt(inflow.value, 10) : 0,
      expenseBumpPct: expense ? parseInt(expense.value, 10) : 0,
    });
    paintCashChart("ech-chart-13", view);
    /* also small trend host if present */
    paintCashChart("ech-chart-28", view);

    var tabs = $("cf02-tabs");
    var active = tabs && tabs.querySelector(".tab.active");
    var scenario = active ? active.getAttribute("data-tab") : "coso";
    var fc = CashSimulationWorld.forecastFromScenario(scenario);
    paintCashChart("ech-chart-18", fc);
    paintCashChart("ech-chart-19", fc);
    paintCashChart("ech-chart-cf01-trend", view);
    paintCf02EvidenceStrip(fc);
  }

  function paintCf02EvidenceStrip(view) {
    var host = $("cf02-evidence-strip");
    if (!host || !view || !view.metrics) return;
    var m = view.metrics;
    host.innerHTML =
      '<div class="fd-evidence">' +
      '<div class="fd-evidence__item"><span>Tiền tham chiếu</span><strong>' +
      fmt(m.cashBn) +
      " tỷ</strong></div>" +
      '<div class="fd-evidence__item"><span>Điểm thấp nhất</span><strong>' +
      fmt(m.lowBn) +
      " tỷ</strong></div>" +
      '<div class="fd-evidence__item"><span>So mức an toàn</span><strong class="' +
      (m.lowBn - m.safetyBn >= 0 ? "pos" : "neg") +
      '">' +
      (m.lowBn - m.safetyBn >= 0 ? "+" : "") +
      fmt(Math.round((m.lowBn - m.safetyBn) * 10) / 10) +
      " tỷ</strong></div>" +
      '<div class="fd-evidence__item"><span>Áp lực</span><strong>' +
      (m.pressureLabel || "—") +
      "</strong></div>" +
      "</div>";
  }

  function bindCashChartSync() {
    ["cf01-slider-inflow", "cf01-slider-expense"].forEach(function (id) {
      var el = $(id);
      if (el && !el.getAttribute("data-fd-chart")) {
        el.setAttribute("data-fd-chart", "1");
        el.addEventListener("input", syncCashCharts);
      }
    });
    var tabs = $("cf02-tabs");
    if (tabs && !tabs.getAttribute("data-fd-chart")) {
      tabs.setAttribute("data-fd-chart", "1");
      tabs.querySelectorAll(".tab").forEach(function (t) {
        t.addEventListener("click", function () {
          setTimeout(syncCashCharts, 30);
        });
      });
    }
    var run = $("cf02-btn-run");
    if (run && !run.getAttribute("data-fd-chart")) {
      run.setAttribute("data-fd-chart", "1");
      run.addEventListener("click", function () {
        setTimeout(syncCashCharts, 30);
      });
    }
    setTimeout(syncCashCharts, 600);
    setTimeout(syncCashCharts, 1400);
  }

  /* —— 5. Honest settings / cosmetic CTAs —— */
  function bindHonestControls() {
    document.querySelectorAll("[data-fd-honest]").forEach(function (btn) {
      if (btn.getAttribute("data-fd-bound")) return;
      btn.setAttribute("data-fd-bound", "1");
      btn.addEventListener("click", function () {
        var msg =
          btn.getAttribute("data-fd-honest") ||
          "Đã ghi nhận trên giao diện minh họa — chưa đẩy vào số đã chốt.";
        var flash = btn.parentNode && btn.parentNode.querySelector(".fd-honest-flash");
        if (!flash) {
          flash = document.createElement("span");
          flash.className = "fd-honest-flash toolbar-note";
          btn.parentNode.appendChild(flash);
        }
        flash.textContent = msg;
        setTimeout(function () {
          flash.textContent = "";
        }, 2200);
      });
    });
  }

  /* —— 6. Density: collapse duplicate static biz-read when live impact exists —— */
  function densifyScreens() {
    ["MAIN-CF-01", "MAIN-CF-02", "MAIN-APAR-01", "MAIN-APAR-02"].forEach(function (id) {
      var section = $(id);
      if (!section) return;
      section.classList.add("fd-density");
      var staticReads = section.querySelectorAll("main.content > .biz-read");
      staticReads.forEach(function (el, i) {
        if (i === 0 && id !== "MAIN-CF-02") {
          el.classList.add("fd-situation-compact");
          return;
        }
        if (id === "MAIN-CF-02" && el.id !== "cf02-scenario-banner") {
          el.classList.add("fd-situation-compact");
        }
      });
    });
  }

  /* —— Rich simulation stages: table + chart + time context —— */
  function lineChart(hostId, categories, seriesA, seriesB, nameA, nameB) {
    var host = $(hostId);
    if (!host || !global.echarts) return;
    var chart = echarts.getInstanceByDom(host) || echarts.init(host);
    chart.setOption({
      grid: { left: 40, right: 12, top: 24, bottom: 28 },
      tooltip: { trigger: "axis" },
      legend: { data: [nameA, nameB], top: 0, textStyle: { fontSize: 11 } },
      xAxis: { type: "category", data: categories, axisLabel: { fontSize: 10 } },
      yAxis: { type: "value", splitLine: { lineStyle: { type: "dashed", opacity: 0.4 } } },
      series: [
        { name: nameA, type: "line", data: seriesA, smooth: true, itemStyle: { color: "#0a5c45" } },
        { name: nameB, type: "line", data: seriesB, smooth: true, itemStyle: { color: "#f79009" }, lineStyle: { type: "dashed" } },
      ],
    }, true);
    try {
      chart.resize();
    } catch (e) {}
  }

  function drow(name, b, a, unit, worseIfUp) {
    var diff = Math.round((a - b) * 10) / 10;
    var bad = worseIfUp ? diff > 0 : diff < 0;
    var good = worseIfUp ? diff < 0 : diff > 0;
    var cls = bad ? "neg" : good ? "pos" : "";
    var sign = diff > 0 ? "+" : "";
    return (
      "<tr><td>" +
      name +
      '</td><td class="num">' +
      fmt(b) +
      unit +
      '</td><td class="num"><strong>' +
      fmt(a) +
      unit +
      '</strong></td><td class="num ' +
      cls +
      '">' +
      sign +
      fmt(diff) +
      unit +
      "</td></tr>"
    );
  }

  function bindCfo05Sim() {
    var slider = $("cfo05-slider-need");
    if (!slider || slider.getAttribute("data-fd-rich")) return;
    slider.setAttribute("data-fd-rich", "1");
    var debtHist = [130, 140, 150, 160, 168, 174, 180, 186.5];
    var cats = ["24Q3", "24Q4", "25Q1", "25Q2", "25Q3", "25Q4", "26Q1", "26Q2", "26Q3F"];
    function run() {
      var need = parseInt(slider.value, 10) || 0;
      var roomBefore = 42;
      var roomAfter = Math.max(0, Math.round((roomBefore - need * 0.85) * 10) / 10);
      var debtAfter = Math.round((186.5 + need) * 10) / 10;
      var q3f = Math.round((193 + need * 0.6) * 10) / 10;
      var stress = need <= 5 ? "Ổn" : need <= 15 ? "Theo dõi" : "Cảnh báo";
      var set = function (id, t) {
        var el = $(id);
        if (el) el.textContent = t;
      };
      set("cfo05-need-val", need + " tỷ");
      set("cfo05-room-sim", String(roomAfter).replace(".", ",") + " tỷ");
      set("cfo05-debt-sim", String(debtAfter).replace(".", ",") + " tỷ");
      set("cfo05-stress-sim", stress);
      set("cfo05-q3f", "≈" + String(q3f).replace(".", ","));
      set("cfo05-vb11f", need > 10 ? "≈0,45%" : "≈0,41%");
      var body = $("cfo05-impact-body");
      if (body) {
        body.innerHTML =
          drow("Dư địa huy động", roomBefore, roomAfter, " tỷ", false) +
          drow("Dư nợ DN", 186.5, debtAfter, " tỷ", true) +
          drow("Nhu cầu vốn thêm", 0, need, " tỷ", true) +
          "<tr><td>Áp lực</td><td>Ổn</td><td><strong>" +
          stress +
          "</strong></td><td>" +
          (need === 0 ? "Không đổi" : "Tăng") +
          "</td></tr>";
      }
      var explain = $("cfo05-impact-explain");
      if (explain) {
        explain.innerHTML =
          need === 0
            ? '<p class="toolbar-note" style="margin:0">Chưa giả định nhu cầu thêm — đang xem room tham chiếu (mẫu). Trần VB-11 ≠ hạn mức DN.</p>'
            : '<p class="toolbar-note" style="margin:0">Nếu cần thêm <strong>' +
              need +
              " tỷ</strong>, dư địa mô phỏng còn ~<strong>" +
              String(roomAfter).replace(".", ",") +
              " tỷ</strong>; dư nợ lên ~" +
              String(debtAfter).replace(".", ",") +
              " tỷ. Vẫn phải đối chiếu covenant (DSCR) trước khi xin hạn mức.</p>";
      }
      var after = debtHist.concat([q3f]);
      var before = debtHist.concat([193]);
      lineChart("ech-chart-cfo05-sim", cats, before, after, "Quỹ đạo gốc", "Sau + nhu cầu");
    }
    slider.addEventListener("input", run);
    run();
  }

  function bindCfo02Sim() {
    var slider = $("cfo02-slider-util");
    if (!slider || slider.getAttribute("data-fd-rich")) return;
    slider.setAttribute("data-fd-rich", "1");
    var headHist = [14, 10, 8];
    var cats = ["25Q4", "26Q1", "26Q2", "26Q3F"];
    function run() {
      var util = parseInt(slider.value, 10) || 72;
      var dscrBefore = 1.35;
      var dscrAfter = Math.round((dscrBefore - (util - 72) * 0.008) * 100) / 100;
      var roomBefore = 14;
      var roomAfter = Math.round(50 * (1 - util / 100) * 10) / 10;
      var headAfter = Math.max(0, Math.round((8 - (util - 72) * 0.15) * 10) / 10);
      var headF = Math.max(0, Math.round((headAfter - 2) * 10) / 10);
      var set = function (id, t) {
        var el = $(id);
        if (el) el.textContent = t;
      };
      set("cfo02-util-val", util + "%");
      set("cfo02-room-sim", String(roomAfter).replace(".", ",") + " tỷ");
      set("cfo02-dscr-sim", String(dscrAfter).replace(".", ",") + "×");
      set("cfo02-head-sim", String(headAfter).replace(".", ",") + "%");
      set("cfo02-head-now", String(headAfter).replace(".", ",") + "%");
      set("cfo02-head-f", "≈" + String(headF).replace(".", ",") + "%");
      set("cfo02-dscr-f", String(Math.round((dscrAfter - 0.03) * 100) / 100).replace(".", ",") + "×");
      var body = $("cfo02-impact-body");
      if (body) {
        body.innerHTML =
          drow("Tỷ lệ đang dùng hạn mức", 72, util, "%", true) +
          drow("Khả năng trả nợ", dscrBefore, dscrAfter, "×", false) +
          drow("Dư địa hạn mức (mẫu)", roomBefore, roomAfter, " tỷ", false) +
          drow("Dư địa tối thiểu", 8, headAfter, "%", false);
      }
      var explain = $("cfo02-impact-explain");
      if (explain) {
        explain.innerHTML =
          '<p class="toolbar-note" style="margin:0">Ở mức dùng <strong>' +
          util +
          "%</strong>, khả năng trả nợ mô phỏng ~<strong>" +
          String(dscrAfter).replace(".", ",") +
          "×</strong>, dư địa ~" +
          String(headAfter).replace(".", ",") +
          "%. Nếu xu hướng thu hẹp tiếp, có thể chạm ngưỡng khoảng 2026-Q4 → 2027-Q1.</p>";
      }
      lineChart(
        "ech-chart-cfo02-sim",
        cats,
        headHist.concat([6]),
        headHist.slice(0, 2).concat([headAfter, headF]),
        "Lịch sử",
        "Sau giả định"
      );
    }
    slider.addEventListener("input", run);
    run();
  }

  function bindApar02Sim() {
    var slider = $("apar02-slider-pull");
    if (!slider || slider.getAttribute("data-fd-rich")) return;
    slider.setAttribute("data-fd-rich", "1");
    var baseWeeks = [0.89, 0.68, 0.45, 0.29];
    function run() {
      var pull = parseInt(slider.value, 10) || 0;
      var shift = Math.min(3, Math.floor(pull / 7));
      var weeks = baseWeeks.slice();
      for (var i = 0; i < shift; i++) {
        weeks[0] = Math.round((weeks[0] + weeks[1] * 0.55) * 100) / 100;
        weeks[1] = Math.round(weeks[1] * 0.45 * 100) / 100;
      }
      weeks[0] = Math.round((weeks[0] + pull * 0.02) * 100) / 100;
      var due7 = weeks[0];
      var due14 = Math.round((weeks[0] + weeks[1]) * 100) / 100;
      var pressure = pull === 0 ? "Ổn" : pull < 10 ? "Theo dõi" : "Dồn chi";
      var set = function (id, t) {
        var el = $(id);
        if (el) el.textContent = t;
      };
      set("apar02-pull-val", pull + " ngày");
      set("apar02-due7-sim", String(due7).replace(".", ",") + " tỷ");
      set("apar02-due14-sim", String(due14).replace(".", ",") + " tỷ");
      set("apar02-pressure-sim", pressure);
      ["w0", "w1", "w2", "w3"].forEach(function (k, i) {
        set("apar02-" + k, String(weeks[i]).replace(".", ",") + " tỷ");
        var d = Math.round((weeks[i] - baseWeeks[i]) * 100) / 100;
        set("apar02-" + k + "d", (d > 0 ? "+" : "") + String(d).replace(".", ","));
      });
      var body = $("apar02-impact-body");
      if (body) {
        body.innerHTML =
          drow("Đến hạn 7 ngày", 0.89, due7, " tỷ", true) +
          drow("Đến hạn 14 ngày", 1.57, due14, " tỷ", true) +
          drow("Kéo sớm", 0, pull, " ngày", true) +
          "<tr><td>Áp lực tuần gần</td><td>Ổn</td><td><strong>" +
          pressure +
          "</strong></td><td>" +
          (pull === 0 ? "Không đổi" : "Tăng") +
          "</td></tr>";
      }
      var explain = $("apar02-impact-explain");
      if (explain) {
        explain.innerHTML =
          pull === 0
            ? '<p class="toolbar-note" style="margin:0">Chưa kéo lịch — chi tuần gần giữ như kế hoạch. Đối chiếu CF-02 trước khi trả sớm.</p>'
            : '<p class="toolbar-note" style="margin:0">Kéo sớm <strong>' +
              pull +
              " ngày</strong> → đến hạn 7 ngày ~<strong>" +
              String(due7).replace(".", ",") +
              " tỷ</strong>. Chi dồn tuần gần — kiểm tra đáy tiền 13 tuần.</p>";
      }
      lineChart(
        "ech-chart-apar02-sim",
        ["Tuần này", "+1", "+2", "+3"],
        baseWeeks,
        weeks,
        "Lịch gốc",
        "Sau kéo sớm"
      );
    }
    slider.addEventListener("input", run);
    run();
  }

  function bindApar01SimChart() {
    var slider = $("apar01-slider-delay");
    if (!slider) return;
    function paint() {
      var delay = parseInt(slider.value, 10) || 0;
      var base = [32.5, 35, 37.5, 40, 42.5, 45];
      var after = base.map(function (v, i) {
        return i === 5 ? Math.min(85, Math.round((v + delay * 0.55) * 10) / 10) : v;
      });
      lineChart("ech-chart-apar01-sim", ["T1", "T2", "T3", "T4", "T5", "Hiện tại"], base, after, "Lịch sử", "Sau chậm thêm");
    }
    if (!slider.getAttribute("data-fd-sim-chart")) {
      slider.setAttribute("data-fd-sim-chart", "1");
      slider.addEventListener("input", paint);
    }
    paint();
  }

  function refreshSimCharts() {
    bindCfo05Sim();
    bindCfo02Sim();
    bindApar02Sim();
    bindApar01SimChart();
    ["ech-chart-cfo05-sim", "ech-chart-cfo02-sim", "ech-chart-apar02-sim", "ech-chart-apar01-sim"].forEach(function (id) {
      var host = $(id);
      if (!host || !global.echarts) return;
      var chart = echarts.getInstanceByDom(host);
      if (chart) {
        try {
          chart.resize();
        } catch (e) {}
      }
    });
  }

  function boot() {
    document.body.classList.add("fd-product");
    /* Remove any leftover journey / shell museums */
    document.querySelectorAll(".px-rail-host, .px-rail, .cx-shell, .sim-panel, .vn-journey").forEach(function (el) {
      el.remove();
    });
    fixHome();
    bindPeriod();
    bindCashChartSync();
    bindArFeedback();
    bindCfo05Sim();
    bindCfo02Sim();
    bindApar02Sim();
    bindApar01SimChart();
    densifyScreens();
    bindHonestControls();
    bindTimebars();
    window.addEventListener("fd-sim-opened", function () {
      setTimeout(refreshSimCharts, 60);
      setTimeout(refreshSimCharts, 200);
      var live = document.getElementById("fd-time-modal-live");
      if (live) {
        live.hidden = false;
        live.textContent =
          "Sim kế thừa kỳ Main lúc mở: " + statusText(loadTimeContext()) + " — giả định local không đổi periodId app.";
      }
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
  window.addEventListener("hashchange", function () {
    fixHome();
    setTimeout(syncCashCharts, 200);
  });

  global.ProductInteractionComplete = {
    applyPeriod: applyPeriod,
    syncCashCharts: syncCashCharts,
    FdTimeContext: FdTimeContext,
  };
  global.FdTimeContext = FdTimeContext;
})(typeof window !== "undefined" ? window : globalThis);
