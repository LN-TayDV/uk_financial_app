/* MAIN-DATA-06 — INTAKE-LIVE · bulk spine · BUTTON_CONTRACT */
(function () {
  "use strict";
  if (!document.getElementById("MAIN-DATA-06")) return;

  var asOf = "2026-07-11";
  var status = "Chưa đồng bộ";

  var ROWS = [
    { ky: "2026-Q2", bctc: 1, apar: 1, nh: 1, n: 42, gap: false },
    { ky: "2026-Q1", bctc: 1, apar: 1, nh: 0, n: 38, gap: false },
    { ky: "2025-Q4", bctc: 1, apar: 1, nh: 1, n: 40, gap: false },
    { ky: "2025-Q3", bctc: 1, apar: 0, nh: 1, n: 36, gap: false },
    { ky: "2025-Q2", bctc: 1, apar: 1, nh: 1, n: 41, gap: false },
    { ky: "2025-Q1", bctc: 1, apar: 1, nh: 1, n: 39, gap: false },
    { ky: "2024-Q4", bctc: 1, apar: 1, nh: 0, n: 35, gap: false },
    { ky: "2024-Q3", bctc: 0, apar: 0, nh: 0, n: 0, gap: true },
    { ky: "2024-Q2", bctc: 1, apar: 1, nh: 1, n: 37, gap: false },
    { ky: "2024-Q1", bctc: 0, apar: 1, nh: 1, n: 12, gap: true },
    { ky: "2023-Q4", bctc: 1, apar: 1, nh: 1, n: 33, gap: false },
    { ky: "2023-Q3", bctc: 1, apar: 1, nh: 1, n: 32, gap: false },
  ];

  var QUEUE = [
    { id: "q1", kind: "Lỗ kỳ", ky: "2024-Q3", text: "Thiếu B01/B02/B03", open: true },
    { id: "q2", kind: "Lỗ kỳ", ky: "2024-Q1", text: "Thiếu BCTC đầy đủ", open: true },
    { id: "q3", kind: "Thiếu nguồn", ky: "2026-Q1", text: "NH chưa đồng bộ", open: true },
  ];

  var PREV = [
    { n: 1, ky: "2023-Q4", f: "bctc_2023q4.xlsx", ok: true },
    { n: 2, ky: "2023-Q3", f: "bctc_2023q3.xlsx", ok: true },
    { n: 3, ky: "2024-Q3", f: "", ok: false },
    { n: 4, ky: "2023-Q2", f: "bctc_2023q2.xlsx", ok: true },
    { n: 5, ky: "2023-Q1", f: "bctc_2023q1.xlsx", ok: true },
    { n: 6, ky: "2022-Q4", f: "bctc_2022q4.xlsx", ok: true },
    { n: 7, ky: "2022-Q3", f: "bctc_2022q3.xlsx", ok: true },
    { n: 8, ky: "2022-Q2", f: "bctc_2022q2.xlsx", ok: true },
    { n: 9, ky: "2022-Q1", f: "bctc_2022q1.xlsx", ok: true },
    { n: 10, ky: "2021-Q4", f: "bctc_2021q4.xlsx", ok: true },
    { n: 11, ky: "2021-Q3", f: "bctc_2021q3.xlsx", ok: true },
    { n: 12, ky: "2021-Q2", f: "bctc_2021q2.xlsx", ok: true },
  ];

  function gaps() { return ROWS.filter(function (r) { return r.gap; }).length; }
  function oq() { return QUEUE.filter(function (q) { return q.open; }).length; }
  function pct() { return Math.round(((ROWS.length - gaps()) / ROWS.length) * 100); }
  function gate() { return oq() === 0 && gaps() === 0; }
  function prevOk() { return PREV.filter(function (r) { return r.ok; }).length; }

  function openM(id) {
    if (window.ProductModals && ProductModals.openHost) { ProductModals.openHost(id); return; }
    var m = document.getElementById(id); if (!m) return; m.hidden = false; m.classList.add("show");
  }
  function closeM(id) {
    if (window.ProductModals && ProductModals.close) { ProductModals.close(); return; }
    var m = document.getElementById(id); if (!m) return; m.hidden = true; m.classList.remove("show");
  }
  function flash(msg) {
    var el = document.getElementById("data06-flash");
    if (!el) return;
    el.textContent = msg;
    el.style.display = "inline-block";
    clearTimeout(flash._t);
    flash._t = setTimeout(function () { el.style.display = "none"; }, 3200);
  }

  [["data06-modal-import", ["data06-ix", "data06-ic"]], ["data06-modal-export", ["data06-ex", "data06-ec"]], ["data06-modal-check", ["data06-cx", "data06-cc"]]].forEach(function (x) {
    closeM(x[0]);
    x[1].forEach(function (id) {
      var b = document.getElementById(id);
      if (b) b.addEventListener("click", function () { closeM(x[0]); });
    });
    var m = document.getElementById(x[0]);
    if (m) m.addEventListener("click", function (e) { if (e.target === m) closeM(x[0]); });
  });

  function cell(v) {
    return v ? '<span class="badge badge-ok">Đủ</span>' : '<span class="badge badge-warn">Thiếu</span>';
  }

  function paintChart() {
    var el = document.getElementById("ech-data06");
    if (!el || typeof echarts === "undefined") return;
    var c = echarts.getInstanceByDom(el) || echarts.init(el);
    c.setOption({
      color: ["#0a5c45"],
      animation: false,
      grid: { left: 56, right: 12, top: 12, bottom: 28 },
      tooltip: { trigger: "axis" },
      xAxis: { type: "category", data: ROWS.map(function (r) { return r.ky; }), axisLabel: { rotate: 40, fontSize: 9 } },
      yAxis: { type: "value", name: "chỉ tiêu" },
      series: [{ type: "bar", data: ROWS.map(function (r) { return r.n; }), barMaxWidth: 16 }],
    });
  }

  function paint() {
    var tb = document.getElementById("data06-body");
    if (tb) {
      tb.innerHTML = ROWS.map(function (r) {
        return "<tr" + (r.gap ? ' class="is-alert-row"' : "") + "><td><strong>" + r.ky + "</strong></td><td>" + cell(r.bctc) + "</td><td>" + cell(r.apar) + "</td><td>" + cell(r.nh) + "</td><td>" + (r.gap ? '<span class="badge badge-warn">Lỗ kỳ</span>' : '<span class="badge badge-ok">OK</span>') + "</td></tr>";
      }).join("");
    }

    var qb = document.getElementById("data06-queue");
    if (qb) {
      var rows = QUEUE.filter(function (q) { return q.open; });
      qb.innerHTML = rows.length
        ? rows.map(function (q) {
            return "<tr><td>" + q.kind + "</td><td><strong>" + q.ky + "</strong></td><td>" + q.text + '</td><td><span class="badge badge-warn">Mở</span></td><td><button type="button" class="btn data06-res" data-id="' + q.id + '">Xử lý</button></td></tr>';
          }).join("")
        : '<tr><td colspan="5"><span class="badge badge-ok">Không lỗ kỳ</span></td></tr>';
      qb.querySelectorAll(".data06-res").forEach(function (b) {
        b.addEventListener("click", function () {
          var id = b.getAttribute("data-id");
          QUEUE.forEach(function (q) { if (q.id === id) q.open = false; });
          if (id === "q1") {
            ROWS.forEach(function (r) {
              if (r.ky === "2024-Q3") { r.gap = false; r.bctc = 1; r.apar = 1; r.nh = 1; r.n = 40; }
            });
          }
          if (id === "q2") {
            ROWS.forEach(function (r) {
              if (r.ky === "2024-Q1") { r.gap = false; r.bctc = 1; r.apar = 1; r.nh = 1; r.n = 38; }
            });
          }
          if (id === "q3") {
            ROWS.forEach(function (r) {
              if (r.ky === "2026-Q1") { r.nh = 1; r.n = 40; }
            });
          }
          status = oq() ? "Đang xử lý" : "Sạch hàng đợi";
          paint();
          flash("Đã xử lý · còn " + oq() + " việc · lỗ kỳ " + gaps() + " · biểu đồ vẽ lại");
        });
      });
    }

    var set = function (id, v) { var n = document.getElementById(id); if (n) n.innerHTML = v; };
    set("data06-kpi-n", ROWS.length + "");
    set("data06-kpi-gap", gaps() + "");
    set("data06-kpi-pct", pct() + "%");
    set("data06-kpi-ngay-tham-chieu", asOf);
    set("data06-kpi-gate", gate() ? '<span class="badge badge-ok">Mở</span>' : '<span class="badge badge-warn">Chặn</span>');
    set("data06-ngay-tham-chieu", asOf);
    set("data06-qc", oq() + "");

    var st = document.getElementById("data06-state");
    if (st) {
      st.textContent = gaps() ? gaps() + " lỗ kỳ" : status;
      st.className = "badge " + (gate() ? "badge-ok" : "badge-warn");
    }
    var pub = document.getElementById("data06-btn-publish");
    if (pub) pub.disabled = !gate();

    var ft = document.getElementById("data06-focus-title");
    var fb = document.getElementById("data06-focus-body");
    if (ft) {
      ft.textContent = gate()
        ? "Chuỗi kỳ đủ — có thể nạp nháp nuôi hồ sơ tín dụng."
        : "Còn " + oq() + " việc mở · " + gaps() + " lỗ kỳ trên chuỗi.";
    }
    if (fb) {
      fb.innerHTML = gate()
        ? '<ol class="fd-focus-list">' +
          "<li>Ngày tham chiếu <strong>" +
          asOf +
          "</strong> — chuỗi kỳ đã đủ, không còn lỗi dòng.</li>" +
          "<li>Nạp nháp nuôi hồ sơ tín dụng — chưa đồng nghĩa số đã chốt.</li>" +
          "<li>Việc tiếp: mở màn tín dụng để đọc dư địa và cam kết vay sau khi nạp.</li>" +
          "</ol>"
        : '<ol class="fd-focus-list">' +
          "<li>Còn <strong>" +
          oq() +
          "</strong> việc mở · <strong>" +
          gaps() +
          "</strong> lỗ kỳ trên chuỗi dữ liệu.</li>" +
          "<li>Cổng nạp nháp đang chặn — chưa nuôi được hồ sơ tín dụng.</li>" +
          "<li>Việc tiếp: xử lý hàng đợi hoặc đồng bộ lại trước khi nạp nháp.</li>" +
          "</ol>";
    }

    var feed = document.getElementById("data06-feed");
    if (feed) feed.innerHTML = "<strong>Nuôi:</strong> spine " + pct() + "% · ngày " + asOf + ' · lỗ kỳ ' + gaps() + ' — <a href="#MAIN-CFO-02">mở tín dụng</a>.';

    var prev = document.getElementById("data06-prev");
    if (prev) {
      prev.innerHTML = PREV.map(function (r) {
        return "<tr" + (r.ok ? "" : ' class="is-alert-row"') + "><td>" + r.n + "</td><td>" + r.ky + "</td><td>" + (r.f || "—") + "</td><td>" + (r.ok ? '<span class="badge badge-ok">Đạt</span>' : '<span class="badge badge-danger">Thiếu file</span>') + "</td></tr>";
      }).join("");
    }

    var iok = document.getElementById("data06-iok");
    if (iok) iok.textContent = "Nạp nháp (+" + prevOk() + " kỳ)";

    paintChart();
  }

  var syncBtn = document.getElementById("data06-btn-sync");
  if (syncBtn) {
    syncBtn.addEventListener("click", function () {
      var inp = document.getElementById("data06-ngay-tham-chieu-input");
      asOf = inp && inp.value ? inp.value : "2026-07-24";
      ROWS.forEach(function (r) {
        if (!r.gap) r.nh = 1;
        if (r.ky === "2026-Q1") { r.nh = 1; r.n = 40; }
      });
      QUEUE.forEach(function (q) { if (q.id === "q3") q.open = false; });
      status = "Đã đồng bộ";
      paint();
      flash("Đồng bộ spine · ngày " + asOf + " · lỗ kỳ " + gaps() + " · % đủ " + pct());
    });
  }

  var asOfInput = document.getElementById("data06-ngay-tham-chieu-input");
  if (asOfInput) {
    asOfInput.addEventListener("change", function () {
      asOf = asOfInput.value;
      document.getElementById("data06-ngay-tham-chieu").textContent = asOf;
      document.getElementById("data06-kpi-ngay-tham-chieu").textContent = asOf;
    });
  }

  var importBtn = document.getElementById("data06-btn-import");
  if (importBtn) importBtn.addEventListener("click", function () { paint(); openM("data06-modal-import"); });

  var fp = document.getElementById("data06-file-pick");
  var fi = document.getElementById("data06-file-input");
  if (fp && fi) {
    fp.addEventListener("click", function (e) { e.preventDefault(); fi.click(); });
    fi.addEventListener("change", function () {
      var lab = document.getElementById("data06-import-file-label");
      if (lab) lab.textContent = fi.files && fi.files[0] ? "File: " + fi.files[0].name : "Bộ mẫu bctc_bulk_12q.xlsx";
    });
  }

  var ival = document.getElementById("data06-ival");
  if (ival) {
    ival.addEventListener("click", function () {
      var err = document.getElementById("data06-import-errors");
      var bad = PREV.filter(function (r) { return !r.ok; }).length;
      if (err) err.textContent = bad + " lỗi dòng (expect_column_values_to_not_be_null · file B02)";
      flash("Kiểm tra GE: " + bad + " lỗi dòng");
    });
  }

  var iok = document.getElementById("data06-iok");
  if (iok) {
    iok.addEventListener("click", function () {
      var added = 0;
      PREV.filter(function (r) { return r.ok; }).forEach(function (r) {
        if (!ROWS.some(function (x) { return x.ky === r.ky; })) {
          ROWS.push({ ky: r.ky, bctc: 1, apar: 1, nh: 1, n: 34, gap: false });
          added += 1;
        }
      });
      status = "Đã nạp nháp +" + added + " kỳ";
      closeM("data06-modal-import");
      paint();
      flash("Nạp nháp +" + added + " kỳ · bảng " + ROWS.length + " dòng · biểu đồ vẽ lại");
    });
  }

  var checkBtn = document.getElementById("data06-btn-check");
  if (checkBtn) {
    checkBtn.addEventListener("click", function () {
      var tb = document.getElementById("data06-check");
      if (tb) {
        var rules = [
          ["gap_count == 0", "0", String(gaps()), gaps() === 0],
          ["queue_open == 0", "0", String(oq()), oq() === 0],
          ["rows ≥ 8", "≥ 8", String(ROWS.length), ROWS.length >= 8],
          ["preview ≥ 12", "≥ 12", String(PREV.length), PREV.length >= 12],
          ["ngày tham chiếu not null", "có", asOf, !!asOf],
        ];
        tb.innerHTML = rules.map(function (r) {
          return "<tr><td>" + r[0] + '</td><td class="num">' + r[1] + '</td><td class="num">' + r[2] + "</td><td>" + (r[3] ? '<span class="badge badge-ok">Đạt</span>' : '<span class="badge badge-warn">Không đạt</span>') + "</td></tr>";
        }).join("");
      }
      openM("data06-modal-check");
      status = "Đã chạy kiểm tra";
      paint();
    });
  }

  function refreshExport() {
    var scope = (document.getElementById("data06-export-scope") || {}).value || "all";
    var n = scope === "gaps" ? gaps() : ROWS.length;
    var ep = document.getElementById("data06-ep");
    if (ep) ep.textContent = "Sẽ xuất " + n + " kỳ · ngày " + asOf + " · minh họa.";
  }

  var exportBtn = document.getElementById("data06-btn-export");
  if (exportBtn) exportBtn.addEventListener("click", function () { refreshExport(); openM("data06-modal-export"); });
  var scopeSel = document.getElementById("data06-export-scope");
  if (scopeSel) scopeSel.addEventListener("change", refreshExport);

  var eok = document.getElementById("data06-eok");
  if (eok) eok.addEventListener("click", function () { closeM("data06-modal-export"); status = "Đã xuất minh họa"; paint(); flash("Xuất spine minh họa"); });

  var pubBtn = document.getElementById("data06-btn-publish");
  if (pubBtn) {
    pubBtn.addEventListener("click", function () {
      if (!gate()) { flash("Chặn: còn việc mở hoặc lỗ kỳ"); return; }
      status = "Nháp đã phát hành";
      paint();
      flash("Nạp nháp Đạt · nuôi MAIN-CFO-02 · ≠ Đã chốt số");
    });
  }

  paint();
})();
