/**
 * Demo dataset — REPLACEABLE when Primary arrives
 * Mirrors Decision / Evidence / Rule layers (not hard-coded UI conclusions)
 */
(function (global) {
  "use strict";

  var DEMO_TRUTH_DATASET = {
    asOf: "2026-07-25",
    classification: "Demo Projection",
    mission: {
      id: "M-003",
      status: "WAITING_FOR_PRIMARY_EVIDENCE",
      gate: "HYBRID_SPA_ALLOWED",
      truthValidation: "BLOCKED",
    },
    /* Decision Layer — status only; never claim Field-confirmed */
    decision: {
      entityLabel: "Công ty TNHH Demo ABC",
      facilityId: "Hạn mức vốn lưu động (minh họa)",
      facilityStatus: "demo_unknown",
      beliefId: "FT-VN-01",
      beliefBand: "L",
      beliefStatus: "SURVIVED",
      decisionDelta: "None",
      confidenceNote: "Desk/demo only — not field-earned",
      drawdownEligible: null,
      exceptionPath: null,
    },
    /* Evidence Layer — empty Primary; public context is reference-only */
    evidence: {
      verificationStatus: "demo",
      primaryDocument: null,
      facts: {
        restriction: null,
        moneyReleased: null,
        authorityException: null,
      },
      publicContextRefs: [
        "HCM preferential credit package (aggregate)",
        "TT 02/2023 · 06/2024 (policy)",
      ],
      note: "Public context ≠ facility-level Primary. No Major Decision Gain.",
    },
    /* Rule Layer — definitions as data; UI must not treat as proven truth */
    rules: {
      "FT-VN-01": {
        id: "FT-VN-01",
        statement:
          "When WC facility is blocked_by_policy, drawdown cover is ineligible and must be visibly locked.",
        beliefBand: "L",
        fieldStatus: "Unproven",
        majorGainFormula:
          "Blocked/Restricted + Money Released + Primary Evidence + Authority Exception",
        encodeAsOperationalTruth: false,
      },
    },
    /* Optional: supporting operational overlays for detail screens (never override decision) */
    supporting: {
      classification: "Demo operational overlays",
      note: "Detail screens may show these as minh họa; must not invent decision status from them.",
    },
  };

  if (global.TruthStore) {
    global.TruthStore.loadDemo(DEMO_TRUTH_DATASET);
  }
})(typeof window !== "undefined" ? window : globalThis);
