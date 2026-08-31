/* FIN005 — MAIN-CF-04 FX Position + ECharts exposure (SET-CF-03 band ±5% / limit 500k) */
(function () {
  "use strict";
  var root = document.getElementById("MAIN-CF-04");
  if (!root) return;

  var filter = document.getElementById("cf04-fx-filter");
  var status = document.getElementById("cf04-fx-status");
  var table = root.querySelector('section[aria-label="Hợp đồng phái sinh"] table.data');

  function flash(m) {
    if (!status) return;
    status.textContent = m;
    status.style.display = "inline-block";
    clearTimeout(flash._t);
    flash._t = setTimeout(function () {
      status.style.display = "none";
    }, 2400);
  }

  function applyFilter() {
    if (!table || !filter) return;
    var v = filter.value;
    table.querySelectorAll("tbody tr").forEach(function (tr) {
      var breach = tr.getAttribute("data-fd-fx-row") === "band-breach" || tr.getAttribute("data-fd-fx-row") === "tctd";
      var show = v === "all" || (v === "breach" && breach) || (v === "ok" && !breach);
      tr.style.display = show ? "" : "none";
    });
    flash("Lọc HĐ: " + v + " · SET-CF-03 ±5% / unhedged 500k");
  }

  function paintChart() {
    var el = document.getElementById("ech-chart-23");
    if (!el || typeof echarts === "undefined") return;
    var chart = echarts.getInstanceByDom(el) || echarts.init(el);
    chart.setOption({
      color: ["#0a5c45", "#f79009"],
      animation: false,
      grid: { left: 48, right: 16, top: 24, bottom: 28 },
      tooltip: { trigger: "axis" },
      legend: { data: ["Exposure ròng", "Đã hedge"] },
      xAxis: {
        type: "category",
        data: ["T1", "T2", "T3", "T4", "T5", "T6"],
        axisLabel: { color: "#0f1216", fontSize: 11 },
      },
      yAxis: {
        type: "value",
        name: "k USD",
        axisLabel: { color: "#0f1216", fontSize: 11 },
        splitLine: { lineStyle: { color: "#eef0f3" } },
      },
      series: [
        {
          name: "Exposure ròng",
          type: "bar",
          data: [2100, 2200, 2300, 2350, 2380, 2400],
        },
        {
          name: "Đã hedge",
          type: "line",
          data: [1400, 1500, 1550, 1600, 1650, 1680],
          smooth: true,
          showSymbol: false,
          lineStyle: { width: 2.5 },
        },
      ],
      markLine: {
        data: [{ yAxis: 500, name: "Unhedged lim 500k" }],
        lineStyle: { color: "#b42318", type: "dashed" },
      },
    });
  }

  if (filter) filter.addEventListener("change", applyFilter);
  var refresh = document.getElementById("cf04-fx-refresh");
  if (refresh) {
    refresh.addEventListener("click", function () {
      paintChart();
      applyFilter();
      flash("FX chart refreshed · open 720k > lim 500k · không Đã chốt số");
    });
  }
  paintChart();
})();
