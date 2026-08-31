/* FIN005D — modal guide + mini FX chart */
(function () {
  "use strict";
  var root = document.querySelector('[data-fin="FIN005D"]');
  if (!root) return;
  var status = document.getElementById("fin005d-status");
  function flash(m) {
    if (!status) return;
    status.textContent = m; status.style.display = "inline-block";
    clearTimeout(flash._t); flash._t = setTimeout(function () { status.style.display = "none"; }, 2500);
  }
  root.querySelectorAll(".fd-guide-step").forEach(function (li) {
    li.style.cursor = "pointer";
    li.addEventListener("click", function () {
      root.querySelectorAll(".fd-guide-step").forEach(function (x) { x.classList.remove("dd-row--focus"); });
      li.classList.add("dd-row--focus");
      flash("Bước " + (li.getAttribute("data-step") || "?") + " — đóng modal → thao tác trên L1");
    });
  });
  var el = document.getElementById("ech-chart-fin005d");
  if (el && typeof echarts !== "undefined") {
    var c = echarts.getInstanceByDom(el) || echarts.init(el);
    c.setOption({
      color: ["#c45a11", "#0a5c45"],
      animation: false,
      grid: { left: 56, right: 12, top: 8, bottom: 20 },
      xAxis: { type: "category", data: ["Open", "Limit"] },
      yAxis: { type: "value", name: "kUSD" },
      series: [{ type: "bar", data: [720, 500], barMaxWidth: 28 }],
    });
  }
})();

/* FIN005D — modal FIXTURE wrapper */
(function () {
  "use strict";
  var FIN = "FIN005D";
  var root = document.querySelector('[data-fin="' + FIN + '"]');
  if (!root) return;
  var FIXTURE = { asOf: "2026-Q2", rows: [] };
  var status = document.getElementById("fin005d-status");
  var refreshId = "fin005d-refresh";
  function paintBadge(msg) {
    if (!status) return;
    status.textContent = "ngày tham chiếu " + FIXTURE.asOf + " · " + msg;
    status.style.display = "inline-block";
  }
  var btn = document.getElementById(refreshId);
  if (!btn && status) {
    var bar = document.createElement("div");
    bar.className = "btn-row";
    bar.style.marginTop = "0.65rem";
    bar.innerHTML = '<button class="btn" id="' + refreshId + '" type="button">Làm mới</button>';
    (root.querySelector("[data-fd-modal-body]") || root).appendChild(bar);
    btn = document.getElementById(refreshId);
  }
  if (btn) btn.addEventListener("click", function () { paintBadge("LIVE"); });
  root.__FD_PROOF = { fin: FIN, painted: true, asOf: FIXTURE.asOf };
})();
