// --- MAIN-CFO-03 tabs ---
(function () {
      var root = document.getElementById('MAIN-CFO-03');
      var tabRoot = document.getElementById('cfo03-tabs');
      var tabs = tabRoot.querySelectorAll('.tab');
      var panels = {
        npv: document.getElementById('panel-Giá trị hiện tại ròng (NPV)'),
        montecarlo: document.getElementById('panel-montecarlo'),
        scenario: document.getElementById('panel-scenario'),
        decisiontree: document.getElementById('panel-decisiontree')
      };

      function ensurePair() {
        var npvPanel = panels.npv;
        if (!npvPanel) return;
        if (window.ProductModals && typeof window.ProductModals.ensureTableChartFiftyFifty === "function") {
          try {
            window.ProductModals.ensureTableChartFiftyFifty(npvPanel);
          } catch (e) {}
        }
        npvPanel.querySelectorAll(".fd-viz-pair .chart-host").forEach(function (host) {
          if (typeof echarts === "undefined") return;
          var inst = echarts.getInstanceByDom(host);
          if (inst) inst.resize();
        });
      }

      tabs.forEach(function (t) {
        t.addEventListener('click', function () {
          tabs.forEach(function (x) { x.classList.remove('active'); });
          t.classList.add('active');
          var mode = t.getAttribute('data-tab');
          Object.keys(panels).forEach(function (k) {
            panels[k].classList.toggle('show', k === mode);
          });
          if (mode === 'Giá trị hiện tại ròng (NPV)') {
            setTimeout(ensurePair, 0);
          }
        });
      });

      var cmpBtn = document.getElementById('cfo03-btn-compare');
      var cmpPanel = document.getElementById('cfo03-compare-panel');
      if (cmpBtn && cmpPanel) {
        cmpBtn.addEventListener('click', function () {
          var checked = Array.prototype.slice.call(document.querySelectorAll('.cfo03-cmp-check:checked'));
          if (checked.length !== 2) {
            window.alert('Chọn đúng 2 dự án trong bảng bên dưới để so sánh song song.');
            return;
          }
          checked.forEach(function (chk, i) {
            var row = chk.closest('tr');
            var n = i + 1;
            document.getElementById('cfo03-cmp-h' + n).textContent = row.querySelector('[data-cmp="name"]').textContent.trim();
            document.getElementById('cfo03-cmp-capex' + n).innerHTML = row.querySelector('[data-cmp="capex"]').innerHTML;
            document.getElementById('cfo03-cmp-Giá trị hiện tại ròng (NPV)' + n).innerHTML = row.querySelector('[data-cmp="Giá trị hiện tại ròng (NPV)"]').innerHTML;
            document.getElementById('cfo03-cmp-Tỷ suất hoàn vốn nội bộ (IRR)' + n).innerHTML = row.querySelector('[data-cmp="Tỷ suất hoàn vốn nội bộ (IRR)"]').innerHTML;
            document.getElementById('cfo03-cmp-status' + n).innerHTML = row.querySelector('[data-cmp="status"]').innerHTML;
          });
          cmpPanel.style.display = 'block';
        });
      }

      ensurePair();
      window.addEventListener('resize', ensurePair);
    })();

/* FIN010 — E07 chart setOption + FIXTURE */
(function () {
  "use strict";
  var FIN = "FIN010";
  var root = document.querySelector('[data-fin="' + FIN + '"]');
  if (!root) return;
  var FIXTURE = {
    asOf: "2026-Q2",
    years: ["N0", "N1", "N2", "N3", "N4", "N5"],
    cumDcf: [-15, -11.2, -6.8, -1.5, 2.8, 5.9],
    npvBuckets: ["<0", "0–0.5", "0.5–1", "1–2", ">2"],
    npvFreq: [3500, 1200, 1800, 2200, 1300]
  };
  function mount(id, option) {
    if (typeof echarts === "undefined") return;
    var el = document.getElementById(id);
    if (!el) return;
    var c = echarts.getInstanceByDom(el) || echarts.init(el, null, { renderer: "canvas" });
    c.setOption(option, true);
  }
  function paint() {
    mount("ech-chart-4", {
      color: ["#0a5c45"],
      animation: false,
      grid: { left: 52, right: 12, top: 16, bottom: 28 },
      tooltip: { trigger: "axis", valueFormatter: function (v) { return v + " tỷ"; } },
      xAxis: { type: "category", data: FIXTURE.years },
      yAxis: { type: "value", name: "tỷ" },
      series: [{ name: "DCF tích lũy", type: "line", data: FIXTURE.cumDcf, areaStyle: { opacity: 0.12 }, markLine: { data: [{ yAxis: 0 }] } }]
    });
    mount("ech-chart-5", {
      color: ["#0a5c45", "#c0392b"],
      animation: false,
      grid: { left: 48, right: 12, top: 16, bottom: 28 },
      tooltip: { trigger: "axis" },
      xAxis: { type: "category", data: FIXTURE.npvBuckets },
      yAxis: { type: "value", name: "vòng" },
      series: [{ name: "Giá trị hiện tại ròng (NPV)", type: "bar", data: FIXTURE.npvFreq, barMaxWidth: 28 }]
    });
  }
  function wire() {
    root.querySelectorAll(".btn-primary").forEach(function (btn) {
      if (btn.textContent.indexOf("Tính") === -1) return;
      btn.addEventListener("click", function () {
        paint();
      });
    });
  }
  paint();
  wire();
  root.__FD_PROOF = { fin: FIN, painted: true, asOf: FIXTURE.asOf };
})();
