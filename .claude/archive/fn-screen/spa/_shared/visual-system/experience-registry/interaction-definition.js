/**
 * Interaction Definition — Intention → Action → State → Impact → Explanation
 */
(function (global) {
  "use strict";

  /** Default interaction contracts for product screens (meaning required) */
  var DEFS = {
    "HOME-00": {
      intention: "Chọn hướng phân tích trước khi đào sâu",
      action: "Chọn thẻ hành trình / nút việc nên làm tiếp",
      stateChange: "Điều hướng sang miền quyết định",
      businessImpact: "Người dùng bắt đầu đúng vấn đề cần chú ý",
      explanation: "HOME định hướng — không phê duyệt",
      meaningful: true,
    },
    "OBSERVE-00": {
      intention: "Xem căn cứ hỗ trợ quyết định",
      action: "Đọc trạng thái · tin cậy · căn cứ",
      stateChange: "Không đổi giả định mô phỏng tại màn này",
      businessImpact: "Hiểu mức tin cậy trước khi quyết",
      explanation: "Hồ sơ hỗ trợ — chưa phê duyệt",
      meaningful: true,
    },
    "MAIN-CF-01": {
      intention: "Thử tiền vào chậm / chi tăng",
      action: "Kéo giả định inflow / expense",
      stateChange: "ScenarioState · cash-position",
      businessImpact: "Tiền khả dụng & tuần phủ mô phỏng đổi",
      explanation: "Giải thích nghiệp vụ trong vùng tác động",
      meaningful: true,
      engineKind: "cash-position",
    },
    "MAIN-CF-02": {
      intention: "So sánh kịch bản thanh khoản",
      action: "Đổi tab kịch bản",
      stateChange: "ScenarioState · cash",
      businessImpact: "Đáy tuần / nguy cơ sát ngưỡng đổi",
      explanation: "Banner + impact theo kịch bản",
      meaningful: true,
      engineKind: "cash",
    },
    "MAIN-APAR-01": {
      intention: "Thử khách trả chậm thêm",
      action: "Kéo ngày chậm",
      stateChange: "ScenarioState · ar",
      businessImpact: "Tỷ lệ quá hạn mô phỏng tăng",
      explanation: "Ưu tiên thu trong giải thích",
      meaningful: true,
      engineKind: "ar",
    },
    "MAIN-APAR-02": {
      intention: "Thử kéo lịch trả sớm",
      action: "Kéo ngày kéo lịch",
      stateChange: "ScenarioState · ap",
      businessImpact: "Áp lực đến hạn 7 ngày tăng",
      explanation: "Không phải lệnh thanh toán",
      meaningful: true,
      engineKind: "ap",
    },
    "MAIN-CFO-02": {
      intention: "Thử tăng sử dụng hạn mức",
      action: "Kéo mức util",
      stateChange: "ScenarioState · credit",
      businessImpact: "Dư địa & khả năng trả nợ đổi",
      explanation: "Không phải hạn mức đã duyệt",
      meaningful: true,
      engineKind: "credit",
    },
    "MAIN-CFO-04": {
      intention: "Thử giả định theo góc nhìn",
      action: "Đổi tab + kéo slider",
      stateChange: "ScenarioState · wc|apv|lease|leverage",
      businessImpact: "Chỉ số mô phỏng & ưu tiên đổi",
      explanation: "Cùng ngữ cảnh thử — khác câu hỏi",
      meaningful: true,
      engineKind: "wc",
    },
    "MAIN-CFO-05": {
      intention: "Thử nhu cầu vốn tăng",
      action: "Kéo funding need",
      stateChange: "ScenarioState · funding",
      businessImpact: "Dư địa huy động mô phỏng giảm",
      explanation: "Room ≠ hạn mức đã cấp",
      meaningful: true,
      engineKind: "funding",
    },
    "SET-CFO-03": {
      intention: "Thử mức dùng sổ hạn mức",
      action: "Kéo facility util",
      stateChange: "ScenarioState · facility",
      businessImpact: "Phần còn lại mô phỏng đổi",
      explanation: "Không đồng nghĩa đã cấp cho DN",
      meaningful: true,
      engineKind: "facility",
    },
    "MAIN-DATA-02": {
      intention: "Xem hồ sơ tham khảo đã nạp",
      action: "Xem danh sách / chuyển OBSERVE",
      stateChange: "Không tạo Primary",
      businessImpact: "Hiểu thông tin hỗ trợ đang dùng",
      explanation: "Intake ≠ xác minh",
      meaningful: true,
    },
    "MAIN-GOV-01": {
      intention: "Xem đang theo dõi gì trước chốt",
      action: "Chọn focus nguồn/checklist/preview",
      stateChange: "ScenarioState · governance",
      businessImpact: "Đổi trọng tâm xem — không chốt",
      explanation: "Chỉ xem trước",
      meaningful: true,
      engineKind: "governance",
    },
    "SET-SYS-05": {
      intention: "Đổi khung so sánh kỳ",
      action: "Chọn QoQ / YoY / trailing",
      stateChange: "ScenarioState · period",
      businessImpact: "Đổi góc thời gian — không đổi số chốt",
      explanation: "Khung xem xét",
      meaningful: true,
      engineKind: "period",
    },
  };

  function validate(ix) {
    var issues = [];
    if (!ix) return { ok: false, issues: ["missing"] };
    ["intention", "action", "stateChange", "businessImpact", "explanation"].forEach(function (k) {
      if (!ix[k] || String(ix[k]).length < 6) issues.push(k);
    });
    if (ix.meaningful !== true) issues.push("not-meaningful");
    return { ok: issues.length === 0, issues: issues };
  }

  global.InteractionDefinition = {
    DEFS: DEFS,
    get: function (id) {
      return DEFS[id] || null;
    },
    validate: validate,
  };
})(typeof window !== "undefined" ? window : globalThis);
