/**
 * Cash Simulation World — Reference Domain
 * SIMULATION ONLY · never writes TruthStore · never invents approval
 * User-facing copy produced for adapter (Layer-1 Vietnamese)
 */
(function (global) {
  "use strict";

  var BASE_BALANCE = 154.2;
  var SAFETY_BN = 100;
  var CF02_SAFETY_BN = 2.31;

  /** Reference weekly series — Kỳ | Thu | Chi | Số dư (tỷ) */
  var BASE_SERIES = [
    { period: "W20", label: "Tuần 20", inflow: 28.5, outflow: 24.1, balance: 133.1 },
    { period: "W21", label: "Tuần 21", inflow: 22.0, outflow: 30.2, balance: 124.9 },
    { period: "W22", label: "Tuần 22", inflow: 31.4, outflow: 19.4, balance: 136.9 },
    { period: "W23", label: "Tuần 23", inflow: 29.8, outflow: 12.5, balance: 154.2 },
    { period: "W24", label: "Tuần 24F", inflow: 27.0, outflow: 25.5, balance: 155.7 },
    { period: "W25", label: "Tuần 25F", inflow: 26.2, outflow: 28.0, balance: 153.9 },
    { period: "W26", label: "Tuần 26F", inflow: 25.5, outflow: 27.2, balance: 152.2 },
    { period: "W27", label: "Tuần 27F", inflow: 24.8, outflow: 26.5, balance: 150.5 },
  ];

  /** 13-week forward fixture for CF-02 evidence table (tỷ) */
  var FORECAST_13 = [
    { label: "Tuần 28", inflow: 8.2, outflow: 5.4 },
    { label: "Tuần 29", inflow: 6.8, outflow: 7.1 },
    { label: "Tuần 30", inflow: 9.5, outflow: 4.2 },
    { label: "Tuần 31", inflow: 5.2, outflow: 9.8 },
    { label: "Tuần 32", inflow: 7.4, outflow: 6.5 },
    { label: "Tuần 33", inflow: 4.1, outflow: 8.9 },
    { label: "Tuần 34", inflow: 3.8, outflow: 12.4 },
    { label: "Tuần 35", inflow: 11.2, outflow: 5.6 },
    { label: "Tuần 36", inflow: 6.5, outflow: 4.8 },
    { label: "Tuần 37", inflow: 8.9, outflow: 6.2 },
    { label: "Tuần 38", inflow: 5.6, outflow: 7.3 },
    { label: "Tuần 39", inflow: 9.1, outflow: 5.1 },
    { label: "Tuần 40", inflow: 7.8, outflow: 6.4 },
  ];

  function round1(n) {
    return Math.round(n * 10) / 10;
  }

  function cloneSeries() {
    return BASE_SERIES.map(function (r) {
      return {
        period: r.period,
        label: r.label,
        inflow: r.inflow,
        outflow: r.outflow,
        balance: r.balance,
        forecast: /F$/.test(r.label),
      };
    });
  }

  /**
   * @param {object} assumptions
   *  paymentDelayDays — khách trả chậm
   *  costIncreasePct — chi phí tăng
   *  revenueDecreasePct — doanh thu/thu giảm
   *  payPullDays — kéo lịch trả sớm (tăng chi gần)
   *  scenario — coso|thantrong|lacquan|stressap (CF-02 preset)
   */
  function applyAssumptions(assumptions) {
    assumptions = assumptions || {};
    var delay = Number(assumptions.paymentDelayDays) || 0;
    var costPct = Number(assumptions.costIncreasePct) || 0;
    var revPct = Number(assumptions.revenueDecreasePct) || 0;
    var pull = Number(assumptions.payPullDays) || 0;
    var scenario = assumptions.scenario || null;

    /* Scenario presets fold into assumption knobs */
    if (scenario === "thantrong") {
      delay = Math.max(delay, 15);
      costPct = Math.max(costPct, 8);
    } else if (scenario === "lacquan") {
      delay = Math.min(delay, -7);
      costPct = Math.min(costPct, -5);
    } else if (scenario === "stressap") {
      delay = Math.max(delay, 10);
      pull = Math.max(pull, 10);
      costPct = Math.max(costPct, 12);
    }

    var series = cloneSeries();
    var inflowFactor = 1 - revPct / 100 - delay * 0.004;
    var outflowFactor = 1 + costPct / 100 + pull * 0.006;
    var bal = series[0].balance - (series[0].inflow - series[0].outflow);

    /* Rebuild balances from W20 with adjusted flows (W20–W23 keep anchor shape lightly) */
    for (var i = 0; i < series.length; i++) {
      var row = series[i];
      var inf = round1(row.inflow * (row.forecast ? inflowFactor : 1 - delay * 0.001));
      var out = round1(row.outflow * (row.forecast ? outflowFactor : 1 + pull * 0.002));
      if (i === 0) {
        bal = round1(BASE_SERIES[0].balance);
      } else {
        bal = round1(bal + inf - out);
      }
      /* For historical rows keep closer to base but nudge */
      if (!row.forecast) {
        inf = round1(BASE_SERIES[i].inflow * (1 - delay * 0.0015));
        out = round1(BASE_SERIES[i].outflow * (1 + costPct * 0.002));
        bal = round1(BASE_SERIES[i].balance - delay * 0.15 - costPct * 0.08 + pull * 0.05);
      } else {
        row.inflow = inf;
        row.outflow = out;
      }
      if (!row.forecast) {
        row.inflow = inf;
        row.outflow = out;
      }
      row.balance = bal;
      row.delta = i === 0 ? 0 : round1(row.balance - series[i - 1].balance);
    }

    /* Fix historical balances to stay coherent */
    bal = BASE_SERIES[0].balance;
    for (i = 0; i < series.length; i++) {
      if (i === 0) {
        series[i].balance = round1(bal - delay * 0.1);
      } else {
        series[i].balance = round1(
          series[i - 1].balance + series[i].inflow - series[i].outflow
        );
      }
      series[i].delta = i === 0 ? 0 : round1(series[i].balance - series[i - 1].balance);
    }

    var balances = series.map(function (r) {
      return r.balance;
    });
    var lowBn = round1(Math.min.apply(null, balances));
    var currentBn = series[3] ? series[3].balance : series[series.length - 1].balance;
    var weeksCover = round1(13 - delay * 0.12 - costPct * 0.06 - pull * 0.05);
    if (weeksCover < 4) weeksCover = 4;

    var pressure = 0;
    if (lowBn < SAFETY_BN || weeksCover < 9) pressure = 2;
    else if (lowBn < SAFETY_BN + 25 || weeksCover < 11 || delay > 7 || costPct > 8) pressure = 1;

    var pressureLabel = pressure === 0 ? "Ổn" : pressure === 1 ? "Cần theo dõi" : "Cảnh báo";

    var explainParts = [];
    if (delay > 0) {
      explainParts.push(
        "Nếu khách thanh toán chậm thêm " +
          delay +
          " ngày, dòng tiền vào trong các kỳ tới có thể chậm lại — số dư thấp nhất mô phỏng khoảng " +
          String(lowBn).replace(".", ",") +
          " tỷ."
      );
    } else if (delay < 0) {
      explainParts.push(
        "Nếu thu nhanh hơn " + Math.abs(delay) + " ngày, áp lực thanh khoản mô phỏng dịu hơn."
      );
    }
    if (costPct > 0) {
      explainParts.push("Chi phí tăng " + costPct + "% làm dòng tiền ra lớn hơn trong kỳ dự báo.");
    }
    if (revPct > 0) {
      explainParts.push("Thu giảm " + revPct + "% thu hẹp khả năng bù đắp chi.");
    }
    if (pull > 0) {
      explainParts.push("Kéo lịch trả sớm " + pull + " ngày dồn áp lực chi vào các tuần gần.");
    }
    if (!explainParts.length) {
      explainParts.push(
        "Giả định đang gần mức tham chiếu — diễn biến tiền mô phỏng chưa lệch nhiều so với chuỗi cơ sở."
      );
    }
    explainParts.push("Chỉ là mô phỏng — không phải số dư đã xác nhận hay phê duyệt.");

    var trendCause =
      pressure >= 2
        ? "Xu hướng số dư bị kéo xuống chủ yếu do thu chậm và/hoặc chi tăng trong các kỳ dự báo."
        : pressure === 1
          ? "Xu hướng còn theo dõi — một số kỳ dự báo sát hơn mức an toàn tham chiếu."
          : "Xu hướng số dư còn trong vùng ổn định so với ngưỡng tham chiếu mô phỏng.";

    /* 13-week forward table for CF-02 — same assumption factors */
    var forecast13 = [];
    var fBal = currentBn;
    for (var w = 0; w < FORECAST_13.length; w++) {
      var base = FORECAST_13[w];
      var fin = round1(base.inflow * inflowFactor);
      var fout = round1(base.outflow * outflowFactor);
      if (scenario === "stressap" && w === 6) fout = round1(fout * 1.15);
      fBal = round1(fBal + fin - fout);
      forecast13.push({
        label: base.label,
        inflow: fin,
        outflow: fout,
        balance: fBal,
        delta: round1(fin - fout),
        forecast: true,
      });
    }
    var fBalances = forecast13.map(function (r) {
      return r.balance;
    });
    var forecastLowBn = round1(Math.min.apply(null, fBalances));
    var forecastLowWeek = forecast13[0].label;
    for (w = 0; w < forecast13.length; w++) {
      if (forecast13[w].balance === forecastLowBn) {
        forecastLowWeek = forecast13[w].label;
        break;
      }
    }
    /* Prefer forecast trough for CF-02 metrics when scenario present */
    if (scenario) {
      lowBn = forecastLowBn;
      pressure = 0;
      var floorBn = CF02_SAFETY_BN;
      if (lowBn < floorBn || weeksCover < 9) pressure = 2;
      else if (lowBn < floorBn + 25 || weeksCover < 11 || delay > 7 || costPct > 8) pressure = 1;
      pressureLabel = pressure === 0 ? "Ổn" : pressure === 1 ? "Cần theo dõi" : "Cảnh báo";
    }

    return {
      mode: "SIMULATION",
      notADecision: true,
      assumptions: {
        paymentDelayDays: delay,
        costIncreasePct: costPct,
        revenueDecreasePct: revPct,
        payPullDays: pull,
        scenario: scenario,
      },
      series: series,
      forecast13: forecast13,
      metrics: {
        cashBn: currentBn,
        lowBn: lowBn,
        lowWeekLabel: scenario ? forecastLowWeek : null,
        weeksCover: weeksCover,
        pressure: pressure,
        pressureLabel: pressureLabel,
        safetyBn: scenario ? CF02_SAFETY_BN : SAFETY_BN,
        baseCashBn: BASE_BALANCE,
        gapToSafetyBn: round1(lowBn - SAFETY_BN),
        netFlowBn: forecast13.length
          ? round1(forecast13[forecast13.length - 1].balance - currentBn)
          : 0,
      },
      explanation: explainParts.join(" "),
      trendCause: trendCause,
      chartTitle: "Diễn biến số dư tiền theo kỳ (mô phỏng)",
      tableTitle: "Kỳ · Thu · Chi · Số dư · Thay đổi",
      nextSteps: [
        { href: "#MAIN-CF-02", label: "Xem dự báo theo kịch bản" },
        { href: "#MAIN-APAR-01", label: "Xem công nợ khách" },
        { href: "#MAIN-CFO-04", label: "Thử phương án khác" },
      ],
    };
  }

  function positionFromEngineInputs(inputs) {
    inputs = inputs || {};
    return applyAssumptions({
      paymentDelayDays: inputs.inflowDelayDays,
      costIncreasePct: inputs.expenseBumpPct,
      revenueDecreasePct: inputs.revenueDecreasePct || 0,
      payPullDays: inputs.payPullDays || 0,
    });
  }

  function forecastFromScenario(scenario) {
    return applyAssumptions({ scenario: scenario || "coso" });
  }

  global.CashSimulationWorld = {
    BASE_SERIES: BASE_SERIES,
    SAFETY_BN: SAFETY_BN,
    applyAssumptions: applyAssumptions,
    positionFromEngineInputs: positionFromEngineInputs,
    forecastFromScenario: forecastFromScenario,
  };
})(typeof window !== "undefined" ? window : globalThis);
