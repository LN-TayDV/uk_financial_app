/**
 * Simulation types / constants
 * NOT TruthStore · NOT Decision · NOT Evidence
 */
(function (global) {
  "use strict";

  var SimTypes = {
    MODE: "SIMULATION",
    SOURCE: "MOCK_DATA",
    STATUS: "DEMO_ONLY",

    FORBIDDEN_KEYS: [
      "verified",
      "approved",
      "confirmed",
      "finalDecision",
      "officialResult",
      "decisionDelta",
      "beliefBand",
      "drawdownEligible",
      "verificationStatus",
      "primaryDocument",
    ],

    COPY: {
      loading: "Đang tải số liệu mẫu…",
      empty: "Chưa có số liệu mẫu",
      error: "Không tải được số liệu mẫu",
      banner:
        "Đang xem với số liệu mẫu — không dùng để phê duyệt · tắt: bỏ ?sim=1",
    },
  };

  global.SimTypes = SimTypes;
})(typeof window !== "undefined" ? window : globalThis);
