// --- SET-CF-01 · khuôn Setting 7 khối · FdCrud · FIXTURE sống ---
(function () {
  var root = document.getElementById("SET-CF-01");
  if (!root) return;

  var FIXTURE = {
    asOf: "2026-07-15",
    periodId: "2026-Q2",
    syncCount: 0,
    data: {
      sourceClass: "B",
      source: "Core banking / Open Banking feed",
      bankLinks: [
        { linkId: "VCB", bankCode: "VCB", accountNo: "0123456789", ownerName: "CÔNG TY TNHH DEMO ABC", glAcct: "1121", glLabel: "Tiền gửi NH", status: "active", lastSyncDisplay: "15/07/2026 08:30", bal: 82.5, ok: true },
        { linkId: "TCB", bankCode: "TCB", accountNo: "9876543210", ownerName: "CÔNG TY TNHH DEMO ABC", glAcct: "1121", glLabel: "Tiền gửi NH", status: "active", lastSyncDisplay: "15/07/2026 08:28", bal: 45.2, ok: true },
        { linkId: "BIDV", bankCode: "BIDV", accountNo: "1122334455", ownerName: "CÔNG TY TNHH DEMO ABC", glAcct: "1121", glLabel: "Tiền gửi NH", status: "active", lastSyncDisplay: "09/07/2026 17:00", bal: 18.5, ok: false },
        { linkId: "ACB", bankCode: "ACB", accountNo: "5566778899", ownerName: "CÔNG TY TNHH DEMO ABC", glAcct: "1121", glLabel: "Tiền gửi NH", status: "active", lastSyncDisplay: "15/07/2026 08:25", bal: 12.4, ok: true },
        { linkId: "MB", bankCode: "MB", accountNo: "3344556677", ownerName: "CÔNG TY TNHH DEMO ABC", glAcct: "1122", glLabel: "Tiền gửi NH khác", status: "active", lastSyncDisplay: "14/07/2026 16:10", bal: 9.8, ok: true },
        { linkId: "VPB", bankCode: "VPB", accountNo: "7788990011", ownerName: "CÔNG TY TNHH DEMO ABC", glAcct: "1121", glLabel: "Tiền gửi NH", status: "active", lastSyncDisplay: "15/07/2026 08:20", bal: 6.2, ok: true },
        { linkId: "CTG", bankCode: "CTG", accountNo: "2233445566", ownerName: "CÔNG TY TNHH DEMO ABC", glAcct: "1121", glLabel: "Tiền gửi NH", status: "paused", lastSyncDisplay: "08/07/2026 09:00", bal: 4.1, ok: false },
        { linkId: "SHB", bankCode: "SHB", accountNo: "9900112233", ownerName: "CÔNG TY TNHH DEMO ABC", glAcct: "1121", glLabel: "Tiền gửi NH", status: "active", lastSyncDisplay: "15/07/2026 08:15", bal: 3.35, ok: true },
        { linkId: "CASH", bankCode: "CASH", accountNo: "—", ownerName: "Quỹ tiền mặt", glAcct: "1111", glLabel: "Tiền mặt", status: "active", lastSyncDisplay: "15/07/2026 08:00", bal: 8.0, ok: true }
      ],
      periodHistory: [
        { periodId: "2024-Q3", linkCount: 4, syncOk: true, gl: "1121", note: "4 TK" },
        { periodId: "2024-Q4", linkCount: 5, syncOk: true, gl: "1121", note: "5 TK" },
        { periodId: "2025-Q1", linkCount: 5, syncOk: true, gl: "1121", note: "5 TK" },
        { periodId: "2025-Q2", linkCount: 6, syncOk: true, gl: "1121", note: "6 TK" },
        { periodId: "2025-Q3", linkCount: 6, syncOk: true, gl: "1121", note: "6 TK" },
        { periodId: "2025-Q4", linkCount: 7, syncOk: true, gl: "1121", note: "7 TK" },
        { periodId: "2026-Q1", linkCount: 8, syncOk: true, gl: "1121", note: "8 TK · ánh xạ 1121" },
        { periodId: "2026-Q2", linkCount: 9, syncOk: true, gl: "1121", note: "ngày tham chiếu 15/07" }
      ]
    }
  };

  var QUEUE = [
    { id: "q1", kind: "Chưa cập nhật", obj: "BIDV 1122…", detail: "Ngày dữ liệu 09/07", d: "09/07", open: true },
    { id: "q2", kind: "Chưa cập nhật", obj: "VietinBank", detail: "Feed tạm dừng · CTG", d: "08/07", open: true }
  ];

  var PREVIEW = [
    { n: 1, bank: "HDB", acct: "4455667788", gl: "1121", ok: true },
    { n: 2, bank: "MSB", acct: "1122339900", gl: "1121", ok: true },
    { n: 3, bank: "", acct: "—", gl: "1121", ok: false }
  ];

  var statusBadge = document.getElementById("setcf01-status");
  var feedPreview = document.getElementById("setcf01-feed-preview");
  var asOfEl = document.getElementById("setcf01-ngay-tham-chieu");
  var periodSelect = document.getElementById("setcf01-period");

  function openQueue() { return QUEUE.filter(function (q) { return q.open; }).length; }
  function fmtNow() {
    var now = new Date();
    return ("0" + now.getDate()).slice(-2) + "/" + ("0" + (now.getMonth() + 1)).slice(-2) + "/" + now.getFullYear() + " " +
      ("0" + now.getHours()).slice(-2) + ":" + ("0" + now.getMinutes()).slice(-2);
  }
  function linkByCode(code) {
    return FIXTURE.data.bankLinks.filter(function (l) { return l.bankCode === code; })[0];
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
    var chip = root.querySelector("[data-fd-source-chip]");
    if (chip) chip.textContent = FIXTURE.data.sourceClass + " · Core banking / Feed";
    var qb = document.getElementById("setcf01-queue-count");
    if (qb) qb.textContent = openQueue() + " việc";
    var qbadge = document.getElementById("setcf01-q-badge");
    if (qbadge) qbadge.textContent = String(openQueue());
    var inp = document.getElementById("setcf01-ngay-tham-chieu-input");
    if (inp) inp.value = FIXTURE.asOf;
  }

  function paintBankLinks() {
    var tbody = document.getElementById("setcf01-rows");
    if (!tbody) return;
    tbody.innerHTML = FIXTURE.data.bankLinks.map(function (link) {
      return (
        '<tr data-bank="' + link.bankCode + '"><td>' + link.bankCode + "</td><td>" + link.accountNo +
        "</td><td>" + link.glAcct + '</td><td><span class="badge ' +
        (link.status === "active" ? "badge-ok" : "badge-warn") + '">' +
        (link.status === "active" ? "Hoạt động" : "Tạm dừng") + "</span></td>" +
        '<td class="num">' + link.lastSyncDisplay + "</td><td>" +
        (link.ok ? '<span class="badge badge-ok">Nháp đạt</span>' : '<span class="badge badge-warn">Chưa cập nhật</span>') +
        '</td><td><button type="button" class="btn setcf01-edit" data-bank="' + link.bankCode +
        '">Sửa</button> <button type="button" class="btn setcf01-delete" data-bank="' + link.bankCode +
        '">Xóa</button></td></tr>'
      );
    }).join("");
    tbody.querySelectorAll(".setcf01-edit").forEach(function (btn) {
      btn.addEventListener("click", function () { openEdit(btn.getAttribute("data-bank")); });
    });
    tbody.querySelectorAll(".setcf01-delete").forEach(function (btn) {
      btn.addEventListener("click", function () { openDelete(btn.getAttribute("data-bank")); });
    });
    var empty = document.getElementById("setcf01-empty");
    if (empty) empty.style.display = FIXTURE.data.bankLinks.length ? "none" : "block";
  }

  function paintChart() {
    var el = document.getElementById("ech-setcf01-links");
    if (!el || typeof echarts === "undefined") return;
    var c = echarts.getInstanceByDom(el) || echarts.init(el);
    c.setOption({
      color: ["#0a5c45"],
      animation: false,
      grid: { left: 48, right: 12, top: 8, bottom: 28 },
      tooltip: { trigger: "axis" },
      xAxis: { type: "category", data: FIXTURE.data.bankLinks.map(function (l) { return l.bankCode; }), axisLabel: { fontSize: 9 } },
      yAxis: { type: "value", name: "tỷ ₫" },
      series: [{ type: "bar", data: FIXTURE.data.bankLinks.map(function (l) { return l.bal; }), barMaxWidth: 14 }]
    });
  }

  function paintQueue() {
    var tb = document.getElementById("setcf01-queue-body");
    if (!tb) return;
    var rows = QUEUE.filter(function (q) { return q.open; });
    tb.innerHTML = rows.length
      ? rows.map(function (q) {
          return "<tr><td>" + q.kind + "</td><td><strong>" + q.obj + "</strong></td><td>" + q.detail +
            "</td><td>" + q.d + '</td><td><button type="button" class="btn setcf01-resolve" data-qid="' +
            q.id + '">Xử lý</button></td></tr>';
        }).join("")
      : '<tr><td colspan="5"><span class="badge badge-ok">Sạch hàng đợi</span></td></tr>';
    tb.querySelectorAll(".setcf01-resolve").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var id = btn.getAttribute("data-qid");
        QUEUE.forEach(function (q) { if (q.id === id) q.open = false; });
        if (id === "q1") {
          var bidv = linkByCode("BIDV");
          if (bidv) { bidv.ok = true; bidv.lastSyncDisplay = fmtNow(); }
        }
        if (id === "q2") {
          var ctg = linkByCode("CTG");
          if (ctg) { ctg.ok = true; ctg.status = "active"; ctg.lastSyncDisplay = fmtNow(); }
        }
        paint();
        flash("Đã xử lý · còn " + openQueue() + " việc");
      });
    });
  }

  function paintHistory() {
    var tb = document.getElementById("setcf01-n5-rows");
    if (!tb) return;
    var cur = periodSelect ? periodSelect.value : FIXTURE.periodId;
    tb.innerHTML = FIXTURE.data.periodHistory.map(function (ph) {
      var on = ph.periodId === cur;
      return '<tr class="' + (on ? "col-current" : "") + '" data-period="' + ph.periodId + '"><td>' +
        (on ? "<strong>" + ph.periodId + "</strong>" : ph.periodId) +
        '</td><td class="num">' + ph.linkCount + '</td><td><span class="badge ' +
        (ph.syncOk ? "badge-ok" : "badge-warn") + '">' + (ph.syncOk ? "Đạt" : "—") +
        "</span></td><td>" + ph.gl + "</td><td>" + ph.note + "</td></tr>";
    }).join("");
  }

  function updateFeed() {
    if (!feedPreview) return;
    var sum = feedPreview.querySelector(".fd-chi-tiet-sum");
    var html = "Tiền &amp; thanh khoản: " + FIXTURE.data.bankLinks.length + " TK · ngày " +
      FIXTURE.asOf + " · hàng đợi " + openQueue() + " · <a href=\"#MAIN-CF-01\">mở màn quyết định</a>";
    if (sum) sum.innerHTML = html;
  }

  function paint() {
    stampMeta();
    paintBankLinks();
    paintQueue();
    paintChart();
    paintHistory();
    updateFeed();
  }

  function openAdd() {
    if (!window.FdCrud) return;
    window.FdCrud.open({
      mode: "add",
      title: "Thêm liên kết TK ngân hàng",
      sourceLine: "Nguồn B · Core banking · ngày " + FIXTURE.asOf,
      fields: [
        { id: "bank", label: "Ngân hàng", type: "text", required: true, group: "other", value: "" },
        { id: "account", label: "Số tài khoản", type: "text", required: true, group: "other", value: "" },
        { id: "owner", label: "Chủ TK", type: "text", required: true, group: "other", value: "CÔNG TY TNHH DEMO ABC" },
        { id: "gl", label: "TK KT", type: "text", required: true, group: "adjust", value: "1121" },
        { id: "period", label: "Kỳ hiệu lực", type: "select", required: true, group: "period", value: FIXTURE.periodId, options: FIXTURE.data.periodHistory.map(function (p) { return p.periodId; }) }
      ],
      preview: function (vals) {
        return "Thêm cột biểu đồ · TK <strong>" + (vals.bank || "—") + " " + (vals.account || "") + "</strong>";
      },
      validate: function (vals) {
        var e = {};
        if (!vals.bank || !String(vals.bank).trim()) e.bank = "Nhập mã ngân hàng.";
        if (linkByCode(String(vals.bank || "").trim().toUpperCase())) e.bank = "Ngân hàng đã có trong sổ.";
        if (!vals.account || !String(vals.account).trim()) e.account = "Nhập số tài khoản.";
        return Object.keys(e).length ? e : null;
      },
      onSave: function (vals) {
        var code = String(vals.bank).trim().toUpperCase();
        FIXTURE.data.bankLinks.push({
          linkId: code,
          bankCode: code,
          accountNo: String(vals.account).trim(),
          ownerName: String(vals.owner || "").trim(),
          glAcct: String(vals.gl || "1121").trim(),
          glLabel: "Tiền gửi NH",
          status: "active",
          lastSyncDisplay: fmtNow(),
          bal: 1.0,
          ok: true
        });
        paint();
        flash("✓ Đã thêm nháp " + code);
      }
    });
  }

  function openEdit(code) {
    if (!window.FdCrud) return;
    var link = linkByCode(code);
    if (!link) return;
    window.FdCrud.open({
      mode: "edit",
      title: "Sửa liên kết — " + code,
      sourceLine: "Nguồn B · ngày " + FIXTURE.asOf,
      fields: [
        { id: "bank", label: "Ngân hàng", type: "text", readonly: true, group: "source", value: link.bankCode },
        { id: "accountBase", label: "Số TK theo nguồn", type: "text", readonly: true, group: "source", value: link.accountNo },
        { id: "account", label: "Số TK hiệu lực", type: "text", required: true, group: "adjust", value: link.accountNo, baselineId: "accountBase" },
        { id: "gl", label: "TK KT", type: "text", required: true, group: "adjust", value: link.glAcct },
        { id: "period", label: "Kỳ", type: "select", required: true, group: "period", value: FIXTURE.periodId, options: FIXTURE.data.periodHistory.map(function (p) { return p.periodId; }) }
      ],
      preview: function (vals) {
        return "Cập nhật ánh xạ <strong>" + vals.gl + "</strong> · biểu đồ giữ cột " + code;
      },
      validate: function (vals) {
        var e = {};
        if (!vals.account) e.account = "Số TK bắt buộc.";
        return Object.keys(e).length ? e : null;
      },
      onSave: function (vals) {
        link.accountNo = String(vals.account).trim();
        link.glAcct = String(vals.gl).trim();
        paint();
        flash("✓ Đã sửa nháp " + code);
      }
    });
  }

  function openDelete(code) {
    if (!window.FdCrud) return;
    var link = linkByCode(code);
    if (!link) return;
    var n = FIXTURE.data.bankLinks.length;
    window.FdCrud.open({
      mode: "delete",
      title: "Xóa liên kết — " + code,
      deleteInfo: {
        target: code + " · " + link.accountNo,
        impacts: [
          "Tiền & thanh khoản mất dòng số dư " + code + ".",
          "Biểu đồ bỏ cột " + code + ".",
          n <= 1 ? "Không thể xóa liên kết cuối." : "Còn " + (n - 1) + " liên kết."
        ],
        blocked: n <= 1,
        blockReason: "Phải giữ ít nhất 1 liên kết."
      },
      onSave: function () {
        FIXTURE.data.bankLinks = FIXTURE.data.bankLinks.filter(function (l) { return l.bankCode !== code; });
        paint();
        flash("✓ Đã xóa nháp " + code);
      }
    });
  }

  function doSync() {
    FIXTURE.syncCount += 1;
    var inp = document.getElementById("setcf01-ngay-tham-chieu-input");
    if (inp && inp.value) FIXTURE.asOf = inp.value;
    else {
      var day = 24 + ((FIXTURE.syncCount - 1) % 6);
      FIXTURE.asOf = "2026-07-" + (day < 10 ? "0" : "") + day;
    }
    FIXTURE.data.bankLinks.forEach(function (l) {
      l.ok = true;
      l.status = "active";
      l.lastSyncDisplay = fmtNow();
      l.bal = Math.round((l.bal + 0.15 * FIXTURE.syncCount) * 100) / 100;
    });
    QUEUE.forEach(function (q) { q.open = false; });
    var hist = FIXTURE.data.periodHistory[FIXTURE.data.periodHistory.length - 1];
    if (hist) hist.linkCount = FIXTURE.data.bankLinks.length;
    paint();
    flash("✓ Đồng bộ feed · ngày " + FIXTURE.asOf + " · " + FIXTURE.data.bankLinks.length + " TK · hàng đợi sạch");
  }

  function openMask(id) {
    if (window.ProductModals && ProductModals.openHost) { ProductModals.openHost(id); return; }
    var m = document.getElementById(id); if (!m) return; m.hidden = false; m.classList.add("show");
  }
  function closeMask(id) {
    if (window.ProductModals && ProductModals.close) { ProductModals.close(); return; }
    var m = document.getElementById(id); if (!m) return; m.hidden = true; m.classList.remove("show");
  }

  function paintImportPreview() {
    var tb = document.getElementById("setcf01-import-preview");
    if (!tb) return;
    tb.innerHTML = PREVIEW.map(function (r) {
      return "<tr" + (r.ok ? "" : ' class="is-alert-row"') + "><td>" + r.n + "</td><td>" + (r.bank || "—") +
        "</td><td>" + r.acct + "</td><td>" + r.gl + "</td><td>" +
        (r.ok ? '<span class="badge badge-ok">Đạt</span>' : '<span class="badge badge-danger">Thiếu NH</span>') +
        "</td></tr>";
    }).join("");
  }

  ["setcf01-btn-add", "setcf01-btn-add-2"].forEach(function (id) {
    var b = document.getElementById(id);
    if (b) b.addEventListener("click", openAdd);
  });
  var syncBtn = document.getElementById("setcf01-btn-sync");
  if (syncBtn) syncBtn.addEventListener("click", doSync);
  var importBtn = document.getElementById("setcf01-btn-import");
  if (importBtn) importBtn.addEventListener("click", function () {
    paintImportPreview();
    openMask("setcf01-modal-import");
  });
  ["setcf01-import-close-x", "setcf01-import-cancel"].forEach(function (id) {
    var b = document.getElementById(id);
    if (b) b.addEventListener("click", function () { closeMask("setcf01-modal-import"); });
  });
  var ic = document.getElementById("setcf01-import-confirm");
  if (ic) ic.addEventListener("click", function () {
    PREVIEW.filter(function (r) { return r.ok; }).forEach(function (r) {
      if (linkByCode(r.bank)) return;
      FIXTURE.data.bankLinks.push({
        linkId: r.bank, bankCode: r.bank, accountNo: r.acct, ownerName: "CÔNG TY TNHH DEMO ABC",
        glAcct: r.gl, glLabel: "Tiền gửi NH", status: "active", lastSyncDisplay: fmtNow(), bal: 1.2, ok: true
      });
    });
    closeMask("setcf01-modal-import");
    paint();
    flash("✓ Nạp nháp · " + FIXTURE.data.bankLinks.length + " TK");
  });
  var checkBtn = document.getElementById("setcf01-btn-check");
  if (checkBtn) checkBtn.addEventListener("click", function () {
    flash("Chất lượng: chưa cập nhật=" + FIXTURE.data.bankLinks.filter(function (l) { return !l.ok; }).length +
      " · hàng đợi=" + openQueue());
  });
  var testBtn = document.getElementById("setcf01-btn-test");
  if (testBtn) testBtn.addEventListener("click", function () {
    var ts = fmtNow();
    FIXTURE.data.bankLinks.forEach(function (l) { if (l.ok) l.lastSyncDisplay = ts; });
    paint();
    flash("✓ Kết nối Đạt · " + ts);
  });
  var saveBtn = document.getElementById("setcf01-btn-save");
  if (saveBtn) saveBtn.addEventListener("click", function () {
    flash("✓ nháp đã phát hành — Tiền & thanh khoản đọc " + FIXTURE.data.bankLinks.length + " TK");
  });
  if (periodSelect) periodSelect.addEventListener("change", function () {
    FIXTURE.periodId = periodSelect.value;
    paintHistory();
    flash("Kỳ hiệu lực → " + periodSelect.value);
  });

  paint();

  window.__FD_PROOF = window.__FD_PROOF || {};
  window.__FD_PROOF["SET-CF-01"] = {
    snapshot: function () {
      return {
        rows: FIXTURE.data.bankLinks.length,
        asOf: FIXTURE.asOf,
        chartLen: FIXTURE.data.bankLinks.length,
        watch: openQueue(),
        totalBal: FIXTURE.data.bankLinks.reduce(function (s, l) { return s + l.bal; }, 0)
      };
    },
    sync: doSync,
    add: function (code) {
      if (linkByCode(code)) return window.__FD_PROOF["SET-CF-01"].snapshot();
      FIXTURE.data.bankLinks.push({
        linkId: code, bankCode: code, accountNo: "000", ownerName: "DEMO", glAcct: "1121",
        glLabel: "Tiền gửi NH", status: "active", lastSyncDisplay: fmtNow(), bal: 2, ok: true
      });
      paint();
      return window.__FD_PROOF["SET-CF-01"].snapshot();
    }
  };

  if (window.FdChiTiet) window.FdChiTiet.bind(root, {});
  else document.addEventListener("DOMContentLoaded", function () {
    if (window.FdChiTiet) window.FdChiTiet.bind(root, {});
  });
})();
