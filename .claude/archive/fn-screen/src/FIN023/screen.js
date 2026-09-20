/* MAIN-GOV-01 — INTAKE-LIVE · chốt kỳ · wizard G5 · FIN019 pattern */
(function () {
  "use strict";
  var root = document.getElementById("MAIN-GOV-01");
  if (!root) return;

  var state = {
    asOf: "2026-07-11",
    currentPeriod: "2026-Q2",
    status: "Nháp",
    synced: false,
  };

  var PERIODS = [
    { id: "2026-Q2", bctc: true, arap: true, nh: true, pack: "Đủ", st: "Nháp", note: "Kỳ hiện tại · sẵn sàng" },
    { id: "2026-Q1", bctc: true, arap: true, nh: false, pack: "Warn", st: "Nháp", note: "NH chưa cập nhật" },
    { id: "2025-Q4", bctc: true, arap: true, nh: true, pack: "Đủ", st: "Đã chốt", note: "Đã chốt số-2025Q4-01" },
    { id: "2025-Q3", bctc: true, arap: true, nh: true, pack: "Đủ", st: "Đã chốt", note: "Đã chốt số-2025Q3-01" },
    { id: "2025-Q2", bctc: true, arap: false, nh: true, pack: "Thiếu", st: "Bỏ qua", note: "Thiếu công nợ phải thu (AR) · DATA-01" },
    { id: "2025-Q1", bctc: true, arap: true, nh: true, pack: "Đủ", st: "Đã chốt", note: "Đã chốt số-2025Q1-01" },
    { id: "2024-Q4", bctc: true, arap: true, nh: true, pack: "Đủ", st: "Đã chốt", note: "Đã chốt số-2024Q4-01" },
    { id: "2024-Q3", bctc: true, arap: true, nh: true, pack: "Đủ", st: "Đã chốt", note: "Đã chốt số-2024Q3-01" },
  ];

  var QUEUE = [
    { id: "q1", kind: "NH cũ", obj: "2026-Q1 · NH", detail: "Số ngân hàng chưa cập nhật — chấp nhận số cũ?", d: "30/06", open: true },
    { id: "q2", kind: "Thiếu nguồn", obj: "2025-Q2 · công nợ phải thu (AR)", detail: "Công nợ phải thu/phải trả (AR/AP) chưa nạp — bỏ qua hoặc nạp DATA-01", d: "15/07", open: true },
    { id: "q3", kind: "Checklist", obj: "Chi phí vốn bình quân (WACC) SET-CFO-01", detail: "Tham số 11,15% chưa sync ngày mới", d: "11/07", open: true },
  ];

  function sealedCount() {
    return PERIODS.filter(function (p) { return p.st === "Đã chốt"; }).length;
  }
  function readyCount() {
    return PERIODS.filter(function (p) { return p.pack === "Đủ" && p.st !== "Bỏ qua"; }).length;
  }
  function warnCount() {
    return PERIODS.filter(function (p) { return p.pack === "Warn"; }).length;
  }
  function openQueue() {
    return QUEUE.filter(function (q) { return q.open; }).length;
  }
  function gateOk() {
    return openQueue() === 0;
  }
  function periodById(id) {
    for (var i = 0; i < PERIODS.length; i++) {
      if (PERIODS[i].id === id) return PERIODS[i];
    }
    return null;
  }

  function flash(msg) {
    var el = document.getElementById("gov01-sync-status");
    if (!el) return;
    el.textContent = msg;
    el.style.display = "inline-block";
    clearTimeout(flash._t);
    flash._t = setTimeout(function () { el.style.display = "none"; }, 3200);
  }

  function statusBadge(st) {
    if (st === "Đã chốt") return '<span class="badge badge-cert">' + st + "</span>";
    if (st === "Nháp") return '<span class="badge badge-muted">' + st + "</span>";
    if (st === "Bỏ qua") return '<span class="badge badge-danger">' + st + "</span>";
    return '<span class="badge badge-warn">' + st + "</span>";
  }
  function packBadge(pack) {
    if (pack === "Đủ") return '<span class="badge badge-cert">Đủ</span>';
    if (pack === "Warn") return '<span class="badge badge-warn">Warn</span>';
    return '<span class="badge badge-danger">Thiếu</span>';
  }
  function tick(ok, warn) {
    if (ok) return '<span class="status-dot ok"></span>✓';
    if (warn) return '<span class="status-dot warn"></span>⚠';
    return '<span class="status-dot warn"></span>✗';
  }

  function paintPeriodTable() {
    var tb = document.getElementById("gov01-period-body");
    if (!tb) return;
    tb.innerHTML = PERIODS.map(function (p) {
      var cur = p.id === state.currentPeriod ? ' class="is-current-row"' : "";
      return (
        "<tr" + cur + "><td><strong>" + p.id + "</strong></td><td>" + tick(p.bctc) +
        "</td><td>" + tick(p.arap) + "</td><td>" + tick(p.nh, !p.nh && p.pack === "Warn") +
        "</td><td>" + packBadge(p.pack) + "</td><td>" + statusBadge(p.st) +
        "</td><td>" + p.note + "</td></tr>"
      );
    }).join("");
  }

  function paintChart() {
    var el = document.getElementById("ech-gov01-sealed");
    if (!el || typeof echarts === "undefined") return;
    var labels = PERIODS.map(function (p) { return p.id; }).reverse();
    var sealed = PERIODS.map(function (p) { return p.st === "Đã chốt" ? 1 : 0; }).reverse();
    var draft = PERIODS.map(function (p) { return p.st === "Nháp" ? 1 : 0; }).reverse();
    var c = echarts.getInstanceByDom(el) || echarts.init(el);
    c.setOption({
      color: ["#0a5c45", "#9a3b06"],
      animation: false,
      tooltip: { trigger: "axis" },
      legend: { data: ["Đã chốt", "Nháp"], bottom: 0, textStyle: { fontSize: 10 } },
      grid: { left: 48, right: 12, top: 12, bottom: 32 },
      xAxis: { type: "category", data: labels, axisLabel: { fontSize: 9, rotate: 30 } },
      yAxis: { type: "value", max: 1, show: false },
      series: [
        { name: "Đã chốt", type: "bar", stack: "s", data: sealed, barMaxWidth: 18 },
        { name: "Nháp", type: "bar", stack: "s", data: draft, barMaxWidth: 18 },
      ],
    });
  }

  function paintKpis() {
    var sc = sealedCount();
    var set = function (id, html) {
      var n = document.getElementById(id);
      if (n) n.innerHTML = html;
    };
    set("gov01-kpi-sealed", sc + "/" + PERIODS.length);
    set("gov01-kpi-ready", String(readyCount()));
    set("gov01-kpi-warn", String(warnCount()));
    set("gov01-kpi-queue", String(openQueue()));
    set("gov01-kpi-ngay-tham-chieu", state.asOf);
    set(
      "gov01-kpi-gate",
      gateOk()
        ? '<span class="badge badge-ok">Mở</span>'
        : '<span class="badge badge-warn">Chặn</span>'
    );
    var chip = document.getElementById("gov01-state-chip");
    if (chip) chip.textContent = "Trạng thái: " + state.status;
    var qc = document.getElementById("gov01-queue-count");
    if (qc) qc.textContent = String(openQueue());
    var cur = periodById(state.currentPeriod);
    var feed = document.getElementById("gov01-feed-preview");
    if (feed) {
      feed.innerHTML =
        "<strong>Nuôi quyết định:</strong> " + sc + " kỳ đã chốt · " +
        (cur ? cur.id + " = " + cur.st : "") + " · ngày dữ liệu " + state.asOf +
        ' — <a href="#HOME-00">Tình hình DN</a> · <a href="#MAIN-CFO-02">Dupont &amp; Z</a>.';
    }
  }

  function paintQueue() {
    var tb = document.getElementById("gov01-queue-body");
    if (!tb) return;
    var rows = QUEUE.filter(function (q) { return q.open; });
    if (!rows.length) {
      tb.innerHTML = '<tr><td colspan="6"><span class="badge badge-ok">Không còn việc mở</span></td></tr>';
      return;
    }
    tb.innerHTML = rows.map(function (q) {
      return (
        "<tr><td>" + q.kind + "</td><td><strong>" + q.obj + "</strong></td><td>" + q.detail +
        "</td><td>" + q.d + '</td><td><span class="badge badge-warn">Mở</span></td><td>' +
        '<button type="button" class="btn gov01-resolve" data-qid="' + q.id + '">Xử lý</button></td></tr>'
      );
    }).join("");
    tb.querySelectorAll(".gov01-resolve").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var id = btn.getAttribute("data-qid");
        QUEUE.forEach(function (q) {
          if (q.id === id) q.open = false;
        });
        if (id === "q1") {
          var p = periodById("2026-Q1");
          if (p) { p.nh = true; p.pack = "Đủ"; p.note = "Đã chấp nhận số cũ"; }
        }
        if (id === "q2") {
          var p2 = periodById("2025-Q2");
          if (p2) p2.note = "Bỏ qua có lý do · AR thiếu";
        }
        if (id === "q3") state.synced = true;
        renderAll();
        flash("Đã xử lý · còn " + openQueue() + " việc");
      });
    });
  }

  function syncSingleChotUI(sealed) {
    var stNhap = document.getElementById("gov01-st-nhap");
    var stDaChot = document.getElementById("gov01-st-dachot");
    var stMoLai = document.getElementById("gov01-st-molai");
    var btnChot = document.getElementById("gov01-btn-chot");
    var btnMoLai = document.getElementById("gov01-btn-molai");
    var btnMoLaiTop = document.getElementById("gov01-btn-molai-top");
    var btnChotTop = document.getElementById("gov01-btn-chot-top");
    if (sealed) {
      if (stDaChot) { stDaChot.disabled = false; stDaChot.checked = true; }
      if (stNhap) { stNhap.disabled = true; stNhap.checked = false; }
      if (btnChot) { btnChot.disabled = true; btnChot.textContent = "Đã chốt ✓"; }
      if (btnMoLai) btnMoLai.disabled = false;
      if (btnMoLaiTop) btnMoLaiTop.disabled = false;
      if (btnChotTop) { btnChotTop.disabled = true; btnChotTop.textContent = "Đã chốt ✓"; }
    } else {
      if (stNhap) { stNhap.disabled = false; stNhap.checked = true; }
      if (stDaChot) { stDaChot.disabled = true; stDaChot.checked = false; }
      if (btnChot) { btnChot.disabled = !gateOk(); btnChot.textContent = "Chốt số kỳ"; }
      if (btnMoLai) btnMoLai.disabled = true;
      if (btnMoLaiTop) btnMoLaiTop.disabled = true;
      if (btnChotTop) { btnChotTop.disabled = !gateOk(); btnChotTop.textContent = "Chốt kỳ"; }
    }
  }

  function doChotSingle() {
    if (!gateOk()) {
      flash("Chặn: còn " + openQueue() + " việc mở trong hàng đợi");
      return;
    }
    var p = periodById(state.currentPeriod);
    if (!p || p.st === "Bỏ qua") {
      flash("Không thể chốt kỳ này");
      return;
    }
    p.st = "Đã chốt";
    p.note = "Đã chốt số-" + p.id.replace("-", "") + "-01";
    state.status = "Đã chốt " + p.id;
    var auditLine = document.getElementById("gov01-audit-line");
    if (auditLine) {
      auditLine.innerHTML = "<strong>Audit:</strong> Đã chốt lúc " + new Date().toLocaleString("vi-VN") +
        " · Nguồn " + state.asOf + " · BCTC <code>a3f8…</code> · <em>nguyenvan.a@demo.vn</em> · <span class=\"badge badge-cert\">Minh họa</span>";
    }
    syncSingleChotUI(true);
    renderAll();
    flash("Đã chốt " + p.id + " · KPI đóng băng · ≠ nháp nuôi");
  }

  function renderAll() {
    paintKpis();
    paintPeriodTable();
    paintQueue();
    paintChart();
    syncSingleChotUI(periodById(state.currentPeriod) && periodById(state.currentPeriod).st === "Đã chốt");
    updateBulkPreview();
  }

  function updateBulkPreview() {
    var n = 0;
    var du = 0;
    var warn = 0;
    document.querySelectorAll("#gov01-bulk-matrix tr").forEach(function (row) {
      var chk = row.querySelector(".gov01-bulk-chk");
      if (chk && chk.checked && !chk.disabled) {
        n++;
        var pack = row.getAttribute("data-pack");
        if (pack === "Warn") warn++;
        else if (pack === "Đủ") du++;
      }
    });
    var cnt = document.getElementById("gov01-bulk-count");
    var sum = document.getElementById("gov01-bulk-summary");
    if (cnt) cnt.textContent = String(n);
    if (sum) sum.textContent = du + " Đủ + " + warn + " Warn";
  }

  /* Tabs */
  var tabs = root.querySelectorAll(".tab");
  var single = document.getElementById("panel-single");
  var bulk = document.getElementById("panel-bulk");
  tabs.forEach(function (t) {
    t.addEventListener("click", function () {
      tabs.forEach(function (x) { x.classList.remove("on"); });
      t.classList.add("on");
      var id = t.getAttribute("data-tab");
      if (single) single.classList.toggle("show", id === "single");
      if (bulk) bulk.classList.toggle("show", id === "bulk");
    });
  });

  /* Wizard */
  var step = 1;
  function showStep(n) {
    step = n;
    [1, 2, 3].forEach(function (i) {
      var pane = document.getElementById("wiz-" + i);
      if (pane) pane.style.display = i === n ? "block" : "none";
    });
    document.querySelectorAll("#wiz-steps span").forEach(function (s) {
      var sn = Number(s.getAttribute("data-step-label"));
      s.classList.remove("on", "done");
      if (sn === n) s.classList.add("on");
      else if (sn < n) s.classList.add("done");
    });
  }
  document.querySelectorAll("[data-wiz]").forEach(function (b) {
    b.addEventListener("click", function () {
      var dir = b.getAttribute("data-wiz");
      if (dir === "next" && step < 3) showStep(step + 1);
      if (dir === "prev" && step > 1) showStep(step - 1);
    });
  });

  document.querySelectorAll(".gov01-bulk-chk").forEach(function (chk) {
    chk.addEventListener("change", updateBulkPreview);
  });

  var run = document.getElementById("btn-bulk-run");
  if (run) {
    run.addEventListener("click", function () {
      if (!gateOk()) {
        flash("Chặn wizard: xử lý hàng đợi trước");
        return;
      }
      var sealedNow = [];
      var skipped = [];
      document.querySelectorAll("#gov01-bulk-matrix tr").forEach(function (row) {
        var pid = row.getAttribute("data-period");
        var chk = row.querySelector(".gov01-bulk-chk");
        var p = periodById(pid);
        if (!p) return;
        if (chk && chk.checked && !chk.disabled) {
          p.st = "Đã chốt";
          p.note = "Đã chốt số-" + pid.replace("-", "") + "-bulk";
          sealedNow.push(pid);
          row.children[6].innerHTML = '<span class="badge badge-cert">Đã chốt</span>';
        } else if (p.pack === "Thiếu") {
          skipped.push(pid);
        }
      });
      var r = document.getElementById("bulk-result");
      var line = document.getElementById("gov01-bulk-result-line");
      var list = document.getElementById("gov01-bulk-result-list");
      if (r) r.style.display = "block";
      if (line) {
        line.innerHTML = "<strong>Kết quả:</strong> " + sealedNow.length + " kỳ đã chốt · " +
          skipped.length + " bỏ qua · 0 lỗi";
      }
      if (list) {
        list.innerHTML = sealedNow.map(function (id) {
          return "<li>" + id + " → <span class=\"badge badge-cert\">Đã chốt</span></li>";
        }).join("") +
          skipped.map(function (id) {
            return "<li>" + id + " → skipped (Thiếu AR)</li>";
          }).join("");
      }
      state.status = "Bulk " + sealedNow.length + " kỳ";
      renderAll();
      flash("Wizard: " + sealedNow.length + " kỳ → Đã chốt · biểu đồ cập nhật");
    });
  }

  /* Single chốt / mở lại */
  ["gov01-btn-chot", "gov01-btn-chot-top"].forEach(function (id) {
    var btn = document.getElementById(id);
    if (btn) btn.addEventListener("click", doChotSingle);
  });

  function doMoLai() {
    var reason = window.prompt("Lý do mở lại kỳ (bắt buộc):", "");
    if (!reason) return;
    var p = periodById(state.currentPeriod);
    if (p) {
      p.st = "Nháp";
      p.note = "Mở lại: " + reason.slice(0, 40);
    }
    state.status = "Mở lại " + state.currentPeriod;
    var stMoLai = document.getElementById("gov01-st-molai");
    if (stMoLai) { stMoLai.disabled = false; stMoLai.checked = true; }
    var auditLine = document.getElementById("gov01-audit-line");
    if (auditLine) {
      auditLine.innerHTML = "<strong>Audit:</strong> Đã mở lại lúc " + new Date().toLocaleString("vi-VN") +
        ' — lý do: "' + reason.replace(/</g, "&lt;") + '" · <em>nguyenvan.a@demo.vn</em>';
    }
    syncSingleChotUI(false);
    renderAll();
    flash("Đã mở lại " + state.currentPeriod);
  }
  ["gov01-btn-molai", "gov01-btn-molai-top"].forEach(function (id) {
    var btn = document.getElementById(id);
    if (btn) btn.addEventListener("click", doMoLai);
  });

  var btnPdf = document.getElementById("gov01-btn-pdf");
  if (btnPdf) {
    btnPdf.addEventListener("click", function () {
      var orig = btnPdf.textContent;
      btnPdf.textContent = "Đang xuất…";
      btnPdf.disabled = true;
      setTimeout(function () {
        btnPdf.textContent = orig;
        btnPdf.disabled = false;
        flash("Xuất biên bản PDF minh họa · " + sealedCount() + " kỳ đã chốt");
      }, 600);
    });
  }

  var syncBtn = document.getElementById("gov01-btn-sync");
  if (syncBtn) {
    syncBtn.addEventListener("click", function () {
      var inp = document.getElementById("gov01-ngay-tham-chieu-input");
      state.asOf = inp && inp.value ? inp.value : "2026-07-24";
      state.synced = true;
      QUEUE.forEach(function (q) {
        if (q.id === "q3") q.open = false;
      });
      var p = periodById("2026-Q1");
      if (p && p.pack === "Warn") {
        p.nh = true;
        p.note = "Đồng bộ feed NH · ngày tham chiếu " + state.asOf;
      }
      state.status = "Đã đồng bộ";
      renderAll();
      flash("Đồng bộ xong · ngày " + state.asOf + " · hàng đợi ↓");
    });
  }

  var checkBtn = document.getElementById("gov01-btn-check");
  if (checkBtn) {
    checkBtn.addEventListener("click", function () {
      flash(
        gateOk()
          ? "Cổng Mở · checklist PASS · có thể chốt"
          : "Cổng Chặn · còn " + openQueue() + " việc · " + warnCount() + " Warn"
      );
      paintKpis();
    });
  }

  var periodTop = document.getElementById("gov01-period-top");
  if (periodTop) {
    periodTop.addEventListener("change", function () {
      state.currentPeriod = periodTop.value;
      renderAll();
      flash("Kỳ chốt: " + state.currentPeriod);
    });
  }
  var asOfInput = document.getElementById("gov01-ngay-tham-chieu-input");
  if (asOfInput) {
    asOfInput.addEventListener("change", function () {
      state.asOf = asOfInput.value;
      paintKpis();
    });
  }

  function applyPreset(n) {
    var checks = document.querySelectorAll("#gov01-bulk-matrix .gov01-bulk-chk");
    var ids = PERIODS.slice(0, n).map(function (p) { return p.id; });
    checks.forEach(function (chk) {
      var row = chk.closest("tr");
      var pid = row ? row.getAttribute("data-period") : "";
      if (chk.disabled) return;
      chk.checked = ids.indexOf(pid) >= 0;
    });
    if (typeof updateBulkPreview === "function") updateBulkPreview();
    flash("Preset " + n + "Q · đã chọn trên ma trận");
    renderAll();
  }
  var p8 = document.getElementById("gov01-preset-8q");
  if (p8) p8.addEventListener("click", function () { applyPreset(8); });
  var p12 = document.getElementById("gov01-preset-12q");
  if (p12) p12.addEventListener("click", function () { applyPreset(8); flash("12Q demo = 8 kỳ có sẵn"); });
  var p4 = document.getElementById("gov01-preset-4q");
  if (p4) p4.addEventListener("click", function () { applyPreset(4); });
  var psp = document.getElementById("gov01-preset-spine");
  if (psp) psp.addEventListener("click", function () { applyPreset(6); flash("Theo DATA-06 spine · 6 kỳ"); });

  var bulkPdf = document.getElementById("gov01-btn-bulk-pdf");
  if (bulkPdf) bulkPdf.addEventListener("click", function () {
    flash("Đã xuất biên bản dải PDF (minh họa) · " + sealedCount() + " kỳ");
  });
  var bulkRe = document.getElementById("gov01-btn-bulk-reopen");
  if (bulkRe) bulkRe.addEventListener("click", function () {
    PERIODS.forEach(function (p) { if (p.st === "Đã chốt" && p.id.indexOf("2026") === 0) { p.st = "Nháp"; p.note = "Mở lại dải"; } });
    renderAll();
    flash("Đã mở lại dải 2026 · nháp");
  });

  showStep(1);
  renderAll();
})();
