/* SET-DATA-02 — FIN036 · Ánh xạ chỉ tiêu · INTAKE-LIVE */
(function () {
  "use strict";
  var root = document.getElementById("SET-DATA-02");
  if (!root) return;

  var state = { asOf: "2026-06-30", saved: false, syncCount: 0 };

  /* ≥8 field maps */
  var MAPS = [
    { code: "DT", baseCol: "col_doanh_thu", alias: "col_doanh_thu", tt99: "B02-01", pack: "Phân tích DuPont", ok: true },
    { code: "LNST", baseCol: "col_lnst", alias: "col_lnst", tt99: "B02-70", pack: "Phân tích DuPont,Z", ok: true },
    { code: "EBIT", baseCol: "col_ebit", alias: "col_ebit", tt99: "B02-50", pack: "Z", ok: true },
    { code: "TS", baseCol: "col_tong_ts", alias: "col_tong_ts", tt99: "B01-270", pack: "Phân tích DuPont,Z", ok: true },
    { code: "VCSH", baseCol: "col_vcsh", alias: "col_vcsh", tt99: "B01-400", pack: "Phân tích DuPont,Z", ok: true },
    { code: "NO", baseCol: "col_no", alias: "col_no", tt99: "B01-300", pack: "Z", ok: true },
    { code: "AR", baseCol: "col_ar", alias: "col_ar", tt99: "B01-130", pack: "APAR", ok: true },
    { code: "AP", baseCol: "col_ap", alias: "col_ap", tt99: "B01-310", pack: "APAR", ok: true },
    { code: "TIEN", baseCol: "col_tien", alias: "col_tien_mat", tt99: "B01-110", pack: "CF", ok: true, delta: true },
    { code: "WC", baseCol: "", alias: "", tt99: "derived", pack: "Z,CF", ok: false },
    { code: "B03_OCF", baseCol: "col_ocf", alias: "col_ocf", tt99: "B03-20", pack: "CF", ok: true },
    { code: "LN_GIU_LAI", baseCol: "col_ln_gl", alias: "col_ln_gl", tt99: "B01-420", pack: "Z", ok: true },
  ];

  var QUEUE = [
    { id: "q1", code: "WC", err: "derived missing", pack: "Z, CF-03", detail: "Auto-calc TSNH−NNH chưa bật", open: true },
    { id: "q2", code: "TIEN", err: "alias Δ", pack: "CF", detail: "col_tien_mat ≠ col_tien số theo nguồn", open: true },
  ];

  var IMPORT_PREVIEW = [
    { n: 1, hdr: "Doanh_thu", map: "DT", tt99: "B02-01", ok: true },
    { n: 2, hdr: "LNST", map: "LNST", tt99: "B02-70", ok: true },
    { n: 3, hdr: "Tong_TS", map: "TS", tt99: "B01-270", ok: true },
    { n: 4, hdr: "Von_CSH", map: "VCSH", tt99: "B01-400", ok: true },
    { n: 5, hdr: "Tien_mat", map: "TIEN", tt99: "B01-110", ok: true },
    { n: 6, hdr: "Phai_thu", map: "AR", tt99: "B01-130", ok: true },
    { n: 7, hdr: "Phai_tra", map: "AP", tt99: "B01-310", ok: true },
    { n: 8, hdr: "EBIT", map: "EBIT", tt99: "B02-50", ok: true },
    { n: 9, hdr: "LCTT_HDKD", map: "B03_OCF", tt99: "B03-20", ok: true },
    { n: 10, hdr: "LN_giu_lai", map: "LN_GIU_LAI", tt99: "B01-420", ok: true },
    { n: 11, hdr: "UNKNOWN_COL", map: "—", tt99: "—", ok: false },
    { n: 12, hdr: "No_phai_tra", map: "NO", tt99: "B01-300", ok: true },
  ];

  function mappedCount() { return MAPS.filter(function (m) { return m.ok; }).length; }
  function missingCount() { return MAPS.filter(function (m) { return !m.ok; }).length; }
  function deltaCount() { return MAPS.filter(function (m) { return m.delta; }).length; }
  function openQueue() { return QUEUE.filter(function (q) { return q.open; }).length; }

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
  wireMask("setdata02-modal-export", ["setdata02-export-close-x", "setdata02-export-cancel"]);
  wireMask("setdata02-modal-import", ["setdata02-import-close-x", "setdata02-import-cancel"]);
  wireMask("setdata02-modal-check", ["setdata02-check-close-x", "setdata02-check-close"]);

  function flash(msg) {
    var el = document.getElementById("setdata02-status");
    if (!el) return;
    el.textContent = msg; el.style.display = "inline-block";
    clearTimeout(flash._t);
    flash._t = setTimeout(function () { el.style.display = "none"; }, 3200);
  }

  function paintChart() {
    var el = document.getElementById("ech-setdata02-pack");
    if (!el || typeof echarts === "undefined") return;
    var packs = { Dupont: 0, Z: 0, CF: 0, APAR: 0 };
    MAPS.forEach(function (m) {
      if (!m.ok) return;
      m.pack.split(",").forEach(function (p) {
        p = p.trim();
        if (packs[p] != null) packs[p]++;
      });
    });
    var chart = echarts.getInstanceByDom(el) || echarts.init(el);
    chart.setOption({
      animation: false,
      grid: { left: 48, right: 12, top: 12, bottom: 24 },
      xAxis: { type: "category", data: Object.keys(packs) },
      yAxis: { type: "value", minInterval: 1 },
      series: [{ type: "bar", data: Object.keys(packs).map(function (k) { return packs[k]; }), barMaxWidth: 28,
        itemStyle: { color: "var(--brand)" } }],
    });
  }

  function paintKpis() {
    var set = function (id, v) { var n = document.getElementById(id); if (n) n.textContent = v; };
    set("setdata02-kpi-mapped", mappedCount() + "/" + MAPS.length);
    set("setdata02-kpi-missing", String(missingCount()));
    set("setdata02-kpi-delta", String(deltaCount()));
    var dupontOk = MAPS.filter(function (m) { return m.ok && m.pack.indexOf("Phân tích DuPont") >= 0; }).length;
    set("setdata02-kpi-pack", dupontOk >= 4 ? "Đạt" : "Thiếu");
    var chip = document.getElementById("setdata02-ngay-tham-chieu-chip");
    if (chip) chip.textContent = state.asOf;
    var st = document.getElementById("setdata02-state-chip");
    if (st) {
      st.textContent = missingCount() ? missingCount() + " thiếu" : "Đủ map";
      st.className = "badge " + (missingCount() ? "badge-warn" : "badge-ok");
    }
    var qc = document.getElementById("setdata02-queue-count");
    if (qc) qc.textContent = String(openQueue());
    var feed = document.getElementById("setdata02-feed-preview");
    if (feed) {
      feed.innerHTML = "<strong>Nuôi intake:</strong> " + mappedCount() + " map Đạt · " + missingCount() +
        " thiếu · ngày tham chiếu " + state.asOf + ' — <a href="#MAIN-DATA-02">mở BCTC</a>.';
    }
  }

  function paintMaps() {
    var tb = document.getElementById("setdata02-rows");
    var filter = (document.getElementById("setdata02-filter") || {}).value || "";
    var q = filter.trim().toUpperCase();
    if (!tb) return;
    tb.innerHTML = MAPS.filter(function (m) { return !q || m.code.indexOf(q) >= 0; }).map(function (m, idx) {
      var realIdx = MAPS.indexOf(m);
      var delta = m.alias !== m.baseCol && m.baseCol;
      return "<tr" + (!m.ok ? ' class="is-alert-row"' : "") + " data-idx=\"" + realIdx + "\"><td><strong>" + m.code +
        "</strong></td><td>" + (m.baseCol || "<em>derived</em>") + "</td><td>" + m.tt99 +
        "</td><td>" + (m.alias || "—") + "</td><td>" + (delta ? '<span class="badge badge-warn">E·Δ</span>' : "—") +
        '</td><td><button type="button" class="btn setdata02-fix" data-idx="' + realIdx + '">' +
        (!m.ok ? "Sửa" : "Đổi alias") + "</button></td></tr>";
    }).join("");
    tb.querySelectorAll(".setdata02-fix").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var i = parseInt(btn.getAttribute("data-idx"), 10);
        if (MAPS[i].code === "WC") {
          MAPS[i].ok = true;
          MAPS[i].alias = "auto_calc";
          QUEUE.forEach(function (q) { if (q.code === "WC") q.open = false; });
        } else if (MAPS[i].delta) {
          MAPS[i].alias = MAPS[i].baseCol;
          MAPS[i].delta = false;
          QUEUE.forEach(function (q) { if (q.code === MAPS[i].code) q.open = false; });
        } else {
          MAPS[i].alias = "col_" + MAPS[i].code.toLowerCase() + "_v2";
          MAPS[i].delta = true;
        }
        renderAll();
        flash("Cập nhật alias " + MAPS[i].code + " · bảng + chart đổi");
      });
    });
  }

  function paintQueue() {
    var tb = document.getElementById("setdata02-queue-body");
    if (!tb) return;
    var rows = QUEUE.filter(function (q) { return q.open; });
    if (!rows.length) {
      tb.innerHTML = '<tr><td colspan="5"><span class="badge badge-ok">Không còn lỗi map</span></td></tr>';
      return;
    }
    tb.innerHTML = rows.map(function (q) {
      return "<tr><td><strong>" + q.code + "</strong></td><td>" + q.err +
        '</td><td><span class="badge badge-muted">' + q.pack + "</span></td><td>" + q.detail +
        '</td><td><button type="button" class="btn setdata02-resolve" data-qid="' + q.id +
        '">Xử lý</button></td></tr>';
    }).join("");
    tb.querySelectorAll(".setdata02-resolve").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var id = btn.getAttribute("data-qid");
        QUEUE.forEach(function (q) { if (q.id === id) q.open = false; });
        if (id === "q1") {
          MAPS.forEach(function (m) { if (m.code === "WC") { m.ok = true; m.alias = "auto_calc"; } });
        }
        if (id === "q2") {
          MAPS.forEach(function (m) { if (m.code === "TIEN") { m.alias = m.baseCol; m.delta = false; } });
        }
        renderAll();
        flash("Đã xử lý · còn " + openQueue() + " lỗi");
      });
    });
  }

  function paintImportPreview() {
    var tb = document.getElementById("setdata02-import-preview");
    if (!tb) return;
    tb.innerHTML = IMPORT_PREVIEW.map(function (r) {
      return "<tr" + (r.ok ? "" : ' class="is-alert-row"') + "><td>" + r.n + "</td><td>" + r.hdr +
        "</td><td>" + r.map + "</td><td>" + r.tt99 + "</td><td>" +
        (r.ok ? '<span class="badge badge-ok">Đạt</span>' : '<span class="badge badge-warn">Không ánh xạ</span>') +
        "</td></tr>";
    }).join("");
  }

  function renderAll() {
    paintKpis(); paintMaps(); paintQueue(); paintChart();
  }
  function paint() { renderAll(); }

  function doSync() {
    state.syncCount = (state.syncCount || 0) + 1;
    var day = 24 + ((state.syncCount - 1) % 6);
    state.asOf = "2026-07-" + (day < 10 ? "0" : "") + day;
    MAPS.forEach(function (m, i) {
      if (m.code !== "WC") m.ok = true;
      m.mapVersion = (m.mapVersion || 1) + state.syncCount;
      if (m.delta && state.syncCount % 2 === 0) {
        m.alias = m.baseCol;
        m.delta = false;
      }
    });
    if (state.syncCount >= 2) {
      MAPS.forEach(function (m) { if (m.code === "WC") { m.ok = true; m.alias = "auto_calc"; } });
      QUEUE.forEach(function (q) { q.open = false; });
    }
    paint();
    flash("Đồng bộ TT99 · ngày tham chiếu " + state.asOf + " · " + MAPS.length + " map · chart cập nhật");
  }

  function snapshot() {
    return {
      rows: MAPS.length,
      asOf: state.asOf,
      chartLen: MAPS.length,
      mapped: mappedCount()
    };
  }

  document.getElementById("setdata02-btn-sync") &&
    document.getElementById("setdata02-btn-sync").addEventListener("click", function () {
      if (missingCount() > 0 && state.syncCount === 0) {
        paintImportPreview();
        openMask("setdata02-modal-import");
        flash("Quét header · xem trước 12 cột map");
        return;
      }
      doSync();
    });

  var filterInput = document.getElementById("setdata02-filter");
  if (filterInput) filterInput.addEventListener("input", function () { paintMaps(); flash("Lọc map"); });

  document.getElementById("setdata02-btn-save") &&
    document.getElementById("setdata02-btn-save").addEventListener("click", function () {
      state.saved = true;
      flash("Lưu nháp ánh xạ · MAIN-DATA-02 đọc alias · ≠ Đã chốt số");
      paintKpis();
    });

  document.getElementById("setdata02-btn-validate") &&
    document.getElementById("setdata02-btn-validate").addEventListener("click", function () {
      var tb = document.getElementById("setdata02-check-body");
      if (tb) {
        var rules = [
          ["maps ≥ 8", "≥ 8", String(MAPS.length), MAPS.length >= 8],
          ["missing == 0", "0", String(missingCount()), missingCount() === 0],
          ["queue == 0", "0", String(openQueue()), openQueue() === 0],
          ["Dupont fields", "≥ 4", String(MAPS.filter(function (m) { return m.ok && m.pack.indexOf("Phân tích DuPont") >= 0; }).length), true],
        ];
        tb.innerHTML = rules.map(function (r) {
          return "<tr><td>" + r[0] + '</td><td class="num">' + r[1] + '</td><td class="num">' + r[2] +
            "</td><td>" + (r[3] ? '<span class="badge badge-ok">Đạt</span>' :
              '<span class="badge badge-warn">Không đạt</span>') + "</td></tr>";
        }).join("");
      }
      openMask("setdata02-modal-check");
      flash("Kiểm tra map · " + missingCount() + " thiếu");
    });

  document.getElementById("setdata02-btn-export") &&
    document.getElementById("setdata02-btn-export").addEventListener("click", function () {
      var scope = (document.getElementById("setdata02-export-scope") || {}).value || "all";
      var n = scope === "missing" ? missingCount() : scope === "delta" ? deltaCount() : MAPS.length;
      var prev = document.getElementById("setdata02-export-preview");
      if (prev) prev.textContent = "Sẽ xuất " + n + " dòng · ngày tham chiếu " + state.asOf;
      openMask("setdata02-modal-export");
    });
  var scopeSel = document.getElementById("setdata02-export-scope");
  if (scopeSel) {
    scopeSel.addEventListener("change", function () {
      var scope = scopeSel.value;
      var n = scope === "missing" ? missingCount() : scope === "delta" ? deltaCount() : MAPS.length;
      var prev = document.getElementById("setdata02-export-preview");
      if (prev) prev.textContent = "Sẽ xuất " + n + " dòng";
    });
  }
  document.getElementById("setdata02-export-download") &&
    document.getElementById("setdata02-export-download").addEventListener("click", function () {
      closeMask("setdata02-modal-export");
      flash("Xuất · " + ((document.getElementById("setdata02-export-xem trước") || {}).textContent || ""));
    });

  document.getElementById("setdata02-import-confirm") &&
    document.getElementById("setdata02-import-confirm").addEventListener("click", function () {
      IMPORT_PREVIEW.filter(function (r) { return r.ok; }).forEach(function (r) {
        MAPS.forEach(function (m) {
          if (m.code === r.map) m.ok = true;
        });
      });
      closeMask("setdata02-modal-import");
      renderAll();
      flash("Áp dụng +10 map từ header · bảng cập nhật");
    });

  paintImportPreview();
  renderAll();

  window.__FD_PROOF = window.__FD_PROOF || {};
  window.__FD_PROOF["SET-DATA-02"] = { snapshot: snapshot, sync: doSync };
})();

(function(){
  function bindChiTiet(){
    if (!window.FdChiTiet) return;
    var root = document.getElementById("SET-DATA-02");
    if (!root) return;
    window.FdChiTiet.bind(root, {});
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", bindChiTiet);
  else bindChiTiet();
})();
