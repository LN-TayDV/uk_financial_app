// --- SET-CFO-02 · CRUD modal (FdCrud) + Chi tiết ---
(function () {
  var root = document.getElementById("SET-CFO-02");
  if (!root) return;

  var FIXTURE = {
    asOf: "2026-06-30",
    periodId: "2026-Q2",
    watchPct: 15,
    dscrActual: 1.35,
    banks: [
      { bankCode: "VCB", icrMin: 3.0, debtEbitdaMax: 3.5, dscrMin: 1.25, warnUtilPct: 90, lgdBaselinePct: 45, lgdEffectivePct: 45, headroomPct: 18 },
      { bankCode: "TCB", icrMin: 2.8, debtEbitdaMax: 3.75, dscrMin: 1.20, warnUtilPct: 90, lgdBaselinePct: 45, lgdEffectivePct: 45, headroomPct: 8 },
      { bankCode: "BIDV", icrMin: 3.25, debtEbitdaMax: 3.25, dscrMin: 1.30, warnUtilPct: 85, lgdBaselinePct: 50, lgdEffectivePct: 50, headroomPct: 18 },
      { bankCode: "VTB", icrMin: 2.9, debtEbitdaMax: 3.6, dscrMin: 1.22, warnUtilPct: 88, lgdBaselinePct: 48, lgdEffectivePct: 48, headroomPct: 12 },
      { bankCode: "MB", icrMin: 3.1, debtEbitdaMax: 3.4, dscrMin: 1.28, warnUtilPct: 90, lgdBaselinePct: 46, lgdEffectivePct: 46, headroomPct: 16 },
      { bankCode: "ACB", icrMin: 2.95, debtEbitdaMax: 3.55, dscrMin: 1.24, warnUtilPct: 87, lgdBaselinePct: 47, lgdEffectivePct: 47, headroomPct: 14 },
      { bankCode: "TPB", icrMin: 3.05, debtEbitdaMax: 3.45, dscrMin: 1.26, warnUtilPct: 90, lgdBaselinePct: 45, lgdEffectivePct: 45, headroomPct: 15 },
      { bankCode: "SHB", icrMin: 2.85, debtEbitdaMax: 3.7, dscrMin: 1.18, warnUtilPct: 85, lgdBaselinePct: 49, lgdEffectivePct: 49, headroomPct: 9 },
      { bankCode: "HDB", icrMin: 3.15, debtEbitdaMax: 3.35, dscrMin: 1.27, warnUtilPct: 90, lgdBaselinePct: 44, lgdEffectivePct: 44, headroomPct: 17 }
    ],
    syncCount: 0
  };

  var statusBadge = document.getElementById("setcfo02-status");
  var draftBadge = document.getElementById("setcfo02-draft-badge");
  var asOfEl = document.getElementById("setcfo02-ngay-tham-chieu");
  var lgdDefaults = { VCB: 45, TCB: 45, BIDV: 50, MB: 48, ACB: 47 };

  function fmt(n) { return String(n).replace(".", ","); }
  function toNum(s) { return parseFloat(String(s).replace(",", ".")) || 0; }

  function flash(msg) {
    if (!statusBadge) return;
    statusBadge.textContent = msg;
    statusBadge.style.display = "inline-block";
    clearTimeout(flash._t);
    flash._t = setTimeout(function () { statusBadge.style.display = "none"; }, 3500);
  }

  function markDraft() {
    if (draftBadge) {
      draftBadge.textContent = "Nháp · " + FIXTURE.asOf;
      draftBadge.className = "badge badge-warn";
    }
  }

  function bankByCode(code) {
    return FIXTURE.banks.filter(function (b) { return b.bankCode === code; })[0];
  }

  function recomputeHeadroom(b) {
    var h = Math.round(((FIXTURE.dscrActual - b.dscrMin) / b.dscrMin) * 100);
    return Math.max(4, Math.min(28, h));
  }

  function watchCount() {
    return FIXTURE.banks.filter(function (b) { return (b.headroomPct || 0) < FIXTURE.watchPct; }).length;
  }

  function updateFeed() {
    var w = watchCount();
    var feed = document.getElementById("setcfo02-feed-preview");
    var sum = feed && feed.querySelector(".fd-chi-tiet-sum");
    var status = w ? "Theo dõi" : "Đạt";
    var cls = w ? "neg" : "pos";
    if (sum) {
      sum.innerHTML = "<strong>Cam kết vay:</strong> " + w + " NH dưới ngưỡng theo dõi " + FIXTURE.watchPct +
        '% → <span class="' + cls + '">' + status + "</span>";
    }
    var n4s = document.getElementById("setcfo02-n4-status");
    var n4sum = document.getElementById("setcfo02-n4-sum");
    if (n4s) {
      n4s.textContent = status;
      n4s.className = "badge " + (w ? "badge-warn" : "badge-ok");
    }
    if (n4sum) n4sum.textContent = w ? (w + " NH đang theo dõi dư địa") : "Tất cả NH đạt dư địa";
    var n2 = document.getElementById("setcfo02-n2-sum");
    if (n2) n2.textContent = "Đã lấy " + FIXTURE.banks.length + " ngân hàng";
    var kpi = document.getElementById("setcfo02-kpi-count");
    if (kpi) kpi.textContent = FIXTURE.banks.length + " NH";
  }

  function paintChart() {
    var el = document.getElementById("ech-setcfo02-headroom");
    if (!el || typeof echarts === "undefined") return;
    var banks = FIXTURE.banks.map(function (b) { return b.bankCode; });
    var head = FIXTURE.banks.map(function (b) { return b.headroomPct; });
    var c = echarts.getInstanceByDom(el) || echarts.init(el);
    c.setOption({
      color: ["#0a5c45"],
      animation: false,
      grid: { left: 44, right: 12, top: 12, bottom: 24 },
      tooltip: { trigger: "axis" },
      xAxis: { type: "category", data: banks },
      yAxis: { type: "value", name: "%", max: 30 },
      series: [{
        type: "bar",
        data: head,
        barMaxWidth: 28,
        markLine: {
          silent: true,
          data: [{ yAxis: FIXTURE.watchPct, lineStyle: { color: "#c45a11", type: "dashed" }, label: { formatter: "theo dõi " + FIXTURE.watchPct + "%" } }]
        }
      }]
    });
  }

  function paintQueue() {
    var tb = document.getElementById("setcfo02-queue-body");
    if (!tb) return;
    var open = FIXTURE.banks.filter(function (b) { return b.headroomPct < FIXTURE.watchPct; });
    tb.innerHTML = open.length
      ? open.map(function (b) {
          return "<tr><td>" + b.bankCode + '</td><td>Dư địa hệ số bao phủ nợ (DSCR)</td><td>' +
            b.headroomPct + "% &lt; " + FIXTURE.watchPct + '%</td><td><button type="button" class="btn btn-chi-tiet setcfo02-q-detail" data-bank="' +
            b.bankCode + '">Chi tiết</button></td><td><button type="button" class="btn setcfo02-resolve" data-bank="' +
            b.bankCode + '">Xử lý</button></td></tr>';
        }).join("")
      : '<tr><td colspan="5"><span class="badge badge-ok">Đạt</span></td></tr>';
    var qb = document.getElementById("setcfo02-q-badge");
    if (qb) {
      qb.textContent = String(open.length);
      qb.className = "badge " + (open.length ? "badge-warn" : "badge-ok");
    }
    tb.querySelectorAll(".setcfo02-q-detail").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var b = bankByCode(btn.getAttribute("data-bank"));
        if (!b || !window.FdChiTiet) return;
        window.FdChiTiet.open(bankDetailPayload(b));
      });
    });
    tb.querySelectorAll(".setcfo02-resolve").forEach(function (btn) {
      btn.addEventListener("click", function () {
        openEdit(btn.getAttribute("data-bank"));
      });
    });
  }

  function deltaHtml(b) {
    var d = b.lgdEffectivePct - b.lgdBaselinePct;
    if (Math.abs(d) < 0.001) return "—";
    return '<span class="badge badge-warn">E · ' + (d > 0 ? "+" : "") + d + "%</span>";
  }

  function paintBanks(highlight) {
    var tb = document.getElementById("setcfo02-rows");
    if (!tb) return;
    tb.innerHTML = FIXTURE.banks.map(function (b) {
      return (
        '<tr data-bank="' + b.bankCode + '"' + (highlight === b.bankCode ? ' class="dd-row--just-saved"' : "") + ">" +
        "<td>" + b.bankCode + "</td>" +
        '<td class="num">' + fmt(b.icrMin) + "×</td>" +
        '<td class="num">' + fmt(b.debtEbitdaMax) + "×</td>" +
        '<td class="num">' + fmt(b.dscrMin) + "×</td>" +
        '<td class="num">' + b.warnUtilPct + "%</td>" +
        '<td class="num"><span class="badge badge-analysis">D · ' + b.lgdBaselinePct + "%</span></td>" +
        "<td>" + deltaHtml(b) + "</td>" +
        '<td><button type="button" class="btn btn-chi-tiet setcfo02-bank-detail" data-bank="' + b.bankCode + '">Chi tiết</button></td>' +
        '<td><button type="button" class="btn setcfo02-edit" data-bank="' + b.bankCode + '">Sửa</button> ' +
        '<button type="button" class="btn setcfo02-del" data-bank="' + b.bankCode + '">Xóa</button></td></tr>'
      );
    }).join("");
    tb.querySelectorAll(".setcfo02-bank-detail").forEach(function (btn) {
      btn.addEventListener("click", function (e) {
        e.stopPropagation();
        var b = bankByCode(btn.getAttribute("data-bank"));
        if (b && window.FdChiTiet) window.FdChiTiet.open(bankDetailPayload(b));
      });
    });
    tb.querySelectorAll(".setcfo02-edit").forEach(function (btn) {
      btn.addEventListener("click", function (e) {
        e.stopPropagation();
        openEdit(btn.getAttribute("data-bank"));
      });
    });
    tb.querySelectorAll(".setcfo02-del").forEach(function (btn) {
      btn.addEventListener("click", function (e) {
        e.stopPropagation();
        openDelete(btn.getAttribute("data-bank"));
      });
    });
    if (highlight) {
      setTimeout(function () {
        var row = tb.querySelector('tr[data-bank="' + highlight + '"]');
        if (row) row.classList.remove("dd-row--just-saved");
      }, 2500);
    }
  }

  function bankDetailPayload(b) {
    var status = b.headroomPct < FIXTURE.watchPct ? "Theo dõi" : "Đạt";
    return {
      title: "Điều kiện vay — " + b.bankCode,
      groups: [
        { heading: "Nguồn số liệu", items: ["Ngân hàng: " + b.bankCode + ".", "Tổn thất vỡ nợ nguồn (LGD): " + b.lgdBaselinePct + "%.", "Ngày tham chiếu: " + FIXTURE.asOf + "."] },
        { heading: "Cách tính", items: ["Trả lãi tối thiểu (ICR): " + fmt(b.icrMin) + "×.", "Nợ/LN KH tối đa (EBITDA): " + fmt(b.debtEbitdaMax) + "×.", "Bao phủ nợ tối thiểu (DSCR): " + fmt(b.dscrMin) + "×.", "Tổn thất vỡ nợ hiệu lực (LGD): " + b.lgdEffectivePct + "%."] },
        { heading: "Ngưỡng & cảnh báo", items: ["Cảnh báo tỷ lệ đang dùng: " + b.warnUtilPct + "%.", "Dư địa Hệ số bao phủ nợ (DSCR) minh họa: " + b.headroomPct + "%.", "Theo dõi nội bộ: " + FIXTURE.watchPct + "% → " + status + "."] },
        { heading: "Ảnh hưởng", items: ["Nuôi cảnh báo trên Cam kết vay cho " + b.bankCode + "."] },
        { heading: "Việc nên làm", items: [status === "Theo dõi" ? "Mở Sửa để điều chỉnh sàn hoặc chấp nhận theo dõi." : "Giữ theo dõi định kỳ."] }
      ]
    };
  }

  function previewFn(vals) {
    var dscr = toNum(vals.dscr);
    var watch = toNum(vals.headwatch) || FIXTURE.watchPct;
    var head = Math.max(0, Math.round(((FIXTURE.dscrActual - dscr) / dscr) * 100));
    var willWatch = head < watch;
    var others = FIXTURE.banks.filter(function (b) {
      if (vals.bank && b.bankCode === vals.bank && stateMode !== "add") return willWatch;
      return b.headroomPct < FIXTURE.watchPct;
    });
    // recount with this bank
    var n = 0;
    FIXTURE.banks.forEach(function (b) {
      if (vals.bank && b.bankCode === vals.bank && stateMode !== "add") {
        if (willWatch) n++;
      } else if (b.headroomPct < watch) n++;
    });
    if (stateMode === "add" && willWatch) n++;
    return (
      "dư địa hệ số bao phủ nợ (DSCR) ≈ " + head + "% · theo dõi " + watch + "% → <span class=\"" +
      (willWatch ? "neg" : "pos") + "\">" + (willWatch ? "Theo dõi" : "Đạt") +
      "</span> · sau lưu: <strong>" + n + "</strong> NH dưới ngưỡng · biểu đồ dư địa đổi"
    );
  }

  var stateMode = "add";

  function validateFn(vals) {
    var errs = {};
    if (!vals.bank || !String(vals.bank).trim()) errs.bank = "Chọn ngân hàng.";
    ["icr", "debtebitda", "Hệ số bao phủ nợ (DSCR)", "headwatch", "canhbao", "lgd"].forEach(function (k) {
      if (vals[k] == null || String(vals[k]).trim() === "") errs[k] = "Bắt buộc nhập.";
      else if (isNaN(toNum(vals[k]))) errs[k] = "Sai định dạng số.";
    });
    if (toNum(vals.dscr) < 1) errs.dscr = "Sàn bao phủ nợ tối thiểu ≥ 1,0×.";
    if (toNum(vals.canhbao) > 100 || toNum(vals.canhbao) < 1) errs.canhbao = "Ngưỡng cảnh báo trong khoảng 1–100%.";
    if (stateMode === "add" && bankByCode(String(vals.bank).trim().toUpperCase())) {
      errs.bank = "Ngân hàng đã có trong danh mục — mở Sửa thay vì Thêm.";
    }
    return Object.keys(errs).length ? errs : null;
  }

  function fieldsFor(b, isAdd) {
    var code = b ? b.bankCode : "";
    var lgdB = b ? b.lgdBaselinePct : 45;
    return [
      {
        id: "bank",
        label: "Ngân hàng cho vay",
        type: isAdd ? "text" : "select",
        required: true,
        readonly: !isAdd,
        group: isAdd ? "other" : "source",
        value: code,
        options: isAdd ? null : FIXTURE.banks.map(function (x) { return x.bankCode; }),
        note: isAdd ? "Mã NH mới (vd MB, ACB) — không trùng danh mục." : "Không đổi mã khi sửa."
      },
      {
        id: "lgdBaseline",
        label: "Tổn thất vỡ nợ theo nguồn (LGD)",
        type: "text",
        readonly: true,
        group: "source",
        value: String(lgdB),
        unit: "%",
        note: "Desk Basel · chỉ đọc"
      },
      {
        id: "period",
        label: "Kỳ áp dụng",
        type: "select",
        required: true,
        group: "period",
        value: FIXTURE.periodId,
        options: ["2026-Q1", "2026-Q2", "2026-Q3"],
        note: "Không chồng kỳ đã khóa minh họa."
      },
      { id: "icr", label: "Trả lãi tối thiểu (ICR)", type: "text", required: true, group: "adjust", value: b ? fmt(b.icrMin) : "3,0", unit: "×" },
      { id: "debtebitda", label: "Nợ/LN KH tối đa (EBITDA)", type: "text", required: true, group: "adjust", value: b ? fmt(b.debtEbitdaMax) : "3,5", unit: "×" },
      { id: "Hệ số bao phủ nợ (DSCR)", label: "Bao phủ nợ tối thiểu (DSCR)", type: "text", required: true, group: "adjust", value: b ? fmt(b.dscrMin) : "1,25", unit: "×" },
      { id: "headwatch", label: "Dư địa theo dõi nội bộ", type: "text", required: true, group: "adjust", value: String(FIXTURE.watchPct), unit: "%" },
      { id: "canhbao", label: "Ngưỡng cảnh báo tỷ lệ đang dùng", type: "text", required: true, group: "adjust", value: b ? String(b.warnUtilPct) : "90", unit: "%" },
      {
        id: "lgd",
        label: "Tổn thất vỡ nợ hiệu lực (LGD)",
        type: "text",
        required: true,
        group: "adjust",
        value: b ? String(b.lgdEffectivePct) : String(lgdB),
        unit: "%",
        baselineId: "lgdBaseline",
        note: "Chỉ ghi Δ so với nguồn"
      }
    ];
  }

  function openAdd() {
    if (!window.FdCrud) return;
    stateMode = "add";
    window.FdCrud.open({
      mode: "add",
      title: "Thêm điều kiện vay",
      sourceLine: "Nguồn: hợp đồng tín dụng + desk tổn thất khi vỡ nợ (LGD) · ngày " + FIXTURE.asOf,
      fields: fieldsFor(null, true),
      groups: {
        source: "Số theo nguồn (chỉ đọc)",
        adjust: "Số điều chỉnh",
        period: "Kỳ áp dụng",
        other: "Đối tượng"
      },
      preview: previewFn,
      validate: validateFn,
      onSave: function (vals) {
        var code = String(vals.bank).trim().toUpperCase();
        var row = {
          bankCode: code,
          icrMin: toNum(vals.icr),
          debtEbitdaMax: toNum(vals.debtebitda),
          dscrMin: toNum(vals.dscr),
          warnUtilPct: toNum(vals.canhbao),
          lgdBaselinePct: lgdDefaults[code] || toNum(vals.lgdBaseline) || 45,
          lgdEffectivePct: toNum(vals.lgd),
          headroomPct: 0
        };
        row.headroomPct = recomputeHeadroom(row);
        FIXTURE.watchPct = toNum(vals.headwatch) || FIXTURE.watchPct;
        FIXTURE.banks.push(row);
        refresh(code);
        flash("✓ Đã thêm " + code + " · nháp · bảng + biểu đồ cập nhật");
      }
    });
    // when bank typed, sync LGD baseline default
    setTimeout(function () {
      var bankEl = document.getElementById("fd-crud-f-bank");
      var baseEl = document.getElementById("fd-crud-f-lgdBaseline");
      var lgdEl = document.getElementById("fd-crud-f-lgd");
      if (!bankEl || !baseEl) return;
      bankEl.addEventListener("change", sync);
      bankEl.addEventListener("input", sync);
      function sync() {
        var c = String(bankEl.value || "").trim().toUpperCase();
        var v = lgdDefaults[c] || 45;
        baseEl.value = String(v);
        if (lgdEl && (!lgdEl.value || lgdEl.value === "45")) lgdEl.value = String(v);
      }
    }, 50);
  }

  function openEdit(code) {
    if (!window.FdCrud) return;
    var b = bankByCode(code);
    if (!b) return;
    stateMode = "edit";
    window.FdCrud.open({
      mode: "edit",
      title: "Sửa điều kiện vay — " + b.bankCode,
      sourceLine: "Nguồn: hợp đồng " + b.bankCode + " · ngày " + FIXTURE.asOf + " · kỳ " + FIXTURE.periodId,
      fields: fieldsFor(b, false),
      groups: {
        source: "Số theo nguồn (chỉ đọc)",
        adjust: "Số điều chỉnh",
        period: "Kỳ áp dụng",
        other: "Đối tượng"
      },
      preview: previewFn,
      validate: validateFn,
      onSave: function (vals) {
        b.icrMin = toNum(vals.icr);
        b.debtEbitdaMax = toNum(vals.debtebitda);
        b.dscrMin = toNum(vals.dscr);
        b.warnUtilPct = toNum(vals.canhbao);
        b.lgdEffectivePct = toNum(vals.lgd);
        FIXTURE.watchPct = toNum(vals.headwatch) || FIXTURE.watchPct;
        b.headroomPct = recomputeHeadroom(b);
        refresh(b.bankCode);
        flash("✓ Đã sửa " + b.bankCode + " · nháp · biểu đồ + hàng đợi cập nhật");
      }
    });
  }

  function openDelete(code) {
    if (!window.FdCrud) return;
    var b = bankByCode(code);
    if (!b) return;
    var used = b.headroomPct < FIXTURE.watchPct;
    window.FdCrud.open({
      mode: "delete",
      title: "Xóa điều kiện vay — " + code,
      sourceLine: "Ngày dữ liệu " + FIXTURE.asOf,
      deleteInfo: {
        target: "Ngân hàng " + code + " (sàn ICR/DSCR/Nợ-LN KH)",
        impacts: [
          "Cam kết vay mất sàn " + code + ".",
          used ? "Cảnh báo Theo dõi hiện tại của " + code + " sẽ biến mất." : "Không có cảnh báo Theo dõi đang gắn.",
          "Biểu đồ dư địa bỏ cột " + code + ".",
          "Hàng đợi cam kết vay cập nhật lại số NH."
        ],
        blocked: false
      },
      onSave: function () {
        FIXTURE.banks = FIXTURE.banks.filter(function (x) { return x.bankCode !== code; });
        refresh(null);
        flash("✓ Đã xóa nháp " + code + " · bảng + biểu đồ cập nhật");
      }
    });
  }

  function refresh(highlight) {
    markDraft();
    paintBanks(highlight);
    paintChart();
    paintQueue();
    updateFeed();
  }

  // Chi tiết catalog (rút gọn — dùng FdChiTiet)
  var CATALOG = {
    ctx: {
      title: "Nuôi cam kết vay — bối cảnh",
      groups: [
        { heading: "Nguồn số liệu", items: ["Sàn theo hợp đồng từng NH.", "Tổn thất khi vỡ nợ (LGD) desk Basel.", "Ngày " + FIXTURE.asOf + "."] },
        { heading: "Việc nên làm", items: ["Thêm/Sửa/Xóa chỉ trong modal.", "Lưu nháp rồi đối chiếu Cam kết vay."] }
      ]
    },
    n1: { title: "N1 Nguồn", groups: [{ heading: "Nguồn số liệu", items: ["ICR · Hệ số bao phủ nợ (DSCR) · Nợ/LN KH · LGD theo NH.", "Dư địa theo dõi mặc định " + FIXTURE.watchPct + "%."] }] },
    n2: { title: "N2 Thu thập", groups: [{ heading: "Nguồn số liệu", items: ["Danh mục theo NH đang trên bảng."] }] },
    n3: { title: "N3 Chuẩn hóa", groups: [{ heading: "Cách tính", items: ["Chuẩn hóa dấu phẩy thập phân Việt."] }] },
    n4: { title: "N4 Chất lượng", groups: [{ heading: "Ngưỡng & cảnh báo", items: ["Theo dõi khi dư địa < " + FIXTURE.watchPct + "%."] }] },
    n5: { title: "N5 Hiệu lực", groups: [{ heading: "Nguồn số liệu", items: ["Kỳ " + FIXTURE.periodId + ".", "TCB siết Nợ/LN KH tới 2029."] }] },
    n6: { title: "N6 Nuôi quyết định", groups: [{ heading: "Ảnh hưởng", items: ["Đang nuôi màn Cam kết vay."] }] },
    "banks-note": { title: "Ghi chú danh mục", groups: [{ heading: "Cách tính", items: ["Số điều chỉnh E chỉ hiện khi LGD hiệu lực ≠ nguồn."] }] },
    "tcb-ladder": { title: "Lộ trình TCB", groups: [{ heading: "Ngưỡng & cảnh báo", items: ["Thực tế 2,8× · trần 2026 = 3,75×."] }] },
    vb10: { title: "VB-10", groups: [{ heading: "Nguồn số liệu", items: ["D/E ≤ 3 — quy định Nhà nước (class A)."] }] },
    feed: { title: "Quyết định đọc gì", groups: [{ heading: "Ảnh hưởng", items: ["Cam kết vay đọc sàn + dư địa + LGD sau nháp."] }] }
  };

  function doSync() {
    FIXTURE.syncCount += 1;
    var day = 24 + ((FIXTURE.syncCount - 1) % 6);
    FIXTURE.asOf = "2026-07-" + (day < 10 ? "0" : "") + day;
    // desk refresh: bump dscr actual slightly → headroom đổi
    FIXTURE.dscrActual = Math.round((FIXTURE.dscrActual + 0.02) * 100) / 100;
    FIXTURE.banks.forEach(function (b) {
      b.headroomPct = recomputeHeadroom(b);
    });
    if (asOfEl) asOfEl.textContent = FIXTURE.asOf;
    var per = document.getElementById("setcfo02-period");
    if (per) per.textContent = FIXTURE.periodId;
    refresh(null);
    flash("✓ Đồng bộ hợp đồng · ngày " + FIXTURE.asOf + " · " + FIXTURE.banks.length + " NH · biểu đồ cập nhật");
  }

  function snapshot() {
    var tb = document.getElementById("setcfo02-rows");
    return {
      rows: FIXTURE.banks.length,
      asOf: FIXTURE.asOf,
      watch: watchCount(),
      chartLen: FIXTURE.banks.length,
      kpi: (document.getElementById("setcfo02-kpi-count") || {}).textContent || "",
      domRows: tb ? tb.querySelectorAll("tr").length : 0
    };
  }

  document.getElementById("setcfo02-add").addEventListener("click", openAdd);
  var syncBtn = document.getElementById("setcfo02-sync");
  if (syncBtn) syncBtn.addEventListener("click", doSync);
  var expBtn = document.getElementById("setcfo02-export");
  if (expBtn) expBtn.addEventListener("click", function () {
    flash("✓ Xuất nháp " + FIXTURE.banks.length + " dòng · ngày " + FIXTURE.asOf + " (minh họa)");
  });

  if (asOfEl) asOfEl.textContent = FIXTURE.asOf;
  FIXTURE.banks.forEach(function (b) { b.headroomPct = recomputeHeadroom(b); });
  refresh(null);

  window.__FD_PROOF = window.__FD_PROOF || {};
  window.__FD_PROOF["SET-CFO-02"] = {
    snapshot: snapshot,
    sync: doSync,
    add: function (code) {
      if (bankByCode(code)) return snapshot();
      var row = {
        bankCode: code,
        icrMin: 3.0,
        debtEbitdaMax: 3.5,
        dscrMin: 1.25,
        warnUtilPct: 90,
        lgdBaselinePct: lgdDefaults[code] || 45,
        lgdEffectivePct: lgdDefaults[code] || 45,
        headroomPct: 0
      };
      row.headroomPct = recomputeHeadroom(row);
      FIXTURE.banks.push(row);
      refresh(code);
      return snapshot();
    },
    del: function (code) {
      FIXTURE.banks = FIXTURE.banks.filter(function (x) { return x.bankCode !== code; });
      refresh(null);
      return snapshot();
    },
    editDscr: function (code, dscr) {
      var b = bankByCode(code);
      if (!b) return snapshot();
      b.dscrMin = dscr;
      b.headroomPct = recomputeHeadroom(b);
      refresh(code);
      return snapshot();
    }
  };

  if (window.FdChiTiet) window.FdChiTiet.bind(root, CATALOG);
  else document.addEventListener("DOMContentLoaded", function () {
    if (window.FdChiTiet) window.FdChiTiet.bind(root, CATALOG);
  });
})();
