// --- SET-CF-02 · khuôn Setting 7 khối · FdCrud · FIXTURE sống ---
(function () {
  var root = document.getElementById("SET-CF-02");
  if (!root) return;

  var FIXTURE = {
    asOf: "2026-06-30",
    periodId: "2026-Q2",
    syncCount: 0,
    data: {
      baseline: { value: 2310000000, display: "2,31 tỷ", sourceClass: "D", source: "Miller-Orr (#180–182)" },
      scenarios: [
        { name: "Cơ sở (Base)", giamdt: 0, treuthu: 0, laivay: 0, nguong: 1800000000, isDefault: false },
        { name: "Thận trọng Q3", giamdt: 15, treuthu: 15, laivay: 1.5, nguong: 2000000000, isDefault: true },
        { name: "Xấu (áp lực)", giamdt: 30, treuthu: 30, laivay: 3, nguong: 2500000000, isDefault: false },
        { name: "Tăng trưởng Q3", giamdt: -5, treuthu: 0, laivay: 0.5, nguong: 1700000000, isDefault: false },
        { name: "Stress lãi vay", giamdt: 10, treuthu: 10, laivay: 3, nguong: 2200000000, isDefault: false },
        { name: "Thu chậm 30d", giamdt: 5, treuthu: 30, laivay: 1, nguong: 2100000000, isDefault: false },
        { name: "Kết hợp shock", giamdt: 20, treuthu: 25, laivay: 2.5, nguong: 2400000000, isDefault: false },
        { name: "Phục hồi nhanh", giamdt: -3, treuthu: 5, laivay: 0, nguong: 1900000000, isDefault: false }
      ],
      periodHistory: [
        { periodId: "2024-Q3", defaultName: "Cơ sở (Base)", nguong: 1700000000, giamdt: 0, treuthu: 0, source: "D Baumol", note: "4 kịch bản" },
        { periodId: "2024-Q4", defaultName: "Cơ sở (Base)", nguong: 1750000000, giamdt: 0, treuthu: 0, source: "D Baumol", note: "5 kịch bản" },
        { periodId: "2025-Q1", defaultName: "Thận trọng Q3", nguong: 1800000000, giamdt: 10, treuthu: 10, source: "D Miller-Orr", note: "6 kịch bản" },
        { periodId: "2025-Q2", defaultName: "Thận trọng Q3", nguong: 1850000000, giamdt: 12, treuthu: 12, source: "D Miller-Orr", note: "6 kịch bản" },
        { periodId: "2025-Q3", defaultName: "Thận trọng Q3", nguong: 1800000000, giamdt: 10, treuthu: 10, source: "D Baumol", note: "E Δ" },
        { periodId: "2025-Q4", defaultName: "Thận trọng Q3", nguong: 1800000000, giamdt: 12, treuthu: 10, source: "D Miller-Orr", note: "E Δ" },
        { periodId: "2026-Q1", defaultName: "Thận trọng Q3", nguong: 1900000000, giamdt: 15, treuthu: 12, source: "D Miller-Orr", note: "7 kịch bản" },
        { periodId: "2026-Q2", defaultName: "Thận trọng Q3", nguong: 2000000000, giamdt: 15, treuthu: 15, source: "D Miller-Orr 2,31", note: "ngày tham chiếu 30/06" }
      ]
    }
  };

  var BASELINE_MIN = FIXTURE.data.baseline.value;

  var statusBadge = document.getElementById("setcf02-status");
  var feedPreview = document.getElementById("setcf02-feed-preview");
  var asOfEl = document.getElementById("setcf02-ngay-tham-chieu");
  var n1MinCash = document.getElementById("setcf02-n1-mincash");
  var periodSelect = document.getElementById("setcf02-period");
  var scenarioFilter = document.getElementById("setcf02-scenario-filter");
  var chartHost = document.getElementById("setcf02-chart");

  function fmtNow() {
    var now = new Date();
    return ("0" + now.getDate()).slice(-2) + "/" + ("0" + (now.getMonth() + 1)).slice(-2) + "/" + now.getFullYear() + " " +
      ("0" + now.getHours()).slice(-2) + ":" + ("0" + now.getMinutes()).slice(-2);
  }

  function parseVND(s) {
    return parseFloat(String(s || "0").replace(/\./g, "").replace(/[^\d-]/g, "")) || 0;
  }

  function fmtVndAttr(n) {
    return Math.round(n).toLocaleString("vi-VN");
  }

  function fmtTy(d) {
    var bn = d / 1e9;
    var sign = d >= 0 ? "+" : "−";
    return sign + Math.abs(bn).toFixed(2).replace(".", ",") + " tỷ";
  }

  function fmtTyFromNguong(n) {
    return (n / 1e9).toFixed(2).replace(".", ",") + " tỷ";
  }

  function scenarioByName(name) {
    return FIXTURE.data.scenarios.filter(function (s) { return s.name === name; })[0];
  }

  function defaultScenario() {
    return FIXTURE.data.scenarios.filter(function (s) { return s.isDefault; })[0] ||
      FIXTURE.data.scenarios[0];
  }

  function flash(msg) {
    if (!statusBadge) return;
    statusBadge.textContent = msg;
    statusBadge.style.display = "inline-block";
    clearTimeout(flash._t);
    flash._t = setTimeout(function () { statusBadge.style.display = "none"; }, 3500);
  }

  function stampMeta() {
    if (asOfEl) asOfEl.textContent = FIXTURE.asOf;
    if (n1MinCash) n1MinCash.textContent = FIXTURE.data.baseline.display;
    var chip = root.querySelector("[data-fd-source-chip]");
    if (chip) chip.textContent = FIXTURE.data.baseline.sourceClass + " · Miller-Orr";
    var inp = document.getElementById("setcf02-ngay-tham-chieu-input");
    if (inp) inp.value = FIXTURE.asOf;
  }

  function paintScenarios() {
    var tbody = document.getElementById("setcf02-rows");
    if (!tbody) return;
    tbody.innerHTML = FIXTURE.data.scenarios.map(function (sc) {
      var d = sc.nguong - BASELINE_MIN;
      var deltaCell = d
        ? '<span class="badge badge-warn">E · Δ ' + fmtTy(d) + "</span>"
        : "—";
      return (
        '<tr data-name="' + sc.name + '" data-giamdt="' + sc.giamdt + '" data-treuthu="' + sc.treuthu +
        '" data-laivay="' + String(sc.laivay).replace(".", ",") + '" data-nguong="' + fmtVndAttr(sc.nguong) + '"' +
        (sc.isDefault ? ' class="col-current"' : "") + ">" +
        "<td>" + sc.name + '</td><td class="num">' + sc.giamdt + '%</td><td class="num">' + sc.treuthu +
        ' ngày</td><td class="num">' + String(sc.laivay).replace(".", ",") + '%</td><td class="num">' +
        fmtTyFromNguong(sc.nguong) + '</td><td><span class="badge badge-analysis">D Miller-Orr</span></td><td>' +
        deltaCell + "</td><td>" + (sc.isDefault ? '<span class="badge badge-ok">Mặc định</span>' : "") +
        '</td><td><button type="button" class="btn setcf02-edit" data-name="' + sc.name +
        '">Sửa</button> <button type="button" class="btn setcf02-delete" data-name="' + sc.name +
        '">Xóa</button></td></tr>'
      );
    }).join("");
    tbody.querySelectorAll(".setcf02-edit").forEach(function (btn) {
      btn.addEventListener("click", function () { openEdit(btn.getAttribute("data-name")); });
    });
    tbody.querySelectorAll(".setcf02-delete").forEach(function (btn) {
      btn.addEventListener("click", function () { openDelete(btn.getAttribute("data-name")); });
    });
    if (scenarioFilter) {
      var cur = scenarioFilter.value || "all";
      scenarioFilter.innerHTML = '<option value="all">Tất cả</option>' +
        FIXTURE.data.scenarios.map(function (sc) {
          return '<option value="' + sc.name + '">' + sc.name + "</option>";
        }).join("");
      scenarioFilter.value = cur;
    }
    var empty = document.getElementById("setcf02-empty");
    if (empty) empty.style.display = FIXTURE.data.scenarios.length ? "none" : "block";
  }

  function applyScenarioFilter(val) {
    document.querySelectorAll("#setcf02-rows tr").forEach(function (row) {
      var name = row.getAttribute("data-name");
      row.style.display = val === "all" || name === val ? "" : "none";
    });
    paintChart();
  }

  function paintChart() {
    if (!chartHost || typeof echarts === "undefined") return;
    var names = [];
    var values = [];
    document.querySelectorAll("#setcf02-rows tr").forEach(function (row) {
      if (row.style.display === "none") return;
      names.push((row.getAttribute("data-name") || "").replace(" (Base)", ""));
      values.push(parseVND(row.getAttribute("data-nguong")) / 1e9);
    });
    var c = echarts.getInstanceByDom(chartHost) || echarts.init(chartHost);
    c.setOption({
      color: ["#0a5c45"],
      animation: false,
      grid: { left: 48, right: 12, top: 20, bottom: 28 },
      tooltip: { trigger: "axis", formatter: function (p) { return p[0].name + ": " + p[0].value.toFixed(2) + " tỷ"; } },
      xAxis: { type: "category", data: names, axisLabel: { fontSize: 9 } },
      yAxis: { type: "value", name: "tỷ ₫", min: 1.5 },
      series: [{
        type: "bar",
        data: values,
        barMaxWidth: 14,
        markLine: {
          silent: true,
          data: [{ yAxis: BASELINE_MIN / 1e9, lineStyle: { color: "#c45a11", type: "dashed" }, label: { formatter: "D 2,31" } }]
        }
      }]
    }, true);
    c.off("click");
    c.on("click", function (params) {
      var visible = [];
      document.querySelectorAll("#setcf02-rows tr").forEach(function (r) {
        if (r.style.display !== "none") visible.push(r);
      });
      if (visible[params.dataIndex]) {
        openEdit(visible[params.dataIndex].getAttribute("data-name"));
      }
    });
  }

  function paintHistory() {
    var tb = document.getElementById("setcf02-n5-rows");
    if (!tb) return;
    var cur = periodSelect ? periodSelect.value : FIXTURE.periodId;
    tb.innerHTML = FIXTURE.data.periodHistory.map(function (ph) {
      var on = ph.periodId === cur;
      return '<tr class="' + (on ? "col-current" : "") + '" data-period="' + ph.periodId + '"><td>' +
        (on ? "<strong>" + ph.periodId + "</strong>" : ph.periodId) +
        "</td><td>" + ph.defaultName + '</td><td class="num">' + fmtTyFromNguong(ph.nguong) +
        '</td><td class="num">' + ph.giamdt + '%</td><td class="num">' + ph.treuthu +
        ' ngày</td><td>' + ph.source + "</td><td>" + ph.note + "</td></tr>";
    }).join("");
  }

  function updateFeed() {
    if (!feedPreview) return;
    var sum = feedPreview.querySelector(".fd-chi-tiet-sum");
    var def = defaultScenario();
    var d = def ? def.nguong - BASELINE_MIN : 0;
    var deltaStr = d ? " · CFO Δ " + fmtTy(d) + " vs Miller-Orr" : " · khớp Miller-Orr";
    var html = "Dự báo 13 tuần: " + (def ? def.name : "—") + " · ngưỡng " +
      (def ? fmtTyFromNguong(def.nguong) : "—") + deltaStr + " · ngày " + FIXTURE.asOf +
      " · <a href=\"#MAIN-CF-02\">mở màn quyết định</a>";
    if (sum) sum.innerHTML = html;
  }

  function paint() {
    stampMeta();
    paintScenarios();
    applyScenarioFilter(scenarioFilter ? scenarioFilter.value : "all");
    paintHistory();
    updateFeed();
  }

  function periodOptions() {
    return FIXTURE.data.periodHistory.map(function (p) { return p.periodId; });
  }

  function openAdd() {
    if (!window.FdCrud) return;
    window.FdCrud.open({
      mode: "add",
      title: "Thêm kịch bản dự báo",
      sourceLine: "Nguồn D · Miller-Orr · ngày " + FIXTURE.asOf,
      fields: [
        { id: "name", label: "Tên kịch bản", type: "text", required: true, group: "other", value: "" },
        { id: "base", label: "Ngưỡng theo nguồn (D)", type: "text", readonly: true, group: "source", value: FIXTURE.data.baseline.display },
        { id: "giamdt", label: "Giảm doanh thu", type: "text", required: true, group: "adjust", value: "0", unit: "%" },
        { id: "treuthu", label: "Trễ thu thêm", type: "text", required: true, group: "adjust", value: "0", unit: "ngày" },
        { id: "laivay", label: "Biến động lãi vay", type: "text", required: true, group: "adjust", value: "0", unit: "%" },
        { id: "nguong", label: "Ngưỡng TM hiệu lực", type: "text", required: true, group: "adjust", value: fmtVndAttr(BASELINE_MIN), baselineId: "base" },
        { id: "period", label: "Kỳ hiệu lực", type: "select", required: true, group: "period", value: FIXTURE.periodId, options: periodOptions() },
        { id: "isDefault", label: "Mặc định", type: "checkbox", group: "other", value: false }
      ],
      preview: function (vals) {
        return "Thêm kịch bản <strong>" + (vals.name || "—") + "</strong> · biểu đồ thêm cột · Dự báo 13 tuần đọc nháp";
      },
      validate: function (vals) {
        var e = {};
        if (!vals.name || !String(vals.name).trim()) e.name = "Nhập tên kịch bản.";
        if (scenarioByName(String(vals.name || "").trim())) e.name = "Tên kịch bản đã có.";
        return Object.keys(e).length ? e : null;
      },
      onSave: function (vals) {
        var isDef = !!vals.isDefault;
        if (isDef) FIXTURE.data.scenarios.forEach(function (s) { s.isDefault = false; });
        FIXTURE.data.scenarios.push({
          name: String(vals.name).trim(),
          giamdt: parseFloat(String(vals.giamdt).replace(",", ".")) || 0,
          treuthu: parseInt(vals.treuthu, 10) || 0,
          laivay: parseFloat(String(vals.laivay).replace(",", ".")) || 0,
          nguong: parseVND(vals.nguong),
          isDefault: isDef
        });
        paint();
        flash("✓ Đã thêm nháp " + vals.name);
      }
    });
  }

  function openEdit(name) {
    if (!window.FdCrud) return;
    var sc = scenarioByName(name);
    if (!sc) return;
    window.FdCrud.open({
      mode: "edit",
      title: "Sửa kịch bản — " + name,
      sourceLine: "Nguồn D · ngày " + FIXTURE.asOf,
      fields: [
        { id: "nameBase", label: "Tên theo nguồn", type: "text", readonly: true, group: "source", value: sc.name },
        { id: "name", label: "Tên hiệu lực", type: "text", required: true, group: "adjust", value: sc.name, baselineId: "nameBase" },
        { id: "base", label: "Ngưỡng Miller-Orr (D)", type: "text", readonly: true, group: "source", value: FIXTURE.data.baseline.display },
        { id: "giamdt", label: "Giảm doanh thu", type: "text", required: true, group: "adjust", value: String(sc.giamdt), unit: "%" },
        { id: "treuthu", label: "Trễ thu thêm", type: "text", required: true, group: "adjust", value: String(sc.treuthu), unit: "ngày" },
        { id: "laivay", label: "Biến động lãi vay", type: "text", required: true, group: "adjust", value: String(sc.laivay).replace(".", ","), unit: "%" },
        { id: "nguong", label: "Ngưỡng TM hiệu lực", type: "text", required: true, group: "adjust", value: fmtVndAttr(sc.nguong), baselineId: "base" },
        { id: "period", label: "Kỳ", type: "select", required: true, group: "period", value: FIXTURE.periodId, options: periodOptions() },
        { id: "isDefault", label: "Mặc định", type: "checkbox", group: "other", value: sc.isDefault }
      ],
      preview: function (vals) {
        var d = parseVND(vals.nguong) - BASELINE_MIN;
        return "Cập nhật ngưỡng <strong>" + fmtTyFromNguong(parseVND(vals.nguong)) + "</strong>" +
          (d ? " · CFO Δ " + fmtTy(d) : "") + " · biểu đồ cột " + name;
      },
      validate: function (vals) {
        var e = {};
        if (!vals.name) e.name = "Tên bắt buộc.";
        return Object.keys(e).length ? e : null;
      },
      onSave: function (vals) {
        var newName = String(vals.name).trim();
        if (newName !== sc.name && scenarioByName(newName)) {
          flash("Tên đã tồn tại");
          return;
        }
        sc.name = newName;
        sc.giamdt = parseFloat(String(vals.giamdt).replace(",", ".")) || 0;
        sc.treuthu = parseInt(vals.treuthu, 10) || 0;
        sc.laivay = parseFloat(String(vals.laivay).replace(",", ".")) || 0;
        sc.nguong = parseVND(vals.nguong);
        if (vals.isDefault) {
          FIXTURE.data.scenarios.forEach(function (s) { s.isDefault = false; });
          sc.isDefault = true;
        } else if (sc.isDefault && !vals.isDefault) {
          sc.isDefault = false;
          if (!FIXTURE.data.scenarios.some(function (s) { return s.isDefault; })) {
            FIXTURE.data.scenarios[0].isDefault = true;
          }
        }
        paint();
        flash("✓ Đã sửa nháp " + newName);
      }
    });
  }

  function openDelete(name) {
    if (!window.FdCrud) return;
    var sc = scenarioByName(name);
    if (!sc) return;
    var n = FIXTURE.data.scenarios.length;
    window.FdCrud.open({
      mode: "delete",
      title: "Xóa kịch bản — " + name,
      deleteInfo: {
        target: name + " · ngưỡng " + fmtTyFromNguong(sc.nguong),
        impacts: [
          "Dự báo 13 tuần mất kịch bản " + name + (sc.isDefault ? " (đang mặc định)." : "."),
          "Biểu đồ bỏ cột " + name + ".",
          n <= 1 ? "Không thể xóa kịch bản cuối." : "Còn " + (n - 1) + " kịch bản."
        ],
        blocked: n <= 1,
        blockReason: "Phải giữ ít nhất 1 kịch bản."
      },
      onSave: function () {
        var wasDefault = sc.isDefault;
        FIXTURE.data.scenarios = FIXTURE.data.scenarios.filter(function (s) { return s.name !== name; });
        if (wasDefault && FIXTURE.data.scenarios.length) FIXTURE.data.scenarios[0].isDefault = true;
        paint();
        flash("✓ Đã xóa nháp " + name);
      }
    });
  }

  function doSync() {
    FIXTURE.syncCount += 1;
    var inp = document.getElementById("setcf02-ngay-tham-chieu-input");
    if (inp && inp.value) FIXTURE.asOf = inp.value;
    else {
      var day = 24 + ((FIXTURE.syncCount - 1) % 6);
      FIXTURE.asOf = "2026-07-" + (day < 10 ? "0" : "") + day;
    }
    FIXTURE.data.baseline.value = Math.round(FIXTURE.data.baseline.value * (1 + 0.004 * FIXTURE.syncCount));
    FIXTURE.data.baseline.display = (FIXTURE.data.baseline.value / 1e9).toFixed(2).replace(".", ",") + " tỷ";
    BASELINE_MIN = FIXTURE.data.baseline.value;
    FIXTURE.data.scenarios.forEach(function (sc, i) {
      sc.nguong = Math.round(sc.nguong * (1 + 0.008 * ((i + FIXTURE.syncCount) % 4)));
    });
    var hist = FIXTURE.data.periodHistory[FIXTURE.data.periodHistory.length - 1];
    if (hist) {
      hist.nguong = defaultScenario() ? defaultScenario().nguong : hist.nguong;
      hist.note = "đồng bộ · ngày " + FIXTURE.asOf;
    }
    paint();
    flash("✓ Đồng bộ Miller-Orr · ngày " + FIXTURE.asOf + " · " + FIXTURE.data.scenarios.length + " kịch bản");
  }

  ["setcf02-btn-add", "setcf02-btn-add-2"].forEach(function (id) {
    var b = document.getElementById(id);
    if (b) b.addEventListener("click", openAdd);
  });
  var syncBtn = document.getElementById("setcf02-btn-sync");
  if (syncBtn) syncBtn.addEventListener("click", doSync);
  var checkBtn = document.getElementById("setcf02-btn-check");
  if (checkBtn) checkBtn.addEventListener("click", function () {
    var overrides = FIXTURE.data.scenarios.filter(function (s) { return s.nguong !== BASELINE_MIN; }).length;
    flash("Delta: " + overrides + " kịch bản có CFO Δ · nguồn " + FIXTURE.data.baseline.display);
  });
  var testBtn = document.getElementById("setcf02-btn-test");
  if (testBtn) testBtn.addEventListener("click", function () {
    flash("✓ Kiểm tra · mặc định " + (defaultScenario() ? defaultScenario().name : "—") + " · " + fmtNow());
  });
  var saveBtn = document.getElementById("setcf02-btn-save");
  if (saveBtn) saveBtn.addEventListener("click", function () {
    flash("✓ nháp đã phát hành — Dự báo 13 tuần đọc " + (defaultScenario() ? defaultScenario().name : "—"));
  });
  if (scenarioFilter) {
    scenarioFilter.addEventListener("change", function () {
      applyScenarioFilter(scenarioFilter.value);
      flash(scenarioFilter.value === "all" ? "Hiện tất cả kịch bản" : "Lọc: " + scenarioFilter.value);
    });
  }
  if (periodSelect) periodSelect.addEventListener("change", function () {
    FIXTURE.periodId = periodSelect.value;
    paintHistory();
    flash("Kỳ hiệu lực → " + periodSelect.value);
  });

  paint();

  window.__FD_PROOF = window.__FD_PROOF || {};
  window.__FD_PROOF["SET-CF-02"] = {
    snapshot: function () {
      var def = defaultScenario();
      return {
        rows: FIXTURE.data.scenarios.length,
        asOf: FIXTURE.asOf,
        chartLen: FIXTURE.data.scenarios.length,
        baseline: FIXTURE.data.baseline.value,
        defaultName: def ? def.name : null,
        defaultNguong: def ? def.nguong : null
      };
    },
    sync: doSync,
    add: function (name) {
      if (scenarioByName(name)) return window.__FD_PROOF["SET-CF-02"].snapshot();
      FIXTURE.data.scenarios.push({
        name: name,
        giamdt: 0,
        treuthu: 0,
        laivay: 0,
        nguong: BASELINE_MIN,
        isDefault: false
      });
      paint();
      return window.__FD_PROOF["SET-CF-02"].snapshot();
    }
  };

  if (window.FdChiTiet) window.FdChiTiet.bind(root, {});
  else document.addEventListener("DOMContentLoaded", function () {
    if (window.FdChiTiet) window.FdChiTiet.bind(root, {});
  });
})();
