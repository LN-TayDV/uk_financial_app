/* FIN002A — modal live */
(function () {
  "use strict";
  var FIN = "FIN002A";
  var root = document.querySelector('[data-fin="' + FIN + '"]');
  if (!root) return;
  var FIXTURE = {
    asOf: "2026-Q2",
    rows: [
        {
            "name": "Tiền khả dụng",
            "val": "154,2 tỷ",
            "thresh": "—"
        },
        {
            "name": "Lệch GL↔NH",
            "val": "2,4%",
            "thresh": "≤2% DATA-03"
        },
        {
            "name": "Runway 13W",
            "val": "13 tuần",
            "thresh": "≥9 tuần"
        },
        {
            "name": "Buffer vs floor",
            "val": "Đạt",
            "thresh": "≥ ngưỡng TM"
        }
    ]
  };

  function paintChart() {
    var el = document.getElementById("ech-chart-fin002a");
    if (!el || typeof echarts === "undefined") return;
    var c = echarts.getInstanceByDom(el) || echarts.init(el);
    c.setOption({
      color: ["#0a5c45"],
      animation: false,
      grid: { left: 72, right: 12, top: 8, bottom: 24 },
      tooltip: { trigger: "axis" },
      xAxis: { type: "category", data: FIXTURE.rows.map(function (r) { return r.name; }) },
      yAxis: { type: "value" },
      series: [{ type: "bar", data: [154.2,2.4,13,1], barMaxWidth: 18 }]
    });
  }

  function paintTable() {
    var tb = document.getElementById("fin002a-table");
    if (!tb) return;
    var body = tb.querySelector("tbody");
    if (!body) return;
    body.innerHTML = FIXTURE.rows.map(function (r) {
      return "<tr><td>" + r.name + "</td><td class=\"num\">" + r.val + "</td><td class=\"num\">" + r.thresh + "</td></tr>";
    }).join("");
  }

  var btn = document.getElementById("fin002a-refresh");
  var status = document.getElementById("fin002a-status");
  var preview = document.getElementById("fin002a-feed-preview");
  if (btn) {
    btn.addEventListener("click", function () {
      paintTable();
      paintChart();
      if (status) {
        status.textContent = "ngày tham chiếu " + FIXTURE.asOf + " · LIVE";
        status.style.display = "inline-block";
      }
      if (preview) {
        preview.innerHTML = "<strong>Trả lời câu hỏi L1:</strong> Buffer đủ nhưng đối chiếu vượt ngưỡng trọng yếu SET-DATA-03 2% (ngày tham chiếu " + FIXTURE.asOf + ").";
      }
    });
  }
  paintTable();
  paintChart();
  root.__FD_PROOF = { fin: FIN, painted: true, asOf: FIXTURE.asOf };
})();
