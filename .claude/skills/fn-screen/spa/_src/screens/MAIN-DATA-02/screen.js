/* MAIN-DATA-02 — INTAKE-LIVE · Bộ BCTC · dataset dày · FIN019 pattern */
(function () {
  "use strict";
  var root = document.getElementById("MAIN-DATA-02");
  if (!root) return;

  var state = {
    period: "2026-Q2",
    version: "v3",
    status: "Chưa validate",
    validated: false,
    published: false,
  };

  /* ≥8 chỉ tiêu B02 + flat union */
  var INDICATORS = [
    { code: "DT", label: "Doanh thu thuần", val: 180, pack: "Phân tích DuPont, Số ngày thu tiền bình quân (DSO)", delta: 12.4, err: null, tab: "B02" },
    { code: "LNST", label: "Lợi nhuận sau thuế", val: 22.14, pack: "Phân tích DuPont, Z", delta: 8.1, err: null, tab: "B02" },
    { code: "Lợi nhuận trước lãi vay và thuế (EBIT)", label: "LN trước thuế & lãi", val: 28.5, pack: "Z", delta: 6.3, err: null, tab: "B02" },
    { code: "TS", label: "Tổng tài sản", val: 420, pack: "Phân tích DuPont", delta: 3.2, err: null, tab: "B02" },
    { code: "VCSH", label: "Vốn chủ sở hữu", val: 195, pack: "Phân tích DuPont, Z", delta: 5.0, err: null, tab: "B02" },
    { code: "NO", label: "Nợ phải trả", val: 225, pack: "Z", delta: 1.8, err: null, tab: "B02" },
    { code: "TS_NHANH", label: "Tài sản ngắn hạn", val: 290, pack: "Current", delta: 2.1, err: null, tab: "flat" },
    { code: "NO_NHANH", label: "Nợ ngắn hạn", val: 123, pack: "Current", delta: 0.9, err: null, tab: "flat" },
    { code: "phải thu khách hàng", label: "Phải thu KH", val: 28.45, pack: "WC, APAR", delta: 4.2, err: null, tab: "flat" },
    { code: "phải trả người bán", label: "Phải trả NCC", val: 19.68, pack: "WC, APAR", delta: -1.5, err: null, tab: "flat" },
    { code: "TIEN", label: "Tiền & tương đương", val: 154.23, pack: "CF", delta: 6.6, err: null, tab: "flat" },
    { code: "WC", label: "Vốn lưu động ròng", val: null, pack: "Z, CF-03", delta: null, err: "V-BCTC-02", tab: "flat" },
    { code: "B03_OCF", label: "LCTT HĐKD", val: 18.4, pack: "CF-03", delta: 11.0, err: null, tab: "flat" },
    { code: "LN_GIU_LAI", label: "LN giữ lại", val: 55, pack: "Z X2", delta: 3.8, err: null, tab: "flat" },
  ];

  var B01 = [
    { label: "A. TÀI SẢN NGẮN HẠN", val: 290, bold: true },
    { label: "  I. Tiền và các khoản tương đương tiền", val: 154.23 },
    { label: "  II. Phải thu ngắn hạn KH", val: 28.45 },
    { label: "  III. Hàng tồn kho", val: 95 },
    { label: "  IV. Tài sản ngắn hạn khác", val: 12.32 },
    { label: "B. TÀI SẢN DÀI HẠN", val: 130, bold: true },
    { label: "  I. Tài sản cố định", val: 125 },
    { label: "  II. Tài sản dài hạn khác", val: 5 },
    { label: "TỔNG CỘNG TÀI SẢN", val: 420, total: true },
    { label: "C. NỢ PHẢI TRẢ", val: 225, bold: true },
    { label: "  I. Nợ ngắn hạn", val: 123 },
    { label: "  II. Nợ dài hạn", val: 102 },
    { label: "D. VỐN CHỦ SỞ HỮU", val: 195, bold: true },
    { label: "TỔNG CỘNG NGUỒN VỐN", val: 420, total: true },
  ];

  var B03 = [
    { label: "I. LCTT từ HĐKD", val: null, bold: true },
    { label: "  Lợi nhuận trước thuế", val: 27.68 },
    { label: "  Khấu hao TSCĐ", val: 8 },
    { label: "  Thay đổi phải thu", val: -3.2 },
    { label: "  Thay đổi hàng tồn kho", val: -6.5 },
    { label: "  Thay đổi phải trả", val: 2.9 },
    { label: "LCTT thuần từ HĐKD", val: 18.4, bold: true },
    { label: "II. LCTT từ HĐĐT", val: -3.32, bold: true },
    { label: "III. LCTT từ HĐTC", val: -5.5, bold: true },
    { label: "LCTT thuần trong kỳ", val: 9.58 },
    { label: "Tiền đầu kỳ", val: 144.65 },
    { label: "Tiền cuối kỳ", val: 154.23, total: true },
  ];

  var QUEUE = [
    { id: "q1", code: "WC", rule: "V-BCTC-02", detail: "Thiếu giá trị — auto-calc TSNH−NNH", tab: "flat", open: true },
    { id: "q2", code: "WC", rule: "expect_not_null", detail: "col_WC null trong import", tab: "B02", open: true },
  ];

  var VERSIONS = [
    { v: "v3", period: "2026-Q2", t: "15/07/2026 14:20", who: "Nguyễn Văn A (KTT)", hash: "a1b2c3d4", st: "Đang dùng", active: true,
      diff: "DT: 178,5 → 180 tỷ (+1,5)\nLNST: 21,9 → 22,14 tỷ (+240 tr)\nLý do: cập nhật chốt kế toán" },
    { v: "v2", period: "2026-Q2", t: "10/07/2026 09:05", who: "Nguyễn Văn A (KTT)", hash: "9f8e7d6c", st: "Đã thay thế", active: false,
      diff: "WC: — → V-BCTC-02 (lỗi)\nNO: 224,5 → 225 tỷ (+500 tr)" },
    { v: "v1", period: "2026-Q2", t: "05/07/2026 08:30", who: "Trần Thị B (QTV)", hash: "3c4d5e6f", st: "Đã thay thế", active: false,
      diff: "Import đầu tiên kỳ 2026-Q2 — bctc_q2_2026.json" },
    { v: "v1", period: "2026-Q1", t: "01/04/2026 09:00", who: "Trần Thị B (QTV)", hash: "7a8b9c0d", st: "Đã chốt Đã chốt số", active: false,
      diff: "Baseline kỳ trước cho Δ% tab B02" },
  ];

  var PREVIEW = [
    { n: 1, code: "DT", val: "180 tỷ", tab: "B02", ok: true },
    { n: 2, code: "LNST", val: "22,14 tỷ", tab: "B02", ok: true },
    { n: 3, code: "EBIT", val: "28,5 tỷ", tab: "B02", ok: true },
    { n: 4, code: "TS", val: "420 tỷ", tab: "B02", ok: true },
    { n: 5, code: "VCSH", val: "195 tỷ", tab: "B02", ok: true },
    { n: 6, code: "NO", val: "225 tỷ", tab: "B02", ok: true },
    { n: 7, code: "WC", val: "—", tab: "flat", ok: false },
    { n: 8, code: "AR", val: "28,45 tỷ", tab: "flat", ok: true },
    { n: 9, code: "AP", val: "19,68 tỷ", tab: "flat", ok: true },
    { n: 10, code: "TIEN", val: "154,23 tỷ", tab: "flat", ok: true },
    { n: 11, code: "B03_OCF", val: "18,4 tỷ", tab: "flat", ok: true },
    { n: 12, code: "LN_GIU_LAI", val: "55 tỷ", tab: "flat", ok: true },
  ];

  function fmtT(n) {
    if (n == null) return "—";
    return String(n).replace(".", ",") + " tỷ";
  }
  function fmtNum(n) {
    if (n == null) return "—";
    return (n * 1e9).toLocaleString("vi-VN");
  }
  function errorCount() {
    return INDICATORS.filter(function (i) { return i.err; }).length;
  }
  function openQueue() {
    return QUEUE.filter(function (q) { return q.open; }).length;
  }
  function gateOk() {
    return openQueue() === 0 && errorCount() === 0;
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
  wireMask("data02-modal-import", ["data02-import-close-x", "data02-import-cancel"]);
  wireMask("data02-modal-export", ["data02-export-close-x", "data02-export-cancel"]);
  wireMask("data02-modal-check", ["data02-check-close-x", "data02-check-close"]);
  wireMask("data02-diff-modal", ["data02-diff-close-x", "data02-diff-close"]);

  function flash(msg) {
    var el = document.getElementById("data02-zone1-status");
    if (!el) return;
    el.textContent = msg;
    el.style.display = "inline-block";
    clearTimeout(flash._t);
    flash._t = setTimeout(function () { el.style.display = "none"; }, 3200);
  }

  function paintChart() {
    var el = document.getElementById("ech-data02-b02");
    if (!el || typeof echarts === "undefined") return;
    var b02 = INDICATORS.filter(function (i) { return i.tab === "B02" && i.val != null; });
    var names = b02.map(function (i) { return i.code; });
    var vals = b02.map(function (i) { return i.val; });
    var c = echarts.getInstanceByDom(el) || echarts.init(el);
    c.setOption({
      color: ["var(--brand)"],
      animation: false,
      grid: { left: 48, right: 16, top: 8, bottom: 24 },
      tooltip: { trigger: "axis" },
      xAxis: { type: "category", data: names, axisLabel: { fontSize: 10 } },
      yAxis: { type: "value", name: "tỷ ₫" },
      series: [{ type: "bar", data: vals, barMaxWidth: 28 }],
    });
  }

  function paintKpis() {
    var valid = INDICATORS.filter(function (i) { return !i.err; }).length;
    var errs = errorCount();
    var oq = openQueue();
    var set = function (id, html) {
      var n = document.getElementById(id);
      if (n) n.innerHTML = html;
    };
    set("data02-kpi-valid", valid + "/" + INDICATORS.length);
    set("data02-kpi-errors", String(errs));
    var dEl = document.getElementById("data02-kpi-delta");
    if (dEl) {
      var avg = INDICATORS.filter(function (i) { return i.delta != null; }).reduce(function (s, i) { return s + i.delta; }, 0) / 10;
      dEl.textContent = "+" + String(avg.toFixed(1)).replace(".", ",") + "%";
      dEl.className = "val pos";
    }
    set("data02-kpi-version", state.version);
    set("data02-kpi-gate", gateOk() ? '<span class="badge badge-ok">Mở</span>' : '<span class="badge badge-warn">Chặn</span>');
    var chip = document.getElementById("data02-period-chip");
    if (chip) chip.textContent = state.period;
    var st = document.getElementById("data02-state-chip");
    if (st) {
      st.textContent = state.status;
      st.className = "badge " + (gateOk() ? "badge-ok" : "badge-warn");
    }
    var pub = document.getElementById("data02-btn-publish");
    if (pub) pub.disabled = !gateOk();
    var qc = document.getElementById("data02-queue-count");
    if (qc) qc.textContent = String(oq);
    var ft = document.getElementById("data02-focus-title");
    var fb = document.getElementById("data02-focus-body");
    if (ft) {
      ft.textContent = gateOk()
        ? "Báo cáo tài chính đã sạch — có thể phát hành nháp để nuôi phân tích DuPont / Z."
        : "Còn " + errs + " lỗi dòng và " + oq + " việc trong hàng đợi — chưa phát hành nháp.";
    }
    if (fb) {
      fb.innerHTML = gateOk()
        ? '<ol class="fd-focus-list">' +
          "<li>Kiểm tra hợp lệ đã đạt — bộ chỉ tiêu phẳng đủ cho kỳ <strong>" +
          state.period +
          "</strong>.</li>" +
          "<li>Phát hành nháp nuôi phân tích DuPont / Z — chưa đồng nghĩa số đã chốt.</li>" +
          '<li>Việc tiếp: mở ma trận sẵn sàng dữ liệu để xác nhận nguồn nuôi quyết định.</li>' +
          "</ol>"
        : '<ol class="fd-focus-list">' +
          "<li>Còn <strong>" +
          errs +
          "</strong> lỗi dòng · <strong>" +
          oq +
          "</strong> việc hàng đợi — cổng phát hành đang chặn.</li>" +
          "<li>Điểm nghẽn điển hình: vốn lưu động ròng thiếu hoặc lỗi tính tự động — sửa trước khi phát hành.</li>" +
          "<li>Việc tiếp: xử lý hàng đợi lỗi validate; phát hành nháp chưa phải chứng nhận số.</li>" +
          "</ol>";
    }
    var feed = document.getElementById("data02-feed-preview");
    if (feed) {
      feed.innerHTML = "<strong>Nuôi quyết định:</strong> " + valid + " chỉ tiêu hợp lệ · lỗi " + errs +
        " · kỳ " + state.period + ' — <a href="#MAIN-DATA-01">ma trận sẵn sàng</a>.';
    }
  }

  function rowClass(ind) {
    return ind.err ? ' class="is-alert-row"' : "";
  }

  function paintFlat() {
    var tb = document.getElementById("data02-flat-body");
    if (!tb) return;
    tb.innerHTML = INDICATORS.slice(0, 10).map(function (i) {
      return "<tr" + rowClass(i) + "><td><code>" + i.code + "</code></td><td>" + i.label +
        '</td><td class="num">' + fmtT(i.val) + '</td><td><span class="badge badge-muted">' + i.pack +
        "</span></td><td>" + (i.err ? '<span class="badge badge-danger">' + i.err + "</span>" : "—") + "</td></tr>";
    }).join("");
  }

  function paintPhang() {
    var tb = document.getElementById("data02-phang-body");
    if (!tb) return;
    tb.innerHTML = INDICATORS.map(function (i) {
      return "<tr" + rowClass(i) + "><td><code>" + i.code + "</code></td><td>" + i.label +
        '</td><td class="num">' + fmtNum(i.val) + '</td><td><span class="badge badge-muted">' + i.pack +
        "</span></td><td>" + (i.err ? '<span class="badge badge-danger">' + i.err + "</span>" : "—") + "</td></tr>";
    }).join("");
  }

  function paintB02() {
    var tb = document.getElementById("data02-b02-body");
    if (!tb) return;
    var b02 = INDICATORS.filter(function (i) { return i.tab === "B02" || i.code === "WC"; });
    tb.innerHTML = b02.map(function (i) {
      return "<tr" + rowClass(i) + "><td>" + i.code + "</td><td>" + i.label +
        '</td><td class="num">' + fmtT(i.val) + '</td><td><span class="badge badge-cert">' + i.pack +
        '</span></td><td class="' + (i.delta > 0 ? "pos" : "neg") + '">' +
        (i.delta != null ? (i.delta > 0 ? "+" : "") + String(i.delta).replace(".", ",") + "%" : "—") +
        "</td><td>" + (i.err ? '<span class="badge badge-danger">' + i.err + "</span>" : "—") + "</td></tr>";
    }).join("");
  }

  function paintB01() {
    var tb = document.getElementById("data02-b01-body");
    if (!tb) return;
    tb.innerHTML = B01.map(function (r) {
      var cls = r.total ? ' style="background:var(--brand);color:var(--panel)"' : r.bold ? ' class="is-soft-row"' : "";
      return "<tr" + cls + "><td" + (r.bold ? "><strong>" + r.label + "</strong>" : ">" + r.label) +
        '</td><td class="num">' + (r.bold || r.total ? "<strong>" + fmtT(r.val) + "</strong>" : fmtT(r.val)) + "</td></tr>";
    }).join("");
  }

  function paintB03() {
    var tb = document.getElementById("data02-b03-body");
    if (!tb) return;
    tb.innerHTML = B03.map(function (r) {
      var cls = r.total ? ' style="background:var(--brand);color:var(--panel)"' : r.bold ? ' class="is-soft-row"' : "";
      return "<tr" + cls + "><td" + (r.bold || r.total ? "><strong>" + r.label + "</strong>" : ">" + r.label) +
        '</td><td class="num">' + (r.val != null ? fmtT(r.val) : "") + "</td></tr>";
    }).join("");
  }

  function paintQueue() {
    var tb = document.getElementById("data02-queue-body");
    if (!tb) return;
    var rows = QUEUE.filter(function (q) { return q.open; });
    if (!rows.length) {
      tb.innerHTML = '<tr><td colspan="6"><span class="badge badge-ok">Không còn lỗi mở</span></td></tr>';
      return;
    }
    tb.innerHTML = rows.map(function (q) {
      return "<tr><td><strong>" + q.code + "</strong></td><td>" + q.rule + "</td><td>" + q.detail +
        '</td><td><span class="badge badge-muted">' + q.tab +
        '</span></td><td><span class="badge badge-warn">Mở</span></td><td>' +
        '<button type="button" class="btn data02-resolve" data-qid="' + q.id + '">Sửa</button></td></tr>';
    }).join("");
    tb.querySelectorAll(".data02-resolve").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var id = btn.getAttribute("data-qid");
        QUEUE.forEach(function (q) { if (q.id === id) q.open = false; });
        if (id === "q1" || id === "q2") {
          INDICATORS.forEach(function (i) {
            if (i.code === "WC") {
              i.val = 167;
              i.err = null;
              i.delta = 2.1;
            }
          });
        }
        state.status = openQueue() ? "Đang xử lý" : "Đã validate";
        state.validated = openQueue() === 0;
        renderAll();
        flash("Đã sửa WC · auto-calc 167 tỷ · còn " + openQueue() + " lỗi");
      });
    });
  }

  function paintVersions() {
    var tb = document.getElementById("data02-version-body");
    if (!tb) return;
    tb.innerHTML = VERSIONS.map(function (v) {
      return "<tr" + (v.active ? ' class="is-soft-row"' : "") + "><td><strong>" + v.v +
        "</strong></td><td>" + v.period + "</td><td>" + v.t + "</td><td>" + v.who +
        '</td><td><code>' + v.hash + '</code></td><td><span class="badge ' +
        (v.active ? "badge-cert" : "badge-muted") + '">' + v.st +
        '</span></td><td><button type="button" class="btn btn-ghost data02-diff-btn" data-version="' +
        v.v + " · " + v.period + '" data-diff="' + v.diff.replace(/"/g, "&quot;") +
        '">Xem diff</button></td></tr>';
    }).join("");
    tb.querySelectorAll(".data02-diff-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var dv = document.getElementById("data02-diff-version");
        var dc = document.getElementById("data02-diff-content");
        if (dv) dv.textContent = btn.getAttribute("data-version");
        if (dc) dc.textContent = btn.getAttribute("data-diff");
        openMask("data02-diff-modal");
      });
    });
  }

  function paintImportPreview() {
    var tb = document.getElementById("data02-import-preview");
    if (!tb) return;
    tb.innerHTML = PREVIEW.map(function (r) {
      return "<tr" + (r.ok ? "" : ' class="is-alert-row"') + "><td>" + r.n + "</td><td>" + r.code +
        '</td><td class="num">' + r.val + '</td><td><span class="badge badge-muted">' + r.tab +
        "</span></td><td>" + (r.ok ? '<span class="badge badge-ok">Đạt</span>' :
          '<span class="badge badge-danger">V-BCTC-02</span>') + "</td></tr>";
    }).join("");
  }

  function renderAll() {
    paintKpis();
    paintFlat();
    paintPhang();
    paintB02();
    paintB01();
    paintB03();
    paintQueue();
    paintVersions();
    paintChart();
  }

  /* Tabs */
  var tabsRoot = document.getElementById("data02-tabs");
  if (tabsRoot) {
    var tabs = tabsRoot.querySelectorAll(".tab");
    var panels = {
      phang: document.getElementById("panel-phang"),
      b01: document.getElementById("panel-b01"),
      b02: document.getElementById("panel-b02"),
      b03: document.getElementById("panel-b03"),
      version: document.getElementById("panel-version"),
    };
    tabs.forEach(function (t) {
      t.addEventListener("click", function () {
        tabs.forEach(function (x) { x.classList.remove("active"); });
        t.classList.add("active");
        var mode = t.getAttribute("data-tab");
        Object.keys(panels).forEach(function (k) {
          if (panels[k]) panels[k].classList.toggle("show", k === mode);
        });
        flash("Tab " + t.textContent.trim());
      });
    });
  }

  var periodSel = document.getElementById("data02-period");
  if (periodSel) {
    periodSel.addEventListener("change", function () {
      state.period = periodSel.value;
      paintKpis();
      flash("Đổi kỳ → " + state.period);
    });
  }

  var importBtn = document.getElementById("data02-btn-import");
  if (importBtn) {
    importBtn.addEventListener("click", function () {
      paintImportPreview();
      openMask("data02-modal-import");
    });
  }

  var fp = document.getElementById("data02-file-pick");
  var fi = document.getElementById("data02-file-input");
  if (fp && fi) {
    fp.addEventListener("click", function (e) { e.preventDefault(); fi.click(); });
    fi.addEventListener("change", function () {
      var lab = document.getElementById("data02-import-file-label");
      if (lab) lab.textContent = fi.files && fi.files[0] ? "File: " + fi.files[0].name : "Bộ mẫu minh họa";
    });
  }

  var iv = document.getElementById("data02-import-validate");
  if (iv) {
    iv.addEventListener("click", function () {
      var err = document.getElementById("data02-import-errors");
      var bad = PREVIEW.filter(function (r) { return !r.ok; }).length;
      if (err) err.textContent = bad + " lỗi dòng (V-BCTC-02 · WC thiếu giá trị)";
      flash("Kiểm tra import: " + bad + " lỗi");
    });
  }

  var ic = document.getElementById("data02-import-confirm");
  if (ic) {
    ic.addEventListener("click", function () {
      PREVIEW.filter(function (r) { return r.ok; }).forEach(function (r) {
        INDICATORS.forEach(function (ind) {
          if (ind.code === r.code && ind.val == null) ind.val = 100;
        });
      });
      state.status = "Đã nạp nháp";
      closeMask("data02-modal-import");
      renderAll();
      flash("Nạp nháp 11 chỉ tiêu · WC vẫn lỗi");
    });
  }

  var checkBtn = document.getElementById("data02-btn-validate");
  if (checkBtn) {
    checkBtn.addEventListener("click", function () {
      var tb = document.getElementById("data02-check-body");
      if (tb) {
        var rules = [
          ["error_count == 0", "0", String(errorCount()), errorCount() === 0],
          ["indicators ≥ 8", "≥ 8", String(INDICATORS.length), INDICATORS.length >= 8],
          ["TS = NV (B01)", "420 tỷ", "420 tỷ", true],
          ["TIEN khớp CF-01", "154,23 tỷ", fmtT(154.23), true],
          ["queue open == 0", "0", String(openQueue()), openQueue() === 0],
        ];
        tb.innerHTML = rules.map(function (r) {
          return "<tr><td>" + r[0] + '</td><td class="num">' + r[1] + '</td><td class="num">' + r[2] +
            "</td><td>" + (r[3] ? '<span class="badge badge-ok">Đạt</span>' :
              '<span class="badge badge-warn">Không đạt</span>') + "</td></tr>";
        }).join("");
      }
      state.status = "Đã chạy kiểm tra";
      state.validated = true;
      openMask("data02-modal-check");
      renderAll();
    });
  }

  var diffBtn = document.getElementById("data02-btn-diff-period");
  if (diffBtn) {
    diffBtn.addEventListener("click", function () {
      var dv = document.getElementById("data02-diff-version");
      var dc = document.getElementById("data02-diff-content");
      if (dv) dv.textContent = state.period + " vs 2026-Q1";
      if (dc) {
        dc.innerHTML =
          '<ol class="fd-focus-list">' +
          "<li>Doanh thu thuần tăng khoảng <strong>12,4%</strong> — từ 160 tỷ lên 180 tỷ.</li>" +
          "<li>Lợi nhuận sau thuế tăng khoảng <strong>8,1%</strong> — từ 20,5 tỷ lên 22,14 tỷ.</li>" +
          "<li>Tổng tài sản tăng khoảng <strong>3,2%</strong> — từ 407 tỷ lên 420 tỷ.</li>" +
          "<li>Vốn lưu động ròng vẫn thiếu trên bộ phẳng — cần sửa trước khi phát hành.</li>" +
          "<li>Tiền cuối kỳ khoảng <strong>154,23 tỷ</strong> — khớp số tham chiếu kỳ dữ liệu tiền.</li>" +
          "</ol>";
      }
      openMask("data02-diff-modal");
      flash("So sánh " + state.period + " vs Q1");
    });
  }

  var exportBtn = document.getElementById("data02-btn-export");
  function refreshExportPreview() {
    var scope = (document.getElementById("data02-export-scope") || {}).value || "flat";
    var n = scope === "flat" ? INDICATORS.length : scope === "full" ? INDICATORS.length + B01.length + B03.length : errorCount();
    var prev = document.getElementById("data02-export-preview");
    if (prev) prev.textContent = "Sẽ xuất " + n + " dòng · kỳ " + state.period + " · minh họa.";
  }
  if (exportBtn) {
    exportBtn.addEventListener("click", function () {
      refreshExportPreview();
      openMask("data02-modal-export");
    });
  }
  var scopeSel = document.getElementById("data02-export-scope");
  if (scopeSel) scopeSel.addEventListener("change", refreshExportPreview);
  var ed = document.getElementById("data02-export-download");
  if (ed) {
    ed.addEventListener("click", function () {
      refreshExportPreview();
      closeMask("data02-modal-export");
      state.status = "Đã xuất minh họa";
      paintKpis();
      flash("Xuất xong · " + ((document.getElementById("data02-export-xem trước") || {}).textContent || ""));
    });
  }

  var pubBtn = document.getElementById("data02-btn-publish");
  if (pubBtn) {
    pubBtn.addEventListener("click", function () {
      if (!gateOk()) { flash("Chặn: còn lỗi WC"); return; }
      state.status = "Nháp đã phát hành";
      state.published = true;
      state.version = "v4";
      VERSIONS.unshift({
        v: "v4", period: state.period, t: new Date().toLocaleString("vi-VN"), who: "Nguyễn Văn A (KTT)",
        hash: "d4e5f6a7", st: "Nháp nuôi Dupont", active: true,
        diff: "Phát hành nháp nháp sau validate sạch · ≠ Đã chốt số",
      });
      VERSIONS.forEach(function (v, i) { if (i > 0) v.active = false; });
      renderAll();
      flash("Phát hành nháp nháp Đạt · v4 · nuôi MAIN-DATA-01 · ≠ Đã chốt số");
    });
  }

  paintImportPreview();
  renderAll();
})();
