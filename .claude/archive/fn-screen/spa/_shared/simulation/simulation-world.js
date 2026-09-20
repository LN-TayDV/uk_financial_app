/**
 * Simulation World — shared Constitution-aligned environment
 * NOT TruthStore. NOT authoritative Evidence/Decision.
 */
(function (global) {
  "use strict";

  var WORLD = {
    worldId: "SIM-WORLD-VN-DEMO-2026Q2",
    entityLabel: "Công ty TNHH Demo ABC",
    period: "2026-Q2",
    baseScenario: "BASE",
    note: "Controlled replica for UI validation — SIMULATION_ONLY",
  };

  var SCENARIOS = {
    "SCN-BASE-2026Q2": {
      id: "SCN-BASE-2026Q2",
      label: "Base Case 2026-Q2",
      kind: "BASE",
    },
    "SCN-WC-STRESS": {
      id: "SCN-WC-STRESS",
      label: "Áp lực vốn lưu động (what-if)",
      kind: "STRESS",
    },
    "SCN-CREDIT-WATCH": {
      id: "SCN-CREDIT-WATCH",
      label: "Theo dõi cam kết / hạn mức (what-if)",
      kind: "WATCH",
    },
    "SCN-GOV-PERIOD": {
      id: "SCN-GOV-PERIOD",
      label: "Vòng đời kỳ phân tích",
      kind: "GOVERNANCE",
    },
    "SCN-INTAKE": {
      id: "SCN-INTAKE",
      label: "Nạp hồ sơ (tham chiếu)",
      kind: "INTAKE",
    },
    "SCN-AUDIT-REF": {
      id: "SCN-AUDIT-REF",
      label: "Tham chiếu kỹ thuật Audit",
      kind: "AUDIT_REF",
    },
  };

  function ref(id, label, relatesTo) {
    return {
      id: id,
      type: "SIMULATED_SOURCE",
      status: "REFERENCE_ONLY",
      label: label,
      relatesTo: relatesTo,
    };
  }

  /**
   * Build a full SimulationScenario envelope (for MockDataStore.register)
   */
  function scenario(partial) {
    return {
      id: partial.id,
      mode: "SIMULATION",
      source: "MOCK_DATA",
      status: "DEMO_ONLY",
      asOf: partial.asOf || "2026-07-25",
      worldId: WORLD.worldId,
      screenId: partial.screenId || null,
      payload: {
        decisionContext: Object.assign(
          { notADecision: true, graphNode: partial.graphNode || "DOMAIN" },
          partial.decisionContext || {}
        ),
        domainContext: Object.assign(
          {
            period: WORLD.period,
            scenario: partial.scenarioKey || "BASE",
            entityLabel: WORLD.entityLabel,
          },
          partial.domainContext || {}
        ),
        evidenceReferences: partial.evidenceReferences || [],
        supportingArtifacts: partial.supportingArtifacts || [],
        state: Object.assign(
          { completeness: "sample", simStatus: "watch" },
          partial.state || {}
        ),
        journey: partial.journey || { from: [], nextSuggested: [], note: "" },
        screenData: partial.screenData || {},
        scenarioMeta: SCENARIOS[partial.scenarioId] || null,
        worldNote: WORLD.note,
      },
    };
  }

  /**
   * Product journeys — Constitution path templates (SPA Product Mode).
   * Steps are Decision Graph nodes; never invent Primary / authority.
   */
  var PRODUCT_JOURNEYS = {
    cash: {
      id: "JRN-CASH",
      label: "Thanh khoản",
      question: "Tiền đủ / gap trước khi chi hoặc vay?",
      nextActionHint: "Mở vị thế tiền mặt, rồi dự báo 13 tuần",
      scenarioId: "SCN-BASE-2026Q2",
      steps: [
        { screenId: "HOME-00", role: "Decision", label: "Tình hình DN" },
        { screenId: "MAIN-CF-01", role: "Domain", label: "Vị thế tiền" },
        { screenId: "MAIN-CF-02", role: "Scenario", label: "Dự báo" },
        { screenId: "MAIN-DATA-02", role: "Evidence", label: "Hồ sơ tham khảo" },
        { screenId: "MAIN-CFO-04", role: "Rehearsal", label: "Thử phương án" },
        { screenId: "OBSERVE-00", role: "Observe", label: "Hồ sơ quyết định" },
      ],
    },
    receivable: {
      id: "JRN-AR",
      label: "Công nợ",
      question: "Siết bán chịu — ưu tiên khách nào trước?",
      nextActionHint: "Xem tuổi nợ & tập trung khách lớn, rồi thử phương án siết bán chịu",
      scenarioId: "SCN-WC-STRESS",
      steps: [
        { screenId: "HOME-00", role: "Decision", label: "Tình hình DN" },
        { screenId: "MAIN-APAR-01", role: "Domain", label: "Công nợ KH" },
        { screenId: "MAIN-APAR-02", role: "Risk", label: "Lịch phải trả" },
        { screenId: "MAIN-CFO-04", role: "Scenario", label: "Thử phương án" },
        { screenId: "OBSERVE-00", role: "Observe", label: "Hồ sơ quyết định" },
      ],
    },
    credit: {
      id: "JRN-CREDIT",
      label: "Tín dụng",
      question: "Cam kết vay / hạn mức — xin thêm lúc này có rủi ro?",
      nextActionHint: "Kiểm tra cam kết vay, xem dư địa hạn mức, rồi thử phương án",
      scenarioId: "SCN-CREDIT-WATCH",
      steps: [
        { screenId: "HOME-00", role: "Decision", label: "Tình hình DN" },
        { screenId: "MAIN-CFO-02", role: "Domain", label: "Cam kết vay" },
        { screenId: "SET-CFO-03", role: "Scenario", label: "Sổ hạn mức" },
        { screenId: "MAIN-CFO-05", role: "Scenario", label: "Dư địa huy động" },
        { screenId: "MAIN-CFO-04", role: "Rehearsal", label: "Thử phương án" },
      ],
    },
  };

  function journeyForScreen(screenId) {
    var found = null;
    Object.keys(PRODUCT_JOURNEYS).forEach(function (key) {
      var j = PRODUCT_JOURNEYS[key];
      var hit = j.steps.some(function (s) {
        return s.screenId === screenId;
      });
      if (hit && !found) found = j;
    });
    return found;
  }

  global.SimulationWorld = {
    WORLD: WORLD,
    SCENARIOS: SCENARIOS,
    PRODUCT_JOURNEYS: PRODUCT_JOURNEYS,
    journeyForScreen: journeyForScreen,
    ref: ref,
    scenario: scenario,
  };
})(typeof window !== "undefined" ? window : globalThis);
