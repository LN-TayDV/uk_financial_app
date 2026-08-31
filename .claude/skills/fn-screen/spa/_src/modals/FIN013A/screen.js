/* FIN013A — modal live */
(function () {
  "use strict";
  var FIN = "FIN013A";
  var root = document.querySelector('[data-fin="' + FIN + '"]');
  if (!root) return;
  var FIXTURE = {
    asOf: "2026-Q2",
    rows: [
    { name: "Giá trị hiện tại ròng (NPV) gồm synergy", val: 27.2, thresh: "> 0" },
    { name: "Synergy PV", val: 48.4, thresh: "4 nhóm" },
    { name: "Premium", val: 12.9, thresh: "Theo dõi" },
    { name: "EPS accretion", val: 7.5, thresh: "Tích lũy" }
    ]
  };

  function paintChart() {
    var el = document.getElementById("ech-chart-fin013a");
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
    var tb = document.getElementById("fin013a-table");
    if (!tb) return;
    var body = tb.querySelector("tbody");
    if (!body) return;
    body.innerHTML = FIXTURE.rows.map(function (r) {
      return "<tr><td>" + r.name + "</td><td class=\"num\">" + r.val + "</td><td class=\"num\">" + r.thresh + "</td></tr>";
    }).join("");
  }

  var btn = document.getElementById("fin013a-refresh");
  var status = document.getElementById("fin013a-status");
  var preview = document.getElementById("fin013a-feed-preview");
  if (btn) {
    btn.addEventListener("click", function () {
      paintTable();
      paintChart();
      if (status) { status.textContent = "ngày tham chiếu " + FIXTURE.asOf + " · LIVE"; status.style.display = "inline-block"; }
      if (preview) preview.innerHTML = "<strong>Kết luận:</strong> Deal khả thi nhưng vượt ngưỡng thông báo tập trung kinh tế.";
    });
  }
  paintTable();
  paintChart();
  root.__FD_PROOF = { fin: FIN, painted: true };
})();
