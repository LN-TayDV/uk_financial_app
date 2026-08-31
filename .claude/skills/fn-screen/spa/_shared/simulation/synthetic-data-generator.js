/**
 * Synthetic Data Generator — UI robustness only
 * Seed-based · domain-aware · extends Simulation World (does not replace fixtures)
 * Never writes TruthStore · never invents authority / Decision conclusions
 *
 * URL: ?sim=1&seed=20260725&state=normal|low|high|empty|long
 * (empty handled by MockApiProvider before enrich)
 */
(function (global) {
  "use strict";

  var UI_STATES = ["normal", "low", "high", "long"];

  var SCREEN_DOMAIN = {
    "MAIN-CF-01": "CASH",
    "MAIN-CF-02": "CASH",
    "MAIN-APAR-01": "AR",
    "MAIN-APAR-02": "AP",
    "MAIN-DATA-04": "AR",
    "MAIN-CFO-02": "CREDIT",
    "MAIN-CFO-04": "REHEARSAL",
    "MAIN-CFO-05": "CREDIT",
    "SET-CFO-03": "FACILITY",
    "MAIN-GOV-01": "GOVERNANCE",
    "SET-SYS-05": "PERIOD",
    "MAIN-DATA-02": "INTAKE",
    "MAIN-DATA-01": "AUDIT",
    "MAIN-FORM-01": "AUDIT",
  };

  function mulberry32(a) {
    return function () {
      a |= 0;
      a = (a + 0x6d2b79f5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function parseSeed(search) {
    try {
      var m = String(search || "").match(/[?&]seed=(\d+)/);
      return m ? parseInt(m[1], 10) : null;
    } catch (e) {
      return null;
    }
  }

  function parseUiState(search, fallback) {
    try {
      var m = String(search || "").match(/[?&]state=([a-zA-Z]+)/);
      var s = (m && m[1]) || fallback || "normal";
      if (s === "ok") s = "normal";
      if (UI_STATES.indexOf(s) < 0 && s !== "empty" && s !== "error" && s !== "slow") {
        s = "normal";
      }
      return s;
    } catch (e) {
      return "normal";
    }
  }

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function pick(rng, arr) {
    return arr[Math.floor(rng() * arr.length) % arr.length];
  }

  function intBetween(rng, lo, hi) {
    return lo + Math.floor(rng() * (hi - lo + 1));
  }

  function moneyB(rng, lo, hi) {
    var v = lo + rng() * (hi - lo);
    return v.toFixed(1).replace(".", ",") + " tỷ";
  }

  function longText(rng, n) {
    var base =
      "Mô tả minh họa dài để kiểm tra giao diện không vỡ khi nội dung nhiều ký tự — ";
    var out = "";
    for (var i = 0; i < n; i++) out += base + pick(rng, ["A", "B", "C", "D"]) + " ";
    return out.trim();
  }

  function statusFor(uiState, rng) {
    if (uiState === "low") return pick(rng, ["watch", "alert", "alert"]);
    if (uiState === "high") return pick(rng, ["ok", "ok", "watch"]);
    if (uiState === "long") return pick(rng, ["ok", "watch", "alert"]);
    return pick(rng, ["ok", "watch", "alert"]);
  }

  function rowCount(uiState) {
    if (uiState === "low") return 1;
    if (uiState === "high") return 6;
    if (uiState === "long") return 18;
    return 3;
  }

  function ranges(uiState) {
    if (uiState === "low") return { lo: 0.1, hi: 2.5 };
    if (uiState === "high") return { lo: 80, hi: 420 };
    return { lo: 5, hi: 60 };
  }

  function genCash(rng, uiState, screenId) {
    var r = ranges(uiState);
    var n = rowCount(uiState);
    var rows = [];
    var banks = ["VCB", "TCB", "BIDV", "MB", "VPB", "ACB", "SHB", "TPB"];
    for (var i = 0; i < n; i++) {
      rows.push({
        account: banks[i % banks.length] + " · mẫu" + (uiState === "long" ? " " + longText(rng, 1).slice(0, 40) : ""),
        balance: moneyB(rng, r.lo, r.hi),
        simStatus: statusFor(uiState, rng),
      });
    }
    var sd = {
      title:
        screenId === "MAIN-CF-02"
          ? "Dự báo dòng tiền · số liệu mẫu"
          : "Thanh khoản · số liệu mẫu",
      cashAvailableNote: moneyB(rng, r.lo * 3, r.hi * 3) + " khả dụng (mẫu)",
      weeksCoverNote: "~" + intBetween(rng, uiState === "low" ? 1 : 4, uiState === "high" ? 40 : 16) + " tuần (mẫu)",
      rows: rows,
      synthetic: {
        cashBalance: moneyB(rng, r.lo, r.hi),
        cashFlowTrend: pick(rng, ["tăng", "giảm", "đi ngang"]),
        incomingAmount: moneyB(rng, r.lo, r.hi),
        outgoingAmount: moneyB(rng, r.lo, r.hi),
        forecastPeriod: pick(rng, ["4 tuần", "8 tuần", "13 tuần"]),
        riskIndicator: statusFor(uiState, rng),
      },
    };
    if (screenId === "MAIN-CF-02") {
      sd.assumptions = [
        { name: "Thu từ KH lớn", value: pick(rng, ["Đúng hạn", "Chậm 1 tuần", "Chậm 2 tuần"]) + " (mẫu)" },
        { name: "Chi cố định", value: pick(rng, ["Giữ nguyên", "Tăng 5%", "Giảm 3%"]) + " (mẫu)" },
      ];
      if (uiState === "long") {
        sd.assumptions.push({ name: "Ghi chú", value: longText(rng, 3) });
      }
      sd.rows = [];
      for (var w = 0; w < (uiState === "long" ? 13 : uiState === "low" ? 2 : 5); w++) {
        sd.rows.push({
          week: "W" + (w + 1),
          gap: pick(rng, ["Không", "Sát ngưỡng", "1 tuần âm (mẫu)"]),
          simStatus: statusFor(uiState, rng),
        });
      }
    }
    return sd;
  }

  function genAR(rng, uiState) {
    var r = ranges(uiState);
    var n = rowCount(uiState);
    var rows = [];
    for (var i = 0; i < n; i++) {
      rows.push({
        customer: "KH mẫu " + String.fromCharCode(65 + (i % 26)) + (uiState === "long" ? " — " + longText(rng, 1).slice(0, 48) : ""),
        aging: pick(rng, ["0–30", "31–60", "61–90", ">90"]),
        amount: moneyB(rng, r.lo, r.hi),
        simStatus: statusFor(uiState, rng),
      });
    }
    return {
      title: "Công nợ khách · số liệu mẫu",
      riskContext:
        uiState === "long"
          ? longText(rng, 2)
          : "Vốn lưu động: tỷ lệ quá hạn và tập trung khách — chỉ minh họa.",
      overdueShareNote: intBetween(rng, uiState === "low" ? 5 : 20, uiState === "high" ? 85 : 55) + "% quá hạn (mẫu)",
      topConcentrationNote: "Top 5 ~" + intBetween(rng, 30, 80) + "% (mẫu)",
      rows: rows,
      synthetic: {
        receivableAmount: moneyB(rng, r.lo * 2, r.hi * 4),
        agingBucket: pick(rng, ["0–30", "31–60", "61–90", ">90"]),
        customerGroup: pick(rng, ["SME", "Doanh nghiệp lớn", "Phân tán"]),
        collectionTrend: pick(rng, ["cải thiện", "xấu đi", "ổn định"]),
      },
    };
  }

  function genAP(rng, uiState) {
    var r = ranges(uiState);
    var n = rowCount(uiState);
    var rows = [];
    for (var i = 0; i < n; i++) {
      rows.push({
        vendor: "NCC mẫu " + (i + 1) + (uiState === "long" ? " " + longText(rng, 1).slice(0, 36) : ""),
        due: "W+" + intBetween(rng, 1, 8),
        amount: moneyB(rng, r.lo, r.hi),
        simStatus: statusFor(uiState, rng),
      });
    }
    return {
      title: "Phải trả & lịch · số liệu mẫu",
      rows: rows,
      synthetic: {
        payableAmount: moneyB(rng, r.lo, r.hi),
        schedulePressure: statusFor(uiState, rng),
      },
    };
  }

  function genCredit(rng, uiState, screenId) {
    var r = ranges(uiState);
    var n = rowCount(uiState);
    var rows = [];
    if (screenId === "MAIN-CFO-05") {
      for (var i = 0; i < n; i++) {
        rows.push({
          facility: "Hạn mức mẫu " + (i + 1),
          room: moneyB(rng, r.lo, r.hi) + " còn lại",
          simStatus: statusFor(uiState, rng),
        });
      }
      return {
        title: "Huy động & hạn mức · số liệu mẫu",
        rows: rows,
        synthetic: {
          facilityAmount: moneyB(rng, r.lo * 2, r.hi * 5),
          utilizationRate: intBetween(rng, uiState === "low" ? 5 : 40, uiState === "high" ? 98 : 75) + "%",
          scenarioImpact: pick(rng, ["ít ảnh hưởng", "cần theo dõi", "áp lực cao"]) + " (mẫu)",
        },
      };
    }
    for (var j = 0; j < Math.max(2, Math.min(n, 4)); j++) {
      rows.push({
        metric: pick(rng, ["Khả năng trả nợ", "Nợ / EBITDA", "Hệ số đòn bẩy"]) + " (mẫu)",
        value: pick(rng, ["Trong hạn", "Sát ngưỡng", "Cần theo dõi"]),
        simStatus: statusFor(uiState, rng),
      });
    }
    return {
      title: "Cam kết vay · số liệu mẫu",
      comparisonNote:
        uiState === "long"
          ? longText(rng, 2)
          : "So sánh phương án giữ nguyên vs siết vốn lưu động (chỉ minh họa).",
      rows: rows,
      synthetic: {
        facilityAmount: moneyB(rng, r.lo, r.hi),
        utilizationRate: intBetween(rng, 20, 95) + "%",
        scenarioImpact: pick(rng, ["ổn", "theo dõi", "căng"]) + " (mẫu)",
      },
    };
  }

  function genFacility(rng, uiState) {
    var r = ranges(uiState);
    var n = rowCount(uiState);
    var rows = [];
    for (var i = 0; i < n; i++) {
      rows.push({
        bank: "NH mẫu " + String.fromCharCode(65 + (i % 8)),
        product: pick(rng, ["WC", "Capex", "Thấu chi"]),
        limit: moneyB(rng, r.lo, r.hi),
        simStatus: statusFor(uiState, rng),
      });
    }
    return {
      title: "Sổ hạn mức · số liệu mẫu",
      rows: rows,
      synthetic: {
        facilityAmount: moneyB(rng, r.lo * 2, r.hi * 3),
        utilizationRate: intBetween(rng, 10, 90) + "%",
      },
    };
  }

  function genRehearsal(rng, uiState) {
    var r = ranges(uiState);
    var scenarios = [
      { name: "Cơ sở", cashDelta: "0", note: "Tham khảo — không phải kết quả chính thức" },
      {
        name: "Siết bán chịu",
        cashDelta: (uiState === "low" ? "+" : "+") + moneyB(rng, r.lo / 2, r.hi / 2).replace(" tỷ", ""),
        note: "Chỉ thử phương án",
      },
      {
        name: "Vay thêm",
        cashDelta: "+" + moneyB(rng, r.lo, r.hi).replace(" tỷ", ""),
        note: "Chỉ thử phương án — không phải phê duyệt",
      },
    ];
    if (uiState === "long") {
      for (var i = 0; i < 8; i++) {
        scenarios.push({
          name: "Phương án mẫu " + (i + 4),
          cashDelta: pick(rng, ["-2", "0", "+5", "+12"]),
          note: longText(rng, 1).slice(0, 80),
        });
      }
    }
    return {
      title: "Thử phương án · số liệu mẫu",
      rehearsalPurpose: "Nếu đổi giả định, ảnh hưởng thế nào? — không phải quyết định đã chốt.",
      assumptions: [
        { name: "Thu công nợ", value: pick(rng, ["Nhanh hơn", "Chậm hơn", "Giữ nguyên"]) + " (mẫu)" },
        { name: "Xin hạn mức mới", value: pick(rng, ["Tạm không", "Xem xét", "Ưu tiên thấp"]) + " (mẫu)" },
      ],
      impactPreview:
        uiState === "long"
          ? longText(rng, 2)
          : "Ảnh hưởng tiền/công nợ chỉ là xem trước trên số liệu mẫu.",
      scenarios: scenarios,
      synthetic: {
        scenarioImpact: pick(rng, ["nhẹ", "trung bình", "mạnh"]) + " (mẫu)",
      },
    };
  }

  function genGov(rng, uiState) {
    var steps = [
      { step: "Chọn kỳ", status: "2026-Q" + intBetween(rng, 1, 4), simStatus: "ok" },
      {
        step: "Rà soát nguồn",
        status: uiState === "low" ? "Thiếu nguồn (mẫu)" : "Một nguồn cần làm mới (mẫu)",
        simStatus: statusFor(uiState, rng),
      },
      { step: "Chốt nội bộ", status: "Sẵn sàng thao tác UI", simStatus: "ok" },
    ];
    if (uiState === "long") {
      for (var i = 0; i < 10; i++) {
        steps.push({
          step: "Bước kiểm tra " + (i + 4),
          status: longText(rng, 1).slice(0, 60),
          simStatus: statusFor(uiState, rng),
        });
      }
    }
    return {
      title: "Chốt số kỳ · số liệu mẫu",
      rows: steps,
    };
  }

  function genPeriod(rng, uiState) {
    return {
      title: "Kỳ phân tích · số liệu mẫu",
      rows: [
        { field: "Kỳ hiện hành", value: "2026-Q" + intBetween(rng, 1, 4) },
        {
          field: "Dải so sánh",
          value:
            uiState === "long"
              ? longText(rng, 1).slice(0, 70)
              : "202" + intBetween(rng, 3, 5) + "-Q" + intBetween(rng, 1, 4) + " → 2026-Q" + intBetween(rng, 1, 4),
        },
        {
          field: "Ghi chú",
          value:
            "Số liệu mẫu để thử giao diện · biến thể " +
            intBetween(rng, 100, 999),
        },
      ],
      synthetic: {
        periodIndex: intBetween(rng, 1, 99),
      },
    };
  }

  function genIntake(rng, uiState) {
    var n = rowCount(uiState);
    var files = [];
    for (var i = 0; i < n; i++) {
      files.push({
        name:
          (uiState === "long" ? longText(rng, 1).slice(0, 30).replace(/\s/g, "_") : "BCTC") +
          "_mau_" +
          (i + 1) +
          ".pdf",
        kind: pick(rng, ["BCTC", "TM", "Phụ lục"]),
        simStatus: statusFor(uiState, rng),
      });
    }
    return {
      title: "Gói BCTC / hồ sơ nạp · số liệu mẫu",
      note: "Hồ sơ tham khảo — chưa xác minh để phê duyệt",
      evidenceExperience: {
        sourceRelationship: "File BCTC mẫu liên hệ phân tích tiền / công nợ cùng kỳ",
        context: "Kỳ 2026-Q2 · doanh nghiệp mẫu",
        usageInDecision: "Giúp hiểu nguồn khi thử phương án — chưa đủ để đổi đánh giá chính thức",
      },
      files: files,
    };
  }

  function genAudit(rng, uiState) {
    var n = rowCount(uiState);
    var packs = [];
    for (var i = 0; i < n; i++) {
      packs.push({
        code: "G" + (i % 7),
        label: pick(rng, ["CS", "BCTC", "Ops", "FX"]) + " (mẫu)",
        simStatus: statusFor(uiState, rng),
      });
    }
    return {
      title: "Theo dõi nguồn · số liệu mẫu",
      note: "Chỉ giúp theo dõi nguồn — không phải bước ra quyết định",
      auditExperience: {
        question: "Chúng ta đi tới đây như thế nào?",
        references: "Các gói tín hiệu mẫu",
        history: "Bộ số liệu mẫu để thử giao diện",
        relationships: "Liên hệ công thức / ánh xạ nguồn — chỉ kỹ thuật",
        trace: uiState === "long" ? longText(rng, 2) : "Dấu vết mẫu: nguồn → gói tín hiệu → màn đang xem",
      },
      packs: packs,
    };
  }

  function generateScreenData(domain, screenId, uiState, rng) {
    switch (domain) {
      case "CASH":
        return genCash(rng, uiState, screenId);
      case "AR":
        return genAR(rng, uiState);
      case "AP":
        return genAP(rng, uiState);
      case "CREDIT":
        return genCredit(rng, uiState, screenId);
      case "FACILITY":
        return genFacility(rng, uiState);
      case "REHEARSAL":
        return genRehearsal(rng, uiState);
      case "GOVERNANCE":
        return genGov(rng, uiState);
      case "PERIOD":
        return genPeriod(rng, uiState);
      case "INTAKE":
        return genIntake(rng, uiState);
      case "AUDIT":
        return genAudit(rng, uiState);
      default:
        return { title: "Số liệu mẫu", note: "Dữ liệu mẫu để thử giao diện", rows: [] };
    }
  }

  /**
   * Enrich a SimulationScenario record. Keeps decision/domain/evidence envelope.
   * Overwrites screenData with domain-aware synthetic values.
   */
  function enrich(rec, opts) {
    opts = opts || {};
    if (!rec || !rec.payload) return rec;
    var seed = opts.seed;
    if (seed == null || isNaN(seed)) return rec;

    var uiState = opts.uiState || "normal";
    if (uiState === "empty" || uiState === "error" || uiState === "slow") return rec;

    var screenId = opts.screenId || rec.screenId || "";
    var domain =
      (rec.payload.domainContext && rec.payload.domainContext.domain) ||
      SCREEN_DOMAIN[screenId] ||
      "CASH";

    var out = clone(rec);
    var rng = mulberry32((seed ^ hashStr(screenId + "|" + uiState)) >>> 0);
    var generated = generateScreenData(domain, screenId, uiState, rng);

    /* Preserve title preference from generator; keep journey / evidence refs */
    out.payload.screenData = Object.assign({}, out.payload.screenData || {}, generated);
    out.payload.state = out.payload.state || {};
    out.payload.state.simStatus = generated.synthetic
      ? generated.synthetic.riskIndicator || generated.synthetic.schedulePressure || out.payload.state.simStatus
      : statusFor(uiState, rng);
    out.payload.state.completeness = uiState === "low" ? "sparse" : uiState === "long" ? "dense" : "sample";
    out.payload._syntheticMeta = {
      applied: true,
      seed: seed,
      uiState: uiState,
      domain: domain,
      purpose: "UI_ROBUSTNESS_ONLY",
      notADecision: true,
    };
    /* Strip authority if any leaked */
    delete out.payload.approved;
    delete out.payload.verified;
    delete out.payload.confirmed;
    delete out.payload.finalDecision;
    return out;
  }

  function hashStr(s) {
    var h = 2166136261;
    for (var i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function isEnabled(search) {
    return parseSeed(search) != null;
  }

  global.SyntheticDataGenerator = {
    UI_STATES: UI_STATES,
    SCREEN_DOMAIN: SCREEN_DOMAIN,
    mulberry32: mulberry32,
    parseSeed: parseSeed,
    parseUiState: parseUiState,
    isEnabled: isEnabled,
    enrich: enrich,
    generateScreenData: generateScreenData,
  };
})(typeof window !== "undefined" ? window : globalThis);
