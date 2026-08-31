/**
 * Visual System Registry — every screen classified; product screens have stories
 * Future screens MUST register here before shipping.
 */
(function (global) {
  "use strict";

  /** @type {Record<string, object>} */
  var STORIES = {
    "HOME-00": {
      question: "Doanh nghiệp đang ở đâu và cần chú ý việc gì trước?",
      message: "Cần ưu tiên vốn lưu động trước khi xin hạn mức mới",
      signal: "Công nợ quá hạn đang nuốt tăng trưởng — cam kết vay sát ngưỡng",
      why: "Thu chậm làm căng tiền; vay thêm lúc này tăng rủi ro trả nợ.",
      explore: "Chọn hướng: công nợ · thanh khoản · thử phương án",
      rehearsal: false,
    },
    "OBSERVE-00": {
      question: "Quyết định đang dựa trên căn cứ nào?",
      message: "Đây là hồ sơ hỗ trợ — chưa phải phê duyệt",
      signal: "Xem trạng thái · mức tin cậy · căn cứ trình bày",
      why: "Mọi khuyến nghị hỗ trợ phải truy về thông tin đã gắn.",
      explore: "Đối chiếu miền phân tích hoặc nạp thêm tham khảo",
      rehearsal: false,
    },
    "MAIN-CF-01": {
      question: "Doanh nghiệp có đủ tiền để chi trả các cam kết trong kỳ tới không?",
      message:
        "Tiền khả dụng còn dư, nhưng gần đây đã có tuần chi lớn hơn thu và số một ngân hàng đang cũ.",
      signal: "Tổng thể ổn — độ tin cậy dự báo bị ảnh hưởng bởi dữ liệu đồng bộ trễ.",
      why:
        "Nếu thu chậm thêm hoặc chi tăng, tuần phủ và áp lực thanh khoản xấu đi trước khi số dư cuối kỳ lộ rõ trên sổ.",
      impact: "Ảnh hưởng tới mức tin vào dự báo các kỳ tới và quyết định xin thêm hạn mức.",
      explore: "Thử tiền vào chậm thêm, hoặc chi phí tăng — xem tuần phủ và áp lực đổi thế nào.",
      exploreQuestion: "Thử phương án: nếu thu chậm hoặc chi tăng?",
      nextSteps: [
        {
          intent: "Muốn biết khả năng chi trả các kỳ tới",
          label: "Xem dự báo dòng tiền 13 tuần",
          href: "#MAIN-CF-02",
        },
        {
          intent: "Muốn hiểu vì sao tiền về chậm",
          label: "Xem công nợ khách đang quá hạn",
          href: "#MAIN-APAR-01",
        },
      ],
      domainBridge: {
        observation: "Có tuần chi lớn hơn thu",
        causeHint: "Nguyên nhân thường gặp: khách thanh toán chậm hoặc lịch phải trả dồn",
        href: "#MAIN-APAR-01",
        linkLabel: "Đối chiếu công nợ khách",
      },
      rehearsal: true,
    },
    "MAIN-CF-02": {
      question: "Doanh nghiệp có đủ dòng tiền để đáp ứng nghĩa vụ trong 13 tuần tới không?",
      message:
        "Dòng tiền dự kiến vẫn an toàn trên mức cảnh báo, nhưng đáy tuần thấp hơn nếu thu chậm hoặc trả dồn.",
      signal: "Kịch bản Cơ sở: đáy khoảng 144,9 tỷ — chưa chạm mức an toàn.",
      why:
        "Thu khách chậm hoặc nhà cung cấp siết hạn thanh toán làm số dư thấp nhất xuất hiện sớm hơn và thấp hơn.",
      impact: "Ảnh hưởng tới việc có cần siết thu / giãn trả / chuẩn bị hạn mức trước khi đáy tuần tới.",
      explore: "Chọn kịch bản: Cơ sở · Thận trọng · Lạc quan · Áp lực phải trả.",
      exploreQuestion: "Thử phương án: chọn kịch bản dòng tiền?",
      nextSteps: [
        {
          intent: "Muốn hiểu nguyên nhân từ phía thu",
          label: "Xem ai đang làm chậm vốn lưu động",
          href: "#MAIN-APAR-01",
        },
        {
          intent: "Muốn xem lịch phải trả có dồn chi không",
          label: "Xem lịch phải trả các tuần gần",
          href: "#MAIN-APAR-02",
        },
        {
          intent: "Muốn quay lại vị thế tiền hiện tại",
          label: "Xem tiền khả dụng và tuần vừa qua",
          href: "#MAIN-CF-01",
        },
      ],
      domainBridge: {
        observation: "Đáy tuần nhạy với thu chậm / trả dồn",
        causeHint: "Để truy nguyên nhân nghiệp vụ",
        href: "#MAIN-APAR-01",
        linkLabel: "Đối chiếu công nợ khách và lịch phải trả",
      },
      rehearsal: true,
    },
    "MAIN-APAR-01": {
      question: "Siết thu khách nào trước để nới vốn lưu động?",
      message: "Công nợ chậm trả đang là điểm nóng — khoảng 45% phải thu quá hạn, tập trung ở nhóm khách lớn.",
      signal: "Top 5 khách chiếm khoảng 63% dư nợ (số mẫu).",
      why: "Khách trả chậm kéo dài chu kỳ tiền về, làm căng thanh khoản dù doanh thu sổ sách vẫn tăng.",
      impact: "Ảnh hưởng trực tiếp tới dự báo dòng tiền và nhu cầu hạn mức.",
      explore: "Thử: khách trả chậm thêm bao nhiêu ngày — tỷ lệ quá hạn mô phỏng đổi thế nào.",
      exploreQuestion: "Bạn muốn thử điều gì?",
      nextSteps: [
        {
          intent: "Muốn xem ảnh hưởng lên dòng tiền",
          label: "Xem dự báo khả năng chi trả các kỳ tới",
          href: "#MAIN-CF-02",
        },
        {
          intent: "Muốn đối chiếu lịch phải trả",
          label: "Xem lịch phải trả có dồn cùng lúc không",
          href: "#MAIN-APAR-02",
        },
      ],
      domainBridge: {
        observation: "Phải thu quá hạn cao",
        causeHint: "Ảnh hưởng: tiền về chậm → đáy tuần dự báo thấp hơn",
        href: "#MAIN-CF-02",
        linkLabel: "Xem ảnh hưởng trên dự báo dòng tiền",
      },
      rehearsal: true,
    },
    "MAIN-APAR-02": {
      question: "Lịch phải trả có làm dồn áp lực tiền trong các tuần gần không?",
      message: "Phải trả đến hạn gần cần khớp với khả năng tiền — kéo lịch trả sớm sẽ dồn chi tuần gần.",
      signal: "Đến hạn 7 ngày và DPO là tín hiệu lịch thanh toán.",
      why: "Trả sớm hoặc bị siết hạn làm tăng chi tuần, có thể tạo gap dù tổng dư nợ không đổi nhiều.",
      impact: "Ảnh hưởng tới dự báo dòng tiền và khoảng đệm thanh khoản.",
      explore: "Thử: kéo lịch trả sớm hơn — khoản đến hạn 7 ngày mô phỏng đổi thế nào.",
      exploreQuestion: "Bạn muốn thử điều gì?",
      nextSteps: [
        {
          intent: "Muốn xem ảnh hưởng lên dòng tiền",
          label: "Xem dự báo các kỳ tiếp theo",
          href: "#MAIN-CF-02",
        },
        {
          intent: "Muốn đối chiếu phía thu",
          label: "Xem công nợ khách quá hạn",
          href: "#MAIN-APAR-01",
        },
      ],
      domainBridge: {
        observation: "Lịch phải trả dồn",
        causeHint: "Ảnh hưởng: chi tuần tăng → cần đối chiếu dự báo tiền",
        href: "#MAIN-CF-02",
        linkLabel: "Xem dự báo dòng tiền",
      },
      rehearsal: true,
    },
    "MAIN-CFO-02": {
      question: "Cam kết vay có sát ngưỡng trước khi xin hạn mức?",
      message: "Khả năng trả nợ và dư địa hạn mức cần xem trước",
      signal: "Mức sử dụng · khả năng trả nợ (mẫu)",
      why: "Dùng hạn mức cao hơn làm thắt dư địa và chỉ số trả nợ.",
      explore: "Thử: tăng mức sử dụng hạn mức",
      rehearsal: true,
    },
    "MAIN-CFO-04": {
      question: "Nếu đổi giả định, ảnh hưởng thế nào?",
      message: "Không gian thử phương án — chưa phải quyết định",
      signal: "Đổi kỳ thu/trả · nợ/vốn · stress lợi nhuận",
      why: "Mỗi góc nhìn trả lời một câu hỏi khác trên cùng ngữ cảnh thử.",
      explore: "Chọn góc nhìn rồi kéo giả định",
      rehearsal: true,
    },
    "MAIN-CFO-05": {
      question: "Còn dư địa huy động khi nhu cầu vốn đổi?",
      message: "Room tín dụng phía ngân hàng ≠ hạn mức DN đã được cấp",
      signal: "Dư nợ · dư địa mô phỏng khi nhu cầu tăng",
      why: "Nhu cầu vốn thêm làm thu hẹp dư địa huy động mẫu.",
      explore: "Thử: nhu cầu vốn tăng thêm",
      rehearsal: true,
    },
    "SET-CFO-03": {
      question: "Sổ hạn mức ngân hàng còn dung lượng thế nào?",
      message: "Theo dõi hạn mức phía TCTD — không phải trần DN",
      signal: "Mức dùng sổ · phần còn lại mô phỏng",
      why: "Dùng nhiều hơn làm giảm phần còn lại trên sổ.",
      explore: "Thử: mức dùng sổ hạn mức",
      rehearsal: true,
    },
    "MAIN-DATA-02": {
      question: "Hồ sơ nào đang được dùng làm tham khảo?",
      message: "Nạp thông tin hỗ trợ — chưa thay hồ sơ xác minh",
      signal: "Danh sách hồ sơ đã gắn (mẫu)",
      why: "Thiếu tham khảo làm yếu căn cứ hỗ trợ quyết định.",
      explore: "Xem hồ sơ hỗ trợ quyết định sau khi nạp",
      rehearsal: false,
    },
    "MAIN-GOV-01": {
      question: "Đang theo dõi gì trước khi chốt kỳ?",
      message: "Xem trước nguồn · checklist · KPI — không chốt tại đây",
      signal: "Trọng tâm đang chọn trên vùng thử",
      why: "Chốt số ảnh hưởng chất lượng đầu vào phân tích.",
      explore: "Chọn: nguồn / checklist / KPI xem trước",
      rehearsal: true,
    },
    "SET-SYS-05": {
      question: "Đang xem xét theo khung kỳ nào?",
      message: "Kỳ phân tích quyết định góc nhìn thời gian",
      signal: "QoQ · YoY · chuỗi 4 kỳ",
      why: "Đổi khung so sánh đổi cách hiểu cùng một quyết định.",
      explore: "Chọn khung so sánh kỳ",
      rehearsal: true,
    },
  };

  /**
   * ALL screens — Visual coverage classification
   * PASS | NEEDS_REDESIGN | MERGE | REMOVE
   */
  var CLASSIFICATION = {
    "HOME-00": "PASS",
    "OBSERVE-00": "PASS",
    "MAIN-GOV-01": "PASS",
    "UI-PERIOD-BAR": "MERGE",
    "UI-EXPLAIN": "MERGE",
    "MAIN-CFO-01": "MERGE",
    "MAIN-CFO-02": "PASS",
    "MAIN-CFO-03": "REMOVE",
    "MAIN-CFO-04": "PASS",
    "MAIN-CFO-05": "PASS",
    "MAIN-CFO-06": "REMOVE",
    "MAIN-CFO-07": "REMOVE",
    "SET-CFO-01": "REMOVE",
    "SET-CFO-02": "MERGE",
    "SET-CFO-03": "PASS",
    "MAIN-CFO-08": "MERGE",
    "MAIN-CFO-09": "REMOVE",
    "SET-CFO-04": "REMOVE",
    "MAIN-CF-01": "PASS",
    "MAIN-CF-02": "PASS",
    "MAIN-CF-03": "MERGE",
    "MAIN-CF-04": "REMOVE",
    "SET-CF-01": "MERGE",
    "SET-CF-02": "MERGE",
    "SET-CF-03": "REMOVE",
    "MAIN-APAR-01": "PASS",
    "MAIN-APAR-02": "PASS",
    "SET-APAR-01": "MERGE",
    "MAIN-DATA-01": "REMOVE",
    "MAIN-DATA-02": "PASS",
    "MAIN-DATA-03": "MERGE",
    "MAIN-DATA-04": "MERGE",
    "MAIN-DATA-05": "MERGE",
    "MAIN-DATA-06": "REMOVE",
    "SET-DATA-01": "REMOVE",
    "SET-DATA-02": "REMOVE",
    "SET-DATA-03": "REMOVE",
    "MAIN-FORM-01": "REMOVE",
    "MAIN-FORM-02": "REMOVE",
    "SET-FORM-01": "REMOVE",
    "SET-FORM-02": "REMOVE",
    "SET-SYS-01": "REMOVE",
    "SET-SYS-02": "REMOVE",
    "SET-SYS-03": "MERGE",
    "SET-SYS-04": "REMOVE",
    "SET-SYS-05": "PASS",
    "SET-SYS-07": "REMOVE",
    "MAIN-SIIF-00": "REMOVE",
  };

  function register(screenId, story) {
    if (!screenId || !story) throw new Error("VisualSystem.register requires screenId + story");
    ["question", "message", "why", "explore"].forEach(function (k) {
      if (!story[k]) throw new Error("VisualSystem.register missing " + k + " for " + screenId);
    });
    STORIES[screenId] = story;
    CLASSIFICATION[screenId] = CLASSIFICATION[screenId] || "PASS";
  }

  function isProduct(id) {
    return !!STORIES[id];
  }

  global.VisualSystemRegistry = {
    STORIES: STORIES,
    CLASSIFICATION: CLASSIFICATION,
    register: register,
    isProduct: isProduct,
    productIds: function () {
      return Object.keys(STORIES);
    },
    classify: function (id) {
      return CLASSIFICATION[id] || "NEEDS_REDESIGN";
    },
  };

  global.VisualSystem = global.VisualSystem || {};
  global.VisualSystem.registry = global.VisualSystemRegistry;
})(typeof window !== "undefined" ? window : globalThis);
