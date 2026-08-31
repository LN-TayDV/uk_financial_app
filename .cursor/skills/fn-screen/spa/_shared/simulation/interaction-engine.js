/**
 * Interaction Engine — User Action → Scenario recalculation → Understanding
 * Domain-aware · SIMULATION ONLY · never invents approval / verification
 */
(function (global) {
  "use strict";

  var BASE = {
    dso: 42,
    dpo: 35,
    debtPct: 58,
    cashBn: 154.2,
    arBn: 28.45,
    weeksCover: 13,
    roe: 18.5,
    wacc: 11.1,
    fcfeBn: 4.2,
    dscr: 1.35,
    utilPct: 72,
  };

  function round1(n) {
    return Math.round(n * 10) / 10;
  }

  function toneFrom(score) {
    if (score <= 0) return "green";
    if (score === 1) return "amber";
    return "red";
  }

  function statusVi(tone) {
    return tone === "green" ? "Ổn" : tone === "amber" ? "Cần theo dõi" : "Cảnh báo";
  }

  /** Rehearsal WC perspective (CFO-04 tab wc) */
  function rehearseWC(inputs) {
    var dso = Number(inputs.dso);
    var dpo = Number(inputs.dpo);
    var debt = Number(inputs.debtPct);
    var dsoDelta = dso - BASE.dso;
    var dpoDelta = dpo - BASE.dpo;
    var debtDelta = debt - BASE.debtPct;

    var cashImpactBn = round1(-0.35 * dsoDelta + 0.22 * dpoDelta);
    var cashBn = round1(BASE.cashBn + cashImpactBn);
    var weeks = round1(BASE.weeksCover - 0.12 * dsoDelta + 0.08 * dpoDelta);
    var roe = round1(BASE.roe - 0.12 * dsoDelta + 0.1 * dpoDelta + 0.04 * debtDelta);
    var wacc = round1(BASE.wacc + 0.12 * (debt - 50) / 10);
    var fcfeBn = round1(BASE.fcfeBn - 0.028 * dsoDelta + 0.02 * dpoDelta);

    var r4 = dso <= 35 ? 0 : dso <= 45 ? 1 : 2;
    var r1 = dpo >= 35 ? 0 : dpo >= 28 ? 1 : 2;
    var r2 = debt <= 50 ? 0 : debt <= 65 ? 1 : 2;

    var explainParts = [];
    if (dsoDelta > 0) {
      explainParts.push(
        "Nếu thời gian thu tiền kéo dài thêm " +
          dsoDelta +
          " ngày so với mức tham chiếu " +
          BASE.dso +
          " ngày, khả năng cân đối tiền trong kỳ mô phỏng có thể giảm khoảng " +
          Math.abs(cashImpactBn).toFixed(1).replace(".", ",") +
          " tỷ."
      );
    } else if (dsoDelta < 0) {
      explainParts.push(
        "Nếu thu tiền nhanh hơn " +
          Math.abs(dsoDelta) +
          " ngày, tiền khả dụng trong mô phỏng có thể cải thiện khoảng " +
          Math.abs(cashImpactBn).toFixed(1).replace(".", ",") +
          " tỷ."
      );
    }
    if (dpoDelta !== 0) {
      explainParts.push(
        dpoDelta > 0
          ? "Kéo dài kỳ trả NCC thêm " + dpoDelta + " ngày giúp giảm áp lực chi sớm (chỉ là giả định mô phỏng)."
          : "Trả NCC sớm hơn " + Math.abs(dpoDelta) + " ngày làm tăng áp lực thanh khoản trong mô phỏng."
      );
    }
    if (debtDelta !== 0) {
      explainParts.push(
        "Tỷ lệ nợ/vốn " +
          debt +
          "% " +
          (debt > 65 ? "làm chi phí vốn mô phỏng tăng — nên xem lại cam kết vay trước khi xin hạn mức." : "vẫn trong vùng theo dõi.")
      );
    }
    if (!explainParts.length) {
      explainParts.push("Các giả định đang gần mức tham chiếu — tác động mô phỏng chưa lệch nhiều.");
    }
    explainParts.push("Đây là thử phương án — không phải kết quả phê duyệt.");

    return {
      outcome: {
        perspective: "wc",
        metrics: {
          cashBn: cashBn,
          weeksCover: weeks,
          roe: roe,
          wacc: wacc,
          fcfeBn: fcfeBn,
          cashImpactBn: cashImpactBn,
        },
        lamps: {
          liquidity: { tone: toneFrom(r1), status: statusVi(toneFrom(r1)), note: "Thanh khoản: DPO " + dpo + " ngày trong mô phỏng." },
          leverage: { tone: toneFrom(r2), status: statusVi(toneFrom(r2)), note: "Cam kết vay: nợ/vốn " + debt + "% trong mô phỏng." },
          workingCapital: {
            tone: toneFrom(r4),
            status: statusVi(toneFrom(r4)),
            note: "Công nợ: kỳ thu " + dso + " ngày so mục tiêu 35 ngày.",
          },
        },
        priorities: [
          r4 >= 1 ? "Ưu tiên siết thu với khách chậm trả để dịu áp lực vốn lưu động." : "Kỳ thu đang ổn — giữ kỷ luật thu.",
          r1 >= 1 ? "Cân nhắc lịch trả NCC để tránh thiếu hụt tuần." : "Lịch trả NCC đang hỗ trợ thanh khoản.",
          r2 >= 1 ? "Xem cam kết vay / hạn mức trước khi tăng nợ." : "Đòn bẩy mô phỏng còn room.",
        ],
      },
      explanation: explainParts.join(" "),
      nextSteps: [
        { href: "#MAIN-APAR-01", label: "Xem công nợ khách" },
        { href: "#MAIN-CF-02", label: "Xem dự báo dòng tiền" },
        { href: "#OBSERVE-00", label: "Xem hồ sơ hỗ trợ quyết định" },
      ],
    };
  }

  /** Capital structure perspective */
  function rehearseAPV(inputs) {
    var stress = Number(inputs.ebitStressPct);
    if (isNaN(stress)) stress = -15;
    var ebitBase = 28;
    var ebit = round1(ebitBase * (1 + stress / 100));
    var maxApv = round1(38.2 + stress * 0.15);
    var headroom = round1(1.35 + stress / 100);
    var tone = stress <= -20 ? "red" : stress <= -10 ? "amber" : "green";
    return {
      outcome: {
        perspective: "apv",
        metrics: { ebitBn: ebit, maxApvBn: maxApv, dscr: headroom, ebitStressPct: stress },
        lamps: {
          credit: {
            tone: tone,
            status: statusVi(tone),
            note: "EBIT mô phỏng " + ebit + " tỷ khi stress " + stress + "%.",
          },
        },
      },
      explanation:
        "Nếu lợi nhuận trước lãi thuế giảm " +
        Math.abs(stress) +
        "% trong mô phỏng, khả năng trả nợ và dư địa hạn mức sẽ thắt lại. Đây chỉ là thử phương án — không phải hạn mức đã duyệt.",
      nextSteps: [
        { href: "#MAIN-CFO-02", label: "Xem cam kết vay" },
        { href: "#MAIN-CFO-05", label: "Xem dư địa huy động" },
      ],
    };
  }

  /** Lease vs buy perspective */
  function rehearseLease(inputs) {
    var years = Number(inputs.leaseYears) || 5;
    var rate = Number(inputs.leaseRatePct) || 8;
    var buyCost = 12;
    var leaseAnnual = round1(buyCost / years + buyCost * (rate / 100) * 0.55);
    var buyBetter = leaseAnnual * years > buyCost * 1.05;
    return {
      outcome: {
        perspective: "lease",
        metrics: { leaseYears: years, leaseRatePct: rate, leaseAnnualBn: leaseAnnual, preferBuy: buyBetter },
      },
      explanation: buyBetter
        ? "Với " + years + " năm và lãi thuê mô phỏng " + rate + "%, tổng chi thuê có thể cao hơn mua — cân nhắc giữ tiền mặt vs sở hữu tài sản. Chỉ là so sánh giả định."
        : "Với giả định hiện tại, thuê có thể nhẹ áp lực tiền đầu kỳ hơn mua. Đây không phải khuyến nghị đã duyệt.",
      nextSteps: [
        { href: "#MAIN-CF-01", label: "Xem tiền & thanh khoản" },
        { href: "#MAIN-CFO-04", label: "Quay lại thử phương án WC" },
      ],
    };
  }

  /** Operating leverage perspective */
  function rehearseLeverage(inputs) {
    var revDelta = Number(inputs.revDeltaPct);
    if (isNaN(revDelta)) revDelta = 0;
    var dol = 2.15;
    var dfl = 1.14;
    var dcl = round1(dol * dfl);
    var ebitDelta = round1(revDelta * dol);
    var niDelta = round1(revDelta * dcl);
    return {
      outcome: {
        perspective: "leverage",
        metrics: { revDeltaPct: revDelta, dol: dol, dfl: dfl, dcl: dcl, ebitDeltaPct: ebitDelta, niDeltaPct: niDelta },
      },
      explanation:
        "Nếu doanh thu " +
        (revDelta >= 0 ? "tăng" : "giảm") +
        " " +
        Math.abs(revDelta) +
        "% trong mô phỏng, lợi nhuận hoạt động có thể đổi khoảng " +
        ebitDelta +
        "% và lợi nhuận sau thuế khoảng " +
        niDelta +
        "% nhờ đòn bẩy vận hành/tài chính. Chỉ để hiểu độ nhạy — không phải dự báo chính thức.",
      nextSteps: [
        { href: "#MAIN-CFO-02", label: "Đối chiếu cam kết vay" },
        { href: "#OBSERVE-00", label: "Xem hồ sơ hỗ trợ quyết định" },
      ],
    };
  }

  /** Cash forecast scenario (CF-02) — prefers Cash Simulation World */
  function cashScenario(inputs) {
    if (global.CashSimulationWorld && CashSimulationWorld.forecastFromScenario) {
      var kind = inputs.scenario || "coso";
      var view = CashSimulationWorld.forecastFromScenario(kind);
      var labels = {
        coso: "Cơ sở",
        thantrong: "Thận trọng",
        lacquan: "Lạc quan",
        stressap: "Áp lực phải trả",
      };
      var m = view.metrics;
      var breach = m.pressure >= 2;
      return {
        outcome: {
          perspective: "cash-forecast",
          metrics: {
            scenario: kind,
            scenarioLabel: labels[kind] || kind,
            lowWeekBn: m.lowBn,
            cashBn: m.cashBn,
            breach: breach,
            delayDays: view.assumptions.paymentDelayDays,
          },
          series: view.series,
        },
        explanation: view.explanation,
        nextSteps: view.nextSteps,
      };
    }
    var kind0 = inputs.scenario || "coso";
    var map = {
      coso: { label: "Cơ sở", delayDays: 0, payShock: 0, lowWeekBn: 144.9, breach: false },
      thantrong: { label: "Thận trọng", delayDays: 15, payShock: 0.08, lowWeekBn: 118.2, breach: false },
      lacquan: { label: "Lạc quan", delayDays: -7, payShock: -0.05, lowWeekBn: 152.0, breach: false },
      stressap: { label: "Áp lực phải trả", delayDays: 10, payShock: 0.18, lowWeekBn: 96.4, breach: true },
    };
    var s = map[kind0] || map.coso;
    var cash = round1(BASE.cashBn - s.delayDays * 0.25 - s.payShock * 40);
    return {
      outcome: {
        perspective: "cash-forecast",
        metrics: {
          scenario: kind0,
          scenarioLabel: s.label,
          lowWeekBn: s.lowWeekBn,
          cashBn: cash,
          breach: s.breach,
          delayDays: s.delayDays,
        },
      },
      explanation: s.breach
        ? "Kịch bản «" +
          s.label +
          "»: số dư thấp nhất mô phỏng khoảng " +
          String(s.lowWeekBn).replace(".", ",") +
          " tỷ — có tuần sát/ dưới ngưỡng an toàn. Hãy thử điều chỉnh lịch thu-chi hoặc xem thử phương án."
        : "Kịch bản «" +
          s.label +
          "»: trong 13 tuần mô phỏng, số dư thấp nhất khoảng " +
          String(s.lowWeekBn).replace(".", ",") +
          " tỷ, chưa thủng ngưỡng an toàn tham chiếu.",
      nextSteps: [
        { href: "#MAIN-CFO-04", label: "Thử phương án giả định" },
        { href: "#MAIN-APAR-01", label: "Xem công nợ khách" },
      ],
    };
  }

  /** AR collection delay */
  function arDelay(inputs) {
    var extraDays = Number(inputs.extraDelayDays) || 0;
    var overdueShare = round1(45 + extraDays * 0.6);
    var pressure = extraDays <= 0 ? 0 : extraDays <= 14 ? 1 : 2;
    return {
      outcome: {
        perspective: "ar",
        metrics: {
          extraDelayDays: extraDays,
          overdueSharePct: Math.min(85, overdueShare),
          priorityCount: extraDays > 7 ? 5 : 3,
        },
        lamps: {
          collection: {
            tone: toneFrom(pressure),
            status: statusVi(toneFrom(pressure)),
            note: "Giả định khách trả chậm thêm " + extraDays + " ngày.",
          },
        },
      },
      explanation:
        extraDays === 0
          ? "Chưa cộng thêm ngày chậm trả — đang xem bức tranh công nợ hiện tại (mẫu)."
          : "Nếu khách trả chậm thêm " +
            extraDays +
            " ngày, tỷ lệ quá hạn mô phỏng có thể lên khoảng " +
            Math.min(85, overdueShare) +
            "%. Ưu tiên thu với nhóm khách lớn trước khi xin hạn mức mới.",
      nextSteps: [
        { href: "#MAIN-CFO-04", label: "Thử ảnh hưởng lên tiền" },
        { href: "#MAIN-CF-02", label: "Xem dự báo dòng tiền" },
      ],
    };
  }

  /** Credit utilization */
  function creditUtil(inputs) {
    var util = Number(inputs.utilPct);
    if (isNaN(util)) util = BASE.utilPct;
    var dscr = round1(BASE.dscr - (util - 70) * 0.008);
    var tone = util <= 70 ? 0 : util <= 85 ? 1 : 2;
    return {
      outcome: {
        perspective: "credit",
        metrics: { utilPct: util, dscr: dscr, roomBn: round1(50 * (1 - util / 100)) },
        lamps: {
          credit: {
            tone: toneFrom(tone),
            status: statusVi(toneFrom(tone)),
            note: "Mức sử dụng hạn mức mô phỏng " + util + "%.",
          },
        },
      },
      explanation:
        "Nếu sử dụng hạn mức ở mức " +
        util +
        "%, dư địa còn khoảng " +
        round1(50 * (1 - util / 100)) +
        " tỷ (mẫu) và khả năng trả nợ mô phỏng khoảng " +
        String(dscr).replace(".", ",") +
        " lần. Không phải hạn mức đã phê duyệt.",
      nextSteps: [
        { href: "#SET-CFO-03", label: "Xem sổ hạn mức" },
        { href: "#MAIN-CFO-04", label: "Thử phương án nợ/vốn" },
      ],
    };
  }

  /** Cash position (CF-01) — prefers Cash Simulation World when present */
  function cashPosition(inputs) {
    if (global.CashSimulationWorld && CashSimulationWorld.positionFromEngineInputs) {
      var view = CashSimulationWorld.positionFromEngineInputs(inputs);
      var m = view.metrics;
      return {
        outcome: {
          perspective: "cash-position",
          metrics: {
            inflowDelayDays: view.assumptions.paymentDelayDays,
            expenseBumpPct: view.assumptions.costIncreasePct,
            cashBn: m.cashBn,
            weeksCover: m.weeksCover,
            pressure: m.pressure,
            lowBn: m.lowBn,
          },
          lamps: {
            liquidity: {
              tone: toneFrom(m.pressure),
              status: m.pressureLabel,
              note: "Tiền khả dụng mô phỏng " + String(m.cashBn).replace(".", ",") + " tỷ.",
            },
          },
          series: view.series,
        },
        explanation: view.explanation,
        nextSteps: view.nextSteps,
      };
    }
    var inflowDelay = Number(inputs.inflowDelayDays) || 0;
    var expenseBump = Number(inputs.expenseBumpPct) || 0;
    var cashBn = round1(BASE.cashBn - inflowDelay * 0.28 - expenseBump * 0.45);
    var weeks = round1(BASE.weeksCover - inflowDelay * 0.15 - expenseBump * 0.08);
    var pressure = weeks >= 12 ? 0 : weeks >= 9 ? 1 : 2;
    return {
      outcome: {
        perspective: "cash-position",
        metrics: {
          inflowDelayDays: inflowDelay,
          expenseBumpPct: expenseBump,
          cashBn: cashBn,
          weeksCover: weeks,
          pressure: pressure,
        },
        lamps: {
          liquidity: {
            tone: toneFrom(pressure),
            status: statusVi(toneFrom(pressure)),
            note: "Tiền khả dụng mô phỏng " + String(cashBn).replace(".", ",") + " tỷ.",
          },
        },
      },
      explanation:
        inflowDelay === 0 && expenseBump === 0
          ? "Chưa đổi giả định — đang xem vị thế tiền tham chiếu trong kỳ mô phỏng."
          : "Nếu tiền vào chậm thêm " +
            inflowDelay +
            " ngày và chi phí tăng " +
            expenseBump +
            "%, tiền khả dụng mô phỏng khoảng " +
            String(cashBn).replace(".", ",") +
            " tỷ (~" +
            String(weeks).replace(".", ",") +
            " tuần phủ). Chỉ để hiểu áp lực thanh khoản — không phải số dư đã xác nhận.",
      nextSteps: [
        { href: "#MAIN-CF-02", label: "Xem dự báo dòng tiền" },
        { href: "#MAIN-CFO-04", label: "Thử phương án giả định" },
      ],
    };
  }

  /** AP schedule pull-forward (APAR-02) */
  function apSchedule(inputs) {
    var pullDays = Number(inputs.payPullDays) || 0;
    var due7Bn = round1(0.89 + pullDays * 0.12);
    var pressure = pullDays <= 0 ? 0 : pullDays <= 7 ? 1 : 2;
    return {
      outcome: {
        perspective: "ap",
        metrics: {
          payPullDays: pullDays,
          due7Bn: due7Bn,
          schedulePressure: pressure,
        },
        lamps: {
          payable: {
            tone: toneFrom(pressure),
            status: statusVi(toneFrom(pressure)),
            note: "Kéo lịch trả sớm " + pullDays + " ngày trong mô phỏng.",
          },
        },
      },
      explanation:
        pullDays === 0
          ? "Chưa kéo lịch trả sớm — đang xem lịch phải trả tham chiếu."
          : "Nếu phải trả dồn sớm hơn " +
            pullDays +
            " ngày, khoản đến hạn 7 ngày mô phỏng có thể lên khoảng " +
            String(due7Bn).replace(".", ",") +
            " tỷ — tăng áp lực tuần gần. Chỉ là thử lịch — không phải lệnh thanh toán.",
      nextSteps: [
        { href: "#MAIN-CF-02", label: "Xem ảnh hưởng lên dòng tiền" },
        { href: "#MAIN-APAR-01", label: "Đối chiếu công nợ khách" },
      ],
    };
  }

  /** Funding need bump (CFO-05) */
  function fundingNeed(inputs) {
    var needBn = Number(inputs.fundingNeedBn);
    if (isNaN(needBn)) needBn = 0;
    var roomBn = round1(42 - needBn * 0.85);
    var stress = needBn <= 5 ? 0 : needBn <= 15 ? 1 : 2;
    return {
      outcome: {
        perspective: "funding",
        metrics: { fundingNeedBn: needBn, roomBn: Math.max(0, roomBn), stress: stress },
        lamps: {
          funding: {
            tone: toneFrom(stress),
            status: statusVi(toneFrom(stress)),
            note: "Nhu cầu vốn thêm mô phỏng " + needBn + " tỷ.",
          },
        },
      },
      explanation:
        needBn === 0
          ? "Chưa giả định nhu cầu vốn thêm — đang xem room tín dụng tham chiếu (mẫu)."
          : "Nếu nhu cầu vốn tăng thêm " +
            needBn +
            " tỷ, dư địa huy động mô phỏng còn khoảng " +
            String(Math.max(0, roomBn)).replace(".", ",") +
            " tỷ. Đây không phải hạn mức đã được ngân hàng phê duyệt.",
      nextSteps: [
        { href: "#MAIN-CFO-02", label: "Xem cam kết vay" },
        { href: "#SET-CFO-03", label: "Xem sổ hạn mức TCTD" },
      ],
    };
  }

  /** Facility register utilization (SET-CFO-03) */
  function facilityUtil(inputs) {
    var util = Number(inputs.facilityUtilPct);
    if (isNaN(util)) util = 40;
    var availableBn = round1(50 * (1 - util / 100));
    var tone = util <= 55 ? 0 : util <= 80 ? 1 : 2;
    return {
      outcome: {
        perspective: "facility",
        metrics: { facilityUtilPct: util, availableBn: availableBn },
        lamps: {
          facility: {
            tone: toneFrom(tone),
            status: statusVi(toneFrom(tone)),
            note: "Mức dùng sổ hạn mức mô phỏng " + util + "%.",
          },
        },
      },
      explanation:
        "Nếu sổ hạn mức được dùng ở mức " +
        util +
        "%, phần còn lại mô phỏng khoảng " +
        String(availableBn).replace(".", ",") +
        " tỷ. Chỉ để hiểu dung lượng — không đồng nghĩa hạn mức đã cấp cho DN.",
      nextSteps: [
        { href: "#MAIN-CFO-05", label: "Xem huy động vốn" },
        { href: "#MAIN-CFO-02", label: "Xem cam kết vay" },
      ],
    };
  }

  /** Governance focus (GOV-01) — explore what is watched, never close/approve */
  function governanceFocus(inputs) {
    var step = inputs.focusStep || "sources";
    var map = {
      sources: {
        label: "Nguồn dữ liệu kỳ",
        text: "Đang theo dõi bộ nguồn BCTC / AR / AP / NH cho kỳ đang xem — chỉ để hiểu hồ sơ nào đang tham chiếu.",
      },
      checklist: {
        label: "Checklist bắt buộc",
        text: "Đang xem các điều kiện cần đủ trước khi đóng băng KPI — chưa phải thao tác chốt chính thức.",
      },
      preview: {
        label: "KPI sẽ đóng băng (xem trước)",
        text: "Đang xem trước KPI sẽ bị đóng băng nếu chốt — đây là xem trước mô phỏng, không phải đã chốt số.",
      },
    };
    var s = map[step] || map.sources;
    return {
      outcome: {
        perspective: "governance",
        metrics: { focusStep: step, focusLabel: s.label },
      },
      explanation: s.text + " Không phê duyệt · không xác nhận bằng chứng · không tạo quyết định cuối.",
      nextSteps: [
        { href: "#SET-SYS-05", label: "Xem kỳ phân tích" },
        { href: "#OBSERVE-00", label: "Xem hồ sơ hỗ trợ quyết định" },
      ],
    };
  }

  /** Period compare (SET-SYS-05) */
  function periodCompare(inputs) {
    var span = inputs.compareSpan || "qoq";
    var map = {
      qoq: { label: "So với kỳ liền trước (QoQ)", hint: "2026-Q2 so với 2026-Q1" },
      yoy: { label: "So với cùng kỳ năm trước (YoY)", hint: "2026-Q2 so với 2025-Q2" },
      trailing: { label: "Chuỗi 4 kỳ gần nhất", hint: "Q3–Q2 trailing" },
    };
    var s = map[span] || map.qoq;
    return {
      outcome: {
        perspective: "period",
        metrics: { compareSpan: span, compareLabel: s.label },
      },
      explanation:
        "Đang xem xét theo khung «" +
        s.label +
        "» (" +
        s.hint +
        "). Đổi khung giúp hiểu cùng một quyết định dưới góc kỳ khác — không đổi số đã chốt.",
      nextSteps: [
        { href: "#MAIN-GOV-01", label: "Xem quản trị chốt kỳ" },
        { href: "#HOME-00", label: "Quay lại tình hình DN" },
      ],
    };
  }

  function recalculate(kind, inputs) {
    inputs = inputs || {};
    switch (kind) {
      case "wc":
        return rehearseWC(inputs);
      case "apv":
        return rehearseAPV(inputs);
      case "lease":
        return rehearseLease(inputs);
      case "leverage":
        return rehearseLeverage(inputs);
      case "cash":
        return cashScenario(inputs);
      case "cash-position":
        return cashPosition(inputs);
      case "ar":
        return arDelay(inputs);
      case "ap":
        return apSchedule(inputs);
      case "credit":
        return creditUtil(inputs);
      case "funding":
        return fundingNeed(inputs);
      case "facility":
        return facilityUtil(inputs);
      case "governance":
        return governanceFocus(inputs);
      case "period":
        return periodCompare(inputs);
      default:
        return {
          outcome: { perspective: kind, metrics: {} },
          explanation: "Chưa có công thức thử cho góc nhìn này.",
          nextSteps: [],
        };
    }
  }

  function applyToState(kind, inputs) {
    if (!global.ScenarioState) return recalculate(kind, inputs);
    ScenarioState.setInputs(inputs || {});
    ScenarioState.setPerspective(kind);
    var res = recalculate(kind, ScenarioState.get().inputs);
    ScenarioState.setResult(res);
    return res;
  }

  global.InteractionEngine = {
    BASE: BASE,
    recalculate: recalculate,
    applyToState: applyToState,
  };
})(typeof window !== "undefined" ? window : globalThis);
