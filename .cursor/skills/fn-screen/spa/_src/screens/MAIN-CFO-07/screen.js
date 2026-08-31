// --- MAIN-CFO-07 — Zone1 export modal + add competitor ---
(function () {
  "use strict";
  var groupSelect = document.getElementById("cfo07-group");
  var groupNote = document.getElementById("cfo07-group-note");
  if (groupSelect) {
    groupSelect.addEventListener("change", function () {
      if (!groupNote) return;
      if (groupSelect.value === "tuchon") {
        groupNote.style.display = "block";
        groupNote.textContent =
          'Đã chuyển sang "Nhóm 4 đối thủ tự chọn" — thêm đối thủ từ Vùng 1; bảng percentile vẫn trên mẫu ngành 48 DN đến khi đủ ≥4 đối thủ.';
      } else {
        groupNote.style.display = "none";
      }
    });
  }

  function openMask(id) {
    if (window.ProductModals && ProductModals.openHost) { ProductModals.openHost(id); return; }
    var m = document.getElementById(id); if (!m) return; m.hidden = false; m.classList.add("show");
  }
  function closeMask(id) {
    if (window.ProductModals && ProductModals.close) { ProductModals.close(); return; }
    var m = document.getElementById(id); if (!m) return; m.hidden = true; m.classList.remove("show");
  }
  var exModal = document.getElementById("cfo07-modal-export");
  if (exModal) {
    closeMask("cfo07-modal-export");
    ["cfo07-export-close-x", "cfo07-export-cancel"].forEach(function (id) {
      var b = document.getElementById(id);
      if (b) b.addEventListener("click", function () { closeMask("cfo07-modal-export"); });
    });
    exModal.addEventListener("click", function (e) {
      if (e.target === exModal) closeMask("cfo07-modal-export");
    });
  }

  var status = document.getElementById("cfo07-zone1-status");
  function flash(msg) {
    if (!status) return;
    status.textContent = msg;
    status.style.display = "inline-block";
    clearTimeout(flash._t);
    flash._t = setTimeout(function () { status.style.display = "none"; }, 2600);
  }

  var addBtn = document.getElementById("cfo07-btn-addcompetitor-zone");
  var addForm = document.getElementById("cfo07-add-form");
  var saveBtn = document.getElementById("cfo07-btn-savecompetitor");
  var cancelBtn = document.getElementById("cfo07-btn-cancelcompetitor");
  var nameInput = document.getElementById("cfo07-competitor-name");
  var roeInput = document.getElementById("cfo07-competitor-Tỷ suất sinh lời trên vốn chủ (ROE)");
  var list = document.getElementById("cfo07-competitor-list");
  var sampleSize = document.getElementById("cfo07-sample-size");
  if (addBtn) {
    addBtn.addEventListener("click", function () {
      if (addForm) {
        addForm.style.display = "block";
        if (nameInput) nameInput.focus();
        addForm.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    });
  }
  if (cancelBtn) {
    cancelBtn.addEventListener("click", function () {
      if (addForm) addForm.style.display = "none";
      if (nameInput) nameInput.value = "";
      if (roeInput) roeInput.value = "";
    });
  }
  if (saveBtn) {
    saveBtn.addEventListener("click", function () {
      var name = nameInput ? nameInput.value.trim() : "";
      if (!name) {
        flash("Nhập tên đối thủ");
        return;
      }
      if (list) {
        var li = document.createElement("li");
        li.innerHTML =
          "<span>" +
          name +
          (roeInput && roeInput.value ? " — Tỷ suất sinh lời trên vốn chủ (ROE) " + roeInput.value + "%" : "") +
          '</span><span class="badge badge-muted">Tự khai — chưa xác minh</span>';
        list.appendChild(li);
      }
      if (sampleSize) sampleSize.value = String(parseInt(sampleSize.value, 10) + 1);
      if (nameInput) nameInput.value = "";
      if (roeInput) roeInput.value = "";
      if (addForm) addForm.style.display = "none";
      flash("Đã thêm đối thủ nháp");
    });
  }

  var exportBtn = document.getElementById("cfo07-btn-export");
  if (exportBtn) {
    exportBtn.addEventListener("click", function () {
      openMask("cfo07-modal-export");
    });
  }
  var ed = document.getElementById("cfo07-export-download");
  if (ed) {
    ed.addEventListener("click", function () {
      closeMask("cfo07-modal-export");
      flash("Xuất Excel minh họa");
    });
  }

  var FIN = "FIN014";
  var root = document.querySelector('[data-fin="' + FIN + '"]');
  var FIXTURE = {
    asOf: "2026-Q2",
    metrics: ["Tỷ suất sinh lời trên vốn chủ (ROE)", "ROIC", "Spread", "Biên", "Đòn bẩy", "Số ngày thu tiền bình quân (DSO)", "CR", "Altman"],
    companyPct: [82, 78, 92, 72, 38, 40, 70, 67],
    medianPct: [50, 50, 50, 50, 50, 50, 50, 50],
    rank8q: [58, 60, 62, 63, 65, 66, 67, 68]
  };
  function mount(id, option) {
    if (typeof echarts === "undefined") return null;
    var el = document.getElementById(id);
    if (!el) return null;
    var c = echarts.getInstanceByDom(el) || echarts.init(el, null, { renderer: "canvas" });
    c.setOption(option, true);
    return c;
  }
  function paintCharts() {
    mount("ech-chart-10", {
      color: ["#0a5c45", "#94a3b8"],
      animation: false,
      tooltip: { trigger: "item" },
      radar: {
        indicator: FIXTURE.metrics.map(function (m) { return { name: m, max: 100 }; }),
        radius: "62%"
      },
      series: [{
        type: "radar",
        data: [
          { name: "Công ty", value: FIXTURE.companyPct },
          { name: "P50 ngành", value: FIXTURE.medianPct }
        ]
      }]
    });
    mount("ech-chart-11", {
      color: ["#0a5c45"],
      animation: false,
      grid: { left: 40, right: 12, top: 12, bottom: 24 },
      tooltip: { trigger: "axis" },
      xAxis: { type: "category", data: ["24Q3", "24Q4", "25Q1", "25Q2", "25Q3", "25Q4", "26Q1", "26Q2"] },
      yAxis: { type: "value", name: "P" },
      series: [{ name: "Xếp hạng", type: "line", data: FIXTURE.rank8q, smooth: true }]
    });
  }
  function wireCharts() {
    var exportBtn = document.getElementById("cfo07-btn-export");
    if (exportBtn) {
      exportBtn.addEventListener("click", function () {
        paintCharts();
        flash("ngày tham chiếu " + FIXTURE.asOf + " · chart LIVE");
      });
    }
  }
  if (root) {
    paintCharts();
    wireCharts();
    root.__FD_PROOF = { fin: FIN, painted: true, asOf: FIXTURE.asOf };
  }
})();
