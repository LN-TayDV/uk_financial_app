/* FIN009C evidence — filter + chart */
(function () {
  "use strict";
  var root = document.querySelector('[data-fin="FIN009C"]');
  if (!root) return;
  var filter = document.getElementById("fin009c-filter");
  var status = document.getElementById("fin009c-status");
  function applyFilter() {
    var v = filter ? filter.value : "all";
    root.querySelectorAll("#fin009c-table tbody tr").forEach(function (tr) {
      var st = tr.getAttribute("data-status");
      var show = v === "all" || (v === "warn" && st === "warn") || (v === "ok" && st === "ok");
      tr.style.display = show ? "" : "none";
    });
    if (status) {
      status.textContent = "Lọc: " + v;
      status.style.display = "inline-block";
    }
  }
  if (filter) filter.addEventListener("change", applyFilter);
  var el = document.getElementById("ech-chart-fin009c");
  if (el && typeof echarts !== "undefined") {
    var c = echarts.getInstanceByDom(el) || echarts.init(el);
    c.setOption({
      color: ["#0a5c45", "#c45a11"],
      animation: false,
      grid: { left: 100, right: 16, top: 12, bottom: 24 },
      xAxis: { type: "value", name: "%" },
      yAxis: { type: "category", data: ["Chạm ngưỡng", "Nợ/LN trước lãi thuế khấu hao (EBITDA)", "Trả nợ"], inverse: true },
      series: [
        {
          type: "bar",
          data: [0, 20, 8],
          barMaxWidth: 16,
          markLine: { data: [{ xAxis: 15 }], lineStyle: { type: "dashed", color: "#b42318" }, label: { formatter: "15%" } },
        },
      ],
    });
  }
})();
