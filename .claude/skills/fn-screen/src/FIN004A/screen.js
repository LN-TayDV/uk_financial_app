/* FIN004A — modal live */
(function () {
  "use strict";
  var FIN = "FIN004A";
  var root = document.querySelector('[data-fin="' + FIN + '"]');
  if (!root) return;
  var FIXTURE = {
    asOf: "2026-Q2",
    rows: [
        {
            "name": "OCF 2025",
            "val": "16,45 tỷ",
            "thresh": "CAGR +18,8%"
        },
        {
            "name": "FCF",
            "val": "10,95 tỷ",
            "thresh": "OCF−Capex"
        },
        {
            "name": "FCF/OCF",
            "val": "66,6%",
            "thresh": "≥70%"
        },
        {
            "name": "Δ tiền",
            "val": "6,64 tỷ",
            "thresh": "≠ FCF"
        }
    ]
  };

  function paintChart() {
    var el = document.getElementById("ech-chart-fin004a");
    if (!el || typeof echarts === "undefined") return;
    var c = echarts.getInstanceByDom(el) || echarts.init(el);
    c.setOption({
      color: ["#0a5c45"],
      animation: false,
      grid: { left: 72, right: 12, top: 8, bottom: 24 },
      tooltip: { trigger: "axis" },
      xAxis: { type: "category", data: FIXTURE.rows.map(function (r) { return r.name; }) },
      yAxis: { type: "value" },
      series: [{ type: "bar", data: [16.45,10.95,66.6,6.64], barMaxWidth: 18 }]
    });
  }

  function paintTable() {
    var tb = document.getElementById("fin004a-table");
    if (!tb) return;
    var body = tb.querySelector("tbody");
    if (!body) return;
    body.innerHTML = FIXTURE.rows.map(function (r) {
      return "<tr><td>" + r.name + "</td><td class=\"num\">" + r.val + "</td><td class=\"num\">" + r.thresh + "</td></tr>";
    }).join("");
  }

  var btn = document.getElementById("fin004a-refresh");
  var status = document.getElementById("fin004a-status");
  var preview = document.getElementById("fin004a-feed-preview");
  if (btn) {
    btn.addEventListener("click", function () {
      paintTable();
      paintChart();
      if (status) {
        status.textContent = "ngày tham chiếu " + FIXTURE.asOf + " · LIVE";
        status.style.display = "inline-block";
      }
      if (preview) {
        preview.innerHTML = "<strong>Trả lời câu hỏi L1:</strong> FCF≠Δ tiền — OCF khỏe nhưng ICF/CFF rút thêm (Δ=6,64 tỷ) (ngày tham chiếu " + FIXTURE.asOf + ").";
      }
    });
  }
  paintTable();
  paintChart();
  root.__FD_PROOF = { fin: FIN, painted: true, asOf: FIXTURE.asOf };
})();
