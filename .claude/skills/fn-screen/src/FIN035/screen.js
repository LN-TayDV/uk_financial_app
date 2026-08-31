/* SET-DATA-01 — FIN035 · Kết nối nguồn · INTAKE-LIVE */
(function () {
  "use strict";
  var root = document.getElementById("SET-DATA-01");
  if (!root) return;

  var state = { asOf: "2026-07-11", saved: false, syncCount: 0 };

  /* ≥8 nguồn */
  var SOURCES = [
    { id: "MISA-BCTC", label: "MISA — BCTC", channel: "upload", cls: "B ERP", st: "ok", lastSync: "11/07/2026 08:12", schedule: "Hàng quý ngày 01" },
    { id: "EXCEL-APAR", label: "Excel — Công nợ mở", channel: "upload", cls: "B file", st: "ok", lastSync: "10/07/2026 17:40", schedule: "Không nhắc" },
    { id: "FAST-BANK", label: "Fast Accounting — Sao kê NH", channel: "api", cls: "B API", st: "warn", lastSync: "09/07/2026 06:00", schedule: "Hàng ngày 06:00" },
    { id: "MISA-GL", label: "MISA — Sổ cái GL", channel: "api", cls: "B ERP", st: "ok", lastSync: "11/07/2026 07:30", schedule: "Hàng ngày 07:00" },
    { id: "EXCEL-BUDGET", label: "Excel — Ngân sách", channel: "upload", cls: "B file", st: "ok", lastSync: "08/07/2026 14:00", schedule: "Hàng tháng ngày 05" },
    { id: "API-TAX", label: "Cổng thuế — GTGT", channel: "api", cls: "B API", st: "ok", lastSync: "10/07/2026 09:00", schedule: "Hàng tháng ngày 20" },
    { id: "EMAIL-INVOICE", label: "Email — Hóa đơn NCC", channel: "email", cls: "B email", st: "ok", lastSync: "11/07/2026 11:20", schedule: "Realtime" },
    { id: "FAST-PAYROLL", label: "Fast — Bảng lương", channel: "api", cls: "B API", st: "warn", lastSync: "07/07/2026 18:00", schedule: "Hàng tháng ngày 28" },
    { id: "MISA-INVENTORY", label: "MISA — Tồn kho", channel: "upload", cls: "B ERP", st: "ok", lastSync: "11/07/2026 06:45", schedule: "Hàng tuần T2" },
  ];

  var PACKS = [
    { pack: "Phân tích DuPont", source: "MISA — BCTC", st: "ok", srcId: "MISA-BCTC" },
    { pack: "Z-score", source: "MISA — BCTC", st: "ok", srcId: "MISA-BCTC" },
    { pack: "CF / Thanh khoản", source: "Fast Accounting — Sao kê NH", st: "warn", srcId: "FAST-BANK" },
    { pack: "APAR / Công nợ", source: "Excel — Công nợ mở", st: "ok", srcId: "EXCEL-APAR" },
    { pack: "Budget drivers", source: "Excel — Ngân sách", st: "ok", srcId: "EXCEL-BUDGET" },
    { pack: "Payroll CF", source: "Fast — Bảng lương", st: "warn", srcId: "FAST-PAYROLL" },
  ];

  var QUEUE = [
    { id: "q1", src: "FAST-BANK", err: "Token sắp hết hạn", detail: "Gia hạn OAuth trước 12/07", pack: "CF", open: true },
    { id: "q2", src: "FAST-PAYROLL", err: "Stale 4 ngày", detail: "Chưa đồng bộ bảng lương T7", pack: "Payroll CF", open: true },
  ];

  function countStatus() {
    var ok = 0, warn = 0;
    SOURCES.forEach(function (s) { if (s.st === "ok") ok++; else warn++; });
    return { ok: ok, warn: warn };
  }
  function openQueue() { return QUEUE.filter(function (q) { return q.open; }).length; }
  function latestSync() {
    return SOURCES.reduce(function (best, s) {
      return s.lastSync > best ? s.lastSync : best;
    }, "");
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
    closeMask(id);
    (closes || []).forEach(function (cid) {
      var b = document.getElementById(cid);
      if (b) b.addEventListener("click", function () { closeMask(id); });
    });
    var m = document.getElementById(id);
    if (m) m.addEventListener("click", function (e) { if (e.target === m) closeMask(id); });
  }
  wireMask("setdata01-modal-export", ["setdata01-export-close-x", "setdata01-export-cancel"]);
  wireMask("setdata01-modal-check", ["setdata01-check-close-x", "setdata01-check-close"]);

  function flash(msg) {
    var el = document.getElementById("setdata01-status");
    if (!el) return;
    el.textContent = msg; el.style.display = "inline-block";
    clearTimeout(flash._t);
    flash._t = setTimeout(function () { el.style.display = "none"; }, 3200);
  }

  function formatNow() {
    var d = new Date();
    return ("0" + d.getDate()).slice(-2) + "/" + ("0" + (d.getMonth() + 1)).slice(-2) + "/" +
      d.getFullYear() + " " + ("0" + d.getHours()).slice(-2) + ":" + ("0" + d.getMinutes()).slice(-2);
  }

  function paintChart() {
    var el = document.getElementById("ech-setdata01-status");
    if (!el || typeof echarts === "undefined") return;
    var c = countStatus();
    var chart = echarts.getInstanceByDom(el) || echarts.init(el);
    chart.setOption({
      animation: false,
      tooltip: { trigger: "item" },
      series: [{
        type: "pie",
        radius: ["40%", "70%"],
        data: [
          { name: "Đạt", value: c.ok, itemStyle: { color: "var(--ok)" } },
          { name: "Cảnh báo", value: c.warn, itemStyle: { color: "var(--warn)" } },
        ],
        label: { fontSize: 11 },
      }],
    });
  }

  function paintKpis() {
    var c = countStatus();
    var set = function (id, v) { var n = document.getElementById(id); if (n) n.textContent = v; };
    set("setdata01-kpi-ok", c.ok + "/" + SOURCES.length);
    set("setdata01-kpi-warn", String(c.warn));
    set("setdata01-kpi-sync", latestSync());
    set("setdata01-kpi-packs", PACKS.filter(function (p) { return p.st === "ok"; }).length + "/" + PACKS.length);
    var chip = document.getElementById("setdata01-ngay-tham-chieu-chip");
    if (chip) chip.textContent = state.asOf;
    var st = document.getElementById("setdata01-state-chip");
    if (st) {
      st.textContent = c.warn ? c.warn + " warn" : "Tất cả Đạt";
      st.className = "badge " + (c.warn ? "badge-warn" : "badge-ok");
    }
    var qc = document.getElementById("setdata01-queue-count");
    if (qc) qc.textContent = String(openQueue());
    var feed = document.getElementById("setdata01-feed-preview");
    if (feed) {
      feed.innerHTML = "<strong>Nuôi intake:</strong> " + c.ok + " nguồn Đạt · " + c.warn +
        " warn · ngày tham chiếu " + state.asOf + ' — <a href="#MAIN-DATA-01">ma trận sẵn sàng</a> · <a href="#MAIN-DATA-03">Tiền &amp; NH</a>.';
    }
  }

  function channelLabel(ch) {
    return { upload: "Tải file", api: "API", email: "Email" }[ch] || ch;
  }

  function paintSources() {
    var tb = document.getElementById("setdata01-rows");
    if (!tb) return;
    tb.innerHTML = SOURCES.map(function (s, idx) {
      return "<tr" + (s.st === "warn" ? ' class="is-alert-row"' : "") + "><td>" + s.label +
        "</td><td>" + channelLabel(s.channel) + '</td><td><span class="badge badge-source">' + s.cls +
        '</span></td><td>' + (s.st === "ok" ? '<span class="status-dot ok"></span>OK' :
          '<span class="status-dot warn"></span>Cảnh báo') + '</td><td class="setdata01-cell-sync">' +
        s.lastSync + "</td><td>" + s.schedule + '</td><td>' +
        (s.id === "FAST-BANK" && s.st === "warn"
          ? '<button type="button" class="btn setdata01-btn-renew" data-idx="' + idx + '">Gia hạn token</button>'
          : '<button type="button" class="btn setdata01-btn-sync" data-idx="' + idx + '">Đồng bộ ngay</button>') +
        "</td></tr>";
    }).join("");
    tb.querySelectorAll(".setdata01-btn-sync").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var i = parseInt(btn.getAttribute("data-idx"), 10);
        var now = formatNow();
        SOURCES[i].lastSync = now;
        SOURCES[i].st = "ok";
        state.asOf = "2026-07-11";
        PACKS.forEach(function (p) { if (p.srcId === SOURCES[i].id) p.st = "ok"; });
        QUEUE.forEach(function (q) { if (q.src === SOURCES[i].id) q.open = false; });
        renderAll();
        flash("Đồng bộ " + SOURCES[i].label + " · lastSync " + now);
      });
    });
    tb.querySelectorAll(".setdata01-btn-renew").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var i = parseInt(btn.getAttribute("data-idx"), 10);
        var now = formatNow();
        SOURCES[i].lastSync = now;
        SOURCES[i].st = "ok";
        QUEUE.forEach(function (q) { if (q.src === "FAST-BANK") q.open = false; });
        PACKS.forEach(function (p) { if (p.srcId === "FAST-BANK") p.st = "ok"; });
        renderAll();
        flash("Gia hạn token + đồng bộ Fast Bank · " + now);
      });
    });
  }

  function paintPacks() {
    var tb = document.getElementById("setdata01-pack-body");
    if (!tb) return;
    tb.innerHTML = PACKS.map(function (p) {
      return "<tr><td>" + p.pack + "</td><td>" + p.source + '</td><td><span class="badge ' +
        (p.st === "ok" ? "badge-ok" : "badge-warn") + '">' + p.st + "</span></td></tr>";
    }).join("");
  }

  function paintQueue() {
    var tb = document.getElementById("setdata01-queue-body");
    if (!tb) return;
    var rows = QUEUE.filter(function (q) { return q.open; });
    if (!rows.length) {
      tb.innerHTML = '<tr><td colspan="5"><span class="badge badge-ok">Không còn lỗi</span></td></tr>';
      return;
    }
    tb.innerHTML = rows.map(function (q) {
      var src = SOURCES.filter(function (s) { return s.id === q.src; })[0];
      return "<tr><td><strong>" + (src ? src.label : q.src) + "</strong></td><td>" + q.err +
        "</td><td>" + q.detail + '</td><td><span class="badge badge-muted">' + q.pack +
        '</span></td><td><button type="button" class="btn setdata01-resolve" data-qid="' + q.id +
        '">Xử lý</button></td></tr>';
    }).join("");
    tb.querySelectorAll(".setdata01-resolve").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var id = btn.getAttribute("data-qid");
        var q = QUEUE.filter(function (x) { return x.id === id; })[0];
        if (q) {
          SOURCES.forEach(function (s) {
            if (s.id === q.src) { s.st = "ok"; s.lastSync = formatNow(); }
          });
          q.open = false;
          PACKS.forEach(function (p) { if (p.srcId === q.src) p.st = "ok"; });
        }
        renderAll();
        flash("Đã xử lý · còn " + openQueue() + " lỗi");
      });
    });
  }

  function renderAll() {
    paintKpis(); paintSources(); paintPacks(); paintQueue(); paintChart();
  }
  function paint() { renderAll(); }

  function doSync() {
    state.syncCount = (state.syncCount || 0) + 1;
    var day = 24 + ((state.syncCount - 1) % 6);
    state.asOf = "2026-07-" + (day < 10 ? "0" : "") + day;
    var now = formatNow();
    SOURCES.forEach(function (s, i) {
      s.lastSync = now;
      s.st = "ok";
      s.recordCount = (s.recordCount || 800 + i * 120) + state.syncCount * 75;
    });
    QUEUE.forEach(function (q) { q.open = false; });
    PACKS.forEach(function (p) { p.st = "ok"; });
    paint();
    flash("Đồng bộ tất cả · ngày tham chiếu " + state.asOf + " · " + SOURCES.length + " nguồn · chart cập nhật");
  }

  function snapshot() {
    var c = countStatus();
    return {
      rows: SOURCES.length,
      asOf: state.asOf,
      chartLen: SOURCES.length,
      ok: c.ok
    };
  }

  document.getElementById("setdata01-btn-sync") &&
    document.getElementById("setdata01-btn-sync").addEventListener("click", doSync);

  document.getElementById("setdata01-btn-save") &&
    document.getElementById("setdata01-btn-save").addEventListener("click", function () {
      state.saved = true;
      flash("Lưu nháp nguồn · Hub tín hiệu đọc lịch · ≠ Đã chốt số");
      paintKpis();
    });

  document.getElementById("setdata01-btn-validate") &&
    document.getElementById("setdata01-btn-validate").addEventListener("click", function () {
      var tb = document.getElementById("setdata01-check-body");
      var c = countStatus();
      if (tb) {
        var rules = [
          ["sources ≥ 8", "≥ 8", String(SOURCES.length), SOURCES.length >= 8],
          ["warn == 0", "0", String(c.warn), c.warn === 0],
          ["queue == 0", "0", String(openQueue()), openQueue() === 0],
          ["GE checkpoint", "passed", openQueue() ? "pending" : "passed", openQueue() === 0],
        ];
        tb.innerHTML = rules.map(function (r) {
          return "<tr><td>" + r[0] + '</td><td class="num">' + r[1] + '</td><td class="num">' + r[2] +
            "</td><td>" + (r[3] ? '<span class="badge badge-ok">Đạt</span>' :
              '<span class="badge badge-warn">Không đạt</span>') + "</td></tr>";
        }).join("");
      }
      openMask("setdata01-modal-check");
      flash("Kiểm tra GE · " + c.warn + " warn · " + openQueue() + " hàng đợi việc");
    });

  function refreshExportPreview() {
    var scope = (document.getElementById("setdata01-export-scope") || {}).value || "all";
    var n = scope === "warn" ? countStatus().warn : scope === "pack" ? PACKS.length : SOURCES.length;
    var prev = document.getElementById("setdata01-export-preview");
    if (prev) prev.textContent = "Sẽ xuất " + n + " dòng · ngày tham chiếu " + state.asOf;
  }
  document.getElementById("setdata01-btn-export") &&
    document.getElementById("setdata01-btn-export").addEventListener("click", function () {
      refreshExportPreview(); openMask("setdata01-modal-export");
    });
  var scopeSel = document.getElementById("setdata01-export-scope");
  if (scopeSel) scopeSel.addEventListener("change", refreshExportPreview);
  document.getElementById("setdata01-export-download") &&
    document.getElementById("setdata01-export-download").addEventListener("click", function () {
      closeMask("setdata01-modal-export");
      flash("Xuất · " + ((document.getElementById("setdata01-export-xem trước") || {}).textContent || ""));
    });

  renderAll();

  window.__FD_PROOF = window.__FD_PROOF || {};
  window.__FD_PROOF["SET-DATA-01"] = { snapshot: snapshot, sync: doSync };
})();

(function(){
  function bindChiTiet(){
    if (!window.FdChiTiet) return;
    var root = document.getElementById("SET-DATA-01");
    if (!root) return;
    window.FdChiTiet.bind(root, {});
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", bindChiTiet);
  else bindChiTiet();
})();

  function wireCrud035() {
    if (!window.FdCrud) return;
    ["setdata01-btn-add", "setdata01-btn-edit", "setdata01-btn-del"].forEach(function (id, i) {
      var btn = document.getElementById(id);
      if (!btn) return;
      btn.addEventListener("click", function () {
        var modes = ["add", "edit", "delete"];
        window.FdCrud.open({
          mode: modes[i],
          title: (modes[i] === "add" ? "Them" : modes[i] === "edit" ? "Sua" : "Xoa") + " nguon ket noi",
          fields: [{ id: "label", label: "Ten nguon", type: "text", required: true, value: "MISA — BCTC" }],
          onSave: function () { flash("Da luu nhap registry nguon"); }
        });
      });
    });
  }
  wireCrud035();
