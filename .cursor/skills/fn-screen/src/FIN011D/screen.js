/* FIN011D — modal live */
(function () {
  "use strict";
  var FIN = "FIN011D";
  var root = document.querySelector('[data-fin="' + FIN + '"]');
  if (!root) return;
  var STEP = 1;
  var MAX = 4;
  var vals = [42,35,19.8];

  function paintChart() {
    var el = document.getElementById("ech-chart-fin011d");
    if (!el || typeof echarts === "undefined") return;
    var c = echarts.getInstanceByDom(el) || echarts.init(el);
    c.setOption({
      color: ["#0a5c45"],
      animation: false,
      grid: { left: 72, right: 12, top: 8, bottom: 20 },
      xAxis: { type: "value" },
      yAxis: { type: "category", data: ["Số ngày thu tiền bình quân (DSO)","Số ngày trả tiền bình quân (DPO)","Tỷ suất sinh lời trên vốn chủ (ROE) sim"], inverse: false },
      series: [{ type: "bar", data: vals, barMaxWidth: 12 }]
    });
  }

  function highlightStep() {
    var steps = root.querySelectorAll("#fin011d-steps .fd-guide-step");
    steps.forEach(function (li, i) {
      li.classList.toggle("dd-row--focus", i + 1 === STEP);
    });
    var st = document.getElementById("fin011d-status");
    if (st) { st.textContent = "Bước " + STEP + "/" + MAX; st.style.display = "inline-block"; }
    STEP = STEP >= MAX ? 1 : STEP + 1;
  }

  var btn = document.getElementById("fin011d-highlight");
  if (btn) btn.addEventListener("click", highlightStep);
  paintChart();
  highlightStep();
  root.__FD_PROOF = { fin: FIN, painted: true };
})();
