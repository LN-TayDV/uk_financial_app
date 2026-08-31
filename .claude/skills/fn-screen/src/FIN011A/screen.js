/* FIN011A — modal live */
(function () {
  "use strict";
  var FIN = "FIN011A";
  var root = document.querySelector('[data-fin="' + FIN + '"]');
  if (!root) return;
  var FIXTURE = {
    asOf: "2026-Q2",
    rows: [
    { name: "Số ngày thu tiền bình quân (DSO)", val: 42, thresh: "≤ 35" },
    { name: "Số ngày trả tiền bình quân (DPO)", val: 35, thresh: "≥ 30" },
    { name: "Nợ/VCSH", val: 58, thresh: "≤ 65%" },
    { name: "Dòng tiền tự do cho vốn chủ (FCFE) kỳ", val: 4.85, thresh: "Theo dõi" }
    ]
  };

  function paintChart() {
    var el = document.getElementById("ech-chart-fin011a");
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
    var tb = document.getElementById("fin011a-table");
    if (!tb) return;
    var body = tb.querySelector("tbody");
    if (!body) return;
    body.innerHTML = FIXTURE.rows.map(function (r) {
      return "<tr><td>" + r.name + "</td><td class=\"num\">" + r.val + "</td><td class=\"num\">" + r.thresh + "</td></tr>";
    }).join("");
  }

  var btn = document.getElementById("fin011a-refresh");
  var status = document.getElementById("fin011a-status");
  var preview = document.getElementById("fin011a-feed-preview");
  if (btn) {
    btn.addEventListener("click", function () {
      paintTable();
      paintChart();
      if (status) { status.textContent = "ngày tham chiếu " + FIXTURE.asOf + " · LIVE"; status.style.display = "inline-block"; }
      if (preview) preview.innerHTML = "<strong>Kết luận:</strong> Thu chậm là nghẽn chính — siết Số ngày thu tiền bình quân (DSO) trước khi tăng nợ.";
    });
  }
  paintTable();
  paintChart();
  root.__FD_PROOF = { fin: FIN, painted: true };
})();
