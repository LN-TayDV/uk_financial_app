// --- MAIN-CF-01 tabs ---
(function () {
      var root = document.getElementById('cf01-tabs');
      if (!root) return;
      var tabs = root.querySelectorAll('.tab');
      var panels = {
        overview: document.getElementById('panel-overview'),
        vcb: document.getElementById('panel-vcb'),
        tcb: document.getElementById('panel-tcb'),
        bidv: document.getElementById('panel-bidv'),
        quytm: document.getElementById('panel-quytm'),
        add: document.getElementById('panel-add')
      };
      tabs.forEach(function (t) {
        t.addEventListener('click', function () {
          tabs.forEach(function (x) { x.classList.remove('active'); });
          t.classList.add('active');
          var mode = t.getAttribute('data-tab');
          Object.keys(panels).forEach(function (k) {
            panels[k].classList.toggle('show', k === mode);
          });
        });
      });

      var modal = document.getElementById('cf01-detail-modal');
      var fields = {
        account: document.getElementById('cf01-detail-account'),
        date: document.getElementById('cf01-detail-date'),
        desc: document.getElementById('cf01-detail-desc'),
        thu: document.getElementById('cf01-detail-thu'),
        chi: document.getElementById('cf01-detail-chi'),
        balance: document.getElementById('cf01-detail-balance'),
        status: document.getElementById('cf01-detail-status'),
        source: document.getElementById('cf01-detail-source')
      };
      document.querySelectorAll('.cf01-detail-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
          Object.keys(fields).forEach(function (k) {
            fields[k].value = btn.getAttribute('data-' + k) || '';
          });
          if (window.ProductModals && ProductModals.openHost) {
            ProductModals.openHost('cf01-detail-modal', { title: 'Chi tiết giao dịch' });
          } else if (modal) {
            modal.classList.add('show');
          }
        });
      });
      ['cf01-detail-close', 'cf01-detail-close-x'].forEach(function (id) {
        var b = document.getElementById(id);
        if (b) b.addEventListener('click', function () {
          if (window.ProductModals && ProductModals.close) ProductModals.close();
          else if (modal) modal.classList.remove('show');
        });
      });
      if (modal) {
        modal.addEventListener('click', function (e) {
          if (e.target === modal) {
            if (window.ProductModals && ProductModals.close) ProductModals.close();
            else modal.classList.remove('show');
          }
        });
      }
    })();

(function () {
  "use strict";
  var el = document.getElementById("ech-chart-cf01-trend");
  if (!el || typeof echarts === "undefined") return;
  var c = echarts.getInstanceByDom(el) || echarts.init(el);
  c.setOption({
    color: ["#0a5c45"],
    animation: false,
    grid: { left: 44, right: 16, top: 24, bottom: 32 },
    tooltip: { trigger: "axis" },
    xAxis: { type: "category", data: ["W1", "W3", "W5", "W7", "W9", "W11", "W13"] },
    yAxis: { type: "value", name: "tỷ" },
    series: [{
      name: "Số dư tiền",
      type: "line",
      data: [148, 151, 149, 152, 154, 153, 154.2],
      smooth: true,
      showSymbol: false,
      areaStyle: { opacity: 0.08 },
      markLine: { data: [{ yAxis: 100, name: "sàn" }], lineStyle: { type: "dashed", color: "#b42318" } }
    }]
  });
})();

/* FIN002 — Sim: thu chậm / chi tăng → tiền khả dụng, tuần phủ, áp lực thanh khoản */
(function () {
  "use strict";
  var BASE = { cash: 154.2, weeks: 13, floor: 100 };

  function fmtTy(v) { return v.toLocaleString("vi-VN", { maximumFractionDigits: 1 }) + " tỷ"; }
  function pressureLabel(cash) {
    if (cash >= 130) return "Thấp";
    if (cash >= BASE.floor) return "Trung bình";
    return "Cao";
  }

  function cf01SimState(delayDays, expensePct) {
    var reduction = delayDays * 0.9 + expensePct * 0.5;
    var cash = Math.max(0, BASE.cash - reduction);
    var weeks = BASE.weeks * (cash / BASE.cash);
    return { cash: cash, weeks: weeks, pressure: pressureLabel(cash) };
  }

  function cf01UpdateSimImpact() {
    var inflowEl = document.getElementById("cf01-slider-inflow");
    var expenseEl = document.getElementById("cf01-slider-expense");
    var delayDays = inflowEl ? +inflowEl.value : 0;
    var expensePct = expenseEl ? +expenseEl.value : 0;
    var iv = document.getElementById("cf01-inflow-val");
    var ev = document.getElementById("cf01-expense-val");
    if (iv) iv.textContent = delayDays + " ngày";
    if (ev) ev.textContent = expensePct + "%";

    var state = cf01SimState(delayDays, expensePct);

    var cashSim = document.getElementById("cf01-cash-sim");
    var weeksSim = document.getElementById("cf01-weeks-sim");
    var pressureSim = document.getElementById("cf01-pressure-sim");
    if (cashSim) cashSim.textContent = fmtTy(state.cash);
    if (weeksSim) weeksSim.textContent = state.weeks.toFixed(1).replace(".", ",") + " tuần";
    if (pressureSim) pressureSim.textContent = state.pressure;

    var cAfter = document.querySelector('[data-fd-after="cash"]');
    var cDelta = document.querySelector('[data-fd-delta="cash"]');
    if (cAfter) cAfter.textContent = fmtTy(state.cash);
    if (cDelta) cDelta.textContent = (state.cash - BASE.cash).toFixed(1).replace(".", ",") + " tỷ";
    var wAfter = document.querySelector('[data-fd-after="weeks"]');
    var wDelta = document.querySelector('[data-fd-delta="weeks"]');
    if (wAfter) wAfter.textContent = state.weeks.toFixed(1).replace(".", ",") + " tuần";
    if (wDelta) wDelta.textContent = (state.weeks - BASE.weeks).toFixed(1).replace(".", ",") + " tuần";
    var pAfter = document.querySelector('[data-fd-after="pressure"]');
    var pDelta = document.querySelector('[data-fd-delta="pressure"]');
    if (pAfter) pAfter.textContent = state.pressure;
    if (pDelta) pDelta.textContent = state.pressure === "Thấp" ? "—" : "cần theo dõi";

    var explain = document.getElementById("cf01-impact-explain");
    if (explain) {
      explain.textContent = (delayDays === 0 && expensePct === 0)
        ? "Chưa đổi giả định — giữ nguyên vị thế hiện tại."
        : "Thu chậm " + delayDays + " ngày + chi tăng " + expensePct + "% → tiền khả dụng còn " + fmtTy(state.cash) +
          " (" + state.weeks.toFixed(1).replace(".", ",") + " tuần phủ, sàn an toàn " + fmtTy(BASE.floor) + ") — áp lực " + state.pressure.toLowerCase() + ".";
    }
  }

  var s1 = document.getElementById("cf01-slider-inflow");
  var s2 = document.getElementById("cf01-slider-expense");
  if (s1) s1.addEventListener("input", cf01UpdateSimImpact);
  if (s2) s2.addEventListener("input", cf01UpdateSimImpact);
  cf01UpdateSimImpact();
})();
