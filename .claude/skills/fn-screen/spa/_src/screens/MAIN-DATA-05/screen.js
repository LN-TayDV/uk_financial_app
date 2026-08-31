/* MAIN-DATA-05 — INTAKE-LIVE · Giả định & kế hoạch · FIN019 pattern */
(function () {
  "use strict";
  var root = document.getElementById("MAIN-DATA-05");
  if (!root) return;

  var state = { period: "2026-Q2", status: "Chưa nạp", published: false };

  /* ≥8 HĐ vay */
  var LOANS = [
    { id: "VAY-2024-01", bank: "VCB", due: "15/08/2026", principal: 5.0, interest: 0.125, st: "Due" },
    { id: "VAY-2023-03", bank: "TCB", due: "01/09/2026", principal: 3.2, interest: 0.0896, st: "Due" },
    { id: "VAY-2022-02", bank: "BIDV", due: "15/07/2026", principal: 2.0, interest: 0.052, st: "Paid" },
    { id: "VAY-2023-07", bank: "ACB", due: "20/08/2026", principal: 1.8, interest: 0.045, st: "Due" },
    { id: "VAY-2024-05", bank: "MB", due: "05/09/2026", principal: 4.5, interest: 0.112, st: "Due" },
    { id: "VAY-2021-11", bank: "VPB", due: "10/07/2026", principal: 1.2, interest: 0.032, st: "Paid" },
    { id: "VAY-2023-12", bank: "CTG", due: "25/08/2026", principal: 2.8, interest: 0.078, st: "Due" },
    { id: "VAY-2024-09", bank: "SHB", due: "12/09/2026", principal: 0.9, interest: 0.024, st: "Due" },
    { id: "VAY-2022-08", bank: "VCB", due: "30/07/2026", principal: 3.5, interest: 0.095, st: "Paid" },
  ];

  /* ≥8 chi định kỳ */
  var RECUR = [
    { name: "Lương cố định", amt: 8.5, day: 5, on: true },
    { name: "Thuê văn phòng", amt: 0.45, day: 1, on: true },
    { name: "Bảo hiểm xã hội", amt: 1.2, day: 15, on: true },
    { name: "Điện nước", amt: 0.12, day: 10, on: true },
    { name: "Bảo trì hệ thống", amt: 0.08, day: 20, on: true },
    { name: "Marketing cố định", amt: 0.35, day: 1, on: true },
    { name: "Phí ngân hàng", amt: 0.02, day: 25, on: true },
    { name: "Bảo hiểm TSCĐ", amt: 0.15, day: 12, on: false },
    { name: "Đào tạo định kỳ", amt: 0.06, day: 18, on: true },
  ];

  var QUEUE = [
    { id: "q1", kind: "Thiếu HĐ", obj: "Nhập dòng 3", detail: "Mã vay trống", open: true },
    { id: "q2", kind: "Chi ĐK tắt", obj: "Bảo hiểm TSCĐ", detail: "Không feed CF-02", open: true },
  ];

  var PREVIEW = [
    { n: 1, kind: "Lịch vay", name: "VAY-2024-01", amt: "5,0 tỷ", ok: true },
    { n: 2, kind: "Chi ĐK", name: "Lương cố định", amt: "8,5 tỷ", ok: true },
    { n: 3, kind: "Lịch vay", name: "—", amt: "—", ok: false },
    { n: 4, kind: "Lịch vay", name: "VAY-2023-07", amt: "1,8 tỷ", ok: true },
    { n: 5, kind: "Chi ĐK", name: "Thuê VP", amt: "0,45 tỷ", ok: true },
    { n: 6, kind: "Lịch vay", name: "VAY-2024-05", amt: "4,5 tỷ", ok: true },
    { n: 7, kind: "Chi ĐK", name: "BHXH", amt: "1,2 tỷ", ok: true },
    { n: 8, kind: "Lịch vay", name: "VAY-2023-12", amt: "2,8 tỷ", ok: true },
    { n: 9, kind: "Chi ĐK", name: "Marketing", amt: "0,35 tỷ", ok: true },
    { n: 10, kind: "Lịch vay", name: "VAY-2024-09", amt: "0,9 tỷ", ok: true },
    { n: 11, kind: "Chi ĐK", name: "Điện nước", amt: "0,12 tỷ", ok: true },
    { n: 12, kind: "Lịch vay", name: "VAY-2022-08", amt: "3,5 tỷ", ok: true },
  ];

  var WEEKS = [1.9, 1.4, 2.1, 1.6, 1.2, 1.8, 1.0, 2.0, 1.5, 1.7, 1.1, 1.95, 1.65];

  function fmtT(n) { return String(n).replace(".", ",") + " tỷ"; }
  function loanDueCount() { return LOANS.filter(function (l) { return l.st === "Due"; }).length; }
  function recurMonthly() {
    return RECUR.filter(function (r) { return r.on; }).reduce(function (s, r) { return s + r.amt; }, 0);
  }
  function openQueue() { return QUEUE.filter(function (q) { return q.open; }).length; }
  function totalCertain() { return WEEKS.reduce(function (s, w) { return s + w; }, 0); }
  function gateOk() { return openQueue() === 0 && loanDueCount() > 0; }

  function openMask(id) {
    if (window.ProductModals && ProductModals.openHost) { ProductModals.openHost(id); return; }
    var m = document.getElementById(id); if (!m) return; m.hidden = false; m.classList.add("show");
  }
  function closeMask(id) {
    if (window.ProductModals && ProductModals.close) { ProductModals.close(); return; }
    var m = document.getElementById(id); if (!m) return; m.hidden = true; m.classList.remove("show");
  }
  function wireMask(id, closes) {
    closeMask(id);
    (closes || []).forEach(function (cid) {
      var b = document.getElementById(cid);
      if (b) b.addEventListener("click", function () { closeMask(id); });
    });
    var m = document.getElementById(id);
    if (m) m.addEventListener("click", function (e) { if (e.target === m) closeMask(id); });
  }
  wireMask("data05-modal-import", ["data05-import-close-x", "data05-import-cancel"]);
  wireMask("data05-modal-export", ["data05-export-close-x", "data05-export-cancel"]);
  wireMask("data05-modal-add", ["data05-add-close-x", "data05-add-cancel"]);
  wireMask("data05-modal-check", ["data05-check-close-x", "data05-check-close"]);

  function flash(msg) {
    var el = document.getElementById("data05-zone1-status");
    if (!el) return;
    el.textContent = msg; el.style.display = "inline-block";
    clearTimeout(flash._t);
    flash._t = setTimeout(function () { el.style.display = "none"; }, 3200);
  }

  function computeWeekBreakdown() {
    var loanTotal = LOANS.filter(function (l) { return l.st === "Due"; })
      .reduce(function (s, l) { return s + l.principal + l.interest; }, 0);
    var recurTotal = recurMonthly() * 3;
    var ratio = loanTotal / (loanTotal + recurTotal || 1);
    return WEEKS.map(function (w, i) {
      var loan = +(w * ratio).toFixed(2);
      var recur = +(w - loan).toFixed(2);
      return { w: "W" + (i + 1), loan: loan, recur: recur, total: w };
    });
  }

  function paintChart() {
    var el = document.getElementById("ech-data05-feed");
    if (!el || typeof echarts === "undefined") return;
    var c = echarts.getInstanceByDom(el) || echarts.init(el);
    c.setOption({
      color: ["var(--brand)"],
      animation: false,
      grid: { left: 40, right: 12, top: 12, bottom: 24 },
      xAxis: { type: "category", data: WEEKS.map(function (_, i) { return "W" + (i + 1); }) },
      yAxis: { type: "value", name: "tỷ" },
      series: [{ type: "bar", data: WEEKS, barMaxWidth: 14 }],
    });
  }

  function paintKpis() {
    var set = function (id, html) { var n = document.getElementById(id); if (n) n.innerHTML = html; };
    set("data05-kpi-due", String(loanDueCount()));
    set("data05-kpi-recur", fmtT(recurMonthly()));
    set("data05-kpi-certain", fmtT(+totalCertain().toFixed(2)));
    set("data05-kpi-valid", (LOANS.length + RECUR.filter(function (r) { return r.on; }).length) + " dòng");
    set("data05-kpi-gate", gateOk() ? '<span class="badge badge-ok">Mở</span>' : '<span class="badge badge-warn">Chặn</span>');
    var chip = document.getElementById("data05-period-chip");
    if (chip) chip.textContent = state.period;
    var st = document.getElementById("data05-state-chip");
    if (st) { st.textContent = state.status; st.className = "badge " + (gateOk() ? "badge-ok" : "badge-warn"); }
    var pub = document.getElementById("data05-btn-publish");
    if (pub) pub.disabled = !gateOk();
    var qc = document.getElementById("data05-queue-count");
    if (qc) qc.textContent = String(openQueue());
    var ft = document.getElementById("data05-focus-title");
    var fb = document.getElementById("data05-focus-body");
    if (ft) {
      ft.textContent = gateOk()
        ? "Đủ dữ liệu đầu vào — có thể phát hành nháp nuôi chuỗi tiền 13 tuần."
        : "Còn " + openQueue() + " việc mở · kiểm tra import trước khi phát hành.";
    }
    if (fb) {
      fb.innerHTML = gateOk()
        ? '<ol class="fd-focus-list">' +
          "<li>Chi chắc trên 13 tuần khoảng <strong>" +
          fmtT(totalCertain()) +
          "</strong> — đủ để nuôi dự báo dòng tiền.</li>" +
          "<li>Phát hành nháp chưa đồng nghĩa số đã chốt.</li>" +
          "<li>Việc tiếp: mở chuỗi tiền 13 tuần để đọc lịch chi và hợp đồng đến hạn.</li>" +
          "</ol>"
        : '<ol class="fd-focus-list">' +
          "<li>Còn <strong>" +
          openQueue() +
          "</strong> việc mở trong hàng đợi import / lịch vay.</li>" +
          "<li>Cổng phát hành đang chặn — chưa nuôi được chuỗi tiền 13 tuần.</li>" +
          "<li>Việc tiếp: xử lý hàng đợi trước khi phát hành nháp.</li>" +
          "</ol>";
    }
    var feed = document.getElementById("data05-feed-preview");
    if (feed) {
      feed.innerHTML = "<strong>Nuôi quyết định:</strong> CF-02 đọc " + fmtT(totalCertain()) +
        " chi chắc · " + loanDueCount() + " HĐ due — <a href=\"#MAIN-CF-02\">mở CF-02</a>.";
    }
  }

  function paintLoans() {
    var tb = document.getElementById("data05-loan-body");
    if (!tb) return;
    tb.innerHTML = LOANS.map(function (l, idx) {
      return "<tr" + (l.st === "Due" ? ' class="is-current-row"' : "") + "><td>" + l.id +
        "</td><td>" + l.bank + "</td><td>" + l.due + '</td><td class="num">' + fmtT(l.principal) +
        '</td><td class="num">' + fmtT(l.interest) + '</td><td><span class="badge ' +
        (l.st === "Due" ? "badge-warn" : "badge-ok") + '">' + l.st +
        '</span></td><td><button type="button" class="btn data05-mark-paid" data-idx="' + idx +
        '">' + (l.st === "Due" ? "Đánh Paid" : "—") + "</button></td></tr>";
    }).join("");
    tb.querySelectorAll(".data05-mark-paid").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var i = parseInt(btn.getAttribute("data-idx"), 10);
        if (LOANS[i].st === "Due") {
          LOANS[i].st = "Paid";
          state.status = "Đã cập nhật lịch vay";
          renderAll();
          flash("Đánh Paid " + LOANS[i].id + " · due còn " + loanDueCount());
        }
      });
    });
  }

  function paintRecur() {
    var tb = document.getElementById("data05-recur-body");
    if (!tb) return;
    tb.innerHTML = RECUR.map(function (r, idx) {
      return "<tr" + (!r.on ? ' class="is-alert-row"' : "") + "><td>" + r.name +
        '</td><td class="num">' + fmtT(r.amt) + '</td><td class="num">' + r.day +
        '</td><td><input type="checkbox" class="data05-recur-toggle" data-idx="' + idx +
        '" ' + (r.on ? "checked" : "") + ' /></td><td>' +
        (r.on ? '<span class="badge badge-ok">Bật</span>' : '<span class="badge badge-muted">Tắt</span>') +
        "</td></tr>";
    }).join("");
    tb.querySelectorAll(".data05-recur-toggle").forEach(function (cb) {
      cb.addEventListener("change", function () {
        var i = parseInt(cb.getAttribute("data-idx"), 10);
        RECUR[i].on = cb.checked;
        if (RECUR[i].name === "Bảo hiểm TSCĐ" && cb.checked) {
          QUEUE.forEach(function (q) { if (q.id === "q2") q.open = false; });
        }
        state.status = "Đã đổi chi ĐK";
        renderAll();
        flash((cb.checked ? "Bật" : "Tắt") + " " + RECUR[i].name + " · tổng/tháng " + fmtT(recurMonthly()));
      });
    });
  }

  function paintWeeks() {
    var tb = document.getElementById("data05-week-body");
    if (!tb) return;
    var rows = computeWeekBreakdown();
    tb.innerHTML = rows.map(function (r) {
      return "<tr><td>" + r.w + '</td><td class="num">' + fmtT(r.loan) + '</td><td class="num">' +
        fmtT(r.recur) + '</td><td class="num"><strong>' + fmtT(r.total) + "</strong></td></tr>";
    }).join("");
  }

  function paintQueue() {
    var tb = document.getElementById("data05-queue-body");
    if (!tb) return;
    var rows = QUEUE.filter(function (q) { return q.open; });
    if (!rows.length) {
      tb.innerHTML = '<tr><td colspan="5"><span class="badge badge-ok">Không còn việc mở</span></td></tr>';
      return;
    }
    tb.innerHTML = rows.map(function (q) {
      return "<tr><td>" + q.kind + "</td><td><strong>" + q.obj + "</strong></td><td>" + q.detail +
        '</td><td><span class="badge badge-warn">Mở</span></td><td>' +
        '<button type="button" class="btn data05-resolve" data-qid="' + q.id + '">Xử lý</button></td></tr>';
    }).join("");
    tb.querySelectorAll(".data05-resolve").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var id = btn.getAttribute("data-qid");
        QUEUE.forEach(function (q) { if (q.id === id) q.open = false; });
        if (id === "q1") {
          LOANS.push({ id: "VAY-IMPORT-01", bank: "VCB", due: "01/10/2026", principal: 1.5, interest: 0.04, st: "Due" });
        }
        state.status = openQueue() ? "Đang xử lý" : "Sạch hàng đợi";
        renderAll();
        flash("Đã xử lý · còn " + openQueue() + " việc");
      });
    });
  }

  function paintImportPreview() {
    var tb = document.getElementById("data05-import-preview");
    if (!tb) return;
    tb.innerHTML = PREVIEW.map(function (r) {
      return "<tr" + (r.ok ? "" : ' class="is-alert-row"') + "><td>" + r.n + "</td><td>" + r.kind +
        "</td><td>" + r.name + '</td><td class="num">' + r.amt + "</td><td>" +
        (r.ok ? '<span class="badge badge-ok">Đạt</span>' : '<span class="badge badge-danger">Thiếu HĐ</span>') +
        "</td></tr>";
    }).join("");
  }

  function renderAll() {
    paintKpis(); paintLoans(); paintRecur(); paintWeeks(); paintQueue(); paintChart();
  }

  var tabsRoot = document.getElementById("data05-tabs");
  if (tabsRoot) {
    var tabs = tabsRoot.querySelectorAll(".tab");
    var panels = {
      lichvay: document.getElementById("panel-lichvay"),
      chidinhky: document.getElementById("panel-chidinhky"),
      feed: document.getElementById("panel-feed"),
    };
    tabs.forEach(function (t) {
      t.addEventListener("click", function () {
        tabs.forEach(function (x) { x.classList.remove("active"); });
        t.classList.add("active");
        var mode = t.getAttribute("data-tab");
        Object.keys(panels).forEach(function (k) {
          if (panels[k]) panels[k].classList.toggle("show", k === mode);
        });
        if (mode === "feed") paintChart();
        flash("Tab " + t.textContent.trim());
      });
    });
  }

  document.getElementById("data05-btn-import") &&
    document.getElementById("data05-btn-import").addEventListener("click", function () {
      paintImportPreview(); openMask("data05-modal-import");
    });

  var fp = document.getElementById("data05-file-pick");
  var fi = document.getElementById("data05-file-input");
  if (fp && fi) {
    fp.addEventListener("click", function (e) { e.preventDefault(); fi.click(); });
    fi.addEventListener("change", function () {
      var lab = document.getElementById("data05-import-file-label");
      if (lab) lab.textContent = fi.files && fi.files[0] ? "File: " + fi.files[0].name : "Bộ mẫu minh họa";
    });
  }

  document.getElementById("data05-import-validate") &&
    document.getElementById("data05-import-validate").addEventListener("click", function () {
      var bad = PREVIEW.filter(function (r) { return !r.ok; }).length;
      var err = document.getElementById("data05-import-errors");
      if (err) err.textContent = bad + " lỗi dòng — thiếu mã HĐ vay";
      flash("Kiểm tra: " + bad + " lỗi");
    });

  document.getElementById("data05-import-confirm") &&
    document.getElementById("data05-import-confirm").addEventListener("click", function () {
      LOANS.push({ id: "VAY-IMPORT-02", bank: "TCB", due: "15/10/2026", principal: 2.8, interest: 0.07, st: "Due" });
      state.status = "Đã nạp nháp +11 dòng";
      closeMask("data05-modal-import");
      renderAll();
      flash("Nạp nháp · bảng vay +1 dòng · KPI cập nhật");
    });

  document.getElementById("data05-btn-add") &&
    document.getElementById("data05-btn-add").addEventListener("click", function () { openMask("data05-modal-add"); });

  document.getElementById("data05-add-confirm") &&
    document.getElementById("data05-add-confirm").addEventListener("click", function () {
      var kind = (document.getElementById("data05-add-kind") || {}).value;
      var name = (document.getElementById("data05-add-name") || {}).value || "MỚI";
      var amt = parseFloat((document.getElementById("data05-add-amt") || {}).value) || 1;
      if (kind === "loan") {
        LOANS.push({ id: name, bank: "VCB", due: "01/11/2026", principal: amt, interest: amt * 0.025, st: "Due" });
      } else {
        RECUR.push({ name: name, amt: amt, day: 1, on: true });
      }
      closeMask("data05-modal-add");
      state.status = "Đã thêm dòng";
      renderAll();
      flash("Thêm " + (kind === "loan" ? "HĐ vay" : "chi ĐK") + " " + name);
    });

  document.getElementById("data05-btn-validate") &&
    document.getElementById("data05-btn-validate").addEventListener("click", function () {
      var tb = document.getElementById("data05-check-body");
      if (tb) {
        var rules = [
          ["loans ≥ 8", "≥ 8", String(LOANS.length), LOANS.length >= 8],
          ["recur ≥ 8", "≥ 8", String(RECUR.length), RECUR.length >= 8],
          ["queue == 0", "0", String(openQueue()), openQueue() === 0],
          ["certain > 0", "> 0", fmtT(totalCertain()), totalCertain() > 0],
        ];
        tb.innerHTML = rules.map(function (r) {
          return "<tr><td>" + r[0] + '</td><td class="num">' + r[1] + '</td><td class="num">' + r[2] +
            "</td><td>" + (r[3] ? '<span class="badge badge-ok">Đạt</span>' :
              '<span class="badge badge-warn">Không đạt</span>') + "</td></tr>";
        }).join("");
      }
      state.status = "Đã chạy kiểm tra";
      openMask("data05-modal-check");
      renderAll();
    });

  function refreshExportPreview() {
    var scope = (document.getElementById("data05-export-scope") || {}).value || "both";
    var n = scope === "loan" ? LOANS.length : scope === "recur" ? RECUR.length : scope === "feed" ? 13 : LOANS.length + RECUR.length;
    var prev = document.getElementById("data05-export-preview");
    if (prev) prev.textContent = "Sẽ xuất " + n + " dòng · kỳ " + state.period;
  }
  document.getElementById("data05-btn-export") &&
    document.getElementById("data05-btn-export").addEventListener("click", function () {
      refreshExportPreview(); openMask("data05-modal-export");
    });
  var scopeSel = document.getElementById("data05-export-scope");
  if (scopeSel) scopeSel.addEventListener("change", refreshExportPreview);
  document.getElementById("data05-export-download") &&
    document.getElementById("data05-export-download").addEventListener("click", function () {
      closeMask("data05-modal-export");
      state.status = "Đã xuất minh họa";
      paintKpis();
      flash("Xuất · " + ((document.getElementById("data05-export-xem trước") || {}).textContent || ""));
    });

  document.getElementById("data05-btn-publish") &&
    document.getElementById("data05-btn-publish").addEventListener("click", function () {
      if (!gateOk()) { flash("Chặn: còn việc hàng đợi"); return; }
      state.status = "Nháp đã phát hành";
      state.published = true;
      renderAll();
      flash("Phát hành nháp nháp Đạt · nuôi MAIN-CF-02 · ≠ Đã chốt số");
    });

  var periodSel = document.getElementById("data05-period");
  if (periodSel) {
    periodSel.addEventListener("change", function () {
      state.period = periodSel.value;
      paintKpis();
      flash("Đổi kỳ → " + state.period);
    });
  }

  paintImportPreview();
  renderAll();
})();
