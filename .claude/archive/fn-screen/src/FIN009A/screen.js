/* FIN009A result — table‖chart + shock */
(function () {
  "use strict";
  var root = document.querySelector('[data-fin="FIN009A"]');
  if (!root) return;
  var shock = document.getElementById("fin009a-shock");
  var out = document.getElementById("fin009a-shock-out");
  var headAfter = document.getElementById("fin009a-head-after");
  var dscrAfter = document.getElementById("fin009a-Hệ số bao phủ nợ (DSCR)-after");
  var status = document.getElementById("fin009a-status");
  var preview = document.getElementById("fin009a-feed-preview");

  function paint() {
    var s = shock ? +shock.value : 0;
    if (out) out.textContent = "−" + s + " điểm";
    var head = Math.max(0, 8 - s);
    var dscr = Math.round((1.35 - s * 0.02) * 100) / 100;
    if (headAfter) headAfter.textContent = head + "%";
    if (dscrAfter) dscrAfter.textContent = String(dscr).replace(".", ",") + "×";
    if (preview) {
      preview.innerHTML =
        "<strong>Đọc L1:</strong> dư địa sau shock ~" +
        head +
        "% · " +
        (head < 15 ? "không xin hạn mức" : "còn dư theo dõi") +
        ".";
    }
    var el = document.getElementById("ech-chart-fin009a");
    if (el && typeof echarts !== "undefined") {
      var c = echarts.getInstanceByDom(el) || echarts.init(el);
      c.setOption({
        color: ["#0a5c45", "#c45a11"],
        animation: false,
        grid: { left: 40, right: 12, top: 20, bottom: 28 },
        legend: { data: ["Trước", "Sau"] },
        xAxis: { type: "category", data: ["Dư địa %", "Trả nợ ×10"] },
        yAxis: { type: "value" },
        series: [
          { name: "Trước", type: "bar", data: [8, 13.5], barMaxWidth: 22 },
          { name: "Sau", type: "bar", data: [head, dscr * 10], barMaxWidth: 22 },
        ],
      });
    }
  }
  if (shock) shock.addEventListener("input", paint);
  var btn = document.getElementById("fin009a-refresh");
  if (btn) {
    btn.addEventListener("click", function () {
      paint();
      if (status) {
        status.textContent = "Shock nháp · không chứng nhận";
        status.style.display = "inline-block";
      }
    });
  }
  paint();
})();
