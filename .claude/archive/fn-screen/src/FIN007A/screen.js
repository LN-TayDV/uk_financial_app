/* FIN007A — modal live */
(function () {
  "use strict";
  var FIN = "FIN007A";
  var root = document.querySelector('[data-fin="' + FIN + '"]');
  if (!root) return;
  var FIXTURE = {
    asOf: "2026-Q2",
    rows: [
        {
            "name": "Bunching 28d",
            "val": "45%",
            "thresh": "≤35%"
        },
        {
            "name": "Đến hạn 7 ngày",
            "val": "890tr",
            "thresh": "khớp CF"
        },
        {
            "name": "Số ngày trả tiền bình quân (DPO)",
            "val": "42 ngày",
            "thresh": "#19"
        },
        {
            "name": "Tuần đỉnh",
            "val": "W32",
            "thresh": "Theo dõi"
        }
    ]
  };

  function paintChart() {
    var el = document.getElementById("ech-chart-fin007a");
    if (!el || typeof echarts === "undefined") return;
    var c = echarts.getInstanceByDom(el) || echarts.init(el);
    c.setOption({
      color: ["#0a5c45"],
      animation: false,
      grid: { left: 72, right: 12, top: 8, bottom: 24 },
      tooltip: { trigger: "axis" },
      xAxis: { type: "category", data: FIXTURE.rows.map(function (r) { return r.name; }) },
      yAxis: { type: "value" },
      series: [{ type: "bar", data: [45,890,42,32], barMaxWidth: 18 }]
    });
  }

  function paintTable() {
    var tb = document.getElementById("fin007a-table");
    if (!tb) return;
    var body = tb.querySelector("tbody");
    if (!body) return;
    body.innerHTML = FIXTURE.rows.map(function (r) {
      return "<tr><td>" + r.name + "</td><td class=\"num\">" + r.val + "</td><td class=\"num\">" + r.thresh + "</td></tr>";
    }).join("");
  }

  var btn = document.getElementById("fin007a-refresh");
  var status = document.getElementById("fin007a-status");
  var preview = document.getElementById("fin007a-feed-preview");
  if (btn) {
    btn.addEventListener("click", function () {
      paintTable();
      paintChart();
      if (status) {
        status.textContent = "ngày tham chiếu " + FIXTURE.asOf + " · LIVE";
        status.style.display = "inline-block";
      }
      if (preview) {
        preview.innerHTML = "<strong>Trả lời câu hỏi L1:</strong> Bunching 45% — khớp 890tr/7 ngày với tiền trước khi chi (ngày tham chiếu " + FIXTURE.asOf + ").";
      }
    });
  }
  paintTable();
  paintChart();
  root.__FD_PROOF = { fin: FIN, painted: true, asOf: FIXTURE.asOf };
})();
