/* FIN009B sim modal */
(function () {
  "use strict";
  if (!document.querySelector('[data-fin="FIN009B"]')) return;
  var watch = document.getElementById("fin009b-watch");
  var shock = document.getElementById("fin009b-shock");
  var wOut = document.getElementById("fin009b-watch-out");
  var sOut = document.getElementById("fin009b-shock-out");
  var head = document.getElementById("fin009b-head");
  var dscr = document.getElementById("fin009b-Hệ số bao phủ nợ (DSCR)");
  var preview = document.getElementById("fin009b-feed-preview");
  var status = document.getElementById("fin009b-status");

  function paint() {
    var w = watch ? +watch.value : 15;
    var s = shock ? +shock.value : 0;
    if (wOut) wOut.textContent = w + "%";
    if (sOut) sOut.textContent = "−" + (s / 100).toFixed(2).replace(".", ",");
    var h = Math.max(0, 8 - s * 0.4);
    var d = Math.round((1.35 - s * 0.01) * 100) / 100;
    if (head) head.textContent = Math.round(h) + "%";
    if (dscr) dscr.textContent = String(d).replace(".", ",") + "×";
    if (preview) {
      preview.innerHTML =
        "<strong>Xem trước:</strong> dư địa ~" +
        Math.round(h) +
        "% vs theo dõi " +
        w +
        "% · " +
        (h < w ? "dưới ngưỡng theo dõi" : "còn trên ngưỡng") +
        ".";
    }
    var el = document.getElementById("ech-chart-fin009b");
    if (el && typeof echarts !== "undefined") {
      var c = echarts.getInstanceByDom(el) || echarts.init(el);
      c.setOption({
        color: ["#c45a11"],
        animation: false,
        grid: { left: 36, right: 12, top: 12, bottom: 24 },
        xAxis: { type: "category", data: ["Nay", "Sau"] },
        yAxis: { type: "value", name: "%" },
        series: [
          {
            type: "bar",
            data: [8, Math.round(h)],
            barMaxWidth: 28,
            markLine: { data: [{ yAxis: w }], lineStyle: { type: "dashed", color: "#b42318" } },
          },
        ],
      });
    }
  }
  if (watch) watch.addEventListener("input", paint);
  if (shock) shock.addEventListener("input", paint);
  var apply = document.getElementById("fin009b-sim-apply");
  if (apply) {
    apply.addEventListener("click", function () {
      paint();
      if (status) {
        status.textContent = "Nháp mô phỏng · không số thật";
        status.style.display = "inline-block";
      }
    });
  }
  paint();
})();
