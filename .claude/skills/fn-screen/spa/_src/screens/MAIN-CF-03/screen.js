// --- MAIN-CF-03 tabs + ECharts (R15) ---
(function () {
  var note = document.getElementById("cf03-note");
  function showNote(msg) {
    if (!note) return;
    note.style.display = "block";
    note.textContent = msg;
  }
  function hideNote() {
    if (!note) return;
    note.style.display = "none";
  }

  var ppTT = document.getElementById("cf03-pp-tt");
  var ppGT = document.getElementById("cf03-pp-gt");
  if (ppGT) {
    ppGT.addEventListener("change", function () {
      if (ppGT.checked)
        showNote(
          'Phương pháp gián tiếp — bảng B03 gián tiếp đầy đủ (bắt đầu từ LNTT, điều chỉnh khấu hao/lãi vay/thay đổi vốn lưu động) xem ở MAIN-DATA-02 tab "B03 LCTT".'
        );
    });
    if (ppTT)
      ppTT.addEventListener("change", function () {
        if (ppTT.checked) hideNote();
      });
  }

  var viewMode = document.getElementById("cf03-viewmode");
  if (viewMode) {
    viewMode.addEventListener("change", function () {
      if (viewMode.value.indexOf("FILING") !== -1) {
        showNote(
          'Đã chuyển ViewMode sang FILING 2 cột (mẫu nộp) — bảng RANGE 5Y bên dưới vẫn giữ nguyên trong demo này, "Xuất PDF" luôn dùng đúng định dạng FILING 2 cột bất kể ViewMode đang xem.'
        );
      } else {
        hideNote();
      }
    });
  }

  var periodSelect = document.getElementById("cf03-period");
  if (periodSelect) {
    periodSelect.addEventListener("change", function () {
      if (periodSelect.selectedIndex !== 0) {
        showNote(
          'Đã đổi kỳ báo cáo sang "' +
            periodSelect.value +
            '" — demo mock chỉ có sẵn số liệu 2026-Q2, bảng giữ nguyên (chưa nối dữ liệu kỳ khác).'
        );
      } else {
        hideNote();
      }
    });
  }

  var genBtn = document.getElementById("cf03-btn-generate");
  if (genBtn) {
    genBtn.addEventListener("click", function () {
      genBtn.disabled = true;
      var original = genBtn.textContent;
      genBtn.textContent = "Đang tạo…";
      setTimeout(function () {
        genBtn.textContent = original;
        genBtn.disabled = false;
      }, 700);
    });
  }
  var pdfBtn = document.getElementById("cf03-btn-pdf");
  if (pdfBtn) {
    pdfBtn.addEventListener("click", function () {
      pdfBtn.disabled = true;
      var original = pdfBtn.textContent;
      pdfBtn.textContent = "Đang xuất PDF…";
      setTimeout(function () {
        pdfBtn.textContent = original;
        pdfBtn.disabled = false;
      }, 700);
    });
  }

  /* —— ECharts: waterfall + tiền cuối kỳ (cùng model bảng B03) —— */
  function axisLabel() {
    return { color: "#0f1216", fontSize: 11, fontWeight: 500 };
  }
  function mount(id, option) {
    if (typeof echarts === "undefined") return null;
    var el = document.getElementById(id);
    if (!el) return null;
    var c = echarts.getInstanceByDom(el) || echarts.init(el, null, { renderer: "canvas" });
    c.setOption(option, true);
    return c;
  }

  function paintCf03Charts() {
    // Waterfall-style bar 2026 H1 (tỷ): HĐKD · HĐĐT · HĐTC · Thuần — cùng legend
    mount("ech-chart-cf03-wf", {
      animation: false,
      grid: { left: 48, right: 16, top: 28, bottom: 28 },
      tooltip: {
        trigger: "axis",
        axisPointer: { type: "shadow" },
        valueFormatter: function (v) {
          return (v > 0 ? "+" : "") + String(v).replace(".", ",") + " tỷ";
        },
      },
      xAxis: {
        type: "category",
        data: ["HĐKD", "HĐĐT", "HĐTC", "Thuần"],
        axisLabel: axisLabel(),
        axisLine: { lineStyle: { color: "#d8dde5" } },
      },
      yAxis: {
        type: "value",
        name: "tỷ",
        axisLabel: axisLabel(),
        splitLine: { lineStyle: { color: "#eef0f3" } },
      },
      series: [
        {
          type: "bar",
          name: "LCTT",
          barWidth: "48%",
          label: {
            show: true,
            position: "top",
            formatter: function (p) {
              var v = p.value;
              return (v > 0 ? "+" : "") + String(v).replace(".", ",");
            },
            color: "#0f1216",
            fontSize: 11,
            fontWeight: 600,
          },
          data: [
            { value: 8.52, itemStyle: { color: "#0a5c45" } },
            { value: -2.68, itemStyle: { color: "#f04438" } },
            { value: -2.3, itemStyle: { color: "#f04438" } },
            { value: 3.54, itemStyle: { color: "#2563eb" } },
          ],
        },
      ],
    });

    // Tiền cuối kỳ (tỷ) từ bảng B03 triệu ÷ 1000
    mount("ech-chart-22", {
      color: ["#0a5c45"],
      animation: false,
      grid: { left: 48, right: 16, top: 24, bottom: 28 },
      tooltip: {
        trigger: "axis",
        valueFormatter: function (v) {
          return String(v).replace(".", ",") + " tỷ";
        },
      },
      xAxis: {
        type: "category",
        data: ["2022", "2023", "2024", "2025", "2026 H1"],
        axisLabel: axisLabel(),
        axisLine: { lineStyle: { color: "#d8dde5" } },
      },
      yAxis: {
        type: "value",
        scale: true,
        name: "tỷ",
        axisLabel: axisLabel(),
        splitLine: { lineStyle: { color: "#eef0f3" } },
      },
      series: [
        {
          type: "line",
          name: "Tiền cuối kỳ",
          data: [87.62, 92.5, 100.33, 106.97, 110.51],
          smooth: true,
          showSymbol: true,
          symbolSize: 6,
          lineStyle: { width: 2.5 },
          areaStyle: { opacity: 0.08 },
        },
      ],
    });
  }

  function resizeCf03() {
    ["ech-chart-cf03-wf", "ech-chart-22"].forEach(function (id) {
      var el = document.getElementById(id);
      if (!el || typeof echarts === "undefined") return;
      var c = echarts.getInstanceByDom(el);
      if (c) {
        try {
          c.resize();
        } catch (e) {}
      }
    });
  }

  function ensurePair() {
    var root = document.getElementById("MAIN-CF-03");
    if (!root) return;
    if (window.ProductModals && typeof window.ProductModals.ensureTableChartFiftyFifty === "function") {
      try {
        window.ProductModals.ensureTableChartFiftyFifty(root);
      } catch (e) {}
    }
  }

  function boot() {
    paintCf03Charts();
    resizeCf03();
    ensurePair();
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
  var _show = window.showScreen;
  if (typeof _show === "function") {
    window.showScreen = function (id) {
      _show(id);
      if (id === "MAIN-CF-03") {
        requestAnimationFrame(function () {
          boot();
          setTimeout(function () {
            resizeCf03();
            ensurePair();
          }, 40);
        });
      }
    };
  }
  window.addEventListener("resize", resizeCf03);
})();
