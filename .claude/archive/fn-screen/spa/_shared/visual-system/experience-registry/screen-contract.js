/**
 * Screen Contract registry — full Product Experience contracts
 * Register before shipping any product screen.
 */
(function (global) {
  "use strict";

  var contracts = {};

  function buildFromParts(id, meta) {
    var vs =
      (global.VisualSystemRegistry && VisualSystemRegistry.STORIES[id]) ||
      (global.VisualConstitution && VisualConstitution.STORIES[id]) ||
      null;
    var story =
      global.StoryDefinition && StoryDefinition.fromVisualStory
        ? StoryDefinition.fromVisualStory(id, vs || meta.storySource)
        : meta.story;
    var ix =
      (global.InteractionDefinition && InteractionDefinition.get(id)) || meta.interaction;

    return {
      screen: id,
      domain: meta.domain,
      userQuestion: (vs && vs.question) || meta.userQuestion,
      purpose: meta.purpose,
      story: story,
      visualPattern: meta.visualPattern || {
        L1: "hero-section",
        L2: "insight-panel",
        L3: "evidence-panel",
        L4: "simulation-panel",
        Audit: "audit-panel",
      },
      interaction: ix,
      nextAction: meta.nextAction,
      testCase: meta.testCase,
      status: meta.status || "READY",
      boundaries: meta.boundaries || {
        simulationOnly: true,
        noFakeAuthority: true,
        evidenceReferenceOnly: true,
      },
    };
  }

  var METAS = {
    "HOME-00": {
      domain: "ENTRY",
      purpose: "Người dùng muốn biết DN đang ở đâu và việc nào cần chú ý trước",
      nextAction: [
        { href: "#MAIN-APAR-01", label: "Xem nhóm khách đang làm chậm tiền về" },
        { href: "#MAIN-CF-01", label: "Kiểm tra tiền & thanh khoản" },
      ],
      testCase: "5s biết ưu tiên; 30s đọc position; 2min chọn hướng hành trình",
      visualPattern: {
        L1: "dd-header",
        L2: "dd-position",
        L3: "dd-actions",
        L4: "evidence-details",
      },
      status: "READY",
    },
    "OBSERVE-00": {
      domain: "DECISION",
      purpose: "Người dùng muốn xem căn cứ hỗ trợ trước khi quyết",
      nextAction: [{ href: "#HOME-00", label: "Tình hình DN" }, { href: "#MAIN-DATA-02", label: "Nạp tham khảo" }],
      testCase: "Hiểu đây là hỗ trợ — chưa phê duyệt",
      status: "READY",
    },
    "MAIN-CF-01": {
      domain: "CASH",
      purpose: "Người dùng muốn biết khả năng cân đối tiền trong các kỳ tới",
      nextAction: [
        { href: "#MAIN-CF-02", label: "Xem dự báo khả năng chi trả" },
        { href: "#MAIN-APAR-01", label: "Xem công nợ khách quá hạn" },
      ],
      testCase: "Câu hỏi rõ → insight trước số → thử giả định → next step Cash↔APAR",
      status: "READY",
    },
    "MAIN-CF-02": {
      domain: "CASH",
      purpose: "Người dùng muốn biết DN duy trì được khả năng chi trả các kỳ tới không",
      nextAction: [
        { href: "#MAIN-APAR-01", label: "Tìm nguyên nhân từ công nợ khách" },
        { href: "#MAIN-APAR-02", label: "Đối chiếu lịch phải trả" },
      ],
      testCase: "Câu hỏi chi trả → insight đáy tuần → thử kịch bản → next APAR",
      status: "READY",
    },
    "MAIN-APAR-01": {
      domain: "AR",
      purpose: "Người dùng muốn biết siết thu khách nào trước để nới vốn lưu động",
      nextAction: [
        { href: "#MAIN-CF-02", label: "Xem ảnh hưởng lên dự báo dòng tiền" },
        { href: "#MAIN-APAR-02", label: "Đối chiếu lịch phải trả" },
      ],
      testCase: "Position quá hạn → chart+table → thử delay → next Cash forecast",
      visualPattern: {
        L1: "dd-header",
        L2: "dd-position",
        L3: "trend-chart-table",
        L4: "dd-sim",
        L5: "dd-actions",
        Evidence: "aging-disclosure",
      },
      status: "READY",
    },
    "MAIN-APAR-02": {
      domain: "AP",
      purpose: "Người dùng muốn biết lịch phải trả có dồn áp lực tiền tuần gần không",
      nextAction: [
        { href: "#MAIN-CF-02", label: "Xem ảnh hưởng trên dự báo dòng tiền" },
        { href: "#MAIN-APAR-01", label: "Đối chiếu công nợ khách" },
      ],
      testCase: "Insight lịch trả → thử kéo sớm → next Cash",
      status: "READY",
    },
    "MAIN-CFO-02": {
      domain: "CREDIT",
      purpose: "Người dùng muốn biết cam kết vay có sát ngưỡng trước khi xin hạn mức",
      nextAction: [{ href: "#SET-CFO-03", label: "Sổ hạn mức" }, { href: "#MAIN-CFO-04", label: "Thử" }],
      testCase: "Util slider → room/DSCR đổi",
      status: "READY",
    },
    "MAIN-CFO-04": {
      domain: "REHEARSAL",
      purpose: "Người dùng muốn thử giả định trước khi quyết",
      nextAction: [{ href: "#MAIN-CF-02", label: "Dự báo" }, { href: "#OBSERVE-00", label: "Hồ sơ hỗ trợ" }],
      testCase: "Tab+slider → metrics + giải thích nghiệp vụ",
      status: "READY",
    },
    "MAIN-CFO-05": {
      domain: "CREDIT",
      purpose: "Người dùng muốn biết còn dư địa huy động khi nhu cầu vốn đổi",
      nextAction: [{ href: "#MAIN-CFO-02", label: "Cam kết vay" }, { href: "#SET-CFO-03", label: "Sổ hạn mức" }],
      testCase: "Funding slider → room đổi",
      status: "READY",
    },
    "SET-CFO-03": {
      domain: "FACILITY",
      purpose: "Người dùng muốn biết sổ hạn mức NH còn dung lượng thế nào",
      nextAction: [{ href: "#MAIN-CFO-05", label: "Huy động" }, { href: "#MAIN-CFO-02", label: "Cam kết" }],
      testCase: "Facility util → available đổi",
      status: "READY",
    },
    "MAIN-DATA-02": {
      domain: "EVIDENCE",
      purpose: "Người dùng muốn biết hồ sơ nào đang dùng làm tham khảo",
      nextAction: [{ href: "#OBSERVE-00", label: "Hồ sơ hỗ trợ" }, { href: "#HOME-00", label: "HOME" }],
      testCase: "Thấy ranh giới tham khảo ≠ xác minh",
      status: "READY",
    },
    "MAIN-GOV-01": {
      domain: "GOVERNANCE",
      purpose: "Người dùng muốn biết đang theo dõi gì trước khi chốt kỳ",
      nextAction: [{ href: "#SET-SYS-05", label: "Kỳ phân tích" }, { href: "#OBSERVE-00", label: "Hồ sơ" }],
      testCase: "Focus radio → explanation; không chốt",
      status: "READY",
    },
    "SET-SYS-05": {
      domain: "PERIOD",
      purpose: "Người dùng muốn biết đang xem xét theo khung kỳ nào",
      nextAction: [{ href: "#MAIN-GOV-01", label: "Quản trị kỳ" }, { href: "#HOME-00", label: "HOME" }],
      testCase: "Đổi span → nhãn khung đổi",
      status: "READY",
    },
  };

  function rebuild() {
    contracts = {};
    Object.keys(METAS).forEach(function (id) {
      contracts[id] = buildFromParts(id, METAS[id]);
    });
  }

  function register(contract) {
    var Rules = global.ExperienceValidationRule;
    if (Rules) {
      var shape = Rules.contractShape(contract);
      if (!shape.ok) throw new Error("Screen contract incomplete: " + shape.missing.join(","));
    }
    contracts[contract.screen] = contract;
    if (global.VisualSystemRegistry && contract.story && contract.story.mainStory) {
      var existing = VisualSystemRegistry.STORIES[contract.screen];
      if (!existing && VisualSystemRegistry.register) {
        VisualSystemRegistry.register(contract.screen, {
          question: contract.userQuestion,
          message: contract.story.mainStory,
          signal: (contract.story.signal) || contract.story.mainStory,
          why: contract.story.levels.L2,
          explore: contract.story.levels.L4,
          rehearsal: !!(contract.interaction && contract.interaction.engineKind),
        });
      }
    }
    return contract;
  }

  function get(id) {
    return contracts[id] || null;
  }

  function list() {
    return Object.keys(contracts);
  }

  rebuild();

  global.ScreenContract = {
    METAS: METAS,
    rebuild: rebuild,
    register: register,
    get: get,
    list: list,
    all: function () {
      return contracts;
    },
  };

  global.ExperienceRegistry = {
    register: register,
    get: get,
    list: list,
    contracts: contracts,
    rebuild: rebuild,
  };
})(typeof window !== "undefined" ? window : globalThis);
