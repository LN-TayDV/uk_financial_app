/* MAIN-CFO-05 — TCTD order table ‖ util% chart 50/50 · cùng FIXTURE */
(function () {
  "use strict";
  var root = document.getElementById("MAIN-CFO-05");
  if (!root) return;

  var FIXTURE = [
    { tctd: "Vietcombank", short: "VCB", debt: 70.4, limit: 17040, room: 16969.6, util: 0.4 },
    { tctd: "BIDV", short: "BIDV", debt: 52.1, limit: 11820, room: 11767.9, util: 0.4 },
    { tctd: "Techcombank", short: "TCB", debt: 38, limit: 9024, room: 8986, util: 0.4 },
    { tctd: "VPBank", short: "VPB", debt: 26, limit: 7320, room: 7294, util: 0.4 },
  ];
  var focusName = "Vietcombank";
  var WATCH_UTIL = 80;

  function fmtT(n) {
    return n.toLocaleString("vi-VN", { maximumFractionDigits: 1 }) + " tỷ";
  }

  function sortKey(mode) {
    if (mode === "util") return function (a, b) { return a.util - b.util || b.room - a.room; };
    if (mode === "debt") return function (a, b) { return b.debt - a.debt; };
    return function (a, b) { return b.room - a.room; };
  }

  function badge(i) {
    if (i === 0) return '<span class="badge badge-ok">Ưu tiên</span>';
    if (i === 1) return '<span class="badge badge-ok">Tiếp</span>';
    return '<span class="badge badge-muted">' + (i === 2 ? "Theo dõi" : "Cuối") + "</span>";
  }

  function sortedRows() {
    var mode = (document.getElementById("cfo05-order-sort") || {}).value || "room";
    return FIXTURE.slice().sort(sortKey(mode));
  }

  function paintUtilChart(focus) {
    var el = document.getElementById("ech-chart-cfo05-room");
    if (!el || typeof echarts === "undefined") return;
    focus = focus || focusName;
    var rows = sortedRows();
    var names = rows.map(function (r) { return r.tctd; });
    var c = echarts.getInstanceByDom(el) || echarts.init(el);
    c.setOption({
      color: ["#0a5c45"],
      animation: false,
      grid: { left: 108, right: 36, top: 12, bottom: 28 },
      tooltip: {
        trigger: "axis",
        formatter: function (p) {
          var i = p[0].dataIndex;
          var r = rows[i];
          return (
            r.tctd +
            "<br/>Đang dùng: " +
            String(r.util).replace(".", ",") +
            "%<br/>Dư địa: " +
            fmtT(r.room) +
            "<br/>Đã dùng: " +
            fmtT(r.debt)
          );
        },
      },
      xAxis: {
        type: "value",
        name: "%",
        max: 100,
        axisLabel: { formatter: "{value}%" },
      },
      yAxis: {
        type: "category",
        data: names,
        inverse: true,
        axisLabel: { color: "#0f1216", fontSize: 11 },
      },
      series: [
        {
          name: "Đang dùng %",
          type: "bar",
          data: rows.map(function (r) {
            var hi = focus && r.tctd === focus;
            return {
              value: r.util,
              itemStyle: hi ? { color: "#2563eb" } : { color: "#0a5c45" },
            };
          }),
          barMaxWidth: 18,
          markLine: {
            symbol: "none",
            silent: true,
            data: [{ xAxis: WATCH_UTIL, name: "watch" }],
            lineStyle: { type: "dashed", color: "#c45a11", width: 1.5 },
            label: { formatter: "80%", position: "end", color: "#c45a11" },
          },
        },
      ],
    }, true);
    c.resize();
    c.off("click");
    c.on("click", function (params) {
      if (params.dataIndex == null) return;
      selectTctd(names[params.dataIndex]);
    });
  }

  function selectTctd(name) {
    focusName = name;
    var body = document.getElementById("cfo05-order-body");
    if (body) {
      body.querySelectorAll("tr").forEach(function (tr) {
        tr.classList.toggle("dd-row--focus", tr.getAttribute("data-tctd") === name);
      });
    }
    paintUtilChart(name);
    var st = document.getElementById("cfo05-order-status");
    if (st) {
      st.textContent = "Focus " + name;
      st.style.display = "inline-block";
    }
  }

  function renderTable() {
    var body = document.getElementById("cfo05-order-body");
    if (!body) return;
    var rows = sortedRows();
    body.innerHTML = rows
      .map(function (r, i) {
        return (
          '<tr data-rank="' +
          (i + 1) +
          '" data-tctd="' +
          r.tctd +
          '" data-debt="' +
          r.debt +
          '" data-room="' +
          r.room +
          '" data-util="' +
          r.util +
          '"' +
          (r.tctd === focusName ? ' class="dd-row--focus"' : "") +
          ">" +
          '<td class="num">' +
          (i + 1) +
          "</td><td>" +
          (i === 0 ? "<strong>" + r.tctd + "</strong>" : r.tctd) +
          '</td><td class="num">' +
          fmtT(r.debt) +
          '</td><td class="num">' +
          fmtT(r.limit) +
          '</td><td class="num">' +
          fmtT(r.room) +
          '</td><td class="num">' +
          String(r.util).replace(".", ",") +
          "%</td><td>" +
          badge(i) +
          "</td></tr>"
        );
      })
      .join("");
    body.querySelectorAll("tr").forEach(function (tr) {
      tr.style.cursor = "pointer";
      tr.addEventListener("click", function () {
        selectTctd(tr.getAttribute("data-tctd"));
      });
    });
  }

  function paintSnapDebt() {
    var el = document.getElementById("ech-chart-cfo05-snap");
    if (!el || typeof echarts === "undefined") return;
    var c = echarts.getInstanceByDom(el) || echarts.init(el);
    c.setOption({
      color: ["#0a5c45"],
      animation: false,
      grid: { left: 88, right: 16, top: 8, bottom: 24 },
      tooltip: { trigger: "axis" },
      xAxis: { type: "value", name: "tỷ" },
      yAxis: {
        type: "category",
        data: FIXTURE.map(function (r) { return r.tctd; }),
        inverse: true,
      },
      series: [{ type: "bar", data: FIXTURE.map(function (r) { return r.debt; }), barMaxWidth: 18 }],
    });
  }

  function paintCfo05Sim() {
    var el = document.getElementById("ech-chart-cfo05-sim");
    if (!el || typeof echarts === "undefined") return;
    var c = echarts.getInstanceByDom(el) || echarts.init(el);
    c.setOption({
      color: ["#0a5c45"],
      animation: false,
      grid: { left: 48, right: 12, top: 20, bottom: 28 },
      tooltip: { trigger: "axis" },
      xAxis: {
        type: "category",
        data: ["24Q3", "24Q4", "25Q1", "25Q2", "25Q3", "25Q4", "26Q1", "26Q2"],
      },
      yAxis: { type: "value", name: "tỷ" },
      series: [
        {
          name: "Dư nợ DN",
          type: "line",
          data: [130, 140, 150, 160, 168, 174, 180, 186.5],
          smooth: true,
          showSymbol: false,
          areaStyle: { opacity: 0.08 },
        },
      ],
    });
  }

  function ensurePair() {
    if (window.ProductModals && typeof window.ProductModals.ensureTableChartFiftyFifty === "function") {
      try {
        window.ProductModals.ensureTableChartFiftyFifty(root);
      } catch (e) {}
    } else if (window.ProductModals && typeof window.ProductModals.refresh === "function") {
      try {
        window.ProductModals.refresh();
      } catch (e) {}
    }
    root.querySelectorAll(".fd-viz-pair .chart-host, .fd-viz-pair .chart-box").forEach(function (el) {
      if (typeof echarts === "undefined") return;
      var host = el.classList.contains("chart-host") ? el : el.querySelector(".chart-host") || el;
      var c = echarts.getInstanceByDom(host);
      if (c) c.resize();
    });
  }

  var btn = document.getElementById("cfo05-btn-propose");
  var panel = document.getElementById("cfo05-proposal");
  if (btn && panel) {
    btn.addEventListener("click", function () {
      panel.scrollIntoView({ behavior: "smooth", block: "nearest" });
      paintUtilChart(focusName);
      ensurePair();
    });
  }
  var exportBtn = document.getElementById("cfo05-btn-export");
  if (exportBtn) {
    exportBtn.addEventListener("click", function () {
      window.alert("Xuất Excel — minh hoạ, chưa nối dữ liệu thật trong prototype.");
    });
  }

  var sortEl = document.getElementById("cfo05-order-sort");
  if (sortEl) {
    sortEl.addEventListener("change", function () {
      renderTable();
      paintUtilChart(focusName);
    });
  }

  renderTable();
  paintUtilChart(focusName);
  paintSnapDebt();
  paintCfo05Sim();
  ensurePair();
  window.addEventListener("resize", function () {
    paintUtilChart(focusName);
    ensurePair();
  });

  root.__FD_PROOF = {
    screen: "MAIN-CFO-05",
    pair: "cfo05-order-table ‖ ech-chart-cfo05-room",
    focus: focusName,
    watchUtil: WATCH_UTIL,
  };
})();

/* FIN012 — Sim: kéo nhu cầu vốn thêm → dư địa huy động (VB-11) & khả năng trả nợ (DSCR) */
(function () {
  "use strict";
  var BASE = { debt: 186.5, room: 42, dscr: 1.35, floor: 1.25, dscrK: 0.01 };

  function fmtTy(v) { return v.toLocaleString("vi-VN", { maximumFractionDigits: 1 }) + " tỷ"; }
  function fmtX(v) { return v.toLocaleString("vi-VN", { maximumFractionDigits: 2 }) + "×"; }

  function cfo05SimState(need) {
    var debt = BASE.debt + need;
    var room = Math.max(0, BASE.room - need);
    var dscr = BASE.dscr - need * BASE.dscrK;
    var gate = dscr >= 1.45 ? "Ổn" : dscr >= BASE.floor ? "Theo dõi" : "Vi phạm sàn";
    var stress = need / BASE.room < 0.5 ? "Ổn" : need / BASE.room < 0.85 ? "Theo dõi" : "Cao";
    return { debt: debt, room: room, dscr: dscr, gate: gate, stress: stress };
  }

  function paintCfo05Sim(state) {
    var el = document.getElementById("ech-chart-cfo05-sim");
    if (!el || typeof echarts === "undefined") return;
    var c = echarts.getInstanceByDom(el) || echarts.init(el);
    c.setOption({
      color: ["#0a5c45", "#c45a11"],
      animation: false,
      grid: { left: 44, right: 16, top: 24, bottom: 28 },
      tooltip: { trigger: "axis" },
      legend: { data: ["Dư nợ thực tế", "Sau + nhu cầu"] },
      xAxis: { type: "category", data: ["24Q3", "24Q4", "25Q1", "25Q2", "25Q3", "25Q4", "26Q1", "26Q2", "Mô phỏng"] },
      yAxis: { type: "value", name: "tỷ" },
      series: [
        { name: "Dư nợ thực tế", type: "line", data: [130, 140, 150, 160, 168, 174, 180, 186.5, null], smooth: true },
        { name: "Sau + nhu cầu", type: "line", data: [null, null, null, null, null, null, null, 186.5, +state.debt.toFixed(1)], smooth: true },
      ],
    });
  }

  function cfo05UpdateSimImpact() {
    var slider = document.getElementById("cfo05-slider-need");
    var need = slider ? +slider.value : 0;
    var nv = document.getElementById("cfo05-need-val");
    if (nv) nv.textContent = need + " tỷ";
    var state = cfo05SimState(need);

    var roomSim = document.getElementById("cfo05-room-sim");
    var debtSim = document.getElementById("cfo05-debt-sim");
    var stressSim = document.getElementById("cfo05-stress-sim");
    if (roomSim) roomSim.textContent = fmtTy(state.room);
    if (debtSim) debtSim.textContent = fmtTy(state.debt);
    if (stressSim) stressSim.textContent = state.stress;

    var dAfter = document.querySelector('[data-fd-after="debt"]');
    var dDelta = document.querySelector('[data-fd-delta="debt"]');
    if (dAfter) dAfter.textContent = fmtTy(state.debt);
    if (dDelta) dDelta.textContent = (need >= 0 ? "+" : "") + fmtTy(need);
    var nAfter = document.querySelector('[data-fd-after="need"]');
    var nDelta = document.querySelector('[data-fd-delta="need"]');
    if (nAfter) nAfter.textContent = fmtTy(need);
    if (nDelta) nDelta.textContent = (need >= 0 ? "+" : "") + fmtTy(need);
    var gAfter = document.querySelector('[data-fd-after="gate"]');
    var gDelta = document.querySelector('[data-fd-delta="gate"]');
    if (gAfter) gAfter.textContent = state.gate + " (" + fmtX(state.dscr) + ")";
    if (gDelta) gDelta.textContent = state.gate === "Vi phạm sàn" ? "vượt sàn " + fmtX(BASE.floor) : "—";

    var explain = document.getElementById("cfo05-impact-explain");
    if (explain) {
      explain.textContent = need === 0
        ? "Chưa đổi nhu cầu vốn — giữ nguyên vị thế hiện tại."
        : "Cần thêm " + fmtTy(need) + " → dư nợ " + fmtTy(state.debt) + ", dư địa VB-11 còn " + fmtTy(state.room) +
          ", khả năng trả nợ (DSCR) mô phỏng " + fmtX(state.dscr) + (state.gate === "Vi phạm sàn" ? " — VI PHẠM sàn hợp đồng " + fmtX(BASE.floor) + "." : " (" + state.gate.toLowerCase() + ").");
    }

    paintCfo05Sim(state);
  }

  var cfo05Slider = document.getElementById("cfo05-slider-need");
  if (cfo05Slider) cfo05Slider.addEventListener("input", cfo05UpdateSimImpact);
  cfo05UpdateSimImpact();
})();
