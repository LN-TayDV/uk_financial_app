// --- SET-CFO-03 TCTD CRUD + simulation slider ---
(function () {
  var FIXTURE = {
    asOf: "2026-06-30",
    periodId: "2026-Q2",
    data: {
      capScheduleBaseline: { pctCurrent: 12, pctRelatedParty: 19, sourceClass: "A" },
      effective: { pctCurrent: 12, pctRelatedParty: 19, override: null },
      institutions: [
        { name: "Vietcombank", equityVnd: 142000000000000, capPct: 12, maxLimitVnd: 17040000000000, note: "—" },
        { name: "BIDV", equityVnd: 98500000000000, capPct: 12, maxLimitVnd: 11820000000000, note: "—" },
        { name: "Techcombank", equityVnd: 75200000000000, capPct: 12, maxLimitVnd: 9024000000000, note: "—" },
        { name: "VPBank", equityVnd: 61000000000000, capPct: 12, maxLimitVnd: 7320000000000, note: "—" },
        { name: "MBBank", equityVnd: 58000000000000, capPct: 12, maxLimitVnd: 6960000000000, note: "—" },
        { name: "ACB", equityVnd: 42000000000000, capPct: 12, maxLimitVnd: 5040000000000, note: "—" },
        { name: "TPBank", equityVnd: 31000000000000, capPct: 12, maxLimitVnd: 3720000000000, note: "—" },
        { name: "HDBank", equityVnd: 28000000000000, capPct: 12, maxLimitVnd: 3360000000000, note: "—" },
        { name: "SHB", equityVnd: 25500000000000, capPct: 12, maxLimitVnd: 3060000000000, note: "—" }
      ],
      syncCount: 0
    }
  };

  var rateInput = document.getElementById("setcfo03-rate-current");
  if (!rateInput) return;
  var rateBaseline = document.getElementById("setcfo03-rate-baseline");
  var rateRelated = document.getElementById("setcfo03-rate-related");
  var capDisplay = document.getElementById("setcfo03-cap-display");
  var relatedDisplay = document.getElementById("setcfo03-related-display");
  var statusBadge = document.getElementById("setcfo03-status");
  var feedPreview = document.getElementById("setcfo03-feed-preview");
  var slider = document.getElementById("fac-slider-util");
  var utilVal = document.getElementById("fac-util-val");
  var availSim = document.getElementById("fac-avail-sim");
  var impactExplain = document.getElementById("fac-impact-explain");
  var asOfEl = document.getElementById("setcfo03-ngay-tham-chieu");
  var n1Cap = document.getElementById("setcfo03-n1-cap");

  function fmtVND(n) { return Math.round(n).toLocaleString("vi-VN"); }
  function parseVND(s) { return parseFloat(String(s).replace(/\./g, "").replace(/[^\d]/g, "")) || 0; }
  function currentRate() { return parseFloat(String(rateInput.value).replace(",", ".")) / 100; }

  function flash(msg) {
    if (!statusBadge) return;
    statusBadge.textContent = msg;
    statusBadge.style.display = "inline-block";
    clearTimeout(flash._t);
    flash._t = setTimeout(function () { statusBadge.style.display = "none"; }, 3500);
  }

  function stampMeta() {
    if (asOfEl) asOfEl.textContent = "ngày tham chiếu " + FIXTURE.asOf;
    if (n1Cap) n1Cap.textContent = String(FIXTURE.data.effective.pctCurrent);
    if (rateBaseline) rateBaseline.value = String(FIXTURE.data.capScheduleBaseline.pctCurrent).replace(".", ",");
    if (rateInput) rateInput.value = String(FIXTURE.data.effective.pctCurrent).replace(".", ",");
    if (rateRelated) rateRelated.value = String(FIXTURE.data.effective.pctRelatedParty).replace(".", ",");
    if (capDisplay) capDisplay.textContent = String(FIXTURE.data.effective.pctCurrent).replace(".", ",") + "%";
    if (relatedDisplay) relatedDisplay.textContent = String(FIXTURE.data.effective.pctRelatedParty).replace(".", ",") + "%";
    var chip = document.querySelector("#SET-CFO-03 [data-fd-source-chip]");
    if (chip) chip.textContent = FIXTURE.data.capScheduleBaseline.sourceClass + " · tỷ trọng dư nợ theo TCTD (VB-11)/NHNN schedule";
  }

  function openCapCrud() {
    if (!window.FdCrud) return;
    var capBase = rateBaseline ? rateBaseline.value : "12";
    var capEff = rateInput ? rateInput.value : "12";
    var rel = rateRelated ? rateRelated.value : "19";
    window.FdCrud.open({
      mode: "edit",
      title: "Chỉnh % cap hiệu lực",
      sourceLine: "Nguồn A · VB-11 schedule · ngày " + FIXTURE.asOf,
      fields: [
        { id: "capBase", label: "% hạn mức theo nguồn (A)", type: "text", readonly: true, group: "source", value: capBase, unit: "%" },
        { id: "period", label: "Kỳ áp dụng", type: "select", required: true, group: "period", value: FIXTURE.periodId, options: ["2026-Q1", "2026-Q2"] },
        { id: "capEff", label: "% hạn mức hiệu lực", type: "text", required: true, group: "adjust", value: capEff, unit: "%", baselineId: "capBase" },
        { id: "related", label: "Nhóm KH liên quan (%)", type: "text", required: true, group: "adjust", value: rel, unit: "%" }
      ],
      preview: function (vals) {
        var c = parseFloat(String(vals.capEff).replace(",", ".")) || 12;
        return "Recalc hạn mức <strong>" + c + "%</strong> × vốn tự có · biểu đồ + bảng TCTD cập nhật";
      },
      validate: function (vals) {
        var e = {};
        var c = parseFloat(String(vals.capEff).replace(",", "."));
        if (isNaN(c) || c <= 0) e.capEff = "Nhập % cap hợp lệ.";
        return Object.keys(e).length ? e : null;
      },
      onSave: function (vals) {
        var c = parseFloat(String(vals.capEff).replace(",", "."));
        var r = parseFloat(String(vals.related).replace(",", "."));
        FIXTURE.data.effective.pctCurrent = c;
        FIXTURE.data.effective.pctRelatedParty = r;
        if (rateInput) rateInput.value = String(c).replace(".", ",");
        if (rateRelated) rateRelated.value = String(r).replace(".", ",");
        stampMeta();
        paintInstitutions();
        updateSim();
        flash("✓ Cap hiệu lực " + c + "% · liên quan " + r + "% · bảng + biểu đồ cập nhật");
      }
    });
  }

  function totalMaxLimit() {
    var sum = 0;
    FIXTURE.data.institutions.forEach(function (inst) {
      sum += inst.equityVnd * currentRate();
    });
    return sum;
  }

  function wireEdit(btn) {
    btn.addEventListener("click", function () { openCrudEdit(btn.closest("tr")); });
  }
  function wireDel(btn) {
    btn.addEventListener("click", function () { openCrudDelete(btn.closest("tr")); });
  }

  function paintInstitutions() {
    var tbody = document.getElementById("setcfo03-rows");
    if (!tbody) return;
    var cap = FIXTURE.data.effective.pctCurrent;
    tbody.innerHTML = FIXTURE.data.institutions.map(function (inst) {
      inst.maxLimitVnd = Math.round(inst.equityVnd * (cap / 100));
      return '<tr data-vontuco="' + inst.equityVnd + '" data-name="' + inst.name + '">' +
        "<td>" + inst.name + "</td>" +
        '<td class="num setcfo03-vtc">' + fmtVND(inst.equityVnd) + "</td>" +
        '<td><span class="badge badge-source">A · ' + cap + "%</span></td>" +
        '<td class="num setcfo03-hanmuc">' + fmtVND(inst.maxLimitVnd) + "</td>" +
        "<td>" + (inst.note || "—") + "</td>" +
        '<td><button type="button" class="btn setcfo03-edit">Sửa</button> <button type="button" class="btn setcfo03-del">Xóa</button></td></tr>';
    }).join("");
    tbody.querySelectorAll(".setcfo03-edit").forEach(wireEdit);
    tbody.querySelectorAll(".setcfo03-del").forEach(wireDel);
  }

  function paintChart() {
    var el = document.getElementById("ech-setcfo03-limits");
    if (!el || typeof echarts === "undefined") return;
    var names = FIXTURE.data.institutions.map(function (i) { return i.name.slice(0, 8); });
    var limits = FIXTURE.data.institutions.map(function (i) {
      return i.equityVnd * currentRate() / 1e12;
    });
    var c = echarts.getInstanceByDom(el) || echarts.init(el);
    c.setOption({
      color: ["#0a5c45"],
      animation: false,
      grid: { left: 72, right: 12, top: 8, bottom: 24 },
      tooltip: { trigger: "axis" },
      xAxis: { type: "value", name: "nghìn tỷ" },
      yAxis: { type: "category", data: names, inverse: true, axisLabel: { fontSize: 10 } },
      series: [{ type: "bar", data: limits, barMaxWidth: 14 }]
    });
  }

  function updateFeedPreview() {
    if (!feedPreview) return;
    var util = slider ? parseInt(slider.value, 10) : 40;
    var maxLim = totalMaxLimit();
    var avail = maxLim * (1 - util / 100);
    var sum = feedPreview.querySelector && feedPreview.querySelector(".fd-chi-tiet-sum");
    var html = "<strong>Huy động &amp; hạn mức:</strong> tỷ lệ dùng " + util + "% · hạn mức tối đa " +
      fmtVND(maxLim) + " ₫ · còn ~" + fmtVND(avail) + " ₫ · ngày " + FIXTURE.asOf +
      " · " + FIXTURE.data.institutions.length + " TCTD";
    if (sum) sum.innerHTML = html;
    else feedPreview.innerHTML = html;
  }

  function highlightUtilCol(util) {
    document.querySelectorAll("#setcfo03-rows tr").forEach(function (row) {
      var hmCell = row.querySelector(".setcfo03-hanmuc");
      if (hmCell) hmCell.classList.toggle("col-live", util >= 70);
    });
    if (impactExplain) {
      impactExplain.textContent = util >= 80
        ? "Tỷ lệ sử dụng hạn mức " + util + "% — vùng vàng: kiểm tra Hệ số bao phủ nợ (DSCR) dư địa trước khi xin thêm hạn mức."
        : "Tỷ lệ sử dụng " + util + "% — dư địa huy động còn khả dụng trên sổ TCTD.";
    }
  }

  function updateSim() {
    if (!slider || !availSim) return;
    var util = parseInt(slider.value, 10);
    if (utilVal) utilVal.textContent = util + "%";
    availSim.textContent = fmtVND(totalMaxLimit() * (1 - util / 100)) + " ₫ (bản thử · không kho số đã chốt)";
    highlightUtilCol(util);
    updateFeedPreview();
    paintChart();
  }

  function openCrudEdit(row) {
    if (!window.FdCrud || !row) return;
    var name = row.getAttribute("data-name") || row.children[0].textContent;
    var vtc = row.getAttribute("data-vontuco");
    var capBase = rateBaseline ? rateBaseline.value : "12";
    var capEff = rateInput ? rateInput.value : "12";
    window.FdCrud.open({
      mode: "edit",
      title: "Sửa TCTD — " + name,
      sourceLine: "Nguồn A · tỷ trọng dư nợ theo TCTD (VB-11) · ngày " + FIXTURE.asOf,
      fields: [
        { id: "name", label: "TCTD", type: "text", required: true, readonly: true, group: "source", value: name },
        { id: "capBase", label: "% hạn mức theo nguồn (A)", type: "text", readonly: true, group: "source", value: capBase, unit: "%" },
        { id: "period", label: "Kỳ áp dụng", type: "select", required: true, group: "period", value: FIXTURE.periodId, options: ["2026-Q1", "2026-Q2"] },
        { id: "vtc", label: "Vốn tự có", type: "text", required: true, group: "adjust", value: fmtVND(vtc), note: "Số điều chỉnh sổ TCTD" },
        { id: "capEff", label: "% hạn mức hiệu lực", type: "text", required: true, group: "adjust", value: capEff, unit: "%", baselineId: "capBase" }
      ],
      preview: function (vals) {
        var lim = parseVND(vals.vtc) * (parseFloat(String(vals.capEff).replace(",", ".")) / 100);
        return "Hạn mức tối đa mới <strong>" + fmtVND(lim) + " ₫</strong>";
      },
      validate: function (vals) {
        var e = {};
        if (parseVND(vals.vtc) <= 0) e.vtc = "Vốn tự có phải > 0.";
        return Object.keys(e).length ? e : null;
      },
      onSave: function (vals) {
        var inst = FIXTURE.data.institutions.filter(function (x) { return x.name === name; })[0];
        if (!inst) return;
        inst.equityVnd = parseVND(vals.vtc);
        var c = parseFloat(String(vals.capEff).replace(",", "."));
        if (!isNaN(c)) {
          FIXTURE.data.effective.pctCurrent = c;
          if (rateInput) rateInput.value = String(c).replace(".", ",");
        }
        paintInstitutions();
        updateSim();
        flash("✓ Đã sửa nháp " + name);
      }
    });
  }

  function openCrudDelete(row) {
    if (!window.FdCrud || !row) return;
    var name = row.getAttribute("data-name") || row.children[0].textContent;
    var n = FIXTURE.data.institutions.length;
    window.FdCrud.open({
      mode: "delete",
      title: "Xóa TCTD — " + name,
      deleteInfo: {
        target: name,
        impacts: [
          "Huy động & hạn mức mất dòng " + name + ".",
          "Biểu đồ hạn mức bỏ cột " + name + ".",
          n <= 1 ? "Không thể xóa TCTD cuối cùng trong sổ." : "Sổ còn " + (n - 1) + " TCTD."
        ],
        blocked: n <= 1,
        blockReason: "Phải giữ ít nhất 1 TCTD trong sổ hạn mức."
      },
      onSave: function () {
        FIXTURE.data.institutions = FIXTURE.data.institutions.filter(function (x) { return x.name !== name; });
        paintInstitutions();
        updateSim();
        flash("✓ Đã xóa nháp " + name);
      }
    });
  }

  function doSyncBook() {
    FIXTURE.data.syncCount += 1;
    var day = 24 + ((FIXTURE.data.syncCount - 1) % 6);
    FIXTURE.asOf = "2026-07-" + (day < 10 ? "0" : "") + day;
    FIXTURE.data.institutions.forEach(function (inst, i) {
      inst.equityVnd = Math.round(inst.equityVnd * (1 + 0.002 * ((i % 3) + 1)));
    });
    stampMeta();
    paintInstitutions();
    updateSim();
    flash("✓ Đồng bộ sổ TCTD · ngày " + FIXTURE.asOf + " · " + FIXTURE.data.institutions.length + " TCTD");
  }

  var capEditBtn = document.getElementById("setcfo03-cap-edit");
  if (capEditBtn) capEditBtn.addEventListener("click", openCapCrud);

  var addBtn = document.getElementById("setcfo03-add");
  if (addBtn) addBtn.addEventListener("click", function () {
    if (!window.FdCrud) return;
    var capBase = rateBaseline ? rateBaseline.value : "12";
    window.FdCrud.open({
      mode: "add",
      title: "Thêm TCTD",
      sourceLine: "Nguồn A · VB-11 / vốn tự có NH · ngày " + FIXTURE.asOf,
      fields: [
        { id: "name", label: "Tên TCTD", type: "text", required: true, group: "other", value: "" },
        { id: "capBase", label: "% hạn mức theo nguồn (A)", type: "text", readonly: true, group: "source", value: capBase, unit: "%" },
        { id: "period", label: "Kỳ áp dụng", type: "select", required: true, group: "period", value: "2026-Q2", options: ["2026-Q1", "2026-Q2"] },
        { id: "vtc", label: "Vốn tự có", type: "text", required: true, group: "adjust", value: "50.000.000.000.000" },
        { id: "capEff", label: "% hạn mức hiệu lực", type: "text", required: true, group: "adjust", value: capBase, unit: "%", baselineId: "capBase" }
      ],
      preview: function (vals) {
        var lim = parseVND(vals.vtc) * (parseFloat(String(vals.capEff).replace(",", ".")) / 100);
        return "Thêm cột biểu đồ · hạn mức tối đa <strong>" + fmtVND(lim) + " ₫</strong>";
      },
      validate: function (vals) {
        var e = {};
        if (!vals.name || !String(vals.name).trim()) e.name = "Nhập tên TCTD.";
        var nm = String(vals.name).trim();
        if (FIXTURE.data.institutions.some(function (x) { return x.name === nm; })) e.name = "TCTD đã có trong sổ.";
        if (parseVND(vals.vtc) <= 0) e.vtc = "Vốn tự có phải > 0.";
        return Object.keys(e).length ? e : null;
      },
      onSave: function (vals) {
        var vtc = parseVND(vals.vtc);
        var cap = parseFloat(String(vals.capEff).replace(",", ".")) || 12;
        FIXTURE.data.institutions.push({
          name: vals.name.trim(),
          equityVnd: vtc,
          capPct: cap,
          maxLimitVnd: Math.round(vtc * (cap / 100)),
          note: "Mới thêm"
        });
        paintInstitutions();
        updateSim();
        flash("✓ Đã thêm " + vals.name.trim() + " · nháp · biểu đồ cập nhật");
      }
    });
  });

  var saveBtn = document.getElementById("setcfo03-save");
  if (saveBtn) saveBtn.addEventListener("click", function () {
    updateFeedPreview();
    flash("✓ nháp đã phát hành (minh họa PUT /cfo/facility-book) — Huy động & hạn mức đọc sổ · không Đã chốt số");
  });
  var cancelBtn = document.getElementById("setcfo03-cancel");
  if (cancelBtn) cancelBtn.addEventListener("click", function () {
    if (rateBaseline) rateInput.value = rateBaseline.value;
    FIXTURE.data.effective.pctCurrent = parseFloat(rateBaseline.value.replace(",", ".")) || 12;
    paintInstitutions();
    flash("Đã hủy — khôi phục cap hiệu lực");
    updateSim();
  });

  var syncBtn = document.getElementById("setcfo03-sync");
  if (syncBtn) syncBtn.addEventListener("click", doSyncBook);

  stampMeta();
  paintInstitutions();
  if (slider) {
    slider.addEventListener("input", updateSim);
    updateSim();
  }

  window.__FD_PROOF = window.__FD_PROOF || {};
  window.__FD_PROOF["SET-CFO-03"] = {
    snapshot: function () {
      return {
        rows: FIXTURE.data.institutions.length,
        asOf: FIXTURE.asOf,
        chartLen: FIXTURE.data.institutions.length,
        totalMax: totalMaxLimit(),
        domRows: document.querySelectorAll("#setcfo03-rows tr").length
      };
    },
    sync: doSyncBook,
    add: function (name, vtc) {
      FIXTURE.data.institutions.push({
        name: name,
        equityVnd: vtc || 20000000000000,
        capPct: FIXTURE.data.effective.pctCurrent,
        maxLimitVnd: 0,
        note: "Mới thêm"
      });
      paintInstitutions();
      updateSim();
      return window.__FD_PROOF["SET-CFO-03"].snapshot();
    }
  };
})();

(function () {
  function bindChiTiet() {
    if (!window.FdChiTiet) return;
    var root = document.getElementById("SET-CFO-03");
    if (!root) return;
    window.FdChiTiet.bind(root, {});
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", bindChiTiet);
  else bindChiTiet();
})();
