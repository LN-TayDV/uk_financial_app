/* FIN011B — modal live */
(function () {
  "use strict";
  var FIN = "FIN011B";
  var root = document.querySelector('[data-fin="' + FIN + '"]');
  if (!root) return;
  var FIXTURE = { base: 42, unit: " ngày", anchor: 42 };

  function paint() {
    var range = document.getElementById("fin011b-range");
    var out = document.getElementById("fin011b-out");
    var after = document.getElementById("fin011b-after");
    var preview = document.getElementById("fin011b-feed-preview");
    var delta = range ? +range.value : FIXTURE.anchor;
    if (out) out.textContent = delta + FIXTURE.unit;
    var afterVal = FIXTURE.base + delta * 0.1;
    if (after) after.textContent = afterVal.toLocaleString("vi-VN", { maximumFractionDigits: 1 }) + FIXTURE.unit.trim();
    if (preview) preview.innerHTML = "<strong>Xem trước:</strong> delta " + delta + FIXTURE.unit + " · nháp · không Đã chốt số.";
    var el = document.getElementById("ech-chart-fin011b");
    if (el && typeof echarts !== "undefined") {
      var c = echarts.getInstanceByDom(el) || echarts.init(el);
      c.setOption({
        color: ["#0a5c45", "#c45a11"],
        animation: false,
        grid: { left: 40, right: 12, top: 20, bottom: 28 },
        legend: { data: ["Cơ sở", "Nháp"] },
        xAxis: { type: "category", data: ["Trước", "Sau"] },
        yAxis: { type: "value" },
        series: [
          { name: "Cơ sở", type: "bar", data: [FIXTURE.base, FIXTURE.base], barMaxWidth: 28 },
          { name: "Nháp", type: "line", data: [FIXTURE.base, afterVal], showSymbol: true }
        ]
      });
    }
  }

  var range = document.getElementById("fin011b-range");
  if (range) range.addEventListener("input", paint);
  var apply = document.getElementById("fin011b-apply");
  if (apply) {
    apply.addEventListener("click", function () {
      paint();
      var st = document.getElementById("fin011b-status");
      if (st) { st.textContent = "Sim nháp · không kho số đã chốt"; st.style.display = "inline-block"; }
    });
  }
  paint();
  root.__FD_PROOF = { fin: FIN, painted: true };
})();
