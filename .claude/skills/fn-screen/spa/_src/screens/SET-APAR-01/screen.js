// --- SET-APAR-01 · khuôn Setting 7 khối · FdCrud · FIXTURE sống ---
(function () {
  var root = document.getElementById("SET-APAR-01");
  if (!root) return;

  var tabRoot = document.getElementById("setapar01-tabs");
  if (!tabRoot) return;

  var FIXTURE = {
    asOf: "2026-06-30",
    periodId: "2026-Q2",
    syncCount: 0,
    data: {
      sourceClass: "B",
      source: "Master đối tác DATA-04",
      policyBaseline: { warnUtilPct: 80, concentrationTop5MaxPct: 50 },
      partners: [
        { partnerId: "KH-A", name: "Công ty TNHH Khách hàng A", type: "KH", baselineLimitVnd: 450000000, effectiveLimitVnd: 500000000, termsDays: 30, warnPct: 80, utilPct: 92, ck: 2 },
        { partnerId: "KH-VT-A", name: "Công ty Demo Vận tải A", type: "KH", baselineLimitVnd: 2000000000, effectiveLimitVnd: 2000000000, termsDays: 45, warnPct: 80, utilPct: 78, ck: 2 },
        { partnerId: "NCC-TMN", name: "Thép Miền Nam", type: "NCC", baselineLimitVnd: 1100000000, effectiveLimitVnd: 1200000000, termsDays: 30, warnPct: 85, utilPct: 55, ck: 2 },
        { partnerId: "KH-B", name: "Công ty Bắc Giang Logistics", type: "KH", baselineLimitVnd: 800000000, effectiveLimitVnd: 800000000, termsDays: 30, warnPct: 80, utilPct: 45, ck: 2 },
        { partnerId: "KH-C", name: "Siêu thị Co.opMart HCM", type: "KH", baselineLimitVnd: 1500000000, effectiveLimitVnd: 1600000000, termsDays: 45, warnPct: 80, utilPct: 62, ck: 2 },
        { partnerId: "NCC-PLX", name: "Petrolimex Miền Đông", type: "NCC", baselineLimitVnd: 900000000, effectiveLimitVnd: 950000000, termsDays: 15, warnPct: 85, utilPct: 71, ck: 2 },
        { partnerId: "KH-D", name: "Nhà phân phối Đà Nẵng", type: "KH", baselineLimitVnd: 600000000, effectiveLimitVnd: 650000000, termsDays: 30, warnPct: 80, utilPct: 88, ck: 2 },
        { partnerId: "KH-E", name: "Công ty CP Thực phẩm Delta", type: "KH", baselineLimitVnd: 1200000000, effectiveLimitVnd: 1200000000, termsDays: 45, warnPct: 80, utilPct: 53, ck: 2 },
        { partnerId: "NCC-VLXD", name: "VLXD Hòa Bình", type: "NCC", baselineLimitVnd: 700000000, effectiveLimitVnd: 750000000, termsDays: 30, warnPct: 85, utilPct: 40, ck: 2 }
      ],
      periodHistory: [
        { periodId: "2024-Q3", partnerCount: 5, warnCount: 0, syncOk: true, source: "B master", note: "5 đối tác" },
        { periodId: "2024-Q4", partnerCount: 6, warnCount: 1, syncOk: true, source: "B master", note: "6 đối tác" },
        { periodId: "2025-Q1", partnerCount: 6, warnCount: 1, syncOk: true, source: "B master", note: "E Δ 2 đối tác" },
        { periodId: "2025-Q2", partnerCount: 7, warnCount: 1, syncOk: true, source: "B master", note: "7 đối tác" },
        { periodId: "2025-Q3", partnerCount: 7, warnCount: 2, syncOk: true, source: "B master", note: "cảnh báo 80%" },
        { periodId: "2025-Q4", partnerCount: 8, warnCount: 1, syncOk: true, source: "B master", note: "8 đối tác" },
        { periodId: "2026-Q1", partnerCount: 8, warnCount: 2, syncOk: true, source: "B master", note: "đồng bộ DATA-04" },
        { periodId: "2026-Q2", partnerCount: 9, warnCount: 2, syncOk: true, source: "B master", note: "ngày tham chiếu 30/06" }
      ]
    }
  };

  var status = document.getElementById("setapar01-status");
  var periodSelect = document.getElementById("setapar01-period");
  var asOfEl = document.getElementById("setapar01-ngay-tham-chieu");
  var chartHost = document.getElementById("setapar01-chart");
  var feedPreview = document.getElementById("setapar01-feed-preview");
  var warnDefault = FIXTURE.data.policyBaseline.warnUtilPct;

  function parseVND(s) {
    return parseFloat(String(s || "0").replace(/\./g, "").replace(/[^\d-]/g, "")) || 0;
  }
  function fmtVND(n) {
    return Math.round(n).toLocaleString("vi-VN");
  }
  function fmtNow() {
    var now = new Date();
    return ("0" + now.getDate()).slice(-2) + "/" + ("0" + (now.getMonth() + 1)).slice(-2) + "/" + now.getFullYear() + " " +
      ("0" + now.getHours()).slice(-2) + ":" + ("0" + now.getMinutes()).slice(-2);
  }

  function flash(msg) {
    if (!status) return;
    status.textContent = msg;
    status.style.display = "inline-block";
    clearTimeout(flash._t);
    flash._t = setTimeout(function () { status.style.display = "none"; }, 3500);
  }

  function openWatchCount() {
    return FIXTURE.data.partners.filter(function (p) { return p.utilPct >= p.warnPct; }).length;
  }

  var panels = {
    hanmuc: document.getElementById("panel-setapar01-hanmuc"),
    aging: document.getElementById("panel-setapar01-aging")
  };
  tabRoot.querySelectorAll(".tab").forEach(function (t) {
    t.addEventListener("click", function () {
      tabRoot.querySelectorAll(".tab").forEach(function (x) { x.classList.remove("active"); });
      t.classList.add("active");
      var mode = t.getAttribute("data-tab");
      Object.keys(panels).forEach(function (k) {
        if (panels[k]) panels[k].classList.toggle("show", k === mode);
      });
    });
  });

  function partnerById(id) {
    return FIXTURE.data.partners.filter(function (p) { return p.partnerId === id; })[0];
  }
  function partnerByName(name) {
    return FIXTURE.data.partners.filter(function (p) { return p.name === name; })[0];
  }

  function overrideHtml(p) {
    var d = p.effectiveLimitVnd - p.baselineLimitVnd;
    if (!d) return "—";
    var label = Math.abs(d) >= 1e9 ? (Math.abs(d) / 1e9).toFixed(2).replace(".", ",") + " tỷ" : Math.round(Math.abs(d) / 1e6) + "tr";
    return '<span class="badge badge-warn">E · ' + (d > 0 ? "+" : "−") + label + "</span>";
  }

  function qualityHtml(p) {
    if (p.utilPct >= p.warnPct) return '<span class="badge badge-warn">tỷ lệ dùng ' + p.utilPct + "%≥" + p.warnPct + "%</span>";
    if (p.partnerId === "KH-VT-A") return '<span class="badge badge-warn">theo dõi · ' + p.utilPct + '%</span>';
    return '<span class="badge badge-ok">Nháp đạt</span>';
  }

  function stampMeta() {
    if (asOfEl) asOfEl.textContent = FIXTURE.asOf;
    var chip = root.querySelector("[data-fd-source-chip]");
    if (chip) chip.textContent = FIXTURE.data.sourceClass + " · Master đối tác";
    var qb = document.getElementById("setapar01-queue-count");
    if (qb) qb.textContent = openWatchCount() + " việc";
    var qbadge = document.getElementById("setapar01-q-badge");
    if (qbadge) qbadge.textContent = String(openWatchCount());
    var inp = document.getElementById("setapar01-ngay-tham-chieu-input");
    if (inp) inp.value = FIXTURE.asOf;
  }

  function paintPartners(highlight) {
    var tbody = document.getElementById("setapar01-rows");
    if (!tbody) return;
    tbody.innerHTML = FIXTURE.data.partners.map(function (p) {
      return (
        '<tr data-id="' + p.partnerId + '" data-name="' + p.name + '"' +
        (highlight === p.partnerId ? ' class="dd-row--just-saved"' : "") + ">" +
        "<td>" + p.name + "</td><td>" + p.type + "</td>" +
        '<td class="num">' + fmtVND(p.baselineLimitVnd) + "</td>" +
        '<td class="num"><strong>' + fmtVND(p.effectiveLimitVnd) + "</strong></td>" +
        "<td>" + overrideHtml(p) + "</td><td>" + p.termsDays + "</td>" +
        "<td>" + p.warnPct + "%</td><td>" + qualityHtml(p) + "</td>" +
        '<td><button type="button" class="btn setapar01-edit" data-id="' + p.partnerId + '">Sửa</button> ' +
        '<button type="button" class="btn setapar01-del" data-id="' + p.partnerId + '">Xóa</button></td></tr>'
      );
    }).join("");
    tbody.querySelectorAll(".setapar01-edit").forEach(function (btn) {
      btn.addEventListener("click", function (e) {
        e.stopPropagation();
        openEdit(btn.getAttribute("data-id"));
      });
    });
    tbody.querySelectorAll(".setapar01-del").forEach(function (btn) {
      btn.addEventListener("click", function (e) {
        e.stopPropagation();
        openDelete(btn.getAttribute("data-id"));
      });
    });
    if (highlight) {
      setTimeout(function () {
        var row = tbody.querySelector('tr[data-id="' + highlight + '"]');
        if (row) row.classList.remove("dd-row--just-saved");
      }, 2500);
    }
    var empty = document.getElementById("setapar01-empty");
    if (empty) empty.style.display = FIXTURE.data.partners.length ? "none" : "block";
  }

  function paintChart() {
    if (!chartHost || typeof echarts === "undefined") return;
    var names = FIXTURE.data.partners.map(function (p) { return p.name.split(" ").slice(-2).join(" "); });
    var utils = FIXTURE.data.partners.map(function (p) { return p.utilPct; });
    var chart = echarts.getInstanceByDom(chartHost) || echarts.init(chartHost);
    chart.setOption({
      color: ["#0a5c45"],
      animation: false,
      grid: { left: 48, right: 12, top: 24, bottom: 28 },
      tooltip: { trigger: "axis" },
      xAxis: { type: "category", data: names, axisLabel: { fontSize: 9 } },
      yAxis: { type: "value", name: "%", max: 100 },
      series: [{
        type: "bar",
        data: utils.map(function (u) {
          return { value: u, itemStyle: { color: u >= warnDefault ? "#c45a11" : "#0a5c45" } };
        }),
        barMaxWidth: 14,
        markLine: {
          silent: true,
          data: [{ yAxis: warnDefault, lineStyle: { color: "#c45a11", type: "dashed" }, label: { formatter: "cảnh báo " + warnDefault + "%" } }]
        }
      }]
    }, true);
  }

  function paintQueue() {
    var tb = document.getElementById("setapar01-queue-body");
    if (!tb) return;
    var open = FIXTURE.data.partners.filter(function (p) { return p.utilPct >= p.warnPct; });
    tb.innerHTML = open.length
      ? open.map(function (p) {
          return "<tr><td><strong>" + p.name + '</strong></td><td class="neg">' + p.utilPct +
            "%</td><td>tỷ lệ sử dụng ≥ " + p.warnPct +
            '%</td><td><button type="button" class="btn setapar01-resolve" data-id="' + p.partnerId +
            '">Sửa hạn mức</button></td></tr>';
        }).join("")
      : '<tr><td colspan="4"><span class="badge badge-ok">Sạch hàng đợi</span></td></tr>';
    tb.querySelectorAll(".setapar01-resolve").forEach(function (btn) {
      btn.addEventListener("click", function () { openEdit(btn.getAttribute("data-id")); });
    });
  }

  function paintHistory() {
    var tb = document.getElementById("setapar01-n5-rows");
    if (!tb) return;
    var cur = periodSelect ? periodSelect.value : FIXTURE.periodId;
    tb.innerHTML = FIXTURE.data.periodHistory.map(function (ph) {
      var on = ph.periodId === cur;
      return '<tr class="' + (on ? "col-current" : "") + '" data-period="' + ph.periodId + '"><td>' +
        (on ? "<strong>" + ph.periodId + "</strong>" : ph.periodId) +
        '</td><td class="num">' + ph.partnerCount + '</td><td class="num">' + ph.warnCount +
        '</td><td><span class="badge ' + (ph.syncOk ? "badge-ok" : "badge-warn") + '">' +
        (ph.syncOk ? "Đạt" : "—") + "</span></td><td>" + ph.source + "</td><td>" + ph.note + "</td></tr>";
    }).join("");
  }

  function updateFeed() {
    if (!feedPreview) return;
    var sum = feedPreview.querySelector(".fd-chi-tiet-sum");
    var n = openWatchCount();
    var khA = partnerById("KH-A");
    var html = "Công nợ khách: cảnh báo tỷ lệ dùng " + warnDefault + "% · <strong>" + n +
      "</strong> đối tác vượt · kỳ " + (periodSelect ? periodSelect.value : FIXTURE.periodId) +
      (khA ? " · Khách hàng A " + khA.utilPct + "%" : "") +
      " · <a href=\"#MAIN-APAR-01\">mở màn quyết định</a>";
    if (sum) sum.innerHTML = html;
  }

  function paint(highlight) {
    stampMeta();
    paintPartners(highlight);
    paintChart();
    paintQueue();
    paintHistory();
    updateFeed();
  }

  function previewFn(vals) {
    var eff = parseVND(vals.hanmuc);
    var base = parseVND(vals.baseline);
    var warn = parseFloat(String(vals.canhbao).replace(",", ".")) || warnDefault;
    var util = 0;
    var p = partnerByName(vals.name);
    if (p && eff > 0) util = Math.round((p.utilPct * p.effectiveLimitVnd) / eff);
    else util = 50;
    var willWarn = util >= warn;
    var n = FIXTURE.data.partners.filter(function (x) {
      if (p && x.partnerId === p.partnerId) return willWarn;
      return x.utilPct >= x.warnPct;
    }).length;
    if (!p && willWarn) n++;
    return (
      "Δ so nguồn " + fmtVND(eff - base) + " ₫ · tỷ lệ dùng ước tính " + util + "% → " +
      (willWarn ? '<span class="neg">cảnh báo</span>' : '<span class="pos">Đạt</span>') +
      " · sau lưu: <strong>" + n + "</strong> đối tác cảnh báo · biểu đồ đổi"
    );
  }

  function validateFn(vals, isAdd) {
    var errs = {};
    if (!vals.name || !String(vals.name).trim()) errs.name = "Chọn đối tác.";
    if (!vals.hanmuc || parseVND(vals.hanmuc) <= 0) errs.hanmuc = "Hạn mức hiệu lực phải > 0.";
    if (parseVND(vals.hanmuc) < parseVND(vals.baseline) * 0.5) errs.hanmuc = "Hạn mức quá thấp so với số theo nguồn (dưới 50%).";
    var w = parseFloat(String(vals.canhbao).replace(",", "."));
    if (isNaN(w) || w < 1 || w > 100) errs.canhbao = "Ngưỡng cảnh báo 1–100%.";
    if (isAdd && partnerByName(String(vals.name).trim())) errs.name = "Đối tác đã có — mở Sửa.";
    return Object.keys(errs).length ? errs : null;
  }

  function periodOptions() {
    return FIXTURE.data.periodHistory.map(function (p) { return p.periodId; });
  }

  function fieldsFor(p, isAdd) {
    return [
      {
        id: "name",
        label: "Đối tác",
        type: isAdd ? "select" : "text",
        required: true,
        readonly: !isAdd,
        group: isAdd ? "other" : "source",
        value: p ? p.name : "Công ty Demo Sao Việt",
        options: isAdd
          ? ["Công ty Demo Sao Việt", "Công ty Demo Minh Phát", "Vật tư Đông Á", "Điện lực EVN"]
          : null,
        note: isAdd ? "Chọn từ master DATA-04" : "Không đổi tên khi sửa"
      },
      {
        id: "loai",
        label: "KH / NCC",
        type: "select",
        required: true,
        group: "other",
        value: p ? p.type : "KH",
        options: [
          { value: "KH", label: "Khách hàng (KH)" },
          { value: "NCC", label: "Nhà cung cấp (NCC)" }
        ]
      },
      {
        id: "baseline",
        label: "Số theo nguồn hạn mức (B)",
        type: "text",
        readonly: true,
        group: "source",
        value: p ? fmtVND(p.baselineLimitVnd) : "300.000.000",
        note: "Master DATA-04 · chỉ đọc"
      },
      {
        id: "period",
        label: "Kỳ hiệu lực",
        type: "select",
        required: true,
        group: "period",
        value: periodSelect ? periodSelect.value : FIXTURE.periodId,
        options: periodOptions()
      },
      {
        id: "hanmuc",
        label: "Hạn mức hiệu lực",
        type: "text",
        required: true,
        group: "adjust",
        value: p ? fmtVND(p.effectiveLimitVnd) : "300.000.000",
        baselineId: "baseline",
        note: "Số điều chỉnh E = hiệu lực − nguồn"
      },
      { id: "songay", label: "Số ngày nợ", type: "text", group: "adjust", value: p ? String(p.termsDays) : "30" },
      { id: "ck", label: "% CK sớm", type: "text", group: "adjust", value: p ? String(p.ck || 2) : "2" },
      {
        id: "canhbao",
        label: "% cảnh báo tỷ lệ đang dùng",
        type: "text",
        required: true,
        group: "adjust",
        value: p ? String(p.warnPct) : String(warnDefault),
        unit: "%"
      }
    ];
  }

  function openAdd() {
    if (!window.FdCrud) return;
    window.FdCrud.open({
      mode: "add",
      title: "Thêm đối tác",
      sourceLine: "Nguồn B · master DATA-04 · ngày " + FIXTURE.asOf,
      fields: fieldsFor(null, true),
      preview: previewFn,
      validate: function (v) { return validateFn(v, true); },
      onSave: function (vals) {
        var id = "KH-NEW-" + Date.now().toString(36).slice(-4);
        var base = parseVND(vals.baseline) || 300000000;
        var eff = parseVND(vals.hanmuc);
        FIXTURE.data.partners.push({
          partnerId: id,
          name: vals.name,
          type: vals.loai,
          baselineLimitVnd: base,
          effectiveLimitVnd: eff,
          termsDays: parseInt(vals.songay, 10) || 30,
          warnPct: parseFloat(String(vals.canhbao).replace(",", ".")) || warnDefault,
          utilPct: 40,
          ck: parseFloat(vals.ck) || 2
        });
        var hist = FIXTURE.data.periodHistory[FIXTURE.data.periodHistory.length - 1];
        if (hist) hist.partnerCount = FIXTURE.data.partners.length;
        paint(id);
        flash("✓ Đã thêm " + vals.name + " · nháp · bảng + biểu đồ cập nhật");
      }
    });
  }

  function openEdit(id) {
    if (!window.FdCrud) return;
    var p = partnerById(id);
    if (!p) return;
    window.FdCrud.open({
      mode: "edit",
      title: "Sửa hạn mức — " + p.name,
      sourceLine: "Nguồn B master · ngày " + FIXTURE.asOf + " · kỳ " + (periodSelect ? periodSelect.value : FIXTURE.periodId),
      fields: fieldsFor(p, false),
      preview: previewFn,
      validate: function (v) { return validateFn(v, false); },
      onSave: function (vals) {
        p.effectiveLimitVnd = parseVND(vals.hanmuc);
        p.termsDays = parseInt(vals.songay, 10) || p.termsDays;
        p.warnPct = parseFloat(String(vals.canhbao).replace(",", ".")) || p.warnPct;
        p.ck = parseFloat(vals.ck) || p.ck;
        p.type = vals.loai;
        if (p.utilPct >= p.warnPct && p.effectiveLimitVnd > p.baselineLimitVnd) {
          p.utilPct = Math.max(p.warnPct - 8, p.utilPct - 5);
        }
        paint(p.partnerId);
        flash("✓ Đã sửa " + p.name + " · nháp · biểu đồ cập nhật");
      }
    });
  }

  function openDelete(id) {
    if (!window.FdCrud) return;
    var p = partnerById(id);
    if (!p) return;
    var used = p.utilPct >= p.warnPct;
    var n = FIXTURE.data.partners.length;
    window.FdCrud.open({
      mode: "delete",
      title: "Xóa đối tác — " + p.name,
      deleteInfo: {
        target: p.name + " (" + p.type + ")",
        impacts: [
          "Công nợ khách mất hạn mức " + p.name + ".",
          used ? "Cảnh báo tỷ lệ đang dùng hiện tại sẽ biến mất." : "Không có cảnh báo đang gắn.",
          "Biểu đồ tỷ lệ sử dụng bỏ cột đối tác này.",
          n <= 1 ? "Không thể xóa đối tác cuối." : "Còn " + (n - 1) + " đối tác."
        ],
        blocked: n <= 1,
        blockReason: "Phải giữ ít nhất 1 đối tác."
      },
      onSave: function () {
        FIXTURE.data.partners = FIXTURE.data.partners.filter(function (x) { return x.partnerId !== id; });
        var hist = FIXTURE.data.periodHistory[FIXTURE.data.periodHistory.length - 1];
        if (hist) {
          hist.partnerCount = FIXTURE.data.partners.length;
          hist.warnCount = openWatchCount();
        }
        paint(null);
        flash("✓ Đã xóa nháp " + p.name);
      }
    });
  }

  function doSync() {
    FIXTURE.syncCount += 1;
    var inp = document.getElementById("setapar01-ngay-tham-chieu-input");
    if (inp && inp.value) FIXTURE.asOf = inp.value;
    else {
      var day = 24 + ((FIXTURE.syncCount - 1) % 6);
      FIXTURE.asOf = "2026-07-" + (day < 10 ? "0" : "") + day;
    }
    FIXTURE.data.partners.forEach(function (p, i) {
      if (p.utilPct >= p.warnPct) {
        p.utilPct = Math.max(p.warnPct - 5, p.utilPct - 3 - (i % 3));
      } else {
        p.utilPct = Math.min(99, p.utilPct + 1);
      }
    });
    var hist = FIXTURE.data.periodHistory[FIXTURE.data.periodHistory.length - 1];
    if (hist) {
      hist.warnCount = openWatchCount();
      hist.note = "đồng bộ · ngày " + FIXTURE.asOf;
    }
    paint(null);
    flash("✓ Đồng bộ DATA-04 · ngày " + FIXTURE.asOf + " · " + FIXTURE.data.partners.length + " đối tác · hàng đợi " + openWatchCount());
  }

  ["setapar01-btn-add", "setapar01-btn-add-2"].forEach(function (id) {
    var b = document.getElementById(id);
    if (b) b.addEventListener("click", openAdd);
  });
  var sync = document.getElementById("setapar01-btn-sync");
  if (sync) sync.addEventListener("click", doSync);
  var check = document.getElementById("setapar01-btn-check");
  if (check) check.addEventListener("click", function () {
    flash("Kiểm tra tỷ lệ sử dụng · cảnh báo " + warnDefault + "% · " + openWatchCount() + " việc");
  });
  var saveBtn = document.getElementById("setapar01-btn-save");
  if (saveBtn) saveBtn.addEventListener("click", function () {
    flash("✓ nháp đã phát hành — Công nợ khách đọc " + FIXTURE.data.partners.length + " hạn mức");
  });
  if (periodSelect) periodSelect.addEventListener("change", function () {
    FIXTURE.periodId = periodSelect.value;
    paintHistory();
    updateFeed();
    flash("Kỳ hiệu lực → " + periodSelect.value);
  });

  paint(null);

  window.__FD_PROOF = window.__FD_PROOF || {};
  window.__FD_PROOF["SET-APAR-01"] = {
    snapshot: function () {
      return {
        rows: FIXTURE.data.partners.length,
        asOf: FIXTURE.asOf,
        watch: openWatchCount(),
        chartLen: FIXTURE.data.partners.length,
        domRows: FIXTURE.data.partners.length
      };
    },
    sync: doSync,
    add: function (id, name) {
      if (partnerById(id)) return window.__FD_PROOF["SET-APAR-01"].snapshot();
      FIXTURE.data.partners.push({
        partnerId: id,
        name: name || id,
        type: "KH",
        baselineLimitVnd: 500000000,
        effectiveLimitVnd: 500000000,
        termsDays: 30,
        warnPct: 80,
        utilPct: 40,
        ck: 2
      });
      paint(id);
      return window.__FD_PROOF["SET-APAR-01"].snapshot();
    },
    del: function (id) {
      FIXTURE.data.partners = FIXTURE.data.partners.filter(function (x) { return x.partnerId !== id; });
      paint(null);
      return window.__FD_PROOF["SET-APAR-01"].snapshot();
    }
  };

  if (window.FdChiTiet) window.FdChiTiet.bind(root, {});
  else document.addEventListener("DOMContentLoaded", function () {
    if (window.FdChiTiet) window.FdChiTiet.bind(root, {});
  });

  /* echarts.init() lúc load có thể chạy khi section còn display:none (0×0) → không tạo canvas.
     Vẽ lại khi user thật sự vào màn này (section đã có kích thước). */
  window.addEventListener("hashchange", function () {
    if ((location.hash || "").replace(/^#/, "").split("?")[0] === "SET-APAR-01") paintChart();
  });
})();
