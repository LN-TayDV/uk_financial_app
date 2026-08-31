// --- MAIN-CFO-08 · EFN / DuPont sống ---
(function () {
  var root = document.getElementById("MAIN-CFO-08");
  if (!root) return;

  var FIXTURE = {
    asOf: "2026-06-30",
    periodId: "2026-Q2",
    preset: "8Q",
    syncCount: 0,
    efnGapTy: 42.5,
    sgrPct: 8.2,
    dscrWatch: true,
    series: [
      { period: "2024-Q3", efn: 18.2, sales: 920, equity: 310 },
      { period: "2024-Q4", efn: 22.1, sales: 980, equity: 318 },
      { period: "2025-Q1", efn: 25.4, sales: 1010, equity: 325 },
      { period: "2025-Q2", efn: 28.0, sales: 1045, equity: 332 },
      { period: "2025-Q3", efn: 31.5, sales: 1080, equity: 340 },
      { period: "2025-Q4", efn: 35.2, sales: 1120, equity: 348 },
      { period: "2026-Q1", efn: 38.8, sales: 1165, equity: 355 },
      { period: "2026-Q2", efn: 42.5, sales: 1210, equity: 362 }
    ],
    dupont: { roe: 18.5, margin: 12.3, turnover: 0.43, leverage: 2.10 }
  };

  var tabRoot = document.getElementById("cfo08-tabs");
  var panels = {
    efn: document.getElementById("panel-efn"),
    dupont: document.getElementById("panel-dupont")
  };

  function flash(msg) {
    var st = root.querySelector("[data-fd-time-status]");
    if (!st) return;
    st.textContent = msg;
  }

  function visibleSeries() {
    var n = FIXTURE.preset === "4Q" ? 4 : 8;
    return FIXTURE.series.slice(-n);
  }

  function paintKpis() {
    var series = visibleSeries();
    var last = series[series.length - 1];
    FIXTURE.efnGapTy = last.efn;
    var kpis = root.querySelectorAll("#panel-efn .kpi .val, #panel-efn .kpi .value");
    // primary position table
    var gapCell = root.querySelector('[data-fd-efn="gap"] td:nth-child(2)');
    if (gapCell) gapCell.textContent = String(FIXTURE.efnGapTy).replace(".", ",") + " tỷ";
    var sgrCell = root.querySelector('[data-fd-efn="sgr"] td:nth-child(2)');
    if (sgrCell) sgrCell.textContent = String(FIXTURE.sgrPct).replace(".", ",") + "%";
    // panel KPI first values if present
    var efnKpi = root.querySelector("#panel-efn .kpi .val");
    if (efnKpi) efnKpi.textContent = String(FIXTURE.efnGapTy).replace(".", ",") + " tỷ";
    var asOfInp = root.querySelector('[data-fd-time="ngay-tham-chieu"]');
    if (asOfInp) asOfInp.value = FIXTURE.asOf;
    flash("Đã áp dụng · " + series.length + " kỳ · EFN " + FIXTURE.efnGapTy + " tỷ · ngày " + FIXTURE.asOf);
  }

  function paintChart() {
    var el = document.getElementById("ech-chart-12") || root.querySelector("[id^='ech']");
    if (!el || typeof echarts === "undefined") return;
    var series = visibleSeries();
    var c = echarts.getInstanceByDom(el) || echarts.init(el);
    c.setOption({
      color: ["#0a5c45"],
      animation: false,
      grid: { left: 48, right: 12, top: 16, bottom: 28 },
      tooltip: { trigger: "axis" },
      xAxis: { type: "category", data: series.map(function (s) { return s.period; }) },
      yAxis: { type: "value", name: "tỷ" },
      series: [{ type: "line", data: series.map(function (s) { return s.efn; }), smooth: true }]
    });
  }

  function paintDupont() {
    var d = FIXTURE.dupont;
    var nodes = root.querySelectorAll("#panel-dupont .kpi .val, #panel-dupont .tree .v");
    if (nodes[0]) nodes[0].textContent = String(d.roe).replace(".", ",") + "%";
  }

  function paint() {
    paintKpis();
    paintChart();
    paintDupont();
  }

  function doApply() {
    var presetBtn = root.querySelector("[data-fd-time-preset].btn-primary");
    if (presetBtn) FIXTURE.preset = presetBtn.getAttribute("data-fd-time-preset") || FIXTURE.preset;
    var asOfInp = root.querySelector('[data-fd-time="ngay-tham-chieu"]');
    if (asOfInp && asOfInp.value) FIXTURE.asOf = asOfInp.value;
    paint();
  }

  function doSync() {
    FIXTURE.syncCount += 1;
    var day = 24 + ((FIXTURE.syncCount - 1) % 6);
    FIXTURE.asOf = "2026-07-" + (day < 10 ? "0" : "") + day;
    FIXTURE.series.forEach(function (s, i) {
      s.efn = Math.round((s.efn + 0.4 + i * 0.05) * 10) / 10;
    });
    FIXTURE.sgrPct = Math.round((FIXTURE.sgrPct + 0.1) * 10) / 10;
    FIXTURE.dupont.roe = Math.round((FIXTURE.dupont.roe + 0.1) * 10) / 10;
    paint();
  }

  if (tabRoot) {
    tabRoot.querySelectorAll(".tab").forEach(function (t) {
      t.addEventListener("click", function () {
        tabRoot.querySelectorAll(".tab").forEach(function (x) { x.classList.remove("active"); });
        t.classList.add("active");
        var mode = t.getAttribute("data-tab");
        Object.keys(panels).forEach(function (k) {
          if (panels[k]) panels[k].classList.toggle("show", k === mode);
        });
        paint();
      });
    });
  }

  root.querySelectorAll("[data-fd-time-preset]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      root.querySelectorAll("[data-fd-time-preset]").forEach(function (b) { b.classList.remove("btn-primary"); });
      btn.classList.add("btn-primary");
      FIXTURE.preset = btn.getAttribute("data-fd-time-preset");
      paint();
    });
  });

  var applyBtn = root.querySelector("[data-fd-time-apply]");
  if (applyBtn) applyBtn.addEventListener("click", doApply);

  // toolbar sync near apply
  if (applyBtn && applyBtn.parentNode && !document.getElementById("cfo08-sync")) {
    var sb = document.createElement("button");
    sb.type = "button";
    sb.className = "btn";
    sb.id = "cfo08-sync";
    sb.textContent = "Đồng bộ EFN";
    applyBtn.parentNode.appendChild(sb);
    sb.addEventListener("click", doSync);
  }

  paint();

  window.__FD_PROOF = window.__FD_PROOF || {};
  window.__FD_PROOF["MAIN-CFO-08"] = {
    snapshot: function () {
      var s = visibleSeries();
      return {
        rows: s.length,
        asOf: FIXTURE.asOf,
        chartLen: s.length,
        efn: FIXTURE.efnGapTy,
        sgr: FIXTURE.sgrPct
      };
    },
    sync: doSync,
    apply: doApply
  };
})();
