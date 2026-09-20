/* MAIN-DATA-01 — match section.html BUTTON_CONTRACT */
(function () {
  "use strict";
  if (!document.getElementById("MAIN-DATA-01")) return;
  var asOf = "2026-07-11";
  var PACKS = [
    { id: "Phân tích DuPont", bctc: 1, nh: 0, ar: 0, ap: 0, vay: 0 },
    { id: "TS", bctc: 0, nh: 0, ar: 0, ap: 0, vay: 0 },
    { id: "CF-02", bctc: 0, nh: 1, ar: 1, ap: 1, vay: 0 },
    { id: "Z-Score", bctc: 1, nh: 0, ar: 0, ap: 0, vay: 0 },
    { id: "APAR", bctc: 0, nh: 0, ar: 1, ap: 0, vay: 0 },
    { id: "Giá trị hiện tại ròng (NPV)", bctc: 1, nh: 0, ar: 0, ap: 0, vay: 0 },
    { id: "VB-11", bctc: 0, nh: 1, ar: 0, ap: 0, vay: 0 },
    { id: "Home", bctc: 1, nh: 1, ar: 1, ap: 0, vay: 0 },
  ];
  var QUEUE = [
    { id: "q1", pack: "CF-02", text: "Thiếu lịch vay", open: true },
    { id: "q2", pack: "TS", text: "Lỗ kỳ 2024-Q3", open: true },
    { id: "q3", pack: "Phân tích DuPont", text: "BCTC kỳ trước chưa cập nhật", open: true },
    { id: "q4", pack: "APAR", text: "Công nợ phải trả (AP) snapshot cũ", open: true },
  ];
  var PREVIEW = [
    { n: 1, src: "MISA", pack: "Phân tích DuPont", ky: "2026-Q2", ok: true },
    { n: 2, src: "Excel AR", pack: "APAR", ky: "2026-Q2", ok: true },
    { n: 3, src: "Feed NH", pack: "CF-02", ky: "2026-Q2", ok: true },
    { n: 4, src: "", pack: "Vay", ky: "2026-Q2", ok: false },
    { n: 5, src: "BCTC", pack: "Điểm Z (Z-Score)", ky: "2026-Q1", ok: true },
    { n: 6, src: "AP", pack: "APAR", ky: "2026-Q1", ok: true },
    { n: 7, src: "NH", pack: "VB-11", ky: "2026-Q2", ok: true },
    { n: 8, src: "BCTC", pack: "Giá trị hiện tại ròng (NPV)", ky: "2026-Q2", ok: true },
    { n: 9, src: "Home", pack: "Home", ky: "2026-Q2", ok: true },
  ];
  function cell(v) {
    return v ? '<span class="status-dot ok"></span>Đủ' : '<span class="status-dot err"></span>Thiếu';
  }
  function pct(p) {
    var keys = ["bctc", "nh", "ar", "ap", "vay"];
    return Math.round((keys.filter(function (k) { return p[k]; }).length / keys.length) * 100);
  }
  function missCount() {
    var n = 0;
    PACKS.forEach(function (p) {
      ["bctc", "nh", "ar", "ap", "vay"].forEach(function (k) { if (!p[k]) n++; });
    });
    return n;
  }
  function readyCount() { return PACKS.filter(function (p) { return pct(p) >= 60; }).length; }
  function openQ() { return QUEUE.filter(function (q) { return q.open; }).length; }
  function gateOk() { return openQ() === 0 && readyCount() >= 6; }
  function openMask(id) {
    if (window.ProductModals && ProductModals.openHost) { ProductModals.openHost(id); return; }
    var m = document.getElementById(id); if (!m) return; m.hidden = false; m.classList.add("show");
  }
  function closeMask(id) {
    if (window.ProductModals && ProductModals.close) { ProductModals.close(); return; }
    var m = document.getElementById(id); if (!m) return; m.hidden = true; m.classList.remove("show");
  }
  function wire(id, xs) {
    closeMask(id);
    (xs || []).forEach(function (c) {
      var b = document.getElementById(c);
      if (b) b.addEventListener("click", function () { closeMask(id); });
    });
  }
  wire("data01-modal-import", ["data01-import-x", "data01-import-cancel"]);
  wire("data01-modal-export", ["data01-export-x", "data01-export-cancel"]);
  wire("data01-modal-check", ["data01-check-x", "data01-check-close"]);
  function flash(msg) {
    var el = document.getElementById("data01-flash");
    if (!el) return;
    el.textContent = msg; el.style.display = "inline-block";
    clearTimeout(flash._t);
    flash._t = setTimeout(function () { el.style.display = "none"; }, 2800);
  }
  function paint() {
    var tb = document.getElementById("data01-matrix-body");
    if (tb) {
      tb.innerHTML = PACKS.map(function (p) {
        var pr = pct(p);
        return "<tr><td><strong>" + p.id + "</strong></td><td>" + cell(p.bctc) + "</td><td>" + cell(p.nh) + "</td><td>" + cell(p.ar) + "</td><td>" + cell(p.ap) + "</td><td>" + cell(p.vay) + '</td><td class="num">' + pr + "%</td><td>" + (pr >= 60 ? '<span class="badge badge-ok">Đủ</span>' : '<span class="badge badge-warn">Thiếu</span>') + "</td></tr>";
      }).join("");
    }
    var qb = document.getElementById("data01-queue-body");
    if (qb) {
      var rows = QUEUE.filter(function (q) { return q.open; });
      qb.innerHTML = rows.length ? rows.map(function (q) {
        return "<tr><td>" + q.text + "</td><td>" + q.pack + '</td><td>Mở</td><td><button type="button" class="btn data01-res" data-id="' + q.id + '">Xử lý</button></td></tr>';
      }).join("") : '<tr><td colspan="4"><span class="badge badge-ok">Hàng đợi sạch</span></td></tr>';
      qb.querySelectorAll(".data01-res").forEach(function (b) {
        b.addEventListener("click", function () {
          var id = b.getAttribute("data-id");
          QUEUE.forEach(function (q) { if (q.id === id) q.open = false; });
          if (id === "q1") PACKS.filter(function (p) { return p.id === "CF-02"; }).forEach(function (p) { p.vay = 1; });
          if (id === "q2") PACKS.filter(function (p) { return p.id === "TS"; }).forEach(function (p) { p.bctc = 1; });
          if (id === "q3") PACKS.filter(function (p) { return p.id === "Phân tích DuPont"; }).forEach(function (p) { p.bctc = 1; });
          if (id === "q4") PACKS.filter(function (p) { return p.id === "APAR"; }).forEach(function (p) { p.ap = 1; });
          paint(); flash("Đã xử lý · còn " + openQ());
        });
      });
    }
    var set = function (id, v) { var n = document.getElementById(id); if (n) n.innerHTML = v; };
    set("data01-kpi-ready", readyCount() + "/" + PACKS.length);
    set("data01-kpi-miss", String(missCount()));
    set("data01-kpi-gap", String(openQ() ? 2 : 0));
    set("data01-kpi-ngay-tham-chieu", asOf);
    set("data01-kpi-gate", gateOk() ? '<span class="badge badge-ok">Mở</span>' : '<span class="badge badge-warn">Chặn</span>');
    set("data01-ngay-tham-chieu", asOf);
    set("data01-qcount", String(openQ()));
    var st = document.getElementById("data01-state");
    if (st) { st.textContent = gateOk() ? "Sẵn sàng nháp" : "Thiếu nguồn"; st.className = "badge " + (gateOk() ? "badge-ok" : "badge-warn"); }
    var pub = document.getElementById("data01-btn-publish");
    if (pub) pub.disabled = !gateOk();
    var feed = document.getElementById("data01-feed");
    if (feed) {
      var ngayThamChieu = asOf;
      feed.innerHTML = "<strong>Nuôi quyết định:</strong> " + readyCount() + "/" + PACKS.length + " pack đủ · ngày tham chiếu " + ngayThamChieu + ' — <a href="#MAIN-CFO-02">mở tín dụng</a>.';
    }
    var el = document.getElementById("ech-data01-ready");
    if (el && typeof echarts !== "undefined") {
      var c = echarts.getInstanceByDom(el) || echarts.init(el);
      c.setOption({ color: ["#0a5c45"], animation: false, grid: { left: 72, right: 12, top: 8, bottom: 28 }, xAxis: { type: "value", max: 100 }, yAxis: { type: "category", data: PACKS.map(function (p) { return p.id; }), inverse: true }, series: [{ type: "bar", data: PACKS.map(pct), barMaxWidth: 12 }] });
    }
    var prev = document.getElementById("data01-import-preview");
    if (prev) prev.innerHTML = PREVIEW.map(function (r) {
      return "<tr" + (r.ok ? "" : ' class="is-alert-row"') + "><td>" + r.n + "</td><td>" + (r.src || "—") + "</td><td>" + r.pack + "</td><td>" + r.ky + "</td><td>" + (r.ok ? '<span class="badge badge-ok">Đạt</span>' : '<span class="badge badge-warn">Thiếu file</span>') + "</td></tr>";
    }).join("");
  }
  document.getElementById("data01-btn-sync").addEventListener("click", function () {
    asOf = "2026-07-24";
    PACKS.forEach(function (p) { p.nh = 1; p.ar = 1; });
    QUEUE.forEach(function (q) { if (q.id === "q3" || q.id === "q4") q.open = false; });
    paint(); flash("Đồng bộ · ngày " + asOf + " · pack đủ " + readyCount());
  });
  document.getElementById("data01-btn-import").addEventListener("click", function () { paint(); openMask("data01-modal-import"); });
  document.getElementById("data01-import-ok").addEventListener("click", function () {
    PACKS.forEach(function (p) { p.bctc = 1; p.ap = 1; });
    closeMask("data01-modal-import"); paint(); flash("Nạp nháp +8 ô nguồn");
  });
  document.getElementById("data01-btn-check").addEventListener("click", function () {
    var tb = document.getElementById("data01-check-body");
    if (tb) tb.innerHTML = "<tr><td>pack_ready ≥ 6</td><td>" + (readyCount() >= 6 ? '<span class="badge badge-ok">Đạt</span>' : '<span class="badge badge-warn">Không</span>') + "</td></tr><tr><td>queue_open == 0</td><td>" + (openQ() === 0 ? '<span class="badge badge-ok">Đạt</span>' : '<span class="badge badge-warn">Không</span>') + "</td></tr>";
    openMask("data01-modal-check");
  });
  document.getElementById("data01-btn-export").addEventListener("click", function () {
    var p = document.getElementById("data01-export-prev");
    if (p) p.textContent = "Xuất " + PACKS.length + " pack · ngày " + asOf;
    openMask("data01-modal-export");
  });
  document.getElementById("data01-export-ok").addEventListener("click", function () { closeMask("data01-modal-export"); flash("Đã xuất minh họa"); });
  document.getElementById("data01-btn-publish").addEventListener("click", function () {
    if (!gateOk()) return flash("Chặn cổng nháp");
    flash("Nháp hub đã phát hành · nuôi CFO-02"); paint();
  });
  paint();
})();
