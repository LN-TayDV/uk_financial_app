/* MAIN-DATA-03 — INTAKE-LIVE · BUTTON_CONTRACT thật · dataset dày
 * Học: Firefly match queue · Actual Budget exception · Beancount assert · GE row errors
 */
(function () {
  "use strict";
  var root = document.getElementById("MAIN-DATA-03");
  if (!root) return;

  var state = {
    asOf: "2026-07-11",
    synced: false,
    draftLoaded: false,
    variancePct: 2.4,
    matPct: 2.0,
    status: "Chưa đồng bộ",
  };

  /* ≥8 TK — Beancount-style balances */
  var ACCOUNTS = [
    { id: "VCB", bank: "Vietcombank", acct: "0123456789", bal: 82.5, asOf: "2026-07-11", src: "Feed", ok: true },
    { id: "TCB", bank: "Techcombank", acct: "9876543210", bal: 45.23, asOf: "2026-07-11", src: "Feed", ok: true },
    { id: "BIDV", bank: "BIDV", acct: "1122334455", bal: 18.5, asOf: "2026-07-09", src: "Nạp dữ liệu", ok: false },
    { id: "ACB", bank: "ACB", acct: "5566778899", bal: 12.4, asOf: "2026-07-11", src: "Feed", ok: true },
    { id: "MB", bank: "MB Bank", acct: "3344556677", bal: 9.8, asOf: "2026-07-10", src: "Nạp dữ liệu", ok: true },
    { id: "VPB", bank: "VPBank", acct: "7788990011", bal: 6.2, asOf: "2026-07-11", src: "Feed", ok: true },
    { id: "CTG", bank: "VietinBank", acct: "2233445566", bal: 4.1, asOf: "2026-07-08", src: "Nạp dữ liệu", ok: false },
    { id: "CASH", bank: "Quỹ tiền mặt", acct: "—", bal: 8.0, asOf: "2026-07-11", src: "Nạp dữ liệu", ok: true },
    { id: "SHB", bank: "SHB", acct: "9900112233", bal: 3.35, asOf: "2026-07-11", src: "Feed", ok: true },
  ];

  /* Giao dịch — Firefly matched/unmatched */
  var TXNS = [
    { d: "30/06/2026", acct: "VCB", memo: "Thu tiền KH Công ty XYZ", in: 4.5, out: 0, match: true, src: "Feed" },
    { d: "30/06/2026", acct: "TCB", memo: "Thu bán hàng miền Bắc", in: 5.98, out: 0, match: true, src: "Feed" },
    { d: "29/06/2026", acct: "VCB", memo: "Thanh toán NCC Thép MN", in: 0, out: 2.18, match: true, src: "Import" },
    { d: "29/06/2026", acct: "TCB", memo: "Chi mua sắm TSCĐ", in: 0, out: 1.5, match: false, src: "Import" },
    { d: "28/06/2026", acct: "BIDV", memo: "Thu bán phế liệu", in: 0.55, out: 0, match: false, src: "Kỳ trước" },
    { d: "27/06/2026", acct: "VCB", memo: "Thu hồi công nợ ABC", in: 1.85, out: 0, match: true, src: "Feed" },
    { d: "26/06/2026", acct: "CASH", memo: "Phiếu chi tiếp khách Q2", in: 0, out: 0.4, match: true, src: "Import" },
    { d: "25/06/2026", acct: "ACB", memo: "Chuyển nội bộ về VCB", in: 0, out: 2.0, match: false, src: "Feed" },
    { d: "24/06/2026", acct: "MB", memo: "Lãi tiền gửi", in: 0.12, out: 0, match: true, src: "Feed" },
    { d: "22/06/2026", acct: "VPB", memo: "Phí duy trì TK", in: 0, out: 0.002, match: true, src: "Feed" },
    { d: "20/06/2026", acct: "CTG", memo: "Ứng lương tạm", in: 0, out: 1.2, match: false, src: "Import" },
    { d: "18/06/2026", acct: "SHB", memo: "Thu bảo hiểm bồi thường", in: 0.35, out: 0, match: true, src: "Feed" },
    { d: "15/06/2026", acct: "CASH", memo: "Tạm ứng công tác phí", in: 0, out: 0.25, match: true, src: "Import" },
    { d: "12/06/2026", acct: "BIDV", memo: "Thanh toán thuế GTGT", in: 0, out: 0.88, match: false, src: "Import" },
  ];

  var QUEUE = [
    { id: "q1", kind: "Chưa khớp", obj: "TCB · TSCĐ", detail: "1,5 tỷ không có phiếu GL", d: "29/06", open: true },
    { id: "q2", kind: "Chưa khớp", obj: "BIDV · phế liệu", detail: "Thiếu chứng từ bán", d: "28/06", open: true },
    { id: "q3", kind: "Chưa cập nhật", obj: "BIDV 1122…", detail: "Ngày dữ liệu 09/07", d: "09/07", open: true },
    { id: "q4", kind: "Chưa khớp", obj: "ACB · chuyển nội bộ", detail: "Chờ đối ứng VCB", d: "25/06", open: true },
    { id: "q5", kind: "Chưa cập nhật", obj: "VietinBank", detail: "Ngày dữ liệu 08/07", d: "08/07", open: true },
    { id: "q6", kind: "Chưa khớp", obj: "CTG · ứng lương", detail: "Thiếu phiếu chi", d: "20/06", open: true },
    { id: "q7", kind: "Chưa khớp", obj: "BIDV · thuế GTGT", detail: "Mã chứng từ trống", d: "12/06", open: true },
  ];

  var HIST = [
    { t: "11/07/2026 09:14", src: "bank_cash_20260711.json", asOf: "11/07", scope: "3 TK", err: 0, st: "Thành công" },
    { t: "09/07/2026 08:02", src: "Feed API — BIDV", asOf: "09/07", scope: "1 TK", err: 1, st: "Lỗi kết nối" },
    { t: "30/06/2026 17:40", src: "bank_cash_q2_close.json", asOf: "30/06", scope: "4 TK", err: 0, st: "Đã phát hành nháp" },
  ];

  /* Modal preview 12 dòng — 1 lỗi GE */
  var PREVIEW = [
    { n: 1, d: "11/07", acct: "VCB", memo: "Thu KH Delta", amt: "+0,85", ok: true },
    { n: 2, d: "11/07", acct: "TCB", memo: "Chi NCC Omega", amt: "−1,20", ok: true },
    { n: 3, d: "10/07", acct: "ACB", memo: "Lãi TK", amt: "+0,04", ok: true },
    { n: 4, d: "10/07", acct: "MB", memo: "Phí SMS", amt: "−0,001", ok: true },
    { n: 5, d: "10/07", acct: "VPB", memo: "Thu bảo hiểm", amt: "+0,22", ok: true },
    { n: 6, d: "09/07", acct: "SHB", memo: "Chuyển quỹ", amt: "−0,50", ok: true },
    { n: 7, d: "09/07", acct: "", memo: "GD thiếu mã TK", amt: "+0,10", ok: false },
    { n: 8, d: "09/07", acct: "CASH", memo: "Phiếu thu lẻ", amt: "+0,05", ok: true },
    { n: 9, d: "08/07", acct: "BIDV", memo: "Thu bán hàng", amt: "+1,10", ok: true },
    { n: 10, d: "08/07", acct: "CTG", memo: "Chi logistics", amt: "−0,33", ok: true },
    { n: 11, d: "07/07", acct: "VCB", memo: "Thu hồi AR", amt: "+2,40", ok: true },
    { n: 12, d: "07/07", acct: "TCB", memo: "Trả AP", amt: "−0,90", ok: true },
  ];

  function fmtT(n) {
    return String(n).replace(".", ",") + " tỷ";
  }
  function unmatchedCount() {
    return TXNS.filter(function (t) { return !t.match; }).length;
  }
  function openQueue() {
    return QUEUE.filter(function (q) { return q.open; }).length;
  }
  function gateOk() {
    return openQueue() === 0 && state.variancePct <= state.matPct;
  }

  function openMask(id) {
    if (window.ProductModals && ProductModals.openHost) { ProductModals.openHost(id); return; }
    var m = document.getElementById(id); if (!m) return; m.hidden = false; m.classList.add("show");
  }
  function closeMask(id) {
    if (window.ProductModals && ProductModals.close) { ProductModals.close(); return; }
    var m = document.getElementById(id); if (!m) return; m.hidden = true; m.classList.remove("show");
  }
  function wireMask(id, closes) {
    var m = document.getElementById(id);
    if (!m) return;
    closeMask(id);
    (closes || []).forEach(function (cid) {
      var b = document.getElementById(cid);
      if (b) b.addEventListener("click", function () { closeMask(id); });
    });
    m.addEventListener("click", function (e) { if (e.target === m) closeMask(id); });
  }
  wireMask("data03-modal-import", ["data03-import-close-x", "data03-import-cancel"]);
  wireMask("data03-modal-export", ["data03-export-close-x", "data03-export-cancel"]);
  wireMask("data03-modal-check", ["data03-check-close-x", "data03-check-close"]);

  function flash(msg) {
    var el = document.getElementById("data03-sync-status");
    if (!el) return;
    el.textContent = msg;
    el.style.display = "inline-block";
    clearTimeout(flash._t);
    flash._t = setTimeout(function () { el.style.display = "none"; }, 3200);
  }

  function paintChart() {
    var el = document.getElementById("ech-data03-bal");
    if (!el || typeof echarts === "undefined") return;
    var names = ACCOUNTS.map(function (a) { return a.bank; });
    var vals = ACCOUNTS.map(function (a) { return a.bal; });
    var c = echarts.getInstanceByDom(el) || echarts.init(el);
    c.setOption({
      color: ["#0a5c45"],
      animation: false,
      grid: { left: 100, right: 16, top: 8, bottom: 24 },
      tooltip: { trigger: "axis" },
      xAxis: { type: "value", name: "tỷ ₫" },
      yAxis: { type: "category", data: names, inverse: true, axisLabel: { fontSize: 10 } },
      series: [{ type: "bar", data: vals, barMaxWidth: 14 }],
    });
  }

  function paintKpis() {
    var um = unmatchedCount();
    var oq = openQueue();
    var loaded = ACCOUNTS.filter(function (a) { return a.ok; }).length;
    var set = function (id, html) {
      var n = document.getElementById(id);
      if (n) n.innerHTML = html;
    };
    set("data03-kpi-loaded", loaded + "/" + ACCOUNTS.length);
    set("data03-kpi-unmatched", String(um));
    var vEl = document.getElementById("data03-kpi-var");
    if (vEl) {
      vEl.className = "val " + (state.variancePct > state.matPct ? "neg" : "pos");
      vEl.textContent = String(state.variancePct).replace(".", ",") + "%";
    }
    set("data03-kpi-ngay-tham-chieu", state.asOf);
    set(
      "data03-kpi-gate",
      gateOk()
        ? '<span class="badge badge-ok">Mở</span>'
        : '<span class="badge badge-warn">Chặn</span>'
    );
    var chip = document.getElementById("data03-ngay-tham-chieu-chip");
    if (chip) chip.textContent = state.asOf;
    var st = document.getElementById("data03-state-chip");
    if (st) {
      st.textContent = state.status;
      st.className = "badge " + (gateOk() ? "badge-ok" : "badge-warn");
    }
    var pub = document.getElementById("data03-btn-publish");
    if (pub) pub.disabled = !gateOk();
    var qc = document.getElementById("data03-queue-count");
    if (qc) qc.textContent = String(oq);
    var ft = document.getElementById("data03-focus-title");
    var fb = document.getElementById("data03-focus-body");
    if (ft) {
      ft.textContent = gateOk()
        ? "Hàng đợi sạch — có thể nạp nháp nuôi màn Tiền & thanh khoản."
        : "Còn " +
          oq +
          " việc mở · lệch " +
          String(state.variancePct).replace(".", ",") +
          "% (ngưỡng " +
          String(state.matPct).replace(".", ",") +
          "%).";
    }
    if (fb) {
      fb.innerHTML = gateOk()
        ? '<ol class="fd-focus-list">' +
          "<li>Đối soát sổ–ngân hàng đã đạt — chưa khớp còn <strong>0</strong> dòng.</li>" +
          "<li>Ngày dữ liệu <strong>" +
          state.asOf +
          "</strong> — sẵn sàng nạp nháp nuôi chuỗi tiền.</li>" +
          "<li>Việc tiếp: mở Tiền &amp; thanh khoản để đọc số sau khi nạp nháp.</li>" +
          "</ol>"
        : '<ol class="fd-focus-list">' +
          "<li>Còn <strong>" +
          oq +
          "</strong> việc mở · lệch đối soát khoảng <strong>" +
          String(state.variancePct).replace(".", ",") +
          "%</strong> so với ngưỡng <strong>" +
          String(state.matPct).replace(".", ",") +
          "%</strong>.</li>" +
          "<li>Chưa khớp hoặc lệch trọng yếu — không nạp nháp trước khi xử lý hàng đợi / đồng bộ feed.</li>" +
          "<li>Việc tiếp: xử lý hàng đợi hoặc đồng bộ lại; nạp nháp chưa phải chốt quản trị.</li>" +
          "</ol>";
    }
    var feed = document.getElementById("data03-feed-preview");
    if (feed) {
      feed.innerHTML =
        "<strong>Nuôi quyết định:</strong> MAIN-CF-01 đọc " +
        loaded +
        " TK đủ · chưa khớp " +
        um +
        " · ngày dữ liệu " +
        state.asOf +
        ' — <a href="#MAIN-CF-01">mở Tiền &amp; thanh khoản</a>.';
    }
  }

  function paintAccounts() {
    var tb = document.getElementById("data03-accounts-body");
    if (!tb) return;
    tb.innerHTML = ACCOUNTS.map(function (a) {
      return (
        "<tr" +
        (a.ok ? "" : ' class="is-alert-row"') +
        "><td>" +
        a.bank +
        "</td><td>" +
        a.acct +
        '</td><td class="num">' +
        fmtT(a.bal) +
        "</td><td>" +
        a.asOf +
        '</td><td><span class="badge badge-muted">' +
        a.src +
        "</span></td><td>" +
        (a.ok
          ? '<span class="status-dot ok"></span>Đủ'
          : '<span class="status-dot warn"></span>Chưa cập nhật') +
        "</td></tr>"
      );
    }).join("");
  }

  function paintQueue() {
    var tb = document.getElementById("data03-queue-body");
    if (!tb) return;
    var rows = QUEUE.filter(function (q) { return q.open; });
    if (!rows.length) {
      tb.innerHTML =
        '<tr><td colspan="6"><span class="badge badge-ok">Không còn việc mở</span></td></tr>';
      return;
    }
    tb.innerHTML = rows
      .map(function (q) {
        return (
          "<tr><td>" +
          q.kind +
          "</td><td><strong>" +
          q.obj +
          "</strong></td><td>" +
          q.detail +
          "</td><td>" +
          q.d +
          '</td><td><span class="badge badge-warn">Mở</span></td><td>' +
          '<button type="button" class="btn data03-resolve" data-qid="' +
          q.id +
          '">Xử lý</button></td></tr>'
        );
      })
      .join("");
    tb.querySelectorAll(".data03-resolve").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var id = btn.getAttribute("data-qid");
        QUEUE.forEach(function (q) {
          if (q.id === id) q.open = false;
        });
        /* khớp GD liên quan */
        if (id === "q1") TXNS[3].match = true;
        if (id === "q2") TXNS[4].match = true;
        if (id === "q3") {
          ACCOUNTS[2].ok = true;
          ACCOUNTS[2].asOf = state.asOf;
        }
        if (id === "q4") TXNS[7].match = true;
        if (id === "q5") {
          ACCOUNTS[6].ok = true;
          ACCOUNTS[6].asOf = state.asOf;
        }
        if (id === "q6") TXNS[10].match = true;
        if (id === "q7") TXNS[13].match = true;
        if (openQueue() <= 2) state.variancePct = Math.max(1.1, state.variancePct - 0.4);
        state.status = openQueue() ? "Đang xử lý" : "Sạch hàng đợi";
        renderAll();
        flash("Đã xử lý · còn " + openQueue() + " việc");
      });
    });
  }

  function paintTxns() {
    var tb = document.getElementById("data03-txn-body");
    if (!tb) return;
    var acct = (document.getElementById("data03-filter-acct") || {}).value || "";
    var onlyUm = !!(document.getElementById("data03-filter-unmatched") || {}).checked;
    var list = TXNS.filter(function (t) {
      if (acct && t.acct !== acct) return false;
      if (onlyUm && t.match) return false;
      return true;
    });
    tb.innerHTML = list
      .map(function (t) {
        return (
          "<tr" +
          (t.match ? "" : ' class="is-current-row"') +
          "><td>" +
          t.d +
          "</td><td>" +
          t.acct +
          "</td><td>" +
          t.memo +
          '</td><td class="num pos">' +
          (t.in ? fmtT(t.in) : "—") +
          '</td><td class="num neg">' +
          (t.out ? fmtT(t.out) : "—") +
          "</td><td>" +
          (t.match
            ? '<span class="badge badge-ok">Khớp</span>'
            : '<span class="badge badge-warn">Chưa khớp</span>') +
          '</td><td><span class="badge badge-muted">' +
          t.src +
          "</span></td></tr>"
        );
      })
      .join("");
  }

  function paintHist() {
    var tb = document.getElementById("data03-hist-body");
    if (!tb) return;
    tb.innerHTML = HIST.map(function (h) {
      return (
        "<tr><td>" +
        h.t +
        "</td><td>" +
        h.src +
        "</td><td>" +
        h.asOf +
        "</td><td>" +
        h.scope +
        '</td><td class="num">' +
        h.err +
        "</td><td><span class=\"badge " +
        (h.err ? "badge-warn" : "badge-ok") +
        '">' +
        h.st +
        "</span></td></tr>"
      );
    }).join("");
  }

  function paintImportPreview() {
    var tb = document.getElementById("data03-import-preview");
    if (!tb) return;
    tb.innerHTML = PREVIEW.map(function (r) {
      return (
        "<tr" +
        (r.ok ? "" : ' class="is-alert-row"') +
        "><td>" +
        r.n +
        "</td><td>" +
        r.d +
        "</td><td>" +
        (r.acct || "—") +
        "</td><td>" +
        r.memo +
        '</td><td class="num">' +
        r.amt +
        "</td><td>" +
        (r.ok
          ? '<span class="badge badge-ok">Đạt</span>'
          : '<span class="badge badge-danger">Thiếu mã TK</span>') +
        "</td></tr>"
      );
    }).join("");
  }

  function fillAcctFilter() {
    var sel = document.getElementById("data03-filter-acct");
    if (!sel || sel.options.length > 1) return;
    ACCOUNTS.forEach(function (a) {
      var o = document.createElement("option");
      o.value = a.id;
      o.textContent = a.bank;
      sel.appendChild(o);
    });
  }

  function renderAll() {
    paintKpis();
    paintAccounts();
    paintQueue();
    paintTxns();
    paintHist();
    paintChart();
  }

  /* Tabs */
  var tabsRoot = document.getElementById("data03-tabs");
  if (tabsRoot) {
    var tabs = tabsRoot.querySelectorAll(".tab");
    var panels = {
      giaodich: document.getElementById("panel-giaodich"),
      lichsu: document.getElementById("panel-lichsu"),
    };
    tabs.forEach(function (t) {
      t.addEventListener("click", function () {
        tabs.forEach(function (x) { x.classList.remove("active"); });
        t.classList.add("active");
        var mode = t.getAttribute("data-tab");
        Object.keys(panels).forEach(function (k) {
          if (panels[k]) panels[k].classList.toggle("show", k === mode);
        });
      });
    });
  }

  /* CONTRACT: Đồng bộ — ngày đổi, chưa khớp↓, biểu đồ vẽ lại, BIDV/CTG cập nhật */
  var feedBtn = document.getElementById("data03-btn-feed");
  if (feedBtn) {
    feedBtn.addEventListener("click", function () {
      var inp = document.getElementById("data03-ngay-tham-chieu-input");
      state.asOf = inp && inp.value ? inp.value : "2026-07-24";
      state.synced = true;
      ACCOUNTS.forEach(function (a) {
        a.asOf = state.asOf;
        a.ok = true;
        if (a.id === "BIDV") a.bal = 19.1;
        if (a.id === "CTG") a.bal = 4.35;
      });
      /* đóng việc chưa cập nhật + 2 chưa khớp */
      QUEUE.forEach(function (q) {
        if (q.kind === "Chưa cập nhật") q.open = false;
        if (q.id === "q1" || q.id === "q2") q.open = false;
      });
      TXNS[3].match = true;
      TXNS[4].match = true;
      state.variancePct = 1.2;
      state.status = "Đã đồng bộ";
      HIST.unshift({
        t: new Date().toLocaleString("vi-VN"),
        src: "Feed NH · Sync",
        asOf: state.asOf.slice(5).replace("-", "/"),
        scope: ACCOUNTS.length + " TK",
        err: 0,
        st: "Thành công",
      });
      renderAll();
      flash("Đồng bộ xong · ngày " + state.asOf + " · chưa khớp " + unmatchedCount());
    });
  }

  var asOfInput = document.getElementById("data03-ngay-tham-chieu-input");
  if (asOfInput) {
    asOfInput.addEventListener("change", function () {
      state.asOf = asOfInput.value;
      paintKpis();
    });
  }

  /* CONTRACT: Nạp dữ liệu → modal preview 12 dòng + 1 lỗi */
  var importBtn = document.getElementById("data03-btn-import");
  if (importBtn) {
    importBtn.addEventListener("click", function () {
      paintImportPreview();
      openMask("data03-modal-import");
    });
  }
  var fp = document.getElementById("data03-file-pick");
  var fi = document.getElementById("data03-file-input");
  if (fp && fi) {
    fp.addEventListener("click", function (e) {
      e.preventDefault();
      fi.click();
    });
    fi.addEventListener("change", function () {
      var lab = document.getElementById("data03-import-file-label");
      if (lab) lab.textContent = fi.files && fi.files[0] ? "File: " + fi.files[0].name : "Bộ mẫu minh họa";
    });
  }
  var iv = document.getElementById("data03-import-validate");
  if (iv) {
    iv.addEventListener("click", function () {
      var err = document.getElementById("data03-import-errors");
      var bad = PREVIEW.filter(function (r) { return !r.ok; }).length;
      if (err) {
        err.textContent =
          bad +
          " lỗi dòng (expect_column_values_to_not_be_null · mã TK) — sửa trước khi nạp hoặc bỏ dòng lỗi.";
        err.style.display = "";
      }
      flash("Kiểm tra GE: " + bad + " lỗi dòng");
    });
  }
  var ic = document.getElementById("data03-import-confirm");
  if (ic) {
    ic.addEventListener("click", function () {
      /* +12 dòng GD từ preview (bỏ dòng lỗi) */
      PREVIEW.filter(function (r) { return r.ok; }).forEach(function (r) {
        TXNS.unshift({
          d: r.d + "/2026",
          acct: r.acct,
          memo: r.memo + " (nháp)",
          in: r.amt.indexOf("+") === 0 ? 0.1 : 0,
          out: r.amt.indexOf("−") === 0 || r.amt.indexOf("-") === 0 ? 0.1 : 0,
          match: true,
          src: "Nháp",
        });
      });
      state.draftLoaded = true;
      state.status = "Đã nạp nháp +" + (PREVIEW.length - 1) + " dòng";
      HIST.unshift({
        t: new Date().toLocaleString("vi-VN"),
        src: "Import CSV minh họa",
        asOf: state.asOf.slice(5).replace("-", "/"),
        scope: "12 dòng · 1 lỗi bỏ",
        err: 1,
        st: "Nháp",
      });
      closeMask("data03-modal-import");
      renderAll();
      flash("Nạp nháp +" + (PREVIEW.length - 1) + " dòng · bảng GD cập nhật");
    });
  }

  /* CONTRACT: Kiểm tra → modal quy tắc GE */
  var checkBtn = document.getElementById("data03-btn-check");
  if (checkBtn) {
    checkBtn.addEventListener("click", function () {
      var tb = document.getElementById("data03-check-body");
      if (tb) {
        var rules = [
          ["unmatched_count == 0", "0", String(unmatchedCount()), unmatchedCount() === 0],
          ["variance_pct ≤ mat", "≤ " + state.matPct, String(state.variancePct), state.variancePct <= state.matPct],
          ["stale_accounts == 0", "0", String(ACCOUNTS.filter(function (a) { return !a.ok; }).length), ACCOUNTS.every(function (a) { return a.ok; })],
          ["accounts ≥ 8", "≥ 8", String(ACCOUNTS.length), ACCOUNTS.length >= 8],
          ["ngày tham chiếu not null", "có", state.asOf, !!state.asOf],
        ];
        tb.innerHTML = rules
          .map(function (r) {
            return (
              "<tr><td>" +
              r[0] +
              '</td><td class="num">' +
              r[1] +
              '</td><td class="num">' +
              r[2] +
              "</td><td>" +
              (r[3]
                ? '<span class="badge badge-ok">Đạt</span>'
                : '<span class="badge badge-warn">Không đạt</span>') +
              "</td></tr>"
            );
          })
          .join("");
      }
      openMask("data03-modal-check");
      state.status = "Đã chạy kiểm tra";
      paintKpis();
    });
  }

  /* CONTRACT: Xuất → modal preview số dòng theo scope */
  var exportBtn = document.getElementById("data03-btn-export");
  function refreshExportPreview() {
    var scope = (document.getElementById("data03-export-scope") || {}).value || "accounts";
    var n =
      scope === "accounts" ? ACCOUNTS.length : scope === "txn" ? TXNS.length : openQueue();
    var prev = document.getElementById("data03-export-preview");
    if (prev) {
      prev.textContent =
        "Sẽ xuất " + n + " dòng · ngày dữ liệu " + state.asOf + " · minh họa (không tải file thật).";
    }
  }
  if (exportBtn) {
    exportBtn.addEventListener("click", function () {
      refreshExportPreview();
      openMask("data03-modal-export");
    });
  }
  var scopeSel = document.getElementById("data03-export-scope");
  if (scopeSel) scopeSel.addEventListener("change", refreshExportPreview);
  var ed = document.getElementById("data03-export-download");
  if (ed) {
    ed.addEventListener("click", function () {
      refreshExportPreview();
      closeMask("data03-modal-export");
      state.status = "Đã xuất minh họa";
      paintKpis();
      flash("Xuất xong · " + ((document.getElementById("data03-export-xem trước") || {}).textContent || ""));
    });
  }

  /* CONTRACT: Nạp nháp (publish draft) — đổi trạng thái cổng + lịch sử */
  var pubBtn = document.getElementById("data03-btn-publish");
  if (pubBtn) {
    pubBtn.addEventListener("click", function () {
      if (!gateOk()) {
        flash("Chặn: còn việc mở hoặc lệch > ngưỡng");
        return;
      }
      state.status = "Nháp đã phát hành";
      HIST.unshift({
        t: new Date().toLocaleString("vi-VN"),
        src: "PublishedDraft",
        asOf: state.asOf.slice(5).replace("-", "/"),
        scope: "Toàn bộ TK",
        err: 0,
        st: "Nháp nuôi CF-01",
      });
      renderAll();
      flash("Nạp nháp Đạt · nuôi MAIN-CF-01 · ≠ Đã chốt số");
    });
  }

  var filterBtn = document.getElementById("data03-btn-filter");
  if (filterBtn) filterBtn.addEventListener("click", function () { paintTxns(); flash("Đã lọc giao dịch"); });

  fillAcctFilter();
  paintImportPreview();
  renderAll();
})();
