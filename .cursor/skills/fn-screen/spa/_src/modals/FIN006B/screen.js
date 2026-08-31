/* FIN006B — modal sim live + FIXTURE */
(function () {
  "use strict";
  var FIN = "FIN006B";
  var root = document.querySelector('[data-fin="' + FIN + '"]');
  if (!root) return;
  var FIXTURE = { asOf: "2026-Q2", rows: [{ name: "Trước", val: 0 }, { name: "Sau sim", val: 0 }] };
  var preview = document.getElementById("fin006b-feed-preview");
  var status = document.getElementById("fin006b-status");
  var applyBtn = document.getElementById("fin006b-sim-apply");
  function flash(m) {
    if (!status) return;
    status.textContent = m;
    status.style.display = "inline-block";
    clearTimeout(flash._t);
    flash._t = setTimeout(function () { status.style.display = "none"; }, 2500);
  }
  function paintChart() {
    var el = document.getElementById("ech-chart-fin006b");
    if (!el || typeof echarts === "undefined") return;
    var c = echarts.getInstanceByDom(el) || echarts.init(el);
    c.setOption({
      color: ["#64748b", "#0a5c45"],
      animation: false,
      grid: { left: 48, right: 12, top: 24, bottom: 28 },
      legend: { data: ["Trước", "Sau sim"] },
      xAxis: { type: "category", data: FIXTURE.rows.map(function (r) { return r.name; }) },
      yAxis: { type: "value" },
      series: [{ type: "bar", data: FIXTURE.rows.map(function (r) { return r.val; }), barMaxWidth: 22 }]
    });
  }
  function paintTable() {
    var tb = document.getElementById("fin006b-table");
    if (!tb) return;
    var body = tb.querySelector("tbody");
    if (!body) return;
    body.innerHTML = FIXTURE.rows.map(function (r) {
      return "<tr><td>" + r.name + "</td><td class=\"num\">" + r.val + "</td></tr>";
    }).join("");
  }
  function update() {
    var bits = [];
    var impact = 0;
    root.querySelectorAll("[data-sim-key]").forEach(function (el) {
      bits.push(el.getAttribute("data-sim-key") + "=" + el.value);
      impact += parseInt(el.value, 10) || 0;
    });
    FIXTURE.rows = [
      { name: "Baseline", val: 50 },
      { name: "Sau sim", val: 50 + Math.round(impact / 4) }
    ];
    paintTable();
    paintChart();
    if (preview) {
      preview.innerHTML = "<strong>Xem trước impact (draft):</strong> " + bits.join(" · ") + " — không Đã chốt số.";
    }
  }
  root.querySelectorAll("[data-sim-key]").forEach(function (el) {
    el.addEventListener("input", update);
  });
  if (applyBtn) {
    applyBtn.addEventListener("click", function () {
      update();
      flash("ngày tham chiếu " + FIXTURE.asOf + " · LIVE");
    });
  }
  update();
  root.__FD_PROOF = { fin: FIN, painted: true, asOf: FIXTURE.asOf };
})();
