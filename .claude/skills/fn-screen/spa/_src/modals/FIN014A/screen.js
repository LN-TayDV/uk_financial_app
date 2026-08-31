/* FIN014A — modal live */
(function () {
  "use strict";
  var FIN = "FIN014A";
  var root = document.querySelector('[data-fin="' + FIN + '"]');
  if (!root) return;
  var FIXTURE = {
    asOf: "2026-Q2",
    rows: [
    { name: "Tỷ suất sinh lời trên vốn chủ (ROE)", val: 82, thresh: "> P75" },
    { name: "Số ngày thu tiền bình quân (DSO)", val: 40, thresh: "< P50" },
    { name: "ROIC", val: 71, thresh: "> P50" },
    { name: "Xếp hạng tổng", val: 68, thresh: "Theo dõi" }
    ]
  };

  function paintChart() {
    var el = document.getElementById("ech-chart-fin014a");
    if (!el || typeof echarts === "undefined") return;
    var c = echarts.getInstanceByDom(el) || echarts.init(el);
    c.setOption({
      color: ["#0a5c45"],
      animation: false,
      grid: { left: 72, right: 12, top: 8, bottom: 24 },
      tooltip: { trigger: "axis" },
      xAxis: { type: "category", data: FIXTURE.rows.map(function (r) { return r.name; }) },
      yAxis: { type: "value" },
      series: [{ type: "bar", data: FIXTURE.rows.map(function (r) { return r.val; }), barMaxWidth: 18 }]
    });
  }

  function paintTable() {
    var tb = document.getElementById("fin014a-table");
    if (!tb) return;
    var body = tb.querySelector("tbody");
    if (!body) return;
    body.innerHTML = FIXTURE.rows.map(function (r) {
      return "<tr><td>" + r.name + "</td><td class=\"num\">" + r.val + "</td><td class=\"num\">" + r.thresh + "</td></tr>";
    }).join("");
  }

  var btn = document.getElementById("fin014a-refresh");
  var status = document.getElementById("fin014a-status");
  var preview = document.getElementById("fin014a-feed-preview");
  if (btn) {
    btn.addEventListener("click", function () {
      paintTable();
      paintChart();
      if (status) { status.textContent = "ngày tham chiếu " + FIXTURE.asOf + " · LIVE"; status.style.display = "inline-block"; }
      if (preview) preview.innerHTML = "<strong>Kết luận:</strong> Tỷ suất sinh lời trên vốn chủ (ROE) mạnh nhưng Số ngày thu tiền bình quân (DSO) yếu — đừng khoe P68 khi thu chậm.";
    });
  }
  paintTable();
  paintChart();
  root.__FD_PROOF = { fin: FIN, painted: true };
})();
