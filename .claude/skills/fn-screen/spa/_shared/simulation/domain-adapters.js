/**
 * Domain Adapters — declarative screen contracts for Decision Rehearsal
 * Calculation lives in InteractionEngine; screens only declare bind targets.
 * User-visible copy = business Vietnamese (Language Boundary Part 5).
 */
(function (global) {
  "use strict";

  /** @type {Record<string, object>} */
  var screens = {
    "MAIN-CF-01": {
      domain: "CASH",
      kind: "cash-position",
      question: "Nếu tiền vào chậm hơn hoặc chi phí tăng, thanh khoản đổi thế nào?",
      defaultInputs: { inflowDelayDays: 0, expenseBumpPct: 0 },
      controls: [
        { id: "cf01-slider-inflow", key: "inflowDelayDays", type: "range", valueId: "cf01-inflow-val", suffix: " ngày" },
        { id: "cf01-slider-expense", key: "expenseBumpPct", type: "range", valueId: "cf01-expense-val", suffix: "%" },
      ],
      impactId: "cf01-impact-explain",
      metricTexts: [
        { id: "cf01-cash-sim", metric: "cashBn", format: "bn" },
        { id: "cf01-weeks-sim", metric: "weeksCover", format: "weeks" },
      ],
    },

    "MAIN-CF-02": {
      domain: "CASH",
      kind: "cash",
      question: "Kịch bản nào làm thanh khoản căng hơn?",
      defaultInputs: { scenario: "coso" },
      tabs: {
        rootId: "cf02-tabs",
        inputKey: "scenario",
        panels: {
          coso: "panel-coso",
          thantrong: "panel-thantrong",
          lacquan: "panel-lacquan",
          stressap: "panel-stressap",
        },
      },
      impactId: "cf02-impact-explain",
      afterPaint: "cf02",
      runButtonId: "cf02-btn-run",
      statusId: "cf02-status",
      lockButtonId: "cf02-btn-lock",
    },

    "MAIN-APAR-01": {
      domain: "AR",
      kind: "ar",
      question: "Nếu khách trả chậm thêm, rủi ro thu hồi đổi thế nào?",
      defaultInputs: { extraDelayDays: 0 },
      controls: [
        { id: "apar01-slider-delay", key: "extraDelayDays", type: "range", valueId: "apar01-delay-val", suffix: " ngày" },
      ],
      impactId: "apar01-impact-explain",
      metricTexts: [{ id: "apar01-overdue-sim", metric: "overdueSharePct", format: "pct" }],
    },

    "MAIN-APAR-02": {
      domain: "AP",
      kind: "ap",
      question: "Nếu phải trả dồn sớm hơn, áp lực lịch thanh toán đổi thế nào?",
      defaultInputs: { payPullDays: 0 },
      controls: [
        { id: "apar02-slider-pull", key: "payPullDays", type: "range", valueId: "apar02-pull-val", suffix: " ngày" },
      ],
      impactId: "apar02-impact-explain",
      metricTexts: [{ id: "apar02-due7-sim", metric: "due7Bn", format: "bn" }],
    },

    "MAIN-CFO-02": {
      domain: "CREDIT",
      kind: "credit",
      question: "Nếu dùng hạn mức nhiều hơn, dư địa và khả năng trả nợ đổi thế nào?",
      defaultInputs: { utilPct: 72 },
      controls: [
        { id: "cfo02-slider-util", key: "utilPct", type: "range", valueId: "cfo02-util-val", suffix: "%" },
      ],
      impactId: "cfo02-impact-explain",
      metricTexts: [
        { id: "cfo02-room-sim", metric: "roomBn", format: "bn" },
        { id: "cfo02-dscr-sim", metric: "dscr", format: "num" },
      ],
    },

    "MAIN-CFO-05": {
      domain: "CREDIT",
      kind: "funding",
      question: "Nếu nhu cầu vốn tăng thêm, dư địa huy động đổi thế nào?",
      defaultInputs: { fundingNeedBn: 0 },
      controls: [
        { id: "cfo05-slider-need", key: "fundingNeedBn", type: "range", valueId: "cfo05-need-val", suffix: " tỷ" },
      ],
      impactId: "cfo05-impact-explain",
      metricTexts: [{ id: "cfo05-room-sim", metric: "roomBn", format: "bn" }],
    },

    "SET-CFO-03": {
      domain: "CREDIT",
      kind: "facility",
      question: "Nếu sổ hạn mức được dùng nhiều hơn, phần còn lại đổi thế nào?",
      defaultInputs: { facilityUtilPct: 40 },
      controls: [
        {
          id: "fac-slider-util",
          key: "facilityUtilPct",
          type: "range",
          valueId: "fac-util-val",
          suffix: "%",
        },
      ],
      impactId: "fac-impact-explain",
      metricTexts: [{ id: "fac-avail-sim", metric: "availableBn", format: "bn" }],
    },

    "MAIN-CFO-04": {
      domain: "REHEARSAL",
      kindFromPerspective: true,
      question: "Điều gì xảy ra nếu đổi giả định?",
      defaultInputs: {
        dso: 45,
        dpo: 30,
        debtPct: 60,
        ebitStressPct: -15,
        leaseYears: 5,
        leaseRatePct: 8,
        revDeltaPct: 0,
      },
      perspectives: {
        rootId: "cfo04-tabs",
        questionId: "cfo04-tab-question",
        questions: {
          wc: "Điều gì xảy ra với tiền & rủi ro nếu đổi kỳ thu/trả và tỷ lệ nợ?",
          apv: "Điều gì xảy ra với khả năng trả nợ nếu lợi nhuận bị stress?",
          lease: "Thuê hay mua — giả định nào nhẹ áp lực tiền hơn?",
          leverage: "Nếu doanh thu đổi, lợi nhuận nhạy thế nào?",
        },
        panels: {
          wc: "panel-wc",
          apv: "panel-apv",
          lease: "panel-lease",
          leverage: "panel-leverage",
        },
        defaultPerspective: "wc",
      },
      controls: [
        { id: "cfo04-slider-dso", key: "dso", type: "range", valueId: "cfo04-dso-val", suffix: " ngày" },
        { id: "cfo04-slider-dpo", key: "dpo", type: "range", valueId: "cfo04-dpo-val", suffix: " ngày" },
        { id: "cfo04-slider-debt", key: "debtPct", type: "range", valueId: "cfo04-debt-val", suffix: "%" },
        { id: "cfo04-slider-ebit", key: "ebitStressPct", type: "range", valueId: "cfo04-ebit-val", suffix: "%" },
        { id: "cfo04-slider-lease-years", key: "leaseYears", type: "range", valueId: "cfo04-lease-years-val", suffix: " năm" },
        { id: "cfo04-slider-lease-rate", key: "leaseRatePct", type: "range", valueId: "cfo04-lease-rate-val", suffix: "%" },
        { id: "cfo04-slider-rev", key: "revDeltaPct", type: "range", valueId: "cfo04-rev-val", suffix: "%", signed: true },
      ],
      impactId: "cfo04-impact-explain",
      afterPaint: "cfo04",
    },

    "MAIN-GOV-01": {
      domain: "GOVERNANCE",
      kind: "governance",
      question: "Điều gì đang được theo dõi trước khi chốt kỳ?",
      defaultInputs: { focusStep: "sources" },
      choiceGroup: {
        name: "gov01-focus",
        inputKey: "focusStep",
        options: [
          { value: "sources", id: "gov01-focus-sources" },
          { value: "checklist", id: "gov01-focus-checklist" },
          { value: "preview", id: "gov01-focus-preview" },
        ],
      },
      impactId: "gov01-impact-explain",
      metricTexts: [{ id: "gov01-focus-label", metric: "focusLabel", format: "raw" }],
    },

    "SET-SYS-05": {
      domain: "PERIOD",
      kind: "period",
      question: "Đang so sánh / xem xét theo khung kỳ nào?",
      defaultInputs: { compareSpan: "qoq" },
      choiceGroup: {
        name: "period-span",
        inputKey: "compareSpan",
        options: [
          { value: "qoq", id: "period-span-qoq" },
          { value: "yoy", id: "period-span-yoy" },
          { value: "trailing", id: "period-span-trail" },
        ],
      },
      impactId: "period-impact-explain",
      metricTexts: [{ id: "period-span-label", metric: "compareLabel", format: "raw" }],
    },
  };

  global.DomainAdapters = {
    screens: screens,
    list: function () {
      return Object.keys(screens);
    },
    get: function (screenId) {
      return screens[screenId] || null;
    },
  };
})(typeof window !== "undefined" ? window : globalThis);
