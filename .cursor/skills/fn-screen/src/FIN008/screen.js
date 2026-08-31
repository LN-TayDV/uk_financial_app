// --- MAIN-CFO-01 tabs ---
(function () {
      var root = document.getElementById('cfo01-tabs');
      var tabs = root.querySelectorAll('.tab');
      var panels = {
        dupont: document.getElementById('panel-cfo01-dupont') || document.getElementById('panel-dupont'),
        roic: document.getElementById('panel-roic'),
        eva: document.getElementById('panel-eva')
      };
      tabs.forEach(function (t) {
        t.addEventListener('click', function () {
          tabs.forEach(function (x) { x.classList.remove('active'); });
          t.classList.add('active');
          var mode = t.getAttribute('data-tab');
          Object.keys(panels).forEach(function (k) {
            panels[k].classList.toggle('show', k === mode);
          });
        });
      });

      var extToggle = document.getElementById('cfo01-toggle-extended');
      var extTree = document.getElementById('cfo01-extended-tree');
      if (extToggle && extTree) {
        extToggle.addEventListener('click', function () {
          var showing = extTree.style.display !== 'none';
          extTree.style.display = showing ? 'none' : '';
          extToggle.textContent = showing ? '+ Mở rộng 5 nhân tố (Extended DuPont)' : '− Thu gọn 5 nhân tố';
        });
      }
    })();

/* FIN008 — E07 chart setOption + FIXTURE */
(function () {
  "use strict";
  var FIN = "FIN008";
  var root = document.querySelector('[data-fin="' + FIN + '"]');
  if (!root) return;
  var FIXTURE = {
    asOf: "2026-Q2",
    labels: ["24Q3", "24Q4", "25Q1", "25Q2", "25Q3", "25Q4", "26Q1", "26Q2"],
    roe: [100, 104, 107, 111, 113, 119, 123, 124],
    margin: [100, 103, 106, 109, 110, 115, 116, 121],
    turnover: [100, 102, 103, 105, 106, 108, 108, 110],
    leverage: [100, 99, 98, 97, 97, 96, 98, 93]
  };
  function paint() {
    var el = document.getElementById("ech-chart-1");
    if (!el || typeof echarts === "undefined") return;
    var c = echarts.getInstanceByDom(el) || echarts.init(el, null, { renderer: "canvas" });
    c.setOption({
      color: ["#0a5c45", "#1e40af", "#b45309", "#64748b"],
      animation: false,
      grid: { left: 48, right: 12, top: 32, bottom: 28 },
      legend: { data: ["Tỷ suất sinh lời trên vốn chủ (ROE)", "Biên LN", "Vòng quay", "Đòn bẩy"] },
      tooltip: { trigger: "axis" },
      xAxis: { type: "category", data: FIXTURE.labels },
      yAxis: { type: "value", name: "chỉ số hoá" },
      series: [
        { name: "Tỷ suất sinh lời trên vốn chủ (ROE)", type: "line", data: FIXTURE.roe, smooth: true },
        { name: "Biên LN", type: "line", data: FIXTURE.margin, smooth: true },
        { name: "Vòng quay", type: "line", data: FIXTURE.turnover, smooth: true },
        { name: "Đòn bẩy", type: "line", data: FIXTURE.leverage, smooth: true }
      ]
    }, true);
  }
  function wire() {
    var apply = root.querySelector("[data-fd-time-apply]");
    var status = root.querySelector("[data-fd-time-status]");
    if (apply) {
      apply.addEventListener("click", function () {
        paint();
        if (status) status.textContent = "ngày tham chiếu " + FIXTURE.asOf + " · chart LIVE";
      });
    }
  }
  paint();
  wire();
  root.__FD_PROOF = { fin: FIN, painted: true, asOf: FIXTURE.asOf };
})();

/* FIN008 — Sim: siết/nới biên LN → Tỷ suất sinh lời trên vốn chủ (ROE) & Tăng trưởng bền vững (SGR) (DuPont-consistent) */
(function () {
  "use strict";
  var BASE = { margin: 8.2, roe: 18.5, growthDT: 8.2, retention: 0.37 };

  function fmtPct(v) { return v.toLocaleString("vi-VN", { maximumFractionDigits: 1 }) + "%"; }

  function cfo01SimState(delta) {
    var margin = BASE.margin + delta;
    var roe = BASE.roe * (margin / BASE.margin); /* DuPont: ROE scales với margin, vòng quay/đòn bẩy giữ nguyên */
    var roeDec = roe / 100;
    var sgr = (roeDec * BASE.retention) / (1 - roeDec * BASE.retention) * 100;
    var gap = BASE.growthDT - sgr;
    return { margin: margin, roe: roe, sgr: sgr, gap: gap };
  }

  function paintCfo01Sim(state) {
    var el = document.getElementById("ech-chart-cfo01-sim");
    if (!el || typeof echarts === "undefined") return;
    var c = echarts.getInstanceByDom(el) || echarts.init(el);
    c.setOption({
      color: ["#0a5c45", "#c45a11"],
      animation: false,
      grid: { left: 40, right: 12, top: 24, bottom: 28 },
      tooltip: { trigger: "axis" },
      legend: { data: ["Trước", "Sau giả định"] },
      xAxis: { type: "category", data: ["Tỷ suất sinh lời trên vốn chủ (ROE)", "Tăng trưởng bền vững (SGR)"] },
      yAxis: { type: "value", name: "%" },
      series: [
        { name: "Trước", type: "bar", data: [BASE.roe, (BASE.roe / 100 * BASE.retention) / (1 - BASE.roe / 100 * BASE.retention) * 100] },
        { name: "Sau giả định", type: "bar", data: [state.roe, state.sgr] },
      ],
    });
  }

  function cfo01UpdateSimImpact() {
    var slider = document.getElementById("cfo01-slider-margin");
    var delta = slider ? +slider.value : 0;
    var mv = document.getElementById("cfo01-margin-val");
    if (mv) mv.textContent = (delta >= 0 ? "+" : "") + delta.toFixed(1).replace(".", ",") + " đ%";
    var state = cfo01SimState(delta);

    var roeSim = document.getElementById("cfo01-roe-sim");
    var sgrSim = document.getElementById("cfo01-sgr-sim");
    var gapSim = document.getElementById("cfo01-gap-sim");
    if (roeSim) roeSim.textContent = fmtPct(state.roe);
    if (sgrSim) sgrSim.textContent = fmtPct(state.sgr);
    if (gapSim) gapSim.textContent = (state.gap >= 0 ? "+" : "") + fmtPct(state.gap).replace("%", " đ%");

    var mAfter = document.querySelector('[data-fd-after="margin"]');
    var mDelta = document.querySelector('[data-fd-delta="margin"]');
    if (mAfter) mAfter.textContent = fmtPct(state.margin);
    if (mDelta) mDelta.textContent = (delta >= 0 ? "+" : "") + delta.toFixed(1).replace(".", ",") + " đ%";
    var rAfter = document.querySelector('[data-fd-after="roe"]');
    var rDelta = document.querySelector('[data-fd-delta="roe"]');
    if (rAfter) rAfter.textContent = fmtPct(state.roe);
    if (rDelta) rDelta.textContent = (state.roe - BASE.roe >= 0 ? "+" : "") + (state.roe - BASE.roe).toFixed(1).replace(".", ",") + " đ%";
    var sAfter = document.querySelector('[data-fd-after="sgr"]');
    var sDelta = document.querySelector('[data-fd-delta="sgr"]');
    var sgrBase = (BASE.roe / 100 * BASE.retention) / (1 - BASE.roe / 100 * BASE.retention) * 100;
    if (sAfter) sAfter.textContent = fmtPct(state.sgr);
    if (sDelta) sDelta.textContent = (state.sgr - sgrBase >= 0 ? "+" : "") + (state.sgr - sgrBase).toFixed(1).replace(".", ",") + " đ%";

    var explain = document.getElementById("cfo01-impact-explain");
    if (explain) {
      explain.textContent = delta === 0
        ? "Chưa đổi biên — giữ nguyên vị thế hiện tại."
        : "Biên LN " + (delta >= 0 ? "tăng" : "giảm") + " " + Math.abs(delta).toFixed(1).replace(".", ",") + " đ% → Tỷ suất sinh lời trên vốn chủ (ROE) " + fmtPct(state.roe) + ", Tăng trưởng bền vững (SGR) " + fmtPct(state.sgr) +
          (state.gap <= 0 ? " — đủ tự tài trợ tăng trưởng " + fmtPct(BASE.growthDT) + ", không cần vốn ngoài." : " — vẫn thiếu " + fmtPct(state.gap) + " so với tăng trưởng " + fmtPct(BASE.growthDT) + ".");
    }

    paintCfo01Sim(state);
  }

  var cfo01Slider = document.getElementById("cfo01-slider-margin");
  if (cfo01Slider) cfo01Slider.addEventListener("input", cfo01UpdateSimImpact);
  cfo01UpdateSimImpact();
})();
