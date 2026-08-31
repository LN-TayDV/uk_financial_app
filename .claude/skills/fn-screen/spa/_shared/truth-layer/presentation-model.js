/**
 * Presentation Model — Domain → ngôn ngữ người ra quyết định (VI)
 *
 * SSOT dictionary: ../design-language/dictionary.json
 * Contract: ./TRUTH-CONTRACT.md
 *
 * Traceability (every decision block must answer):
 *   Q1 Căn cứ?     → evidenceBasis / evidenceStatus
 *   Q2 Chắc chắn?  → confidenceText + verification label
 *   Q3 Đổi gì?     → changeVsPrior / changeReason
 *
 * Internal codes never shown in business mode.
 */
(function (global) {
  "use strict";

  var BELIEF_BAND = {
    VL: "Rất thấp — chủ yếu suy luận bàn giấy",
    L: "Thấp — chưa có bằng chứng thực địa đủ mạnh",
    M: "Trung bình — đã có vài bằng chứng độc lập",
    H: "Cao — đã qua nhiều kiểm chứng",
    VH: "Rất cao — vẫn không đồng nghĩa chắc chắn tuyệt đối",
  };

  var DELTA = {
    None: "Không thay đổi so với đánh giá trước",
    Minor: "Thay đổi nhỏ so với đánh giá trước",
    Major: "Thay đổi lớn — cần xem lại khuyến nghị",
    Unknown: "Chưa đủ thông tin để so sánh",
    "None–Minor": "Hầu như không đổi (chủ yếu xác nhận)",
  };

  var EVIDENCE_STATUS = {
    demo: "Dữ liệu minh họa — chưa phải bằng chứng đã xác minh",
    draft: "Bản nháp — đang chờ xác minh",
    primary: "Đã có bằng chứng gốc",
    verified: "Đã kiểm tra",
    public: "Nguồn công khai — chỉ tham chiếu",
  };

  var MISSION_STATUS = {
    WAITING_FOR_PRIMARY_EVIDENCE: "Đang chờ bằng chứng gốc từ hồ sơ thực tế",
    OPEN: "Đang điều tra",
    CLOSED: "Đã kết thúc",
  };

  function PresentationModel() {}

  PresentationModel.isAuditMode = function () {
    try {
      if (/[?&]audit=1/.test(location.search)) return true;
      if (localStorage.getItem("di_audit") === "1") return true;
    } catch (e) {}
    return false;
  };

  PresentationModel.beliefBandVi = function (band) {
    return BELIEF_BAND[band] || "Đang xác minh";
  };

  PresentationModel.deltaVi = function (delta) {
    if (delta == null || delta === "") return DELTA.Unknown;
    return DELTA[delta] || String(delta);
  };

  PresentationModel.evidenceStatusVi = function (s) {
    return EVIDENCE_STATUS[s] || "Chưa rõ mức xác minh";
  };

  PresentationModel.missionStatusVi = function (s) {
    return MISSION_STATUS[s] || "Đang xử lý";
  };

  /** Major Gain formula parts present? (for audit / test harness) */
  PresentationModel.majorGainParts = function (store) {
    var e = (store && store.getEvidence && store.getEvidence()) || {};
    var facts = e.facts || {};
    return {
      restriction: !!(facts.restriction && facts.restriction.active !== false),
      moneyReleased: !!facts.moneyReleased,
      primaryDocument: !!(e.primaryDocument || e.verificationStatus === "primary"),
      authorityException: !!facts.authorityException,
    };
  };

  PresentationModel.isMajorGainCandidate = function (store) {
    var p = PresentationModel.majorGainParts(store);
    return p.restriction && p.moneyReleased && p.primaryDocument && p.authorityException;
  };

  /** Map TruthStore snapshot → executive view model (no internal jargon) */
  PresentationModel.toExecutiveView = function (store) {
    if (!store) return null;
    var d = store.getDecision() || {};
    var e = store.getEvidence() || {};
    var m = store.getMission() || {};
    var rules = store.getRules() || {};
    var rule = rules[d.beliefId || "FT-VN-01"] || {};
    var facts = e.facts || {};
    var isDemo = !!(store.isDemo && store.isDemo());

    var hasPrimary = !!(e.primaryDocument || e.verificationStatus === "primary");
    var restricted = !!(facts.restriction && facts.restriction.active !== false);
    var released = !!facts.moneyReleased;
    var exception = !!facts.authorityException;

    /* Decision state from TruthStore fields — do not invent Delta */
    var entityStatus = "Cần theo dõi";
    var recommendation =
      "Thu thập thêm bằng chứng gốc trước khi kết luận hoặc phê duyệt giải ngân.";

    if (d.decisionDelta === "Major") {
      entityStatus = "Cần xem xét lại";
      recommendation =
        "Có thay đổi lớn so với đánh giá trước — đưa ra ủy ban / cấp phê duyệt.";
    } else if (d.drawdownEligible === false || (restricted && !released)) {
      entityStatus = "Bị hạn chế / chưa đủ điều kiện giải ngân";
      recommendation =
        "Hạn mức đang bị hạn chế và chưa có giải ngân/ngoại lệ hợp lệ — không phê duyệt giải ngân mới trên cơ sở này.";
    } else if (hasPrimary && d.decisionDelta === "None" && d.drawdownEligible === true && !restricted) {
      entityStatus = "Hoạt động bình thường (theo hồ sơ)";
      recommendation =
        "Không có thay đổi lớn so với đánh giá trước — tiếp tục theo dõi theo quy trình thường.";
    } else if (hasPrimary && d.beliefBand === "H") {
      entityStatus = "Ổn định hơn";
      recommendation =
        "Có thể dùng đánh giá hiện tại làm tham chiếu, vẫn theo dõi sau giải ngân.";
    }

    /* False-confidence lock: demo mode never speaks as verified conclusion */
    if (isDemo) {
      if (entityStatus.indexOf("bình thường") !== -1 || entityStatus.indexOf("Ổn định") !== -1) {
        entityStatus = "Cần theo dõi";
      }
      recommendation =
        "Dữ liệu đang ở chế độ minh họa — không dùng để phê duyệt. Thu thập bằng chứng gốc trước.";
    }

    var risks = [];
    if (!hasPrimary) {
      risks.push(
        "Chưa có bằng chứng gốc cho quyết định tín dụng/giải ngân liên quan hạn mức bị hạn chế"
      );
    }
    if (d.facilityStatus === "demo_unknown") {
      risks.push("Trạng thái hạn mức trên hệ thống chưa được xác nhận từ hồ sơ thật");
    }
    if (restricted && !released) {
      risks.push("Có hạn chế đang hiệu lực nhưng chưa có bằng chứng giải ngân/ngoại lệ");
    }
    if (e.publicContextRefs && e.publicContextRefs.length && !hasPrimary) {
      risks.push(
        "Chỉ đang dựa vào ngữ cảnh chính sách công khai — chưa đủ thay cho hồ sơ cụ thể"
      );
    }

    var evidenceBasis;
    if (e.primaryDocument && e.primaryDocument.type) {
      evidenceBasis =
        e.primaryDocument.type +
        (e.primaryDocument.id ? " · " + e.primaryDocument.id : "");
    } else if (e.publicContextRefs && e.publicContextRefs.length) {
      evidenceBasis = "Nguồn công khai (tham chiếu) — không phải bằng chứng gốc";
    } else {
      evidenceBasis = "Chưa có căn cứ hồ sơ";
    }

    var verificationLabel = isDemo
      ? "Minh họa / dữ liệu mô phỏng"
      : PresentationModel.evidenceStatusVi(e.verificationStatus);

    return {
      entityName: d.entityLabel || "Doanh nghiệp",
      entityStatus: entityStatus,
      confidenceLabel: "Mức độ tin cậy",
      confidenceText: PresentationModel.beliefBandVi(d.beliefBand),
      risks: risks.length ? risks : ["Chưa xác định rủi ro nổi bật từ bằng chứng hiện có"],
      recommendation: recommendation,
      changeVsPriorLabel: "So với đánh giá trước",
      changeVsPrior: PresentationModel.deltaVi(d.decisionDelta),
      changeReason:
        d.decisionDelta === "None" || !d.decisionDelta
          ? "Chưa phát hiện bằng chứng mới làm thay đổi kết luận"
          : "Có bằng chứng mới — xem mục Bằng chứng",
      /* Q1–Q3 traceability */
      evidenceBasisLabel: "Căn cứ xác nhận",
      evidenceBasis: evidenceBasis,
      evidenceTitle: "Bằng chứng sử dụng",
      evidenceStatus: verificationLabel,
      evidenceSource:
        e.primaryDocument && e.primaryDocument.type
          ? e.primaryDocument.type
          : e.publicContextRefs && e.publicContextRefs.length
            ? "Nguồn công khai (tham chiếu)"
            : "Chưa có",
      evidenceDate:
        (e.primaryDocument && e.primaryDocument.asOf) ||
        (store.getBanner && store.getBanner().asOf) ||
        "—",
      evidenceProvider: hasPrimary
        ? "Hồ sơ nội bộ / người cung cấp"
        : "Chưa có người cung cấp hồ sơ gốc",
      facilityLabel: "Hạn mức / khoản tín dụng",
      facilityText: d.facilityId
        ? d.facilityId +
          (d.facilityStatus === "demo_unknown" ? " — trạng thái chưa xác nhận" : "")
        : "Chưa gắn hạn mức",
      drawdownLabel: "Khả năng giải ngân (theo đánh giá hiện tại)",
      drawdownText:
        d.drawdownEligible == null
          ? "Chưa kết luận — thiếu bằng chứng"
          : d.drawdownEligible
            ? "Có thể giải ngân (theo bằng chứng hiện có)"
            : "Không nên giải ngân cho đến khi gỡ hạn chế / có ngoại lệ hợp lệ",
      nextActions: isDemo
        ? [
            "Không dùng dữ liệu minh họa để phê duyệt thực tế",
            "Thu thập tờ trình / biên bản / công văn Primary cho M-003",
            "Xác nhận trạng thái hạn mức trên hệ thống ngân hàng",
          ]
        : [
            "Đối chiếu Primary với công thức Major Decision Gain",
            "Xác nhận trạng thái hạn mức trên hệ thống ngân hàng",
            "Ghi nhận Delta / Belief chỉ khi có mâu thuẫn đã chứng minh",
          ],
      processingLabel: "Trạng thái xử lý",
      processingText: PresentationModel.missionStatusVi(m.status),
      modeLabel: isDemo ? "Minh họa" : "Đã gắn bằng chứng gốc",
      _audit: {
        beliefId: d.beliefId,
        beliefBand: d.beliefBand,
        delta: d.decisionDelta,
        missionId: m.id,
        ruleStatement: rule.statement,
        verificationStatus: e.verificationStatus,
        majorGainParts: PresentationModel.majorGainParts(store),
        majorGainCandidate: PresentationModel.isMajorGainCandidate(store),
        restricted: restricted,
        released: released,
        exception: exception,
      },
    };
  };

  global.PresentationModel = PresentationModel;
})(typeof window !== "undefined" ? window : globalThis);
