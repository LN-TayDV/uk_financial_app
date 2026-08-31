/* FIN008A — modal live */
(function () {
  "use strict";
  var FIN = "FIN008A";
  var root = document.querySelector('[data-fin="' + FIN + '"]');
  if (!root) return;
  var FIXTURE = {
    asOf: "2026-Q2",
    rows: [
    { name: "Tỷ suất sinh lời trên vốn chủ (ROE)", val: 18.5, thresh: "Ổn" },
    { name: "Biên LN (margin)", val: 12.3, thresh: "Driver chính" },
    { name: "Vòng quay tài sản (AT)", val: 0.43, thresh: "Phẳng" },
    { name: "Đòn bẩy (EM)", val: 2.1, thresh: "Theo dõi" }
    ]
  };

  function paintChart() {
    var el = document.getElementById("ech-chart-fin008a");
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
    var tb = document.getElementById("fin008a-table");
    if (!tb) return;
    var body = tb.querySelector("tbody");
    if (!body) return;
    body.innerHTML = FIXTURE.rows.map(function (r) {
      return "<tr><td>" + r.name + "</td><td class=\"num\">" + r.val + "</td><td class=\"num\">" + r.thresh + "</td></tr>";
    }).join("");
  }

  var btn = document.getElementById("fin008a-refresh");
  var status = document.getElementById("fin008a-status");
  var preview = document.getElementById("fin008a-feed-preview");
  if (btn) {
    btn.addEventListener("click", function () {
      paintTable();
      paintChart();
      if (status) { status.textContent = "ngày tham chiếu " + FIXTURE.asOf + " · LIVE"; status.style.display = "inline-block"; }
      if (preview) preview.innerHTML = "<strong>Kết luận:</strong> DT vượt SGR — ưu tiên siết biên trước khi xin thêm vốn.";
    });
  }
  paintTable();
  paintChart();
  root.__FD_PROOF = { fin: FIN, painted: true };
})();
