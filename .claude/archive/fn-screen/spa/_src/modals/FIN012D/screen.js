/* FIN012D — modal live */
(function () {
  "use strict";
  var FIN = "FIN012D";
  var root = document.querySelector('[data-fin="' + FIN + '"]');
  if (!root) return;
  var STEP = 1;
  var DATA = [0.4, 0.4, 0.4, 0.4];
  var labels = ["VPBank", "TCB", "BIDV", "VCB"];

  function paintChart() {
    var el = document.getElementById("ech-chart-fin012d");
    if (!el || typeof echarts === "undefined") return;
    var c = echarts.getInstanceByDom(el) || echarts.init(el);
    c.setOption({
      color: ["#0a5c45"],
      animation: false,
      grid: { left: 72, right: 12, top: 8, bottom: 20 },
      xAxis: { type: "value", max: 1, name: "%" },
      yAxis: { type: "category", data: labels, inverse: false },
      series: [{ type: "bar", data: DATA, barMaxWidth: 12 }]
    });
  }

  function highlightStep() {
    var steps = root.querySelectorAll("#fin012d-steps .fd-guide-step");
    steps.forEach(function (li, i) {
      li.classList.toggle("dd-row--focus", i + 1 === STEP);
    });
    var st = document.getElementById("fin012d-status");
    if (st) { st.textContent = "Bước " + STEP + "/4 · SET-CFO-03"; st.style.display = "inline-block"; }
    var preview = document.getElementById("fin012d-feed-preview");
    if (preview && STEP === 3) {
      preview.innerHTML = "<strong>Đọc L1:</strong> Hệ số bao phủ nợ (DSCR) gate 8% — room NH rộng vẫn có thể chặn rút.";
    }
    STEP = STEP >= 4 ? 1 : STEP + 1;
  }

  var btn = document.getElementById("fin012d-highlight");
  if (btn) btn.addEventListener("click", highlightStep);
  paintChart();
  highlightStep();
  root.__FD_PROOF = { fin: FIN, painted: true };
})();
