/* FIN012A result */
(function () {
  "use strict";
  var root = document.querySelector('[data-fin="FIN012A"]');
  if (!root) return;
  var el = document.getElementById("ech-chart-fin012a");
  if (el && typeof echarts !== "undefined") {
    var c = echarts.getInstanceByDom(el) || echarts.init(el);
    c.setOption({
      color: ["#0a5c45"],
      animation: false,
      grid: { left: 80, right: 12, top: 8, bottom: 20 },
      xAxis: { type: "value" },
      yAxis: { type: "category", data: ["VPBank", "TCB", "BIDV", "VCB"], inverse: false },
      series: [{ type: "bar", data: [26, 38, 52.1, 70.4], barMaxWidth: 16 }],
    });
  }
  var b = document.getElementById("fin012a-refresh");
  var s = document.getElementById("fin012a-status");
  if (b) b.addEventListener("click", function () {
    if (s) { s.textContent = "ngày tham chiếu 2026-Q2 · 186,5 tỷ"; s.style.display = "inline-block"; }
  });
})();
