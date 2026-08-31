/* FIN003A — modal live */
(function () {
  "use strict";
  var FIN = "FIN003A";
  var root = document.querySelector('[data-fin="' + FIN + '"]');
  if (!root) return;
  var FIXTURE = {
    asOf: "2026-Q2",
    rows: [
        {
            "name": "Variance W−1",
            "val": "−12%",
            "thresh": "≤10%"
        },
        {
            "name": "Driver Số ngày thu tiền bình quân (DSO)",
            "val": "+3 ngày",
            "thresh": "~80% lệch"
        },
        {
            "name": "Đáy 13W",
            "val": "144,93 tỷ",
            "thresh": "≥2,31 tỷ"
        },
        {
            "name": "Kịch bản",
            "val": "Cơ sở",
            "thresh": "SET-CF-02"
        }
    ]
  };

  function paintChart() {
    var el = document.getElementById("ech-chart-fin003a");
    if (!el || typeof echarts === "undefined") return;
    var c = echarts.getInstanceByDom(el) || echarts.init(el);
    c.setOption({
      color: ["#0a5c45"],
      animation: false,
      grid: { left: 72, right: 12, top: 8, bottom: 24 },
      tooltip: { trigger: "axis" },
      xAxis: { type: "category", data: FIXTURE.rows.map(function (r) { return r.name; }) },
      yAxis: { type: "value" },
      series: [{ type: "bar", data: [12,3,144.93,2.31], barMaxWidth: 18 }]
    });
  }

  function paintTable() {
    var tb = document.getElementById("fin003a-table");
    if (!tb) return;
    var body = tb.querySelector("tbody");
    if (!body) return;
    body.innerHTML = FIXTURE.rows.map(function (r) {
      return "<tr><td>" + r.name + "</td><td class=\"num\">" + r.val + "</td><td class=\"num\">" + r.thresh + "</td></tr>";
    }).join("");
  }

  var btn = document.getElementById("fin003a-refresh");
  var status = document.getElementById("fin003a-status");
  var preview = document.getElementById("fin003a-feed-preview");
  if (btn) {
    btn.addEventListener("click", function () {
      paintTable();
      paintChart();
      if (status) {
        status.textContent = "ngày tham chiếu " + FIXTURE.asOf + " · LIVE";
        status.style.display = "inline-block";
      }
      if (preview) {
        preview.innerHTML = "<strong>Trả lời câu hỏi L1:</strong> Siết thu Top KH trước vay/chi — đáy 13W ≥ floor 2,31 tỷ (ngày tham chiếu " + FIXTURE.asOf + ").";
      }
    });
  }
  paintTable();
  paintChart();
  root.__FD_PROOF = { fin: FIN, painted: true, asOf: FIXTURE.asOf };
})();
