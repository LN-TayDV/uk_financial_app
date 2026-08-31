/**
 * Mock Data Store — Constitution Simulation World fixtures
 * Full SimulationScenario envelopes. Never imports TruthStore.
 */
(function (global) {
  "use strict";

  var registry = Object.create(null);

  function deepHasForbidden(obj, forbidden, path) {
    if (!obj || typeof obj !== "object") return null;
    if (Array.isArray(obj)) {
      for (var i = 0; i < obj.length; i++) {
        var hit = deepHasForbidden(obj[i], forbidden, path + "[" + i + "]");
        if (hit) return hit;
      }
      return null;
    }
    for (var k in obj) {
      if (!Object.prototype.hasOwnProperty.call(obj, k)) continue;
      if (forbidden.indexOf(k) !== -1) return path + "." + k;
      var nested = deepHasForbidden(obj[k], forbidden, path + "." + k);
      if (nested) return nested;
    }
    return null;
  }

  function assertEnvelope(rec) {
    if (!rec || typeof rec !== "object") throw new Error("MockDataStore: record required");
    if (rec.mode !== "SIMULATION") throw new Error("MockDataStore: mode must be SIMULATION");
    if (rec.source !== "MOCK_DATA") throw new Error("MockDataStore: source must be MOCK_DATA");
    if (rec.status !== "DEMO_ONLY") throw new Error("MockDataStore: status must be DEMO_ONLY");
    if (!rec.id) throw new Error("MockDataStore: id required");
    var forbidden = (global.SimTypes && SimTypes.FORBIDDEN_KEYS) || [];
    var bad = deepHasForbidden(rec, forbidden, rec.id);
    if (bad) throw new Error("MockDataStore: forbidden key " + bad);
    /* Evidence refs must be REFERENCE_ONLY */
    var refs =
      rec.payload && rec.payload.evidenceReferences
        ? rec.payload.evidenceReferences
        : [];
    for (var i = 0; i < refs.length; i++) {
      if (refs[i].status !== "REFERENCE_ONLY") {
        throw new Error("MockDataStore: evidenceRef must be REFERENCE_ONLY (" + rec.id + ")");
      }
      if (refs[i].type !== "SIMULATED_SOURCE") {
        throw new Error("MockDataStore: evidenceRef type must be SIMULATED_SOURCE");
      }
    }
    return rec;
  }

  var MockDataStore = {
    register: function (key, record) {
      registry[key] = assertEnvelope(record);
      return MockDataStore;
    },
    get: function (key) {
      if (!registry[key]) return null;
      return JSON.parse(JSON.stringify(registry[key]));
    },
    keys: function () {
      return Object.keys(registry);
    },
  };

  if (!global.SimulationWorld) {
    throw new Error("MockDataStore requires SimulationWorld");
  }
  var W = SimulationWorld;
  var ref = W.ref;
  var scenario = W.scenario;

  /* —— KEEP / Domain world fixtures —— */

  MockDataStore.register(
    "world/cf-01",
    scenario({
      id: "sim-world-cf-01",
      screenId: "MAIN-CF-01",
      scenarioId: "SCN-BASE-2026Q2",
      scenarioKey: "BASE",
      graphNode: "DOMAIN",
      decisionContext: {
        objective: "Đánh giá vị thế tiền mặt & thanh khoản trước quyết định chi / vay",
      },
      domainContext: { domain: "CASH" },
      evidenceReferences: [
        ref("SIM-SRC-BANK-FEED", "Sao kê ngân hàng (mẫu)", "CASH"),
        ref("SIM-SRC-CASH-POS", "Số dư khả dụng (mẫu)", "CASH"),
      ],
      state: { stage: "EXPLORE", simStatus: "watch" },
      journey: {
        from: ["HOME-00"],
        nextSuggested: ["MAIN-CF-02"],
        productPath: [
          "HOME-00",
          "MAIN-CF-01",
          "MAIN-CF-02",
          "MAIN-DATA-02",
          "MAIN-CFO-04",
          "OBSERVE-00",
        ],
        note: "Journey Cash: vị thế → dự báo → hồ sơ tham chiếu → thử → OBSERVE",
      },
      screenData: {
        title: "Thanh khoản · bối cảnh mô phỏng",
        cashAvailableNote: "154 tỷ khả dụng (mẫu thế giới)",
        weeksCoverNote: "~13 tuần (mẫu)",
        rows: [
          { account: "VCB · mô phỏng", balance: "82,5 tỷ", simStatus: "ok" },
          { account: "TCB · mô phỏng", balance: "45,2 tỷ", simStatus: "ok" },
          { account: "BIDV · mô phỏng", balance: "18,5 tỷ", simStatus: "watch" },
        ],
      },
    })
  );

  MockDataStore.register(
    "world/cf-02",
    scenario({
      id: "sim-world-cf-02",
      screenId: "MAIN-CF-02",
      scenarioId: "SCN-WC-STRESS",
      scenarioKey: "STRESS",
      graphNode: "DOMAIN",
      decisionContext: {
        objective: "Dự báo 13 tuần — phát hiện gap thanh khoản trước khi cam kết chi",
      },
      domainContext: { domain: "CASH" },
      evidenceReferences: [
        ref("SIM-SRC-CF-FORECAST", "Chuỗi thu/chi mô phỏng 13W", "CASH"),
        ref("SIM-SRC-BANK-FEED", "Sao kê NH mô phỏng", "CASH"),
      ],
      state: { stage: "REHEARSAL", simStatus: "watch" },
      journey: {
        from: ["MAIN-CF-01"],
        nextSuggested: ["MAIN-DATA-02", "MAIN-CFO-04"],
        productPath: [
          "HOME-00",
          "MAIN-CF-01",
          "MAIN-CF-02",
          "MAIN-DATA-02",
          "MAIN-CFO-04",
          "OBSERVE-00",
        ],
        note: "Gap → hồ sơ tham chiếu → thử kịch bản → OBSERVE",
      },
      screenData: {
        title: "Dự báo dòng tiền · kịch bản áp lực (mẫu)",
        assumptions: [
          { name: "Thu từ KH lớn", value: "Chậm 2 tuần (mẫu)" },
          { name: "Chi cố định", value: "Giữ nguyên (mẫu)" },
        ],
        rows: [
          { week: "W1–W4", gap: "Không", simStatus: "ok" },
          { week: "W5–W8", gap: "Sát ngưỡng", simStatus: "watch" },
          { week: "W9–W13", gap: "1 tuần âm (mẫu)", simStatus: "alert" },
        ],
      },
    })
  );

  MockDataStore.register(
    "world/apar-01",
    scenario({
      id: "sim-world-apar-01",
      screenId: "MAIN-APAR-01",
      scenarioId: "SCN-WC-STRESS",
      scenarioKey: "STRESS",
      graphNode: "DOMAIN",
      decisionContext: {
        objective: "Ưu tiên thu hồi công nợ — vốn lưu động đang nuốt tăng trưởng?",
      },
      domainContext: { domain: "AR" },
      evidenceReferences: [
        ref("SIM-SRC-AR-AGING", "Bảng aging mô phỏng", "AR"),
        ref("SIM-SRC-AR-TOP", "Tập trung top KH mô phỏng", "AR"),
      ],
      state: { stage: "EXPLORE", simStatus: "alert" },
      journey: {
        from: ["HOME-00", "MAIN-CF-01"],
        nextSuggested: ["MAIN-APAR-02", "MAIN-CFO-04"],
        productPath: [
          "HOME-00",
          "MAIN-APAR-01",
          "MAIN-APAR-02",
          "MAIN-CFO-04",
          "OBSERVE-00",
        ],
        note: "Journey AR: rủi ro aging → lịch AP → thử → OBSERVE",
      },
      screenData: {
        title: "Công nợ khách · áp lực WC (mô phỏng)",
        riskContext:
          "Vốn lưu động: tỷ lệ quá hạn cao + tập trung top KH — ưu tiên thu trước khi xin hạn mức.",
        overdueShareNote: "45% quá hạn (mẫu thế giới)",
        topConcentrationNote: "Top 5 ~63% (mẫu)",
        rows: [
          { customer: "KH Demo A", aging: "61–90", amount: "12,4 tỷ", simStatus: "alert" },
          { customer: "KH Demo B", aging: "31–60", amount: "8,1 tỷ", simStatus: "watch" },
          { customer: "KH Demo C", aging: "0–30", amount: "5,2 tỷ", simStatus: "ok" },
        ],
      },
    })
  );

  MockDataStore.register(
    "world/apar-02",
    scenario({
      id: "sim-world-apar-02",
      screenId: "MAIN-APAR-02",
      scenarioId: "SCN-WC-STRESS",
      scenarioKey: "STRESS",
      graphNode: "DOMAIN",
      decisionContext: {
        objective: "Lịch phải trả — tránh vỡ chi khi AR chậm",
      },
      domainContext: { domain: "AP" },
      evidenceReferences: [
        ref("SIM-SRC-AP-SCHED", "Lịch đến hạn AP mô phỏng", "AP"),
        ref("SIM-SRC-AR-AGING", "Liên hệ AR aging (cùng thế giới)", "AR"),
      ],
      state: { stage: "EXPLORE", simStatus: "watch" },
      journey: {
        from: ["MAIN-APAR-01"],
        nextSuggested: ["MAIN-CF-02", "MAIN-CFO-04"],
        note: "AP + AR cùng thế giới WC stress",
      },
      screenData: {
        title: "Phải trả & lịch · mô phỏng",
        rows: [
          { vendor: "NCC Demo 1", due: "W+1", amount: "3,2 tỷ", simStatus: "watch" },
          { vendor: "NCC Demo 2", due: "W+3", amount: "1,8 tỷ", simStatus: "ok" },
        ],
      },
    })
  );

  MockDataStore.register(
    "world/cfo-02",
    scenario({
      id: "sim-world-cfo-02",
      screenId: "MAIN-CFO-02",
      scenarioId: "SCN-CREDIT-WATCH",
      scenarioKey: "WATCH",
      graphNode: "DOMAIN",
      decisionContext: {
        objective: "Cam kết vay / distress — có sát ngưỡng trước khi xin hạn mức?",
      },
      domainContext: { domain: "CREDIT" },
      evidenceReferences: [
        ref("SIM-SRC-COVENANT", "Ngưỡng cam kết vay (mẫu)", "CREDIT"),
        ref("SIM-SRC-DSCR", "Khả năng trả nợ theo kỳ (mẫu)", "CREDIT"),
      ],
      state: { stage: "EXPLORE", simStatus: "watch" },
      journey: {
        from: ["HOME-00"],
        nextSuggested: ["SET-CFO-03", "MAIN-CFO-05"],
        productPath: [
          "HOME-00",
          "MAIN-CFO-02",
          "SET-CFO-03",
          "MAIN-CFO-05",
          "MAIN-CFO-04",
        ],
        note: "Hành trình tín dụng: cam kết vay → sổ hạn mức → dư địa → thử phương án",
      },
      screenData: {
        title: "Cam kết vay · theo dõi (mẫu)",
        comparisonNote:
          "So sánh phương án: giữ nguyên vs siết vốn lưu động trước khi xin hạn mức (chỉ xem trước — không phê duyệt).",
        rows: [
          { metric: "Khả năng trả nợ (mẫu)", value: "Sát ngưỡng", simStatus: "watch" },
          { metric: "Nợ / EBITDA (mẫu)", value: "Trong hạn", simStatus: "ok" },
        ],
      },
    })
  );

  MockDataStore.register(
    "world/cfo-04",
    scenario({
      id: "sim-world-cfo-04",
      screenId: "MAIN-CFO-04",
      scenarioId: "SCN-WC-STRESS",
      scenarioKey: "STRESS",
      graphNode: "REHEARSAL",
      decisionContext: {
        objective: "Thử kịch bản — nếu đổi giả định, ảnh hưởng tiền/công nợ thế nào? (không phải quyết định đã chốt)",
      },
      domainContext: { domain: "CREDIT" },
      evidenceReferences: [
        ref("SIM-SRC-AR-AGING", "Giả định thu AR", "AR"),
        ref("SIM-SRC-CF-FORECAST", "Giả định CF", "CASH"),
      ],
      state: { stage: "REHEARSAL", simStatus: "ok" },
      journey: {
        from: ["MAIN-APAR-01", "MAIN-CF-02", "MAIN-CFO-02"],
        nextSuggested: ["OBSERVE-00"],
        productPath: ["MAIN-CF-02", "MAIN-APAR-01", "MAIN-CFO-04", "OBSERVE-00"],
        note: "Chỉ thử phương án — xem ảnh hưởng giả định; quay hồ sơ quyết định (không chốt)",
      },
      screenData: {
        title: "Thử phương án · nếu … thì sao? (mẫu)",
        rehearsalPurpose: "Nếu đổi giả định, ảnh hưởng tiền/công nợ thế nào? — không phải quyết định đã chốt.",
        assumptions: [
          { name: "Thu công nợ khách lớn", value: "Nhanh hơn 2 tuần (mẫu)" },
          { name: "Xin hạn mức mới", value: "Tạm không (mẫu)" },
        ],
        impactPreview:
          "Siết bán chịu có thể cải thiện thanh khoản mẫu; vay thêm tăng dư địa nhưng dễ sát cam kết vay — chỉ xem trước.",
        scenarios: [
          { name: "Cơ sở", cashDelta: "0", note: "Tham khảo — không phải kết quả chính thức" },
          { name: "Siết bán chịu", cashDelta: "+8 tỷ", note: "Chỉ thử phương án" },
          { name: "Vay thêm", cashDelta: "+20 tỷ", note: "Chỉ thử phương án — không phải phê duyệt" },
        ],
      },
    })
  );

  MockDataStore.register(
    "world/cfo-05",
    scenario({
      id: "sim-world-cfo-05",
      screenId: "MAIN-CFO-05",
      scenarioId: "SCN-CREDIT-WATCH",
      scenarioKey: "WATCH",
      graphNode: "DOMAIN",
      decisionContext: {
        objective: "Room huy động / hạn mức — còn dư địa vận hành không?",
      },
      domainContext: { domain: "CREDIT" },
      evidenceReferences: [
        ref("SIM-SRC-FACILITY", "Đăng ký hạn mức mô phỏng", "FACILITY"),
        ref("SIM-SRC-COVENANT", "Covenant liên quan", "CREDIT"),
      ],
      state: { stage: "EXPLORE", simStatus: "watch" },
      journey: {
        from: ["MAIN-CFO-02", "SET-CFO-03"],
        nextSuggested: ["MAIN-CFO-04", "SET-CFO-03"],
        note: "Room ↔ Facility register cùng thế giới",
      },
      screenData: {
        title: "Huy động & hạn mức · mô phỏng",
        rows: [
          { facility: "WC Demo NH A", room: "Còn 12 tỷ (mẫu)", simStatus: "watch" },
          { facility: "Capex Demo NH B", room: "Đủ (mẫu)", simStatus: "ok" },
        ],
      },
    })
  );

  MockDataStore.register(
    "world/facility",
    scenario({
      id: "sim-world-facility",
      screenId: "SET-CFO-03",
      scenarioId: "SCN-CREDIT-WATCH",
      scenarioKey: "WATCH",
      graphNode: "DOMAIN",
      decisionContext: {
        objective: "Sổ hạn mức TCTD — quan hệ vận hành (không phải Primary facility truth)",
      },
      domainContext: { domain: "FACILITY" },
      evidenceReferences: [
        ref("SIM-SRC-FACILITY", "Bảng hạn mức mô phỏng", "FACILITY"),
      ],
      state: { stage: "EXPLORE", simStatus: "watch" },
      journey: {
        from: ["MAIN-CFO-02", "MAIN-CFO-05"],
        nextSuggested: ["MAIN-CFO-05", "OBSERVE-00"],
        note: "Facility sim ≠ TruthStore facility confirmation",
      },
      screenData: {
        title: "Sổ hạn mức (Facility) · mô phỏng",
        rows: [
          { bank: "NH Demo A", product: "WC", limit: "50 tỷ", simStatus: "watch" },
          { bank: "NH Demo B", product: "Capex", limit: "30 tỷ", simStatus: "ok" },
        ],
      },
    })
  );

  MockDataStore.register(
    "world/gov",
    scenario({
      id: "sim-world-gov",
      screenId: "MAIN-GOV-01",
      scenarioId: "SCN-GOV-PERIOD",
      scenarioKey: "GOVERNANCE",
      graphNode: "SYSTEM",
      decisionContext: {
        objective: "Chốt số kỳ — chất lượng đầu vào phân tích (không đồng nghĩa đã xác minh Primary)",
      },
      domainContext: { domain: "GOVERNANCE" },
      evidenceReferences: [
        ref("SIM-SRC-PERIOD-PACK", "Gói số kỳ mô phỏng", "GOVERNANCE"),
      ],
      state: { stage: "GOVERNANCE", simStatus: "ok" },
      journey: {
        from: ["SET-SYS-05"],
        nextSuggested: ["HOME-00", "SET-SYS-05"],
        note: "Period lock → quay Decision Home",
      },
      screenData: {
        title: "Chốt số kỳ · vòng đời mô phỏng",
        rows: [
          { step: "Chọn kỳ", status: "2026-Q2", simStatus: "ok" },
          { step: "Rà soát nguồn", status: "Một nguồn stale (mẫu)", simStatus: "watch" },
          { step: "Chốt nội bộ", status: "Sẵn sàng thao tác UI", simStatus: "ok" },
        ],
      },
    })
  );

  MockDataStore.register(
    "world/period",
    scenario({
      id: "sim-world-period",
      screenId: "SET-SYS-05",
      scenarioId: "SCN-GOV-PERIOD",
      scenarioKey: "GOVERNANCE",
      graphNode: "SYSTEM",
      decisionContext: {
        objective: "Kỳ phân tích đang gắn với thế giới mô phỏng nào?",
      },
      domainContext: { domain: "PERIOD" },
      evidenceReferences: [
        ref("SIM-SRC-PERIOD-PACK", "Định nghĩa kỳ mô phỏng", "PERIOD"),
      ],
      state: { stage: "GOVERNANCE", simStatus: "ok" },
      journey: {
        from: ["HOME-00"],
        nextSuggested: ["MAIN-GOV-01"],
        note: "Period → GOV chốt số",
      },
      screenData: {
        title: "Kỳ phân tích · mô phỏng",
        rows: [
          { field: "Kỳ hiện tại", value: "2026-Q2" },
          { field: "Dải so sánh", value: "2024-Q3 → 2026-Q2" },
          { field: "worldId", value: W.WORLD.worldId },
        ],
      },
    })
  );

  MockDataStore.register(
    "world/intake",
    scenario({
      id: "sim-world-intake",
      screenId: "MAIN-DATA-02",
      scenarioId: "SCN-INTAKE",
      scenarioKey: "INTAKE",
      graphNode: "EVIDENCE",
      decisionContext: {
        objective: "Nạp hồ sơ BCTC — intake hỗ trợ, không phải bằng chứng đã xác minh",
      },
      domainContext: { domain: "INTAKE" },
      evidenceReferences: [
        ref("SIM-SRC-BCTC-FILE", "File BCTC (mẫu — chỉ tham khảo)", "INTAKE"),
        ref("SIM-SRC-CF-FORECAST", "Chuỗi thu/chi dự kiến cùng kỳ", "CASH"),
      ],
      state: { stage: "INTAKE", simStatus: "watch" },
      journey: {
        from: ["HOME-00", "MAIN-CF-02"],
        nextSuggested: ["MAIN-CFO-04", "OBSERVE-00"],
        productPath: [
          "HOME-00",
          "MAIN-CF-01",
          "MAIN-CF-02",
          "MAIN-DATA-02",
          "MAIN-CFO-04",
          "OBSERVE-00",
        ],
        note: "Intake = hồ sơ tham khảo — chưa phải bằng chứng đã xác minh",
      },
      screenData: {
        title: "Gói BCTC / hồ sơ nạp · mô phỏng",
        note: "Hồ sơ tham khảo — chưa xác minh để phê duyệt",
        evidenceExperience: {
          sourceRelationship: "File BCTC mẫu liên hệ với phân tích tiền mặt và công nợ cùng kỳ",
          context: "Kỳ 2026-Q2 · Demo ABC · hỗ trợ định hướng phân tích",
          usageInDecision:
            "Giúp hiểu nguồn số liệu khi thử phương án — chưa đủ để đổi đánh giá chính thức",
        },
        files: [
          { name: "BCTC_Q2_2026_mau.pdf", kind: "BCTC", simStatus: "ok" },
          { name: "Thuyet_minh_mau.xlsx", kind: "TM", simStatus: "watch" },
        ],
      },
    })
  );

  MockDataStore.register(
    "world/apar-open",
    scenario({
      id: "sim-world-apar-open",
      screenId: "MAIN-DATA-04",
      scenarioId: "SCN-WC-STRESS",
      scenarioKey: "STRESS",
      graphNode: "DOMAIN",
      decisionContext: {
        objective: "Công nợ mở — hỗ trợ phân tích AR (không thay APAR-01)",
      },
      domainContext: { domain: "AR" },
      evidenceReferences: [
        ref("SIM-SRC-AR-OPEN", "Snapshot công nợ mở mô phỏng", "AR"),
      ],
      state: { stage: "EXPLORE", simStatus: "watch" },
      journey: {
        from: ["MAIN-APAR-01"],
        nextSuggested: ["MAIN-APAR-01"],
        note: "Supporting under APAR domain",
      },
      screenData: {
        title: "Công nợ mở · hỗ trợ (mô phỏng)",
        rows: [
          { invoice: "INV-DEMO-01", amount: "2,1 tỷ", simStatus: "alert" },
          { invoice: "INV-DEMO-02", amount: "0,9 tỷ", simStatus: "watch" },
        ],
      },
    })
  );

  /* Audit reference scenarios */
  MockDataStore.register(
    "world/audit-ghub",
    scenario({
      id: "sim-world-audit-ghub",
      screenId: "MAIN-DATA-01",
      scenarioId: "SCN-AUDIT-REF",
      scenarioKey: "AUDIT_REF",
      graphNode: "AUDIT",
      decisionContext: {
        objective: "Tham chiếu kỹ thuật hub tín hiệu — không phải Evidence path",
      },
      domainContext: { domain: "AUDIT" },
      evidenceReferences: [
        ref("SIM-SRC-AUDIT-HUB", "Ma trận gói mô phỏng", "AUDIT"),
      ],
      state: { stage: "AUDIT_REF", simStatus: "ok" },
      journey: {
        from: [],
        nextSuggested: [],
        note: "Audit only — không đề xuất như bước Decision",
      },
      screenData: {
        title: "Hub tín hiệu · Audit — How did we arrive here?",
        note: "Trace kỹ thuật — không phải Evidence / Decision / phê duyệt",
        auditExperience: {
          question: "Chúng ta đi tới đây như thế nào?",
          references: "Các gói tín hiệu chính sách / BCTC / vận hành (mẫu)",
          history: "Bộ số liệu mẫu dùng để kiểm tra giao diện — không phải lịch sử phê duyệt",
          relationships: "Liên hệ công thức / ánh xạ nguồn — chỉ kỹ thuật",
          trace: "Dấu vết mẫu: nguồn → gói tín hiệu → màn đang xem — không đổi đánh giá chính thức",
        },
        packs: [
          { code: "G0", label: "CS (mẫu)", simStatus: "ok" },
          { code: "G4", label: "BCTC (mẫu)", simStatus: "ok" },
          { code: "G5", label: "Ops (mẫu)", simStatus: "watch" },
        ],
      },
    })
  );

  MockDataStore.register(
    "world/audit-form",
    scenario({
      id: "sim-world-audit-form",
      screenId: "MAIN-FORM-01",
      scenarioId: "SCN-AUDIT-REF",
      scenarioKey: "AUDIT_REF",
      graphNode: "AUDIT",
      decisionContext: {
        objective: "Thư viện công thức — tham chiếu kỹ thuật",
      },
      domainContext: { domain: "AUDIT" },
      evidenceReferences: [
        ref("SIM-SRC-FORMULA", "Danh mục CT mô phỏng", "AUDIT"),
      ],
      state: { stage: "AUDIT_REF", simStatus: "ok" },
      journey: { from: [], nextSuggested: [], note: "Audit only" },
      screenData: {
        title: "Thư viện CT · Audit reference",
        formulas: [
          { id: "#30", name: "ROE (mẫu)", simStatus: "ok" },
          { id: "#62", name: "NPV (mẫu)", simStatus: "ok" },
        ],
      },
    })
  );

  MockDataStore.register(
    "domains",
    {
      id: "sim-domains-index",
      mode: "SIMULATION",
      source: "MOCK_DATA",
      status: "DEMO_ONLY",
      asOf: "2026-07-25",
      worldId: W.WORLD.worldId,
      payload: {
        decisionContext: {
          objective: "Chỉ mục domain mô phỏng",
          graphNode: "DOMAIN",
          notADecision: true,
        },
        domainContext: {
          domain: "CASH",
          period: W.WORLD.period,
          scenario: "BASE",
          entityLabel: W.WORLD.entityLabel,
        },
        evidenceReferences: [],
        state: { stage: "EXPLORE", simStatus: "ok", completeness: "sample" },
        journey: { from: [], nextSuggested: [], note: "" },
        screenData: {
          items: [
            { key: "world/cf-01", screenId: "MAIN-CF-01" },
            { key: "world/cf-02", screenId: "MAIN-CF-02" },
            { key: "world/apar-01", screenId: "MAIN-APAR-01" },
            { key: "world/apar-02", screenId: "MAIN-APAR-02" },
            { key: "world/cfo-02", screenId: "MAIN-CFO-02" },
            { key: "world/cfo-04", screenId: "MAIN-CFO-04" },
            { key: "world/cfo-05", screenId: "MAIN-CFO-05" },
            { key: "world/facility", screenId: "SET-CFO-03" },
            { key: "world/gov", screenId: "MAIN-GOV-01" },
            { key: "world/period", screenId: "SET-SYS-05" },
          ],
        },
      },
    }
  );

  global.MockDataStore = MockDataStore;
})(typeof window !== "undefined" ? window : globalThis);
