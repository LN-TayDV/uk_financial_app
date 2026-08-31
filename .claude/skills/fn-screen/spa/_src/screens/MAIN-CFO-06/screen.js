// --- MAIN-CFO-06 tabs ---
(function () {
      var cmpBtn = document.getElementById('cfo06-btn-compare');
      var cmpPanel = document.getElementById('cfo06-compare-panel');
      if (cmpBtn && cmpPanel) {
        cmpBtn.addEventListener('click', function () {
          var checked = Array.prototype.slice.call(document.querySelectorAll('.cfo06-cmp-check:checked'));
          if (checked.length !== 2) {
            window.alert('Chọn đúng 2 thương vụ trong bảng "Danh sách thương vụ đã lưu" để so sánh song song.');
            return;
          }
          checked.forEach(function (chk, i) {
            var row = chk.closest('tr');
            var n = i + 1;
            document.getElementById('cfo06-cmp-h' + n).textContent = row.querySelector('[data-cmp="name"]').textContent.trim();
            document.getElementById('cfo06-cmp-price' + n).innerHTML = row.querySelector('[data-cmp="price"]').innerHTML;
            document.getElementById('cfo06-cmp-Giá trị hiện tại ròng (NPV)' + n).innerHTML = row.querySelector('[data-cmp="Giá trị hiện tại ròng (NPV)"]').innerHTML;
            document.getElementById('cfo06-cmp-premium' + n).innerHTML = row.querySelector('[data-cmp="premium"]').innerHTML;
            document.getElementById('cfo06-cmp-status' + n).innerHTML = row.querySelector('[data-cmp="status"]').innerHTML;
          });
          cmpPanel.style.display = 'block';
        });
      }
    })();

/* MAIN-CFO-06 — synergy table ‖ PV bar chart (ech-chart-9) */
(function () {
  "use strict";
  var root = document.getElementById("MAIN-CFO-06");
  if (!root) return;

  var SYNERGY = [
    { name: "Doanh thu", value: 18.4 },
    { name: "Chi phí", value: 15.2 },
    { name: "Thuế", value: 6.1 },
    { name: "Tài chính", value: 8.7 },
  ];

  function paintSynergyChart() {
    var el = document.getElementById("ech-chart-9");
    if (!el || typeof echarts === "undefined") return;
    var c = echarts.getInstanceByDom(el) || echarts.init(el);
    c.setOption({
      color: ["#0a5c45"],
      animation: false,
      grid: { left: 88, right: 16, top: 8, bottom: 24 },
      tooltip: {
        trigger: "axis",
        formatter: function (p) {
          var i = p[0].dataIndex;
          return SYNERGY[i].name + "<br/>" + SYNERGY[i].value + " tỷ ₫";
        },
      },
      xAxis: { type: "value", name: "tỷ" },
      yAxis: {
        type: "category",
        data: SYNERGY.map(function (r) { return r.name; }),
        inverse: true,
      },
      series: [{ type: "bar", data: SYNERGY.map(function (r) { return r.value; }), barMaxWidth: 18 }],
    }, true);
    c.resize();
  }

  function ensurePair() {
    if (window.ProductModals && typeof window.ProductModals.ensureTableChartFiftyFifty === "function") {
      try {
        window.ProductModals.ensureTableChartFiftyFifty(root);
      } catch (e) {}
    }
    root.querySelectorAll(".fd-viz-pair .chart-host").forEach(function (host) {
      if (typeof echarts === "undefined") return;
      var inst = echarts.getInstanceByDom(host);
      if (inst) inst.resize();
    });
  }

  paintSynergyChart();
  ensurePair();
  window.addEventListener("resize", function () {
    paintSynergyChart();
    ensurePair();
  });
})();
