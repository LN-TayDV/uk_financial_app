/* FIN011 — MAIN-CFO-04 sim impact paint */
(function () {
  "use strict";
  var root = document.getElementById("MAIN-CFO-04") || document.querySelector('[data-fin="FIN011"]');
  if (!root) return;

  var sDso = document.getElementById("cfo04-slider-Số ngày thu tiền bình quân (DSO)");
  var sDpo = document.getElementById("cfo04-slider-Số ngày trả tiền bình quân (DPO)");
  var sDebt = document.getElementById("cfo04-slider-debt");
  if (!sDso && !sDpo && !sDebt) return;

  var FIXTURE = {
    coso: { roe: 18.5, wacc: 11.1, fcfe: 4.2 },
    anchor: { dso: 45, dpo: 30, debt: 60, roe: 19.8, wacc: 11.8, fcfe: 4.85 }
  };

  function fmt(n, d) {
    return n.toLocaleString("vi-VN", { minimumFractionDigits: d, maximumFractionDigits: d });
  }
  function fmtVnd(bn) {
    var d = Math.round(bn * 1000) * 1000000;
    return (d >= 0 ? "+" : "") + d.toLocaleString("vi-VN") + " \u20ab";
  }
  function setDelta(el, delta, goodWhenPositive) {
    if (!el) return;
    el.textContent = (delta >= 0 ? "+" : "") + fmt(delta, 1) + (String(el.id).indexOf("Dòng tiền tự do cho vốn chủ (FCFE)") >= 0 ? " tr so c\u01a1 s\u1edf" : " \u0111% vs c\u01a1 s\u1edf");
    el.className = "delta " + ((goodWhenPositive ? delta >= 0 : delta <= 0) ? "up" : "down");
  }

  function paintImpact() {
    var dso = sDso ? parseInt(sDso.value, 10) : FIXTURE.anchor.dso;
    var dpo = sDpo ? parseInt(sDpo.value, 10) : FIXTURE.anchor.dpo;
    var debt = sDebt ? parseInt(sDebt.value, 10) : FIXTURE.anchor.debt;
    var elDsoVal = document.getElementById("cfo04-Số ngày thu tiền bình quân (DSO)-val");
    var elDpoVal = document.getElementById("cfo04-Số ngày trả tiền bình quân (DPO)-val");
    var elDebtVal = document.getElementById("cfo04-debt-val");
    if (elDsoVal) elDsoVal.textContent = dso + " ng\u00e0y";
    if (elDpoVal) elDpoVal.textContent = dpo + " ng\u00e0y";
    if (elDebtVal) elDebtVal.textContent = debt + "%";

    var roe = FIXTURE.anchor.roe - 0.15 * (dso - FIXTURE.anchor.dso) + 0.13 * (dpo - FIXTURE.anchor.dpo) + 0.05 * (debt - FIXTURE.anchor.debt);
    var wacc = FIXTURE.anchor.wacc + 0.133 * (debt - FIXTURE.anchor.debt);
    var fcfe = FIXTURE.anchor.fcfe - 0.03 * (dso - FIXTURE.anchor.dso) + 0.025 * (dpo - FIXTURE.anchor.dpo);

    var ids = {
      roe: ["cfo04-Tỷ suất sinh lời trên vốn chủ (ROE)-val", "cfo04-imp-Tỷ suất sinh lời trên vốn chủ (ROE)", "cfo04-Tỷ suất sinh lời trên vốn chủ (ROE)-delta", "cfo04-imp-Tỷ suất sinh lời trên vốn chủ (ROE)-d"],
      wacc: ["cfo04-Chi phí vốn bình quân (WACC)-val", "cfo04-imp-Chi phí vốn bình quân (WACC)", "cfo04-Chi phí vốn bình quân (WACC)-delta", "cfo04-imp-Chi phí vốn bình quân (WACC)-d"],
      fcfe: ["cfo04-Dòng tiền tự do cho vốn chủ (FCFE)-val", "cfo04-imp-Dòng tiền tự do cho vốn chủ (FCFE)", "cfo04-Dòng tiền tự do cho vốn chủ (FCFE)-delta", "cfo04-imp-Dòng tiền tự do cho vốn chủ (FCFE)-d"]
    };
    var roeEl = document.getElementById(ids.roe[0]);
    if (roeEl) roeEl.textContent = fmt(roe, 1) + "%";
    document.getElementById(ids.roe[1]) && (document.getElementById(ids.roe[1]).textContent = fmt(roe, 1) + "%");
    setDelta(document.getElementById(ids.roe[2]), roe - FIXTURE.coso.roe, true);
    setDelta(document.getElementById(ids.roe[3]), roe - FIXTURE.coso.roe, true);

    var waccEl = document.getElementById(ids.wacc[0]);
    if (waccEl) waccEl.textContent = fmt(wacc, 1) + "%";
    document.getElementById(ids.wacc[1]) && (document.getElementById(ids.wacc[1]).textContent = fmt(wacc, 1) + "%");
    setDelta(document.getElementById(ids.wacc[2]), wacc - FIXTURE.coso.wacc, false);
    setDelta(document.getElementById(ids.wacc[3]), wacc - FIXTURE.coso.wacc, false);

    var fcfeEl = document.getElementById(ids.fcfe[0]);
    if (fcfeEl) fcfeEl.textContent = fmtVnd(fcfe);
    document.getElementById(ids.fcfe[1]) && (document.getElementById(ids.fcfe[1]).textContent = fmt(fcfe, 2) + " t\u1ef7");
    setDelta(document.getElementById(ids.fcfe[2]), (fcfe - FIXTURE.coso.fcfe) * 1000, true);
    setDelta(document.getElementById(ids.fcfe[3]), (fcfe - FIXTURE.coso.fcfe) * 1000, true);

    var riskEl = document.getElementById("cfo04-imp-risk");
    if (riskEl) riskEl.textContent = dso > 35 ? "C\u1ea3nh b\u00e1o" : "Theo d\u00f5i";

    var chartEl = document.getElementById("ech-chart-6");
    if (chartEl && typeof echarts !== "undefined") {
      var c = echarts.getInstanceByDom(chartEl) || echarts.init(chartEl);
      c.setOption({
        color: ["#64748b", "#0a5c45"],
        animation: false,
        grid: { left: 48, right: 12, top: 24, bottom: 28 },
        legend: { data: ["C\u01a1 s\u1edf", "M\u00f4 ph\u1ecfng"] },
        xAxis: { type: "category", data: ["Tỷ suất sinh lời trên vốn chủ (ROE)", "Chi phí vốn bình quân (WACC)", "Dòng tiền tự do cho vốn chủ (FCFE)"] },
        yAxis: { type: "value" },
        series: [
          { name: "C\u01a1 s\u1edf", type: "bar", data: [FIXTURE.coso.roe, FIXTURE.coso.wacc, FIXTURE.coso.fcfe], barMaxWidth: 24 },
          { name: "M\u00f4 ph\u1ecfng", type: "bar", data: [roe, wacc, fcfe], barMaxWidth: 24 }
        ]
      });
    }
  }

  [sDso, sDpo, sDebt].forEach(function (s) {
    if (s) s.addEventListener("input", paintImpact);
  });
  paintImpact();
  root.__FD_PROOF = { fin: "FIN011", painted: true };
})();

/* E19 — Zone1 local CFO-04: mở .fd-dialog common */
(function () {
  "use strict";
  var root = document.getElementById("MAIN-CFO-04") || document.querySelector('[data-fin="FIN011"]');
  if (!root) return;

  function openCfo04(kind) {
    var titles = {
      run: "Chạy mô phỏng — vốn và đòn bẩy",
      save: "Lưu thành kế hoạch",
      compare: "So sánh kịch bản"
    };
    var bodies = {
      run:
        '<div class="fd-mflow__live" data-fd-modal-body="">' +
        '<p class="toolbar-note">Minh họa · áp slider trên L1 rồi xem KPI mô phỏng.</p>' +
        "<ul><li>Cập nhật theo giả định.</li><li>Không ghi đè Position đã chốt.</li></ul></div>",
      save:
        '<div class="fd-mflow__live" data-fd-modal-body="">' +
        '<p class="toolbar-note">Lưu nháp kế hoạch · chưa publish.</p>' +
        "<ul><li>Nhãn Nháp CFO-04.</li></ul></div>",
      compare:
        '<div class="fd-mflow__live" data-fd-modal-body="">' +
        '<p class="toolbar-note">So sánh Cơ sở · Mô phỏng · Đã lưu.</p>' +
        '<div class="fd-ig-grid"><div class="fd-ig-grid__caption"><span>Chênh lệch chính</span></div>' +
        '<div class="fd-ig-grid__body"><div class="table-wrap"><table class="data">' +
        "<thead><tr><th>Chỉ số</th><th>Cơ sở</th><th>Mô phỏng</th></tr></thead>" +
        '<tbody><tr><td>Tỷ suất sinh lời trên vốn chủ (ROE)</td><td class="num">18,5%</td><td class="num">19,8%</td></tr>' +
        '<tr><td>Chi phí vốn bình quân (WACC)</td><td class="num">11,1%</td><td class="num">11,8%</td></tr>' +
        '<tr><td>Dòng tiền tự do cho vốn chủ (FCFE)</td><td class="num">4,2 tỷ</td><td class="num">4,85 tỷ</td></tr></tbody>' +
        "</table></div></div></div></div>"
    };
    var wrap = document.createElement("div");
    wrap.innerHTML = bodies[kind] || "<p>Minh họa</p>";
    if (window.ProductModals && typeof window.ProductModals.open === "function") {
      window.ProductModals.open(titles[kind] || "CFO-04", wrap.firstChild || wrap, "md");
    }
  }

  root.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-fd-cfo04]");
    if (!btn || !root.contains(btn)) return;
    e.preventDefault();
    openCfo04(btn.getAttribute("data-fd-cfo04"));
  });
})();
