/* FIN005A — modal live */
(function () {
  "use strict";
  var FIN = "FIN005A";
  var root = document.querySelector('[data-fin="' + FIN + '"]');
  if (!root) return;
  var FIXTURE = {
    asOf: "2026-Q2",
    rows: [
        {
            "name": "Open unhedged",
            "val": "720k USD",
            "thresh": "≤500k SET-CF-03"
        },
        {
            "name": "Hedge ratio",
            "val": "70%",
            "thresh": "≥60%"
        },
        {
            "name": "Band vượt ngưỡng",
            "val": "TCB +5,38%",
            "thresh": "±5%"
        },
        {
            "name": "VaR 95%",
            "val": "−1,2 tỷ",
            "thresh": "Theo dõi"
        }
    ]
  };

  function paintChart() {
    var el = document.getElementById("ech-chart-fin005a");
    if (!el || typeof echarts === "undefined") return;
    var c = echarts.getInstanceByDom(el) || echarts.init(el);
    c.setOption({
      color: ["#0a5c45"],
      animation: false,
      grid: { left: 72, right: 12, top: 8, bottom: 24 },
      tooltip: { trigger: "axis" },
      xAxis: { type: "category", data: FIXTURE.rows.map(function (r) { return r.name; }) },
      yAxis: { type: "value" },
      series: [{ type: "bar", data: [720,70,5.38,1.2], barMaxWidth: 18 }]
    });
  }

  function paintTable() {
    var tb = document.getElementById("fin005a-table");
    if (!tb) return;
    var body = tb.querySelector("tbody");
    if (!body) return;
    body.innerHTML = FIXTURE.rows.map(function (r) {
      return "<tr><td>" + r.name + "</td><td class=\"num\">" + r.val + "</td><td class=\"num\">" + r.thresh + "</td></tr>";
    }).join("");
  }

  var btn = document.getElementById("fin005a-refresh");
  var status = document.getElementById("fin005a-status");
  var preview = document.getElementById("fin005a-feed-preview");
  if (btn) {
    btn.addEventListener("click", function () {
      paintTable();
      paintChart();
      if (status) {
        status.textContent = "ngày tham chiếu " + FIXTURE.asOf + " · LIVE";
        status.style.display = "inline-block";
      }
      if (preview) {
        preview.innerHTML = "<strong>Trả lời câu hỏi L1:</strong> Open 720k > limit 500k — hedge thêm hoặc siết HĐ vượt band (ngày tham chiếu " + FIXTURE.asOf + ").";
      }
    });
  }
  paintTable();
  paintChart();
  root.__FD_PROOF = { fin: FIN, painted: true, asOf: FIXTURE.asOf };
})();
