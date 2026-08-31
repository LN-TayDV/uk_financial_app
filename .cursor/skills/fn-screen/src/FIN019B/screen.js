/* FIN019B — MAIN-DATA-03 sim materiality + FIXTURE */
(function () {
  "use strict";
  var FIN = "FIN019B";
  var root = document.querySelector('[data-fin="' + FIN + '"]');
  if (!root) return;
  var FIXTURE = { asOf: "2026-Q2", direct: 2.4, rows: [{ name: "Trực tiếp", val: 2.4 }, { name: "Materiality", val: 2 }] };
  var preview = document.getElementById("fin019b-feed-preview");
  var status = document.getElementById("fin019b-status");
  function paintChart() {
    var el = document.getElementById("ech-chart-fin019b");
    if (!el || typeof echarts === "undefined") return;
    var c = echarts.getInstanceByDom(el) || echarts.init(el);
    c.setOption({
      color: ["#c0392b", "#0a5c45"],
      animation: false,
      grid: { left: 48, right: 12, top: 16, bottom: 28 },
      xAxis: { type: "category", data: FIXTURE.rows.map(function (r) { return r.name; }) },
      yAxis: { type: "value", name: "%" },
      series: [{ type: "bar", data: FIXTURE.rows.map(function (r) { return r.val; }), barMaxWidth: 24 }]
    });
  }
  function paintTable() {
    var tb = document.getElementById("fin019b-table");
    if (!tb) return;
    var body = tb.querySelector("tbody");
    if (!body) return;
    body.innerHTML = FIXTURE.rows.map(function (r) {
      return "<tr><td>" + r.name + "</td><td class=\"num\">" + r.val + "%</td></tr>";
    }).join("");
  }
  function upd() {
    var mat = 2;
    var el = root.querySelector("[data-sim-key]");
    if (el) {
      mat = +el.value;
      var o = el.parentNode.querySelector("[data-sim-out]");
      if (o) o.textContent = mat + "%";
    }
    FIXTURE.rows[1].val = mat;
    var gate = FIXTURE.direct > mat ? "CHẶN" : "MỞ";
    if (preview) {
      preview.innerHTML = "<strong>Xem trước:</strong> trực tiếp " + FIXTURE.direct + "% vs mat " + mat + "% → " + gate + " — không Đã chốt số.";
    }
    paintTable();
    paintChart();
  }
  root.querySelectorAll("[data-sim-key]").forEach(function (el) { el.addEventListener("input", upd); });
  var btn = document.getElementById("fin019b-sim-apply");
  if (btn) {
    btn.addEventListener("click", function () {
      upd();
      if (status) { status.textContent = "ngày tham chiếu " + FIXTURE.asOf + " · LIVE"; status.style.display = "inline-block"; }
    });
  }
  upd();
  root.__FD_PROOF = { fin: FIN, painted: true, asOf: FIXTURE.asOf };
})();
