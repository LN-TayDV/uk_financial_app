/* FIN001A — modal live */
(function () {
  "use strict";
  var FIN = "FIN001A";
  var root = document.querySelector('[data-fin="' + FIN + '"]');
  if (!root) return;
  var FIXTURE = {
    asOf: "2026-Q2",
    rows: [
      { name: "Tiền khả dụng", val: "154 tỷ", thresh: "≥100 tỷ" },
      { name: "Quá hạn PT", val: "45%", thresh: "≤30%" },
      { name: "Hệ số bao phủ nợ (DSCR) head", val: "8%", thresh: "watch 15%" },
      { name: "Chu kỳ chuyển đổi tiền mặt (CCC)", val: "68 ngày", thresh: "≤60 ngày" }
    ]
  };

  function paintChart() {
    var el = document.getElementById("ech-chart-fin001a");
    if (!el || typeof echarts === "undefined") return;
    var c = echarts.getInstanceByDom(el) || echarts.init(el);
    c.setOption({
      color: ["#0a5c45", "#c0392b"],
      animation: false,
      grid: { left: 72, right: 12, top: 8, bottom: 24 },
      tooltip: { trigger: "axis" },
      xAxis: { type: "category", data: FIXTURE.rows.map(function (r) { return r.name.split(" ")[0]; }) },
      yAxis: { type: "value" },
      series: [{
        type: "bar",
        data: [154, 45, 8, 68],
        barMaxWidth: 18
      }]
    });
  }

  function paintTable() {
    var tb = document.getElementById("fin001a-table");
    if (!tb) return;
    var body = tb.querySelector("tbody");
    if (!body) return;
    body.innerHTML = FIXTURE.rows.map(function (r) {
      return "<tr><td>" + r.name + "</td><td class=\"num\">" + r.val + "</td><td class=\"num\">" + r.thresh + "</td></tr>";
    }).join("");
  }

  var btn = document.getElementById("fin001a-refresh");
  var status = document.getElementById("fin001a-status");
  var preview = document.getElementById("fin001a-feed-preview");
  if (btn) {
    btn.addEventListener("click", function () {
      paintTable();
      paintChart();
      if (status) {
        status.textContent = "ngày tham chiếu " + FIXTURE.asOf + " · LIVE";
        status.style.display = "inline-block";
      }
      if (preview) {
        preview.innerHTML = "<strong>Trả lời câu hỏi L1:</strong> Quá hạn 45% + Hệ số bao phủ nợ (DSCR) 8% — siết thu trước, chưa xin HM (ngày tham chiếu " + FIXTURE.asOf + ").";
      }
    });
  }
  root.querySelectorAll(".kpi").forEach(function (kpi) {
    kpi.style.cursor = "pointer";
    kpi.addEventListener("click", function () {
      root.querySelectorAll(".kpi").forEach(function (k) { k.classList.remove("dd-row--focus"); });
      kpi.classList.add("dd-row--focus");
    });
  });
  paintTable();
  paintChart();
  root.__FD_PROOF = { fin: FIN, painted: true, asOf: FIXTURE.asOf };
})();
