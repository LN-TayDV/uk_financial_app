/**
 * Financial Mock Generator — TRANSFORMATION Constitution §9
 * Real-shaped financial series for UI (not random text).
 * Never writes TruthStore · never invents approval / verified decision.
 *
 * Prefer domain worlds when present:
 *   CashSimulationWorld · ArMockWorld · InteractionEngine
 */
(function (global) {
  "use strict";

  function round1(n) {
    return Math.round(n * 10) / 10;
  }

  function cashWeekly(opts) {
    opts = opts || {};
    if (global.CashSimulationWorld && CashSimulationWorld.applyAssumptions) {
      return CashSimulationWorld.applyAssumptions({
        paymentDelayDays: opts.paymentDelayDays || 0,
        costIncreasePct: opts.costIncreasePct || 0,
        revenueDecreasePct: opts.revenueDecreasePct || 0,
        payPullDays: opts.payPullDays || 0,
        scenario: opts.scenario || null,
      });
    }
    var bal = opts.opening != null ? opts.opening : 154.2;
    var rows = [];
    for (var i = 0; i < 8; i++) {
      var inn = round1(25 + (i % 3) * 2);
      var out = round1(22 + (i % 2) * 3);
      bal = round1(bal + inn - out);
      rows.push({
        period: "W" + (20 + i),
        label: "Tuần " + (20 + i),
        inflow: inn,
        outflow: out,
        balance: bal,
        opening: round1(bal - inn + out),
        ending: bal,
        riskLevel: bal < 100 ? "Cảnh báo" : bal < 125 ? "Cần theo dõi" : "Ổn",
      });
    }
    return { mode: "SIMULATION", notADecision: true, series: rows };
  }

  function arAging(opts) {
    opts = opts || {};
    var delay = Number(opts.paymentDelayDays) || 0;
    if (global.ArMockWorld && ArMockWorld.fromDelay) {
      return ArMockWorld.fromDelay(delay);
    }
    var overdue = Math.min(85, round1(45 + delay * 0.55));
    return {
      mode: "SIMULATION",
      notADecision: true,
      metrics: {
        totalArBn: 28.45,
        overdueSharePct: overdue,
        overdueAmountBn: round1(28.45 * (overdue / 100)),
        dsoDays: round1(37 + delay * 0.35),
      },
      buckets: [
        { label: "Trong hạn", sharePct: Math.max(20, 55 - delay * 0.4) },
        { label: "1–30", sharePct: 12 },
        { label: "31–60", sharePct: 14 },
        { label: "61–90", sharePct: 7 },
        { label: ">90", sharePct: Math.min(40, 12 + delay * 0.3) },
      ],
    };
  }

  function apSchedule(opts) {
    opts = opts || {};
    var pull = Number(opts.payPullDays) || 0;
    var due7 = round1(8.5 + pull * 0.35);
    return {
      mode: "SIMULATION",
      notADecision: true,
      metrics: { due7Bn: due7, dpoDays: round1(42 - pull * 0.2) },
      weeks: [1, 2, 3, 4].map(function (w) {
        return {
          label: "Tuần +" + w,
          amountBn: round1(3 + w * 0.8 + (pull > 0 && w === 1 ? pull * 0.15 : 0)),
        };
      }),
    };
  }

  function creditUtilization(opts) {
    opts = opts || {};
    var util = Number(opts.utilizationPct);
    if (isNaN(util)) util = 72;
    var limitBn = opts.limitBn != null ? opts.limitBn : 100;
    var used = round1((limitBn * util) / 100);
    var dscr = round1(1.35 - (util - 72) * 0.008);
    return {
      mode: "SIMULATION",
      notADecision: true,
      metrics: {
        limitBn: limitBn,
        usedBn: used,
        remainingBn: round1(limitBn - used),
        utilizationPct: util,
        dscr: dscr,
        headroomPct: round1(Math.max(0, ((dscr - 1.25) / 1.25) * 100)),
      },
    };
  }

  /**
   * Scenario comparison envelope
   * @returns {{ base, scenario, deltas, riskLabel, explanation }}
   */
  function scenarioCompare(kind, baseInputs, scenarioInputs) {
    var base;
    var scenario;
    if (kind === "cash") {
      base = cashWeekly(baseInputs || {});
      scenario = cashWeekly(scenarioInputs || {});
      var bm = (base.metrics || {});
      var sm = (scenario.metrics || {});
      if (!bm.lowBn && base.series) {
        bm.lowBn = Math.min.apply(
          null,
          base.series.map(function (r) {
            return r.balance;
          })
        );
        bm.cashBn = base.series[base.series.length - 1].balance;
      }
      if (!sm.lowBn && scenario.series) {
        sm.lowBn = Math.min.apply(
          null,
          scenario.series.map(function (r) {
            return r.balance;
          })
        );
        sm.cashBn = scenario.series[scenario.series.length - 1].balance;
      }
      var dLow = round1((sm.lowBn || 0) - (bm.lowBn || 0));
      return {
        mode: "SIMULATION",
        notADecision: true,
        kind: kind,
        base: bm,
        scenario: sm,
        deltas: { lowBn: dLow, cashBn: round1((sm.cashBn || 0) - (bm.cashBn || 0)) },
        riskLabel: sm.pressureLabel || (dLow < -10 ? "Cảnh báo" : "Cần theo dõi"),
        explanation:
          "So với cơ sở, số dư thấp nhất mô phỏng đổi " +
          (dLow >= 0 ? "+" : "") +
          String(dLow).replace(".", ",") +
          " tỷ — chỉ mô phỏng, chưa phê duyệt.",
        comparisonRows: [
          {
            metric: "Tiền / số dư tham chiếu",
            base: bm.cashBn,
            scenario: sm.cashBn,
            change: round1((sm.cashBn || 0) - (bm.cashBn || 0)),
          },
          {
            metric: "Điểm thấp nhất",
            base: bm.lowBn,
            scenario: sm.lowBn,
            change: dLow,
          },
        ],
      };
    }
    if (kind === "ar") {
      base = arAging(baseInputs || { paymentDelayDays: 0 });
      scenario = arAging(scenarioInputs || { paymentDelayDays: 15 });
      var bo = base.metrics.overdueSharePct;
      var so = scenario.metrics.overdueSharePct;
      return {
        mode: "SIMULATION",
        notADecision: true,
        kind: kind,
        base: base.metrics,
        scenario: scenario.metrics,
        deltas: { overdueSharePct: round1(so - bo) },
        riskLabel: so >= 55 ? "Cảnh báo" : "Cần theo dõi",
        explanation:
          "Nếu thu chậm thêm, tỷ lệ quá hạn mô phỏng đổi từ " +
          String(bo).replace(".", ",") +
          "% → " +
          String(so).replace(".", ",") +
          "%.",
        comparisonRows: [
          {
            metric: "Tỷ lệ quá hạn",
            base: bo,
            scenario: so,
            change: round1(so - bo),
          },
        ],
      };
    }
    if (kind === "credit") {
      base = creditUtilization(baseInputs || { utilizationPct: 72 });
      scenario = creditUtilization(scenarioInputs || { utilizationPct: 88 });
      return {
        mode: "SIMULATION",
        notADecision: true,
        kind: kind,
        base: base.metrics,
        scenario: scenario.metrics,
        deltas: {
          utilizationPct: round1(scenario.metrics.utilizationPct - base.metrics.utilizationPct),
          dscr: round1(scenario.metrics.dscr - base.metrics.dscr),
        },
        riskLabel: scenario.metrics.dscr < 1.25 ? "Cảnh báo" : "Cần theo dõi",
        explanation: "Mức sử dụng hạn mức tăng làm dư địa và DSCR mô phỏng xấu đi — chưa phải quyết định.",
        comparisonRows: [
          {
            metric: "% sử dụng",
            base: base.metrics.utilizationPct,
            scenario: scenario.metrics.utilizationPct,
            change: round1(scenario.metrics.utilizationPct - base.metrics.utilizationPct),
          },
          {
            metric: "DSCR",
            base: base.metrics.dscr,
            scenario: scenario.metrics.dscr,
            change: round1(scenario.metrics.dscr - base.metrics.dscr),
          },
        ],
      };
    }
    return { mode: "SIMULATION", notADecision: true, error: "unknown kind" };
  }

  global.FinancialMockGenerator = {
    cashWeekly: cashWeekly,
    arAging: arAging,
    apSchedule: apSchedule,
    creditUtilization: creditUtilization,
    scenarioCompare: scenarioCompare,
  };
})(typeof window !== "undefined" ? window : globalThis);
