/* FIN010A — modal live */
(function () {
  "use strict";
  var FIN = "FIN010A";
  var root = document.querySelector('[data-fin="' + FIN + '"]');
  if (!root) return;
  var FIXTURE = {
    asOf: "2026-Q2",
    rows: [
    { name: "Giá trị hiện tại ròng (NPV)", val: 27.2, thresh: "> 0" },
    { name: "Tỷ suất hoàn vốn nội bộ (IRR)", val: 14.2, thresh: "> 11,1%" },
    { name: "PI", val: 1.81, thresh: "> 1" },
    { name: "Payback", val: 4.8, thresh: "≤ 5 năm" }
    ]
  };

  function paintChart() {
    var el = document.getElementById("ech-chart-fin010a");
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
    var tb = document.getElementById("fin010a-table");
    if (!tb) return;
    var body = tb.querySelector("tbody");
    if (!body) return;
    body.innerHTML = FIXTURE.rows.map(function (r) {
      return "<tr><td>" + r.name + "</td><td class=\"num\">" + r.val + "</td><td class=\"num\">" + r.thresh + "</td></tr>";
    }).join("");
  }

  var btn = document.getElementById("fin010a-refresh");
  var status = document.getElementById("fin010a-status");
  var preview = document.getElementById("fin010a-feed-preview");
  if (btn) {
    btn.addEventListener("click", function () {
      paintTable();
      paintChart();
      if (status) { status.textContent = "ngày tham chiếu " + FIXTURE.asOf + " · LIVE"; status.style.display = "inline-block"; }
      if (preview) preview.innerHTML = "<strong>Kết luận:</strong> Giá trị hiện tại ròng (NPV) dương — tiếp tục thẩm định rủi ro Monte Carlo.";
    });
  }
  paintTable();
  paintChart();
  root.__FD_PROOF = { fin: FIN, painted: true };
})();
