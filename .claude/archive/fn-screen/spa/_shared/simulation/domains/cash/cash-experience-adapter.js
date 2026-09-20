/**
 * Cash Experience Adapter — World → UI (Layer-1 Vietnamese only)
 * Does not expose ScenarioState / Adapter / Engine names in UI
 */
(function () {
  "use strict";

  function $(id) {
    return document.getElementById(id);
  }

  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function fmt(n) {
    return String(n).replace(".", ",");
  }

  function ensureTrendPanel() {
    var section = $("MAIN-CF-01");
    if (!section) return null;
    /* SSOT: bảng đã nằm trong fd-viz-pair L1 — không tạo orphan xếp dọc */
    var existing = section.querySelector(".cash-trend-panel");
    if (existing) {
      if (!existing.closest(".fd-viz-pair, .fd-board-stack")) {
        var pairHost = section.querySelector('[aria-label="Xu hướng"] .fd-viz-pair__table, [aria-label="Xu hướng"] .fd-viz-pair');
        if (pairHost) {
          var slot = pairHost.classList.contains("fd-viz-pair__table")
            ? pairHost
            : pairHost.querySelector(".fd-viz-pair__table") || pairHost;
          slot.insertBefore(existing, slot.firstChild);
        }
      }
      return existing;
    }
    var body = $("cf01-cash-trend-body");
    if (body) return body.closest(".cash-trend-panel");
    return null;
  }

  function paintTrend(view) {
    ensureTrendPanel();
    var body = $("cf01-cash-trend-body");
    var cause = $("cf01-trend-cause");
    if (cause) cause.textContent = view.trendCause || "";
    if (!body) return;
    body.innerHTML = view.series
      .map(function (r) {
        var d = r.delta || 0;
        var dCls = d > 0 ? "pos" : d < 0 ? "neg" : "";
        var dTxt = (d > 0 ? "+" : "") + fmt(d) + " tỷ";
        return (
          "<tr" +
          (r.forecast ? ' class="is-forecast"' : "") +
          "><td>" +
          escapeHtml(r.label) +
          '</td><td class="num">' +
          fmt(r.inflow) +
          ' tỷ</td><td class="num">' +
          fmt(r.outflow) +
          ' tỷ</td><td class="num"><strong>' +
          fmt(r.balance) +
          " tỷ</strong></td><td class=\"num " +
          dCls +
          '">' +
          dTxt +
          "</td></tr>"
        );
      })
      .join("");
  }

  function paintCf01Metrics(view) {
    var m = view.metrics || {};
    if ($("cf01-cash-sim")) $("cf01-cash-sim").textContent = fmt(m.cashBn) + " tỷ";
    if ($("cf01-weeks-sim")) $("cf01-weeks-sim").textContent = fmt(m.weeksCover) + " tuần";
    var press = $("cf01-pressure-sim");
    if (press) press.textContent = m.pressureLabel || "—";
  }

  function paintPositionTable(tbodyId, view, mode) {
    var body = $(tbodyId);
    if (!body || !view || !view.metrics) return;
    /* Giữ hàng depth đã SEAL (data-fd-*) — adapter không được wipe M3/M4 */
    var sealed = body.querySelectorAll(
      "tr[data-fd-recon], tr[data-fd-twcf], tr[data-fd-aging], tr[data-fd-ap], tr[data-fd-cov], tr[data-fd-fx], tr[data-fd-scf]"
    );
    var sealedHtml = "";
    for (var si = 0; si < sealed.length; si++) sealedHtml += sealed[si].outerHTML;
    var m = view.metrics;
    var gap = m.gapToSafetyBn != null ? m.gapToSafetyBn : roundish(m.lowBn - m.safetyBn);
    var status = m.pressureLabel || "—";
    var statusCls = m.pressure >= 2 ? "neg" : m.pressure === 1 ? "" : "pos";
    function row(name, cur, thr, gapTxt, st) {
      return (
        "<tr><td>" +
        name +
        '</td><td class="num"><strong>' +
        cur +
        '</strong></td><td class="num">' +
        thr +
        '</td><td class="num">' +
        gapTxt +
        '</td><td class="' +
        statusCls +
        '">' +
        st +
        "</td></tr>"
      );
    }
    var html = "";
    html += row(
      "Tiền khả dụng / tham chiếu",
      fmt(m.cashBn) + " tỷ",
      "—",
      "—",
      status
    );
    html += row(
      "Số dư thấp nhất (chuỗi)",
      fmt(m.lowBn) + " tỷ" + (m.lowWeekLabel ? " · " + m.lowWeekLabel : ""),
      fmt(m.safetyBn) + " tỷ",
      (gap >= 0 ? "+" : "") + fmt(gap) + " tỷ",
      status
    );
    if (mode === "forecast" && m.netFlowBn != null) {
      html += row(
        "Thay đổi số dư 13 tuần (mô phỏng)",
        (m.netFlowBn >= 0 ? "+" : "") + fmt(m.netFlowBn) + " tỷ",
        "—",
        "—",
        status
      );
    }
    if (m.weeksCover != null) {
      html += row("Tuần phủ ước lượng", fmt(m.weeksCover) + " tuần", "≥ 9 tuần", "—", status);
    }
    body.innerHTML = sealedHtml + html;
  }

  function roundish(n) {
    return Math.round(n * 10) / 10;
  }

  function paintForecast13Table(view) {
    var body = $("cf02-live-weeks-body");
    if (!body || !view || !view.forecast13) return;
    var low = view.metrics && view.metrics.lowBn;
    body.innerHTML = view.forecast13
      .map(function (r) {
        var dCls = r.delta > 0 ? "pos" : r.delta < 0 ? "neg" : "";
        var hi = low != null && r.balance === low;
        return (
          "<tr" +
          (hi ? ' style="background:#fff8f0"' : "") +
          "><td>" +
          (hi ? "<strong>" : "") +
          escapeHtml(r.label) +
          (hi ? "</strong>" : "") +
          '</td><td class="num pos">' +
          fmt(r.inflow) +
          ' tỷ</td><td class="num neg">' +
          fmt(r.outflow) +
          ' tỷ</td><td class="num">' +
          (hi ? "<strong>" : "") +
          fmt(r.balance) +
          " tỷ" +
          (hi ? "</strong>" : "") +
          '</td><td class="num ' +
          dCls +
          '">' +
          (r.delta > 0 ? "+" : "") +
          fmt(r.delta) +
          " tỷ</td></tr>"
        );
      })
      .join("");
  }

  function policyFloorBn() {
    if (window.FdDecisionFixtures && window.FdDecisionFixtures.policy) {
      return window.FdDecisionFixtures.policy().cf02MinCashBn;
    }
    return 2.31;
  }

  function policyFloorLabel() {
    if (window.FdDecisionFixtures && window.FdDecisionFixtures.policy) {
      var p = window.FdDecisionFixtures.policy();
      return "D " + p.cf02MinCashDisplay;
    }
    return "D 2,31 tỷ";
  }

  function syncCf02PolicyRow(view) {
    var row = document.querySelector("#cf02-position-body tr[data-fd-twcf=\"min-cash\"]");
    if (!row) return;
    var floor = policyFloorBn();
    var floorDisp = policyFloorLabel();
    var thrCell = row.children[2];
    if (thrCell) thrCell.textContent = "≥ " + floorDisp.replace("D ", "") + " (SET-CF-02)";
    if (!view || !view.metrics) return;
    var m = view.metrics;
    var tGap = m.gapToSafetyBn != null ? m.gapToSafetyBn : roundish(m.lowBn - m.safetyBn);
    var elLow = $("cf02-pos-low");
    var elGap = $("cf02-pos-gap");
    var elSt = $("cf02-pos-st");
    if (elLow) elLow.textContent = fmt(m.lowBn) + " tỷ" + (m.lowWeekLabel ? " · " + m.lowWeekLabel : "");
    if (elGap) {
      elGap.textContent = (tGap >= 0 ? "+" : "") + fmt(tGap) + " tỷ";
      elGap.className = "num " + (tGap >= 0 ? "pos" : "neg");
    }
    if (elSt) {
      elSt.textContent = tGap >= 0 ? "Trên ngưỡng TM" : "Dưới ngưỡng TM";
      elSt.className = tGap >= 0 ? "pos" : "neg";
    }
  }

  function paintCashChartFromSeries(hostId, rows, safetyBn) {
    if (!window.echarts || !rows || !rows.length) return;
    var host = $(hostId);
    if (!host) return;
    var chart = echarts.getInstanceByDom(host) || echarts.init(host);
    chart.setOption(
      {
        grid: { left: 48, right: 16, top: 24, bottom: 28 },
        tooltip: { trigger: "axis" },
        xAxis: {
          type: "category",
          data: rows.map(function (r) {
            return r.label;
          }),
          axisLabel: { fontSize: 10 },
        },
        yAxis: { type: "value", scale: true, axisLabel: { fontSize: 10 } },
        series: [
          {
            name: "Số dư (tỷ)",
            type: "line",
            data: rows.map(function (r) {
              return r.balance;
            }),
            smooth: true,
            showSymbol: true,
            lineStyle: { width: 2, color: "#0a5c45" },
            itemStyle: { color: "#0a5c45" },
            markLine: {
              silent: true,
              data: [{ yAxis: safetyBn || policyFloorBn(), name: policyFloorLabel() }],
              lineStyle: { color: "#b42318", type: "dashed" },
              label: { formatter: policyFloorLabel(), fontSize: 10 },
            },
          },
        ],
      },
      true
    );
  }


  function deltaTxt(after, before, unit) {
    var d = roundish(after - before);
    var cls = d > 0 ? "pos" : d < 0 ? "neg" : "";
    var sign = d > 0 ? "+" : "";
    return { cls: cls, text: sign + fmt(d) + (unit || "") };
  }

  /**
   * ImpactComparison — Before | After | Change (Rebuild Gate mandatory)
   */
  function paintImpactComparison(tbodyId, beforeView, afterView, rowsSpec) {
    var body = $(tbodyId);
    if (!body || !beforeView || !afterView) return;
    var bm = beforeView.metrics || {};
    var am = afterView.metrics || {};
    var html = "";
    (rowsSpec || []).forEach(function (spec) {
      var b = spec.get(bm, beforeView);
      var a = spec.get(am, afterView);
      var change;
      if (spec.kind === "label") {
        change = {
          cls: am.pressure > bm.pressure ? "neg" : am.pressure < bm.pressure ? "pos" : "",
          text: b === a ? "Không đổi" : escapeHtml(String(b)) + " → " + escapeHtml(String(a)),
        };
        html +=
          "<tr><td>" +
          escapeHtml(spec.name) +
          '</td><td class="num">' +
          escapeHtml(String(b)) +
          '</td><td class="num"><strong>' +
          escapeHtml(String(a)) +
          "</strong></td><td class=\"" +
          change.cls +
          '">' +
          change.text +
          "</td></tr>";
        return;
      }
      change = deltaTxt(a, b, spec.unit || "");
      html +=
        "<tr><td>" +
        escapeHtml(spec.name) +
        '</td><td class="num">' +
        fmt(b) +
        (spec.unit || "") +
        '</td><td class="num"><strong>' +
        fmt(a) +
        (spec.unit || "") +
        "</strong></td><td class=\"num " +
        change.cls +
        '">' +
        change.text +
        "</td></tr>";
    });
    body.innerHTML = html;
  }

  function cf01ImpactRows() {
    return [
      {
        name: "Tiền khả dụng",
        unit: " tỷ",
        get: function (m) {
          return m.cashBn;
        },
      },
      {
        name: "Số dư thấp nhất",
        unit: " tỷ",
        get: function (m) {
          return m.lowBn;
        },
      },
      {
        name: "Tuần phủ ước lượng",
        unit: " tuần",
        get: function (m) {
          return m.weeksCover;
        },
      },
      {
        name: "Khoảng cách vs an toàn",
        unit: " tỷ",
        get: function (m) {
          return m.gapToSafetyBn != null ? m.gapToSafetyBn : roundish(m.lowBn - m.safetyBn);
        },
      },
      {
        name: "Mức rủi ro thanh khoản",
        kind: "label",
        get: function (m) {
          return m.pressureLabel || "—";
        },
      },
    ];
  }

  function cf02ImpactRows() {
    return [
      {
        name: "Tiền tham chiếu",
        unit: " tỷ",
        get: function (m) {
          return m.cashBn;
        },
      },
      {
        name: "Số dư thấp nhất 13 tuần",
        unit: " tỷ",
        get: function (m) {
          return m.lowBn;
        },
      },
      {
        name: "Khoảng cách vs an toàn",
        unit: " tỷ",
        get: function (m) {
          return m.gapToSafetyBn != null ? m.gapToSafetyBn : roundish(m.lowBn - m.safetyBn);
        },
      },
      {
        name: "Thay đổi số dư 13 tuần",
        unit: " tỷ",
        get: function (m) {
          return m.netFlowBn != null ? m.netFlowBn : 0;
        },
      },
      {
        name: "Mức rủi ro thanh khoản",
        kind: "label",
        get: function (m) {
          return m.pressureLabel || "—";
        },
      },
    ];
  }

  function paintImpact(id, view) {
    var el = $(id);
    if (!el) return;
    var a = view.assumptions || {};
    var parts = [];
    if (a.paymentDelayDays)
      parts.push("thu chậm +" + a.paymentDelayDays + " ngày");
    if (a.costIncreasePct) parts.push("chi +" + a.costIncreasePct + "%");
    if (a.revenueDecreasePct) parts.push("thu −" + a.revenueDecreasePct + "%");
    if (a.payPullDays) parts.push("kéo trả sớm " + a.payPullDays + " ngày");
    if (a.scenario && a.scenario !== "coso") {
      var labels = { thantrong: "Thận trọng", lacquan: "Lạc quan", stressap: "Áp lực phải trả" };
      parts.push("kịch bản " + (labels[a.scenario] || a.scenario));
    }
    var assume =
      parts.length > 0 ? "Giả định: " + parts.join(" · ") + "." : "Giả định đang ở mức tham chiếu.";
    el.innerHTML =
      '<p class="toolbar-note" style="margin:0.45rem 0 0">' +
      escapeHtml(assume) +
      " " +
      escapeHtml((view.trendCause || "").split(".")[0] + ".") +
      " Chỉ mô phỏng — chưa phải số đã chốt.</p>";
  }

  function paintCf02Banner(view) {
    /* Banner demoted — ImpactComparison owns Before/After. Keep DOM for legacy callers. */
    var banner = $("cf02-scenario-banner");
    if (!banner) return;
    banner.textContent = "";
    banner.hidden = true;
    banner.setAttribute("aria-hidden", "true");
    banner.classList.add("fd-coach-hide");
  }

  function fromSliders() {
    if (!window.CashSimulationWorld) return null;
    return CashSimulationWorld.positionFromEngineInputs({
      inflowDelayDays: $("cf01-slider-inflow") ? parseInt($("cf01-slider-inflow").value, 10) : 0,
      expenseBumpPct: $("cf01-slider-expense") ? parseInt($("cf01-slider-expense").value, 10) : 0,
    });
  }

  function baselineCf01() {
    if (!window.CashSimulationWorld) return null;
    return CashSimulationWorld.positionFromEngineInputs({
      inflowDelayDays: 0,
      expenseBumpPct: 0,
    });
  }

  function fromCf02Tab() {
    if (!window.CashSimulationWorld) return null;
    var root = $("cf02-tabs");
    var active = root && root.querySelector(".tab.active");
    var scenario = active ? active.getAttribute("data-tab") : "coso";
    return CashSimulationWorld.forecastFromScenario(scenario);
  }

  function baselineCf02() {
    if (!window.CashSimulationWorld) return null;
    return CashSimulationWorld.forecastFromScenario("coso");
  }

  function refreshCf01() {
    var view = fromSliders();
    var base = baselineCf01();
    if (!view) return;
    paintTrend(view);
    paintCf01Metrics(view);
    paintPositionTable("cf01-position-body", view, "position");
    if (base) paintImpactComparison("cf01-impact-body", base, view, cf01ImpactRows());
    paintImpact("cf01-impact-explain", view);
    paintCashChartFromSeries("ech-chart-cf01-trend", view.series, view.metrics.safetyBn);
    paintCashChartFromSeries("ech-chart-13", view.series, view.metrics.safetyBn);
    if (window.ScenarioState && ScenarioState.setResult) {
      ScenarioState.reset("MAIN-CF-01", {
        perspective: "cash-position",
        inputs: {
          inflowDelayDays: view.assumptions.paymentDelayDays,
          expenseBumpPct: view.assumptions.costIncreasePct,
        },
      });
      ScenarioState.setResult({
        outcome: { perspective: "cash-position", metrics: view.metrics, series: view.series },
        explanation: view.explanation,
        nextSteps: view.nextSteps,
      });
    }
    if (window.ConstitutionExperience && ConstitutionExperience.refreshImpact) {
      ConstitutionExperience.refreshImpact("MAIN-CF-01");
    }
  }

  function refreshCf02() {
    var view = fromCf02Tab();
    var base = baselineCf02();
    if (!view) return;
    paintCf02Banner(view);
    paintPositionTable("cf02-position-body", view, "forecast");
    syncCf02PolicyRow(view);
    if (base) paintImpactComparison("cf02-impact-body", base, view, cf02ImpactRows());
    paintImpact("cf02-impact-explain", view);
    paintForecast13Table(view);
    var chartRows = view.forecast13 && view.forecast13.length ? view.forecast13 : view.series;
    paintCashChartFromSeries("ech-chart-18", chartRows, view.metrics.safetyBn);
    var strip = $("cf02-evidence-strip");
    if (strip && view.metrics) {
      var m = view.metrics;
      var gap = m.gapToSafetyBn != null ? m.gapToSafetyBn : roundish(m.lowBn - m.safetyBn);
      strip.innerHTML =
        '<div class="fd-evidence">' +
        '<div class="fd-evidence__item"><span>Tiền tham chiếu</span><strong>' +
        fmt(m.cashBn) +
        " tỷ</strong></div>" +
        '<div class="fd-evidence__item"><span>Điểm thấp nhất</span><strong>' +
        fmt(m.lowBn) +
        " tỷ" +
        (m.lowWeekLabel ? " · " + m.lowWeekLabel : "") +
        "</strong></div>" +
        '<div class="fd-evidence__item"><span>So mức an toàn</span><strong class="' +
        (gap >= 0 ? "pos" : "neg") +
        '">' +
        (gap >= 0 ? "+" : "") +
        fmt(gap) +
        " tỷ</strong></div>" +
        '<div class="fd-evidence__item"><span>Áp lực</span><strong>' +
        (m.pressureLabel || "—") +
        "</strong></div></div>";
    }
    if (window.ScenarioState) {
      ScenarioState.reset("MAIN-CF-02", {
        perspective: "cash",
        inputs: { scenario: view.assumptions.scenario || "coso" },
      });
      ScenarioState.setResult({
        outcome: { perspective: "cash-forecast", metrics: view.metrics },
        explanation: view.explanation,
        nextSteps: view.nextSteps,
      });
    }
  }

  function bind() {
    if (!window.CashSimulationWorld) return;
    ensureTrendPanel();
    ["cf01-slider-inflow", "cf01-slider-expense"].forEach(function (id) {
      var el = $(id);
      if (el && !el.getAttribute("data-cash-bound")) {
        el.setAttribute("data-cash-bound", "1");
        el.addEventListener("input", refreshCf01);
      }
    });
    var tabs = $("cf02-tabs");
    if (tabs && !tabs.getAttribute("data-cash-bound")) {
      tabs.setAttribute("data-cash-bound", "1");
      tabs.querySelectorAll(".tab").forEach(function (t) {
        t.addEventListener("click", function () {
          setTimeout(refreshCf02, 0);
        });
      });
    }
    var run = $("cf02-btn-run");
    if (run && !run.getAttribute("data-cash-bound")) {
      run.setAttribute("data-cash-bound", "1");
      run.addEventListener("click", refreshCf02);
    }
    refreshCf01();
    refreshCf02();
  }

  function boot() {
    bind();
    if (typeof setTimeout === "function") {
      setTimeout(bind, 500);
      setTimeout(bind, 1200);
    }
  }

  if (typeof document !== "undefined" && document.addEventListener) {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
    else boot();
  }
  if (typeof window !== "undefined" && window.addEventListener) {
    window.addEventListener("hashchange", function () {
      var id = (location.hash || "").replace(/^#/, "");
      if (id === "MAIN-CF-01") refreshCf01();
      if (id === "MAIN-CF-02") refreshCf02();
    });
  }

  globalThis.CashExperienceAdapter = {
    refreshCf01: refreshCf01,
    refreshCf02: refreshCf02,
    bind: bind,
  };
})();
