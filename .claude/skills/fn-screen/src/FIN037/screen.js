/* SET-DATA-03 — FIN037 · Ngưỡng stale · INTAKE-LIVE */
(function () {
  "use strict";
  var root = document.getElementById("SET-DATA-03");
  if (!root) return;

  var state = { asOf: "2026-07-11", publishGate: "blocked", chartFilter: null, syncCount: 0 };

  /* ≥8 ngưỡng */
  var THRESHOLDS = [
    { id: "bctc", feed: "BCTC chưa cập nhật (ngày)", live: 12, baseline: 30, effective: 30, unit: "ngày", cls: "D" },
    { id: "bank", feed: "NH chưa cập nhật (ngày)", live: 2, baseline: 2, effective: 2, unit: "ngày", cls: "B" },
    { id: "apar", feed: "APAR chưa cập nhật (ngày)", live: 1, baseline: 3, effective: 3, unit: "ngày", cls: "B" },
    { id: "gl", feed: "GL↔NH lệch (%)", live: 2.4, baseline: 2, effective: 2, unit: "%", cls: "D" },
    { id: "chua-khop", feed: "GD chưa khớp (số lượng)", live: 12, baseline: 10, effective: 10, unit: "", cls: "D" },
    { id: "inventory", feed: "Tồn kho chưa cập nhật (ngày)", live: 5, baseline: 7, effective: 7, unit: "ngày", cls: "B" },
    { id: "tax", feed: "Thuế GTGT chưa cập nhật (ngày)", live: 8, baseline: 15, effective: 15, unit: "ngày", cls: "B" },
    { id: "budget", feed: "Chênh lệch ngân sách (%)", live: 1.2, baseline: 5, effective: 5, unit: "%", cls: "D" },
    { id: "payroll", feed: "Lương chưa cập nhật (ngày)", live: 4, baseline: 3, effective: 3, unit: "ngày", cls: "B" },
    { id: "invoice", feed: "Hóa đơn thiếu (count)", live: 3, baseline: 5, effective: 5, unit: "", cls: "B" },
  ];

  var QUEUE = [
    { id: "q1", feed: "gl", detail: "Lệch 2,4% > ngưỡng 2%", gate: "Chặn phát hành", open: true },
    { id: "q2", feed: "chưa khớp", detail: "12 GD chưa khớp > 10", gate: "CF-01 warn", open: true },
    { id: "q3", feed: "payroll", detail: "Lương chưa cập nhật 4 ngày > 3", gate: "Cảnh báo driver", open: true },
  ];

  function toNum(s) { return parseFloat(String(s).replace(",", ".")) || 0; }
  function fmtVal(n, unit) {
    var s = String(n).replace(".", ",");
    return unit === "%" ? s + "%" : unit ? s + " " + unit : s;
  }

  function rowStatus(t) {
    if (t.id === "gl" || t.unit === "%") {
      if (t.live <= t.effective) return "Đạt";
      return "VƯỢT";
    }
    if (t.live >= t.effective) return t.live === t.effective ? "WATCH" : "VƯỢT";
    return "Đạt";
  }

  function countStatuses() {
    var c = { OK: 0, WATCH: 0, "VƯỢT": 0 };
    THRESHOLDS.forEach(function (t) { c[rowStatus(t)]++; });
    return c;
  }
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
  wireMask("setdata03-modal-export", ["setdata03-export-close-x", "setdata03-export-cancel"]);
  wireMask("setdata03-modal-check", ["setdata03-check-close-x", "setdata03-check-close"]);

  function flash(msg) {
    var el = document.getElementById("setdata03-status");
    if (!el) return;
    el.textContent = msg; el.style.display = "inline-block";
    clearTimeout(flash._t);
    flash._t = setTimeout(function () { el.style.display = "none"; }, 3200);
  }

  function statusBadge(st) {
    if (st === "Đạt") return '<span class="badge badge-ok">Đạt</span>';
    if (st === "Theo dõi") return '<span class="badge badge-warn">WATCH</span>';
    return '<span class="badge badge-warn neg">VƯỢT</span>';
  }

  function paintChart(counts) {
    var el = document.getElementById("setdata03-chart");
    if (!el || typeof echarts === "undefined") return;
    var labels = ["Đạt", "Theo dõi", "VƯỢT"];
    var c = echarts.getInstanceByDom(el) || echarts.init(el);
    c.setOption({
      animation: false,
      grid: { left: 40, right: 12, top: 16, bottom: 28 },
      tooltip: { trigger: "axis" },
      xAxis: { type: "category", data: labels },
      yAxis: { type: "value", minInterval: 1 },
      series: [{
        type: "bar",
        data: labels.map(function (lbl) {
          return {
            value: counts[lbl] || 0,
            itemStyle: {
              color: lbl === "Đạt" ? "var(--ok)" : lbl === "Theo dõi" ? "var(--warn)" : "var(--danger)",
            },
          };
        }),
        barWidth: 36,
        label: { show: true, position: "top", fontSize: 11 },
      }],
    }, true);
    c.off("click");
    c.on("click", function (params) {
      var lbl = labels[params.dataIndex];
      state.chartFilter = state.chartFilter === lbl ? null : lbl;
      paintRows();
      flash(state.chartFilter ? "Lọc: " + state.chartFilter : "Bỏ lọc");
    });
  }

  function paintKpis() {
    var c = countStatuses();
    var set = function (id, v) { var n = document.getElementById(id); if (n) n.textContent = v; };
    set("setdata03-kpi-ok", String(c.OK));
    set("setdata03-kpi-watch", String(c.WATCH));
    set("setdata03-kpi-over", String(c["VƯỢT"]));
    var gl = THRESHOLDS.filter(function (t) { return t.id === "gl"; })[0];
    set("setdata03-kpi-gl", gl ? fmtVal(gl.live, "%") : "—");
    var chip = document.getElementById("setdata03-ngay-tham-chieu-chip");
    if (chip) chip.textContent = state.asOf;
    var gate = document.getElementById("setdata03-publish-gate");
    if (gate) {
      gate.textContent = state.publishGate === "blocked" ? "Phát hành nháp blocked" : "Phát hành nháp Đạt";
      gate.className = "badge " + (state.publishGate === "blocked" ? "badge-warn" : "badge-ok");
    }
    var qc = document.getElementById("setdata03-queue-count");
    if (qc) qc.textContent = String(openQueue());
    updatePreview();
  }

  function updatePreview() {
    var gl = THRESHOLDS.filter(function (t) { return t.id === "gl"; })[0];
    var prev = document.getElementById("setdata03-preview");
    var feed = document.getElementById("setdata03-feed-preview");
    if (prev && gl) {
      prev.innerHTML = "<strong>Trực tiếp xem trước:</strong> lệch <strong class=\"neg\">" + fmtVal(gl.live, "%") +
        "</strong> · ngưỡng ≤" + fmtVal(gl.effective, "%") + " → " + statusBadge(rowStatus(gl)) +
        " · chưa khớp 12 · BIDV chưa cập nhật — cổng " + (state.publishGate === "blocked" ? "chặn" : "mở") + ".";
    }
    if (feed) {
      var c = countStatuses();
      feed.innerHTML = "<strong>Nuôi intake:</strong> " + c.OK + " Đạt · " + c["VƯỢT"] + " VƯỢT · ngày tham chiếu " +
        state.asOf + ' — <a href="#MAIN-DATA-03">Tiền &amp; NH</a> · <a href="#MAIN-DATA-01">ma trận</a>.';
    }
  }

  function paintRows() {
    var tb = document.getElementById("setdata03-rows");
    if (!tb) return;
    tb.innerHTML = THRESHOLDS.map(function (t, idx) {
      var st = rowStatus(t);
      if (state.chartFilter && st !== state.chartFilter) return "";
      var delta = t.effective !== t.baseline;
      return "<tr" + (st === "VƯỢT" ? ' class="neg"' : "") + " data-idx=\"" + idx + "\"><td>" + t.feed +
        '</td><td class="num">' + fmtVal(t.live, t.unit) + '</td><td class="num">' + fmtVal(t.baseline, t.unit) +
        '</td><td class="num">' + fmtVal(t.effective, t.unit) + (delta ? ' <span class="badge badge-warn">Δ</span>' : "") +
        "</td><td>" + statusBadge(st) + '</td><td><button type="button" class="btn setdata03-adjust" data-idx="' +
        idx + '">Điều chỉnh E</button></td></tr>';
    }).join("");
    tb.querySelectorAll(".setdata03-adjust").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var i = parseInt(btn.getAttribute("data-idx"), 10);
        THRESHOLDS[i].effective = THRESHOLDS[i].baseline + (THRESHOLDS[i].unit === "%" ? 0.5 : 1);
        if (rowStatus(THRESHOLDS[i]) === "Đạt") {
          QUEUE.forEach(function (q) { if (q.feed === THRESHOLDS[i].id) q.open = false; });
        }
        if (openQueue() === 0) state.publishGate = "ok";
        renderAll();
        flash("Điều chỉnh E " + THRESHOLDS[i].feed + " → " + fmtVal(THRESHOLDS[i].effective, THRESHOLDS[i].unit));
      });
    });
  }

  function paintQueue() {
    var tb = document.getElementById("setdata03-queue-body");
    if (!tb) return;
    var rows = QUEUE.filter(function (q) { return q.open; });
    if (!rows.length) {
      tb.innerHTML = '<tr><td colspan="5"><span class="badge badge-ok">Không còn vượt ngưỡng</span></td></tr>';
      return;
    }
    tb.innerHTML = rows.map(function (q) {
      var t = THRESHOLDS.filter(function (x) { return x.id === q.feed; })[0];
      return "<tr><td><strong>" + (t ? t.feed : q.feed) + "</strong></td><td class=\"num\">" +
        (t ? fmtVal(t.live, t.unit) + " vs " + fmtVal(t.effective, t.unit) : "—") +
        "</td><td>" + q.detail + '</td><td><span class="badge badge-warn">' + q.gate +
        '</span></td><td><button type="button" class="btn setdata03-resolve" data-qid="' + q.id +
        '">Resolve</button></td></tr>';
    }).join("");
    tb.querySelectorAll(".setdata03-resolve").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var id = btn.getAttribute("data-qid");
        var q = QUEUE.filter(function (x) { return x.id === id; })[0];
        if (q) {
          q.open = false;
          THRESHOLDS.forEach(function (t) {
            if (t.id === q.feed) {
              if (t.id === "gl") t.live = 1.8;
              else if (t.id === "chưa khớp") t.live = 8;
              else if (t.id === "payroll") t.live = 2;
            }
          });
        }
        if (openQueue() === 0) state.publishGate = "ok";
        renderAll();
        flash("Resolve · trực tiếp giảm · còn " + openQueue() + " hàng đợi việc");
      });
    });
  }

  function renderAll() {
    var counts = countStatuses();
    paintKpis(); paintRows(); paintQueue(); paintChart(counts);
  }
  function paint() { renderAll(); }

  function doSync() {
    state.syncCount = (state.syncCount || 0) + 1;
    var day = 24 + ((state.syncCount - 1) % 6);
    state.asOf = "2026-07-" + (day < 10 ? "0" : "") + day;
    THRESHOLDS.forEach(function (t, i) {
      if (t.id === "bank") t.live = Math.max(0, t.live - state.syncCount);
      if (t.id === "bctc") t.live = Math.max(0, t.live - state.syncCount);
      if (t.id === "gl") t.live = Math.max(0, t.live - 0.2 * state.syncCount);
      if (t.id === "chưa-khop") t.live = Math.max(0, t.live - state.syncCount);
      if (t.id === "payroll") t.live = Math.max(0, t.live - 1);
      t.syncBump = (t.syncBump || 0) + 1;
    });
    if (state.syncCount >= 2) {
      QUEUE.forEach(function (q) {
        if (q.feed === "bank" || q.feed === "bctc") q.open = false;
      });
    }
    if (openQueue() === 0) state.publishGate = "ok";
    paint();
    flash("Đồng bộ NH · ngày tham chiếu " + state.asOf + " · " + THRESHOLDS.length + " ngưỡng · KPI + chart cập nhật");
  }

  function snapshot() {
    var c = countStatuses();
    return {
      rows: THRESHOLDS.length,
      asOf: state.asOf,
      chartLen: THRESHOLDS.length,
      over: c["VƯỢT"]
    };
  }

  document.getElementById("setdata03-btn-sync") &&
    document.getElementById("setdata03-btn-sync").addEventListener("click", doSync);

  document.getElementById("setdata03-btn-save") &&
    document.getElementById("setdata03-btn-save").addEventListener("click", function () {
      flash("Lưu nháp ngưỡng · CF-01 đọc ngưỡng trọng yếu · ≠ Đã chốt số");
      paintKpis();
    });

  document.getElementById("setdata03-btn-validate") &&
    document.getElementById("setdata03-btn-validate").addEventListener("click", function () {
      var tb = document.getElementById("setdata03-check-body");
      var c = countStatuses();
      if (tb) {
        var rules = [
          ["thresholds ≥ 8", "≥ 8", String(THRESHOLDS.length), THRESHOLDS.length >= 8],
          ["VƯỢT == 0", "0", String(c["VƯỢT"]), c["VƯỢT"] === 0],
          ["queue == 0", "0", String(openQueue()), openQueue() === 0],
          ["phát hành nháp gate", "Đạt", state.publishGate, state.publishGate !== "blocked"],
        ];
        tb.innerHTML = rules.map(function (r) {
          return "<tr><td>" + r[0] + '</td><td class="num">' + r[1] + '</td><td class="num">' + r[2] +
            "</td><td>" + (r[3] ? '<span class="badge badge-ok">Đạt</span>' :
              '<span class="badge badge-warn">Không đạt</span>') + "</td></tr>";
        }).join("");
      }
      openMask("setdata03-modal-check");
      flash("Kiểm tra · " + c["VƯỢT"] + " VƯỢT · gate " + state.publishGate);
    });

  document.getElementById("setdata03-btn-export") &&
    document.getElementById("setdata03-btn-export").addEventListener("click", function () {
      var scope = (document.getElementById("setdata03-export-scope") || {}).value || "all";
      var c = countStatuses();
      var n = scope === "over" ? c["VƯỢT"] : scope === "delta" ? THRESHOLDS.filter(function (t) { return t.effective !== t.baseline; }).length : THRESHOLDS.length;
      var prev = document.getElementById("setdata03-export-preview");
      if (prev) prev.textContent = "Sẽ xuất " + n + " dòng · ngày tham chiếu " + state.asOf;
      openMask("setdata03-modal-export");
    });
  var scopeSel = document.getElementById("setdata03-export-scope");
  if (scopeSel) {
    scopeSel.addEventListener("change", function () {
      var scope = scopeSel.value;
      var c = countStatuses();
      var n = scope === "over" ? c["VƯỢT"] : scope === "delta" ? THRESHOLDS.filter(function (t) { return t.effective !== t.baseline; }).length : THRESHOLDS.length;
      var prev = document.getElementById("setdata03-export-preview");
      if (prev) prev.textContent = "Sẽ xuất " + n + " dòng";
    });
  }
  document.getElementById("setdata03-export-download") &&
    document.getElementById("setdata03-export-download").addEventListener("click", function () {
      closeMask("setdata03-modal-export");
      flash("Xuất · " + ((document.getElementById("setdata03-export-xem trước") || {}).textContent || ""));
    });

  renderAll();

  window.__FD_PROOF = window.__FD_PROOF || {};
  window.__FD_PROOF["SET-DATA-03"] = { snapshot: snapshot, sync: doSync };
})();

(function(){
  function bindChiTiet(){
    if (!window.FdChiTiet) return;
    var root = document.getElementById("SET-DATA-03");
    if (!root) return;
    window.FdChiTiet.bind(root, {});
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", bindChiTiet);
  else bindChiTiet();
})();

  function wireCrud037() {
    if (!window.FdCrud) return;
    ["setdata03-btn-add", "setdata03-btn-edit", "setdata03-btn-del"].forEach(function (id, i) {
      var btn = document.getElementById(id);
      if (!btn) return;
      btn.addEventListener("click", function () {
        var modes = ["add", "edit", "delete"];
        window.FdCrud.open({
          mode: modes[i],
          title: (modes[i] === "add" ? "Them" : modes[i] === "edit" ? "Sua" : "Xoa") + " nguong chat luong",
          fields: [{ id: "feed", label: "Feed", type: "text", required: true, value: "FAST-BANK" }],
          onSave: function () { flash("Da luu nhap nguong"); }
        });
      });
    });
  }
  wireCrud037();
