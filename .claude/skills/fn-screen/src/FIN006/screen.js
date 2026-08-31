/* FIN006 — MAIN-APAR-01 surfaces live (tabs · aging · trend charts · sim impact) */
(function () {
  "use strict";
  var filterRoot = document.getElementById("apar01-bucket-filter");
  var rows = document.querySelectorAll("#apar01-aging-rows tr");
  var note = document.getElementById("apar01-filter-note");
  if (filterRoot) {
    filterRoot.querySelectorAll("button").forEach(function (btn) {
      btn.addEventListener("click", function () {
        filterRoot.querySelectorAll("button").forEach(function (b) {
          b.classList.remove("btn-primary");
        });
        btn.classList.add("btn-primary");
        var bucket = btn.getAttribute("data-bucket");
        var shown = 0;
        rows.forEach(function (row) {
          var match = bucket === "all" || row.getAttribute("data-bucket") === bucket;
          row.style.display = match ? "" : "none";
          if (match) shown++;
        });
        if (note) {
          if (bucket === "all") note.style.display = "none";
          else {
            note.style.display = "block";
            note.textContent =
              'Đang lọc bucket "' + bucket + '" — ' + shown + "/" + rows.length + " dòng.";
          }
        }
      });
    });
  }

  var evTabs = document.getElementById("apar01-ev-tabs");
  if (evTabs) {
    var tabs = evTabs.querySelectorAll(".tab");
    var panels = {
      top5: document.getElementById("panel-top5"),
      aging: document.getElementById("panel-apar01-aging"),
      trend24: document.getElementById("panel-trend24"),
    };
    tabs.forEach(function (t) {
      t.addEventListener("click", function () {
        tabs.forEach(function (x) {
          x.classList.remove("active");
        });
        t.classList.add("active");
        var mode = t.getAttribute("data-tab");
        Object.keys(panels).forEach(function (k) {
          if (panels[k]) panels[k].classList.toggle("show", k === mode);
        });
      });
    });
  }

  var ageFilter = document.getElementById("apar01-aging-filter");
  var ageStatus = document.getElementById("apar01-aging-status");
  if (ageFilter) {
    ageFilter.querySelectorAll("[data-age]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        ageFilter.querySelectorAll("button").forEach(function (b) {
          b.classList.remove("btn-primary");
        });
        btn.classList.add("btn-primary");
        var age = btn.getAttribute("data-age");
        var n = 0;
        document.querySelectorAll("#apar01-aging-grid tbody tr").forEach(function (tr) {
          var show = age === "all" || tr.getAttribute("data-age") === age;
          tr.style.display = show ? "" : "none";
          if (show) n++;
        });
        if (ageStatus) {
          ageStatus.textContent = "Bucket " + age + " · " + n + " dòng";
          ageStatus.style.display = "inline-block";
        }
      });
    });
  }

  function paintTrendCharts() {
    if (typeof echarts === "undefined") return;
    var overdue = [32.5, 35, 37.5, 40, 42.5, 45];
    var dso = [33, 34, 35, 36, 36, 37];
    var months = ["T1", "T2", "T3", "T4", "T5", "T6"];
    var h24 = document.getElementById("ech-chart-24");
    if (h24) {
      var c24 = echarts.getInstanceByDom(h24) || echarts.init(h24);
      c24.setOption({
        color: ["#0d7a5a", "#f79009", "#f04438"],
        animation: false,
        grid: { left: 40, right: 12, top: 20, bottom: 28 },
        tooltip: { trigger: "axis" },
        legend: { data: ["Trong hạn", "1–60", ">60"] },
        xAxis: { type: "category", data: months },
        yAxis: { type: "value", name: "%", max: 100 },
        series: [
          { name: "Trong hạn", type: "bar", stack: "a", data: [67.5, 65, 62.5, 60, 57.5, 55] },
          { name: "1–60", type: "bar", stack: "a", data: [20, 20, 20, 20, 20, 22] },
          { name: ">60", type: "bar", stack: "a", data: [12.5, 15, 17.5, 20, 22.5, 23] },
        ],
      });
    }
    var h25 = document.getElementById("ech-chart-25");
    if (h25) {
      var c25 = echarts.getInstanceByDom(h25) || echarts.init(h25);
      c25.setOption({
        color: ["#2563eb"],
        animation: false,
        grid: { left: 36, right: 8, top: 8, bottom: 20 },
        xAxis: { type: "category", data: months, show: true },
        yAxis: { type: "value", min: 30, max: 40 },
        series: [{ type: "line", data: dso, smooth: true, showSymbol: false, areaStyle: { opacity: 0.08 } }],
      });
    }
    var sim = document.getElementById("ech-chart-apar01-sim");
    if (sim) {
      var cs = echarts.getInstanceByDom(sim) || echarts.init(sim);
      var delayEl = document.getElementById("apar01-slider-delay");
      var delay = delayEl ? +delayEl.value : 0;
      var after = overdue.map(function (v) {
        return Math.min(80, +(v + delay * 0.35).toFixed(1));
      });
      cs.setOption({
        color: ["#94a3b8", "#c45a11"],
        animation: false,
        grid: { left: 40, right: 12, top: 24, bottom: 28 },
        tooltip: { trigger: "axis" },
        legend: { data: ["Trước", "Sau giả định"] },
        xAxis: { type: "category", data: months },
        yAxis: { type: "value", name: "% quá hạn" },
        series: [
          { name: "Trước", type: "line", data: overdue, smooth: true, showSymbol: false },
          { name: "Sau giả định", type: "line", data: after, smooth: true, showSymbol: false },
        ],
      });
    }
  }

  function updateSimImpact() {
    var delayEl = document.getElementById("apar01-slider-delay");
    var delay = delayEl ? +delayEl.value : 0;
    var overdue = 45 + delay * 0.35;
    var dso = 37 + delay * 0.2;
    var cash = +(delay * 0.08).toFixed(2);
    var ov = document.getElementById("apar01-overdue-sim");
    var ds = document.getElementById("apar01-Số ngày thu tiền bình quân (DSO)-sim");
    var dv = document.getElementById("apar01-delay-val");
    if (dv) dv.textContent = delay + " ngày";
    if (ov) ov.textContent = overdue.toFixed(1).replace(".", ",") + "%";
    if (ds) ds.textContent = Math.round(dso) + " ngày";
    var a1 = document.getElementById("apar01-imp-overdue-after");
    var a2 = document.getElementById("apar01-imp-Số ngày thu tiền bình quân (DSO)-after");
    var a3 = document.getElementById("apar01-imp-cash-after");
    var d1 = document.getElementById("apar01-imp-overdue-delta");
    var d2 = document.getElementById("apar01-imp-Số ngày thu tiền bình quân (DSO)-delta");
    var d3 = document.getElementById("apar01-imp-cash-delta");
    if (a1) a1.textContent = overdue.toFixed(1).replace(".", ",") + "%";
    if (a2) a2.textContent = Math.round(dso) + " ngày";
    if (a3) a3.textContent = cash.toFixed(2).replace(".", ",") + " tỷ";
    if (d1) d1.textContent = "+" + (overdue - 45).toFixed(1).replace(".", ",") + " đv";
    if (d2) d2.textContent = "+" + Math.round(dso - 37) + " ngày";
    if (d3) d3.textContent = "+" + cash.toFixed(2).replace(".", ",") + " tỷ";
    paintTrendCharts();
  }

  var slider = document.getElementById("apar01-slider-delay");
  if (slider) slider.addEventListener("input", updateSimImpact);

  paintTrendCharts();
  updateSimImpact();
  setTimeout(paintTrendCharts, 400);
})();
