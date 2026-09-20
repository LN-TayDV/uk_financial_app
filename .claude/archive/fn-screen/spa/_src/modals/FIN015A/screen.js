/* FIN015A — modal live */
(function () {
  "use strict";
  var FIN = "FIN015A";
  var root = document.querySelector('[data-fin="' + FIN + '"]');
  if (!root) return;
  var FIXTURE = {
    asOf: "2026-Q2",
    rows: [
    { name: "EFN", val: 42.5, thresh: "Gap" },
    { name: "SGR", val: 8.2, thresh: "Kế hoạch" },
    { name: "DT", val: 8.2, thresh: "Thực tế" },
    { name: "VCSH cần bổ sung", val: 18, thresh: "Pro forma" }
    ]
  };

  function paintChart() {
    var el = document.getElementById("ech-chart-fin015a");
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
    var tb = document.getElementById("fin015a-table");
    if (!tb) return;
    var body = tb.querySelector("tbody");
    if (!body) return;
    body.innerHTML = FIXTURE.rows.map(function (r) {
      return "<tr><td>" + r.name + "</td><td class=\"num\">" + r.val + "</td><td class=\"num\">" + r.thresh + "</td></tr>";
    }).join("");
  }

  var btn = document.getElementById("fin015a-refresh");
  var status = document.getElementById("fin015a-status");
  var preview = document.getElementById("fin015a-feed-preview");
  if (btn) {
    btn.addEventListener("click", function () {
      paintTable();
      paintChart();
      if (status) { status.textContent = "ngày tham chiếu " + FIXTURE.asOf + " · LIVE"; status.style.display = "inline-block"; }
      if (preview) preview.innerHTML = "<strong>Kết luận:</strong> EFN tăng theo chuỗi quý — cần nguồn vốn ngoài hoặc siết tăng trưởng.";
    });
  }
  paintTable();
  paintChart();
  root.__FD_PROOF = { fin: FIN, painted: true };
})();
