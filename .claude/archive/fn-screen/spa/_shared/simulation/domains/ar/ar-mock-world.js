/**
 * AR Mock World — lightweight series for interaction (SIMULATION only)
 * Never writes TruthStore · never invents approval
 */
(function (global) {
  "use strict";

  function round1(n) {
    return Math.round(n * 10) / 10;
  }

  /**
   * @param {number} delayDays — khách trả chậm thêm
   */
  function fromDelay(delayDays) {
    var d = Number(delayDays) || 0;
    var overduePct = Math.min(85, round1(45 + d * 0.55));
    var dso = Math.max(28, round1(37 + d * 0.35));
    var totalBn = round1(28.45 + d * 0.04);
    var series = [];
    for (var i = 0; i < 6; i++) {
      series.push({
        label: "T" + (i + 1),
        overduePct: round1(Math.max(25, overduePct - (5 - i) * 2.5 + d * 0.1)),
        dso: round1(dso - (5 - i) * 0.8),
      });
    }
    return {
      mode: "SIMULATION",
      notADecision: true,
      assumptions: { paymentDelayDays: d },
      metrics: {
        overduePct: overduePct,
        dsoDays: dso,
        totalArBn: totalBn,
        top5SharePct: 63,
      },
      series: series,
      explanation:
        d > 0
          ? "Nếu khách thanh toán chậm thêm " +
            d +
            " ngày, tỷ lệ quá hạn mô phỏng khoảng " +
            String(overduePct).replace(".", ",") +
            "% — tiền về chậm hơn, đáy dòng tiền thấp hơn."
          : "Chưa đổi giả định thu — tỷ lệ quá hạn tham chiếu khoảng 45%.",
      nextSteps: [
        { href: "#MAIN-CF-02", label: "Xem ảnh hưởng trên dự báo dòng tiền" },
        { href: "#MAIN-APAR-02", label: "Đối chiếu lịch phải trả" },
      ],
    };
  }

  global.ArMockWorld = {
    fromDelay: fromDelay,
  };
})(typeof window !== "undefined" ? window : globalThis);
