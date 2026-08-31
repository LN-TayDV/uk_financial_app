/* FIN012B sim — need slider + chart */
(function () {
  "use strict";
  var root = document.querySelector('[data-fin="FIN012B"]');
  if (!root) return;
  var range = document.getElementById("fin012b-need");
  var out = root.querySelector("[data-sim-out]");
  var after = document.getElementById("fin012b-after");
  var preview = document.getElementById("fin012b-feed-preview");
  var status = document.getElementById("fin012b-status");

  function paint() {
    var need = range ? +range.value : 0;
    if (out) out.textContent = need + " tỷ";
    if (after) after.textContent = (16970 - need).toLocaleString("vi-VN") + " tỷ";
    if (preview) {
      preview.innerHTML =
        "<strong>Xem trước:</strong> +" + need + " tỷ vào VCB — room còn · <span class=\"neg\">Hệ số bao phủ nợ (DSCR) gate CHẶN</span> · không Đã chốt số.";
    }
    var el = document.getElementById("ech-chart-fin012b");
    if (el && typeof echarts !== "undefined") {
      var c = echarts.getInstanceByDom(el) || echarts.init(el);
      c.setOption({
        color: ["#0a5c45", "#c45a11"],
        animation: false,
        grid: { left: 40, right: 12, top: 20, bottom: 28 },
        legend: { data: ["Dư nợ", "+ nhu cầu"] },
        xAxis: { type: "category", data: ["Nay", "Sau nháp"] },
        yAxis: { type: "value", name: "tỷ" },
        series: [
          { name: "Dư nợ", type: "bar", data: [186.5, 186.5 + need], barMaxWidth: 28 },
          { name: "+ nhu cầu", type: "line", data: [0, need], showSymbol: true },
        ],
      });
    }
  }
  if (range) range.addEventListener("input", paint);
  var apply = document.getElementById("fin012b-apply");
  if (apply) {
    apply.addEventListener("click", function () {
      paint();
      if (status) {
        status.textContent = "Sim nháp · không kho số đã chốt";
        status.style.display = "inline-block";
      }
    });
  }
  paint();
})();
