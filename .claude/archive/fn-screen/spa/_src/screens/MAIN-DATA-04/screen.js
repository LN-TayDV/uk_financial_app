/* MAIN-DATA-04 — công nợ mở live */
(function () {
  "use strict";
  if (!document.getElementById("MAIN-DATA-04")) return;
  var asOf = "2026-07-10";
  var ROWS = [
    { p: "KH ABC Corp", t: "AR", v: 12.4, due: "15/08", src: "Excel", ok: true },
    { p: "KH XYZ", t: "AR", v: 8.2, due: "20/07", src: "ERP", ok: false },
    { p: "KH Delta", t: "AR", v: 5.1, due: "01/09", src: "Excel", ok: true },
    { p: "KH Omega", t: "AR", v: 3.8, due: "12/07", src: "ERP", ok: false },
    { p: "NCC Thép MN", t: "AP", v: 6.5, due: "30/07", src: "Excel", ok: true },
    { p: "NCC Logistics", t: "AP", v: 2.2, due: "05/08", src: "ERP", ok: true },
    { p: "NCC Bao bì", t: "AP", v: 1.4, due: "18/07", src: "Excel", ok: false },
    { p: "KH Miền Bắc", t: "AR", v: 9.0, due: "22/08", src: "Feed", ok: true },
    { p: "NCC Điện", t: "AP", v: 0.9, due: "10/07", src: "ERP", ok: false },
    { p: "KH Retail", t: "AR", v: 4.3, due: "28/07", src: "Excel", ok: true },
  ];
  var QUEUE = [
    { id: "q1", p: "KH XYZ", text: "Thiếu hóa đơn đối ứng", open: true },
    { id: "q2", p: "KH Omega", text: "Quá hạn chưa khớp", open: true },
    { id: "q3", p: "NCC Bao bì", text: "Mã NCC trống", open: true },
    { id: "q4", p: "NCC Điện", text: "Lệch số với GL", open: true },
  ];
  var PREV = [
    { n: 1, p: "KH mới A", t: "AR", v: "1,2", ok: true },
    { n: 2, p: "KH mới B", t: "AR", v: "0,8", ok: true },
    { n: 3, p: "NCC mới C", t: "AP", v: "0,5", ok: true },
    { n: 4, p: "KH mới D", t: "AR", v: "2,1", ok: true },
    { n: 5, p: "", t: "AR", v: "0,3", ok: false },
    { n: 6, p: "NCC mới E", t: "AP", v: "1,0", ok: true },
    { n: 7, p: "KH mới F", t: "AR", v: "0,6", ok: true },
    { n: 8, p: "KH mới G", t: "AR", v: "1,5", ok: true },
    { n: 9, p: "NCC mới H", t: "AP", v: "0,4", ok: true },
    { n: 10, p: "KH mới I", t: "AR", v: "0,9", ok: true },
    { n: 11, p: "NCC mới J", t: "AP", v: "0,7", ok: true },
    { n: 12, p: "KH mới K", t: "AR", v: "1,1", ok: true },
  ];

  function um() { return ROWS.filter(function (r) { return !r.ok; }).length; }
  function oq() { return QUEUE.filter(function (q) { return q.open; }).length; }
  function sum(t) {
    return ROWS.filter(function (r) { return r.t === t; }).reduce(function (a, b) { return a + b.v; }, 0);
  }
  function gate() { return oq() === 0 && um() === 0; }
  function openM(id) {
    if (window.ProductModals && ProductModals.openHost) { ProductModals.openHost(id); return; }
    var m = document.getElementById(id); if (!m) return; m.hidden = false; m.classList.add("show");
  }
  function closeM(id) {
    if (window.ProductModals && ProductModals.close) { ProductModals.close(); return; }
    var m = document.getElementById(id); if (!m) return; m.hidden = true; m.classList.remove("show");
  }
  [["data04-modal-import", ["data04-ix", "data04-ic"]], ["data04-modal-export", ["data04-ex", "data04-ec"]], ["data04-modal-check", ["data04-cx", "data04-cc"]]].forEach(function (x) {
    closeM(x[0]);
    x[1].forEach(function (id) {
      var b = document.getElementById(id);
      if (b) b.addEventListener("click", function () { closeM(x[0]); });
    });
  });

  function paint() {
    var tb = document.getElementById("data04-body");
    if (tb) {
      tb.innerHTML = ROWS.map(function (r) {
        return "<tr" + (r.ok ? "" : ' class="is-current-row"') + "><td>" + r.p + "</td><td>" + r.t + '</td><td class="num">' + String(r.v).replace(".", ",") + " tỷ</td><td>" + r.due + '</td><td><span class="badge badge-muted">' + r.src + "</span></td><td>" + (r.ok ? '<span class="badge badge-ok">Khớp</span>' : '<span class="badge badge-warn">Chưa khớp</span>') + "</td></tr>";
      }).join("");
    }
    var qb = document.getElementById("data04-queue");
    if (qb) {
      var rows = QUEUE.filter(function (q) { return q.open; });
      qb.innerHTML = rows.length ? rows.map(function (q) {
        return "<tr><td>" + q.text + "</td><td>" + q.p + '</td><td><button type="button" class="btn data04-res" data-id="' + q.id + '">Xử lý</button></td></tr>';
      }).join("") : '<tr><td colspan="3"><span class="badge badge-ok">Sạch</span></td></tr>';
      qb.querySelectorAll(".data04-res").forEach(function (b) {
        b.addEventListener("click", function () {
          var id = b.getAttribute("data-id");
          QUEUE.forEach(function (q) { if (q.id === id) q.open = false; });
          ROWS.forEach(function (r) {
            if ((id === "q1" && r.p.indexOf("XYZ") >= 0) || (id === "q2" && r.p.indexOf("Omega") >= 0) || (id === "q3" && r.p.indexOf("Bao bì") >= 0) || (id === "q4" && r.p.indexOf("Điện") >= 0)) r.ok = true;
          });
          paint(); flash("Xử lý xong · còn " + oq());
        });
      });
    }
    var set = function (id, v) { var n = document.getElementById(id); if (n) n.innerHTML = v; };
    set("data04-kpi-n", String(ROWS.length));
    set("data04-kpi-um", String(um()));
    set("data04-kpi-ar", String(sum("AR").toFixed(1)).replace(".", ",") + " tỷ");
    set("data04-kpi-ap", String(sum("AP").toFixed(1)).replace(".", ",") + " tỷ");
    set("data04-kpi-gate", gate() ? '<span class="badge badge-ok">Mở</span>' : '<span class="badge badge-warn">Chặn</span>');
    set("data04-ngay-tham-chieu", asOf);
    set("data04-qc", String(oq()));
    var st = document.getElementById("data04-state");
    if (st) { st.textContent = gate() ? "Sẵn sàng" : "Chưa khớp"; st.className = "badge " + (gate() ? "badge-ok" : "badge-warn"); }
    var pub = document.getElementById("data04-btn-publish");
    if (pub) pub.disabled = !gate();
    var feed = document.getElementById("data04-feed");
    if (feed) feed.innerHTML = "<strong>Nuôi:</strong> APAR-01 · " + ROWS.length + " dòng · chưa khớp " + um() + ' — <a href="#MAIN-APAR-01">mở phải thu</a>.';
    var el = document.getElementById("ech-data04");
    if (el && typeof echarts !== "undefined") {
      var c = echarts.getInstanceByDom(el) || echarts.init(el);
      c.setOption({ color: ["#0a5c45"], animation: false, grid: { left: 110, right: 12, top: 8, bottom: 24 }, xAxis: { type: "value" }, yAxis: { type: "category", data: ROWS.map(function (r) { return r.p; }), inverse: true, axisLabel: { fontSize: 10 } }, series: [{ type: "bar", data: ROWS.map(function (r) { return r.v; }), barMaxWidth: 12 }] });
    }
    var prev = document.getElementById("data04-prev");
    if (prev) prev.innerHTML = PREV.map(function (r) {
      return "<tr" + (r.ok ? "" : ' class="is-alert-row"') + "><td>" + r.n + "</td><td>" + (r.p || "—") + "</td><td>" + r.t + '</td><td class="num">' + r.v + "</td><td>" + (r.ok ? '<span class="badge badge-ok">Đạt</span>' : '<span class="badge badge-warn">Lỗi</span>') + "</td></tr>";
    }).join("");
  }

  document.getElementById("data04-btn-sync").addEventListener("click", function () {
    asOf = "2026-07-24";
    QUEUE.forEach(function (q) { if (q.id === "q1" || q.id === "q2") q.open = false; });
    ROWS.forEach(function (r) { if (r.p.indexOf("XYZ") >= 0 || r.p.indexOf("Omega") >= 0) r.ok = true; });
    paint(); flash("Đồng bộ · ngày " + asOf + " · chưa khớp " + um());
  });
  document.getElementById("data04-btn-import").addEventListener("click", function () { paint(); openM("data04-modal-import"); });
  document.getElementById("data04-iok").addEventListener("click", function () {
    PREV.filter(function (r) { return r.ok; }).forEach(function (r, i) {
      ROWS.push({ p: r.p, t: r.t, v: 0.5 + i * 0.1, due: "30/08", src: "Nháp", ok: true });
    });
    closeM("data04-modal-import"); paint(); flash("Nạp +" + (PREV.length - 1) + " dòng");
  });
  document.getElementById("data04-btn-check").addEventListener("click", function () {
    document.getElementById("data04-check").innerHTML = "chưa khớp=" + um() + " · hàng đợi việc=" + oq() + (gate() ? " → Đạt" : " → Không đạt");
    openM("data04-modal-check");
  });
  document.getElementById("data04-btn-export").addEventListener("click", function () {
    document.getElementById("data04-ep").textContent = "Xuất " + ROWS.length + " dòng · " + asOf;
    openM("data04-modal-export");
  });
  document.getElementById("data04-eok").addEventListener("click", function () { closeM("data04-modal-export"); flash("Đã xuất"); });
  document.getElementById("data04-btn-publish").addEventListener("click", function () {
    if (!gate()) return flash("Chặn");
    flash("Nháp công nợ nuôi APAR");
  });
  paint();
  /* echarts.init() lúc load có thể chạy khi section còn display:none (0×0) → không tạo canvas.
     Vẽ lại khi user thật sự vào màn này (section đã có kích thước). */
  window.addEventListener("hashchange", function () {
    if ((location.hash || "").replace(/^#/, "").split("?")[0] === "MAIN-DATA-04") paint();
  });
})();
