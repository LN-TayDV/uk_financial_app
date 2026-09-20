/**
 * Truth Layer — replaceable contract for Hybrid SPA
 *
 * CONTRACT v1.1 — single source of decision truth for ALL screens
 *
 * Design Intelligence
 *        ↓
 *   TruthStore  (this module)
 *        ↓
 *   PresentationModel  (VI business language)
 *        ↓
 *   DecisionContext + HOME/OBSERVE  (UI)
 *        ↓
 *   Detail screens  (supporting / drill-down only — NEVER invent decision state)
 *
 * When M-003 Primary arrives: TruthStore.loadVerified(payload) — no SPA rewrite.
 * Presentation reads ONLY via window.TruthStore (+ PresentationModel mapping).
 */
(function (global) {
  "use strict";

  var CONTRACT = {
    version: "1.1",
    asOf: "2026-07-25",
    layers: ["decision", "evidence", "rules", "mission"],
    uiMustNotInvent: [
      "entityStatus",
      "confidence / beliefBand",
      "decisionDelta",
      "recommendation",
      "evidence.verificationStatus",
      "drawdownEligible",
    ],
    detailScreensRole: "supporting-analysis",
    loadVerifiedRequires: "evidence.verificationStatus === 'primary'",
  };

  var MODE = {
    DEMO: "Bản minh họa",
    VERIFIED: "Đã gắn bằng chứng gốc",
  };

  var state = {
    mode: MODE.DEMO,
    asOf: null,
    decision: null,
    evidence: null,
    rules: null,
    mission: null,
    /** Optional operational overlays — never override decision conclusions */
    supporting: null,
  };

  function freezeClone(o) {
    return o == null ? null : JSON.parse(JSON.stringify(o));
  }

  function emit() {
    try {
      global.dispatchEvent(
        new CustomEvent("truthstore:change", {
          detail: { mode: state.mode, contract: CONTRACT.version },
        })
      );
    } catch (e) {}
  }

  function applyPayload(payload, mode) {
    state.mode = mode;
    state.asOf = payload.asOf || new Date().toISOString().slice(0, 10);
    state.decision = payload.decision || null;
    state.evidence = payload.evidence || null;
    state.rules = payload.rules || state.rules;
    state.mission = payload.mission || state.mission;
    state.supporting = payload.supporting || null;
  }

  var TruthStore = {
    MODE: MODE,
    CONTRACT: CONTRACT,

    getContract: function () {
      return freezeClone(CONTRACT);
    },

    getMode: function () {
      return state.mode;
    },
    isDemo: function () {
      return state.mode === MODE.DEMO;
    },

    /** Presentation Layer API — decision truth only */
    getDecision: function () {
      return freezeClone(state.decision);
    },
    getEvidence: function () {
      return freezeClone(state.evidence);
    },
    getRules: function () {
      return freezeClone(state.rules);
    },
    getMission: function () {
      return freezeClone(state.mission);
    },
    /**
     * Supporting operational overlays (cash, AR aging…).
     * Detail screens MAY display these as minh họa.
     * Detail screens MUST NOT derive decision status from them.
     */
    getSupporting: function () {
      return freezeClone(state.supporting);
    },
    getBanner: function () {
      return {
        mode: state.mode,
        label: state.mode,
        warning:
          state.mode === MODE.DEMO
            ? "Dữ liệu minh họa — không dùng để phê duyệt"
            : "Đang dùng bằng chứng gốc đã xác minh",
        asOf: state.asOf,
        contractVersion: CONTRACT.version,
      };
    },

    /** Snapshot for audit / export — same shape demo ↔ verified */
    getSnapshot: function () {
      return freezeClone({
        contractVersion: CONTRACT.version,
        mode: state.mode,
        asOf: state.asOf,
        decision: state.decision,
        evidence: state.evidence,
        rules: state.rules,
        mission: state.mission,
        supporting: state.supporting,
      });
    },

    /** Data Layer — Demo (replaceable) */
    loadDemo: function (dataset) {
      if (!dataset) throw new Error("TruthStore.loadDemo requires dataset");
      applyPayload(dataset, MODE.DEMO);
      emit();
      return TruthStore;
    },

    /**
     * Data Layer — Verified (M-003+ pipeline output)
     * Same shape as demo; only source/verificationStatus differ
     */
    loadVerified: function (payload) {
      if (!payload || !payload.evidence || payload.evidence.verificationStatus !== "primary") {
        throw new Error("loadVerified requires evidence.verificationStatus === 'primary'");
      }
      applyPayload(payload, MODE.VERIFIED);
      emit();
      return TruthStore;
    },
  };

  global.TruthStore = TruthStore;
})(typeof window !== "undefined" ? window : globalThis);
