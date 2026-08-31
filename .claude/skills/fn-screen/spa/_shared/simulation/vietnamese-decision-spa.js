/**
 * Vietnamese Decision SPA — product reconstruction shell
 * Mode: default ON · ?legacy=1 = old atlas · ?tech=1 = show technical nav
 *
 * Secondary brief (Setting/Intake): 4 câu nghiệp vụ — không museum "Lớp Setting",
 * không cụm hash L1 (R5 = menu trái). Decision Focus: tip chỉnh tham số.
 */
(function () {
  "use strict";

  /**
   * Setting/Intake → Decision được nuôi (graph nhẹ).
   * label = tên menu VN (không hash jump trên L1).
   */
  var SETTING_FEEDS = {
    "SET-APAR-01": {
      feeds: ["MAIN-APAR-01", "MAIN-APAR-02"],
      menu: "Công nợ → Khách hàng / Nhà cung cấp",
    },
    "SET-CF-01": { feeds: ["MAIN-CF-01"], menu: "Thanh khoản → Tiền & thanh khoản" },
    "SET-CF-02": { feeds: ["MAIN-CF-02"], menu: "Thanh khoản → Dự báo 13 tuần" },
    "SET-CF-03": { feeds: ["MAIN-CF-04"], menu: "Thanh khoản → Rủi ro tỷ giá" },
    "SET-CFO-01": { feeds: ["MAIN-CFO-01", "MAIN-CFO-03"], menu: "Tín dụng → Dupont / NPV" },
    "SET-CFO-02": { feeds: ["MAIN-CFO-02"], menu: "Tín dụng → Cam kết vay" },
    "SET-CFO-03": { feeds: ["MAIN-CFO-05"], menu: "Tín dụng → Huy động & hạn mức" },
    "SET-CFO-04": { feeds: ["MAIN-CFO-06"], menu: "Tín dụng → VB-15 / M&A" },
    "SET-DATA-01": { feeds: ["MAIN-DATA-01"], menu: "Nguồn & ký → Hub tín hiệu" },
    "SET-DATA-02": { feeds: ["MAIN-DATA-02"], menu: "Nguồn & ký → Bộ BCTC" },
    "SET-DATA-03": { feeds: ["MAIN-DATA-03", "MAIN-DATA-01"], menu: "Nguồn & ký → Tiền mặt & NH" },
    "SET-SYS-01": { feeds: ["HOME-00", "MAIN-DATA-01"], menu: "Toàn sản phẩm (hồ sơ DN / BCTC)" },
    "SET-SYS-02": { feeds: ["HOME-00"], menu: "Tình hình DN (đơn vị / làm tròn)" },
    "SET-SYS-03": { feeds: ["MAIN-CF-01", "SET-CF-01"], menu: "Thanh khoản + nguồn tiền" },
    "SET-SYS-04": { feeds: ["HOME-00"], menu: "Toàn sản phẩm (quyền xem)" },
    "SET-SYS-05": { feeds: ["HOME-00"], menu: "Tình hình DN (kỳ đang xem)" },
    "SET-SYS-07": { feeds: ["HOME-00", "MAIN-GOV-01"], menu: "Quản trị → Chốt kỳ" },
    "SET-FORM-01": { feeds: ["MAIN-FORM-01", "MAIN-CFO-01"], menu: "Công thức → Thư viện / Dupont" },
    "SET-FORM-02": { feeds: ["MAIN-FORM-01"], menu: "Công thức → Thư viện" },
    "MAIN-FORM-01": { feeds: ["MAIN-CFO-01", "HOME-00"], menu: "Tín dụng → Dupont / giải thích chỉ số" },
    "MAIN-FORM-02": { feeds: ["MAIN-FORM-01"], menu: "Công thức → Thư viện" },
    "MAIN-DATA-01": { feeds: ["HOME-00", "MAIN-CF-01", "MAIN-CFO-01"], menu: "Các màn Decision đang đọc pack" },
    "MAIN-DATA-02": { feeds: ["MAIN-CFO-01", "MAIN-CF-01", "HOME-00"], menu: "Dupont / Z / dòng tiền" },
    "MAIN-DATA-03": { feeds: ["MAIN-CF-01"], menu: "Thanh khoản → Tiền & thanh khoản" },
    "MAIN-DATA-04": { feeds: ["MAIN-APAR-01", "MAIN-CF-02"], menu: "Công nợ + Dự báo 13 tuần" },
    "MAIN-DATA-05": { feeds: ["MAIN-CF-02"], menu: "Thanh khoản → Dự báo 13 tuần" },
    "MAIN-DATA-06": { feeds: ["MAIN-DATA-01", "MAIN-CFO-01"], menu: "Hub tín hiệu / CFO đa kỳ" },
    "MAIN-GOV-01": { feeds: ["HOME-00", "MAIN-DATA-01"], menu: "Tình hình DN sau khi chốt kỳ" },
  };

  /**
   * 4 câu (H1 = câu 1 trên UI). feeds/ssot/next = câu 2–4.
   * Không hash trên L1 — nêu tên menu VN.
   */
  var SECONDARY_BRIEF = {
    "SET-CF-01": {
      ssot: "N1–N6 · N1 class B Feed NH · N2 sync · N3 map GL 1121 · N5 4 kỳ · N6 nuôi Tiền & thanh khoản",
      next: "Lưu nháp liên kết — đối chiếu số dư trên Tiền & thanh khoản (menu Thanh khoản). GET cf-bank-links.",
    },
    "SET-CF-02": {
      ssot: "Baseline D Miller-Orr/Baumol (#180–182/#105) · Override E (Δ) · scenarioId PublishedDraft",
      next: "Lưu nháp — mở Dự báo 13 tuần: đọc baselineRef + override; không CERT.",
    },
    "SET-CF-03": {
      ssot: "N1–N6 · A NHNN fx mid · D policy band/unhedged/hedge-min · Override E · TCTD whitelist",
      next: "Lưu nháp — đối chiếu open exposure / breach band trên Rủi ro tỷ giá (menu Thanh khoản).",
    },
    "SET-APAR-01": {
      ssot: "Baseline B DATA-04 · Policy D util 80%/Top5≤50% · Override E = Δ hạn mức · N5 theo kỳ",
      next: "Lưu nháp — APAR-01/02 đọc effective limit; không CERT. Rà watch Demo Vận tải A trên Công nợ.",
    },
    "SET-CFO-01": {
      ssot: "N1–N6 · Baseline D CAPM (Rf/ERP/β) · N2–N4 desk normalize/quality · N5 theo kỳ · Override E chỉ Δ",
      next: "Lưu nháp WACC — đọc lại ROE/WACC trên Dupont hoặc NPV (menu Tín dụng). GET cfo-wacc-params.",
    },
    "SET-CFO-02": {
      ssot: "N1–N6 · Floor ICR/DSCR/Debt-EBITDA · LGD D Basel/desk + E Δ · headroom watch 15%",
      next: "Lưu nháp covenant — đối chiếu DSCR headroom trên Cam kết vay (menu Tín dụng).",
    },
    "SET-CFO-03": {
      ssot: "N1–N6 · A VB-11/NHNN cap schedule · B equity NH · E Δ cap · ix-panel Simulation draft",
      next: "Lưu nháp sổ hạn mức — xem Huy động & hạn mức trên menu Tín dụng.",
    },
    "SET-CFO-04": {
      ssot: "N1–N6 · A Luật Cạnh tranh/VB-15 ngưỡng · D desk cost/delay · E override · CF₀ M&A",
      next: "Lưu nháp VB-15 — đọc lại NPV M&A trên menu Tín dụng → VB-15 / M&A.",
    },
    "SET-DATA-01": {
      ssot: "MDM registry · GE ingest · kênh B ERP/API (baseline trước override lịch)",
      next: "Lưu nháp nguồn — menu Nguồn & ký → Hub tín hiệu: ma trận Pack × Nguồn và GE checkpoint.",
    },
    "SET-DATA-02": {
      ssot: "TT99 dictionary class C · map cột file → mã dòng · pack field rules",
      next: "Lưu nháp ánh xạ — menu Nguồn & ký → Bộ BCTC: import phẳng và pack readiness.",
    },
    "SET-DATA-03": {
      ssot: "Ngưỡng GE-style D policy + B bank SLA · live recon 2,4% vs 2%",
      next: "Lưu nháp ngưỡng — Tiền mặt & NH (Publish gate) · Tiền & thanh khoản (lệch materiality).",
    },
    "SET-SYS-01": {
      ssot: "N1 class C TT99 statutory · MST/loại hình/BCTC mode · N6 nuôi nhãn mọi Decision",
      next: "Lưu nháp hồ sơ — GET /sys/enterprise · kỳ & nhãn DN trên Decision đổi theo.",
    },
    "SET-SYS-02": {
      ssot: "N1 A luật TNDN + D tax desk · CIT ladder theo năm · N6 nuôi Tc WACC SET-CFO-01",
      next: "Lưu nháp thuế — cột 2026 đẩy Tc sang SET-CFO-01; không CERT.",
    },
    "SET-SYS-03": {
      ssot: "N1 class C CoA template · TK mặc định CF rollup · N6 nuôi SET-CF-01",
      next: "Lưu nháp TK mặc định — chi tiết CRUD ở Nguồn dòng tiền (SET-CF-01).",
    },
    "SET-SYS-04": {
      ssot: "N1 class D policy ops · ma trận role×màn · QTV khoá Config · N6 visibility HOME",
      next: "Lưu nháp RBAC — kiểm tra user demo còn/không thấy màn bị khóa.",
    },
    "SET-SYS-05": {
      ssot: "N1 class C fiscal calendar · periodId + asOf + grain · N6 nuôi asOf mọi màn",
      next: "Áp dụng kỳ — mọi Position/Decision đọc cùng periodId (≠ GOV chốt).",
    },
    "SET-SYS-07": {
      ssot: "N1 class D display policy · vi-VN · dd/MM/yyyy · #.### ₫ · N6 format HOME/GOV",
      next: "Lưu nháp locale — số trên Tình hình DN / Chốt kỳ đổi format ngay.",
    },
    "SET-FORM-01": {
      ssot: "N1 class C BCTC map · whitelist biến {DoanhThu}/{LNST}/… · N6 nuôi MAIN-FORM-01/02",
      next: "Lưu nháp biến — mở Thư viện công thức để gán biến vào CT.",
    },
    "SET-FORM-02": {
      ssot: "N1 D sandbox desk · ca kiểm tách TruthStore · N4 quality gate catalog",
      next: "Chạy thử CT — PASS trước khi kích hoạt trên MAIN-FORM-01.",
    },
    "MAIN-FORM-01": {
      ssot: "N1 D registry #1–510 · pha P1–P5 · version · N6 nuôi Dupont/UI-EXPLAIN",
      next: "Chọn/đóng băng CT — GET /form/metrics · giải thích chỉ số Decision.",
    },
    "MAIN-FORM-02": {
      ssot: "N1 D draft #530 · biến whitelist · syntax check · N6 feed MAIN-FORM-01",
      next: "Lưu nháp CT — PUT /form/formulas/{id} · sandbox SET-FORM-02 trước kích hoạt.",
    },
    "MAIN-DATA-01": {
      ssot: "Ma trận Pack × Nguồn · trạng thái Đủ/Stale/Thiếu theo kỳ",
      next: "Làm mới ma trận — nạp nguồn thiếu rồi mới đọc Decision pack.",
    },
    "MAIN-DATA-02": {
      ssot: "Bộ BCTC B01/B02/B03 · field phẳng Decision pack",
      next: "Import → Validate → Publish nháp BCTC trước khi tin ROE/Z trên Decision.",
    },
    "MAIN-DATA-03": {
      ssot: "S1–S5 · recon-queue 847/12/1 · lệch 2,4% vs SET-DATA-03 materiality 2% · schema TIEN_NH · PublishedDraft gated",
      next: "Xếp unmatched+stale → Publish nháp — rồi đối chiếu materiality trên Tiền & thanh khoản. Fed by SET-DATA-03.",
    },
    "MAIN-DATA-04": {
      ssot: "Open items AR/AP · as-of · lỗi validate",
      next: "Import → Publish nháp AR/AP — nuôi aging và thu/chi chắc CF-02.",
    },
    "MAIN-DATA-05": {
      ssot: "Lịch vay · chi định kỳ (drivers Chi chắc)",
      next: "Import/Thêm dòng → Publish nháp drivers — xem lại Dự báo 13 tuần.",
    },
    "MAIN-DATA-06": {
      ssot: "Dải spine đa kỳ · ma trận kỳ×field bulk",
      next: "Nạp bulk → Validate → Publish các kỳ OK để CFO/TS RANGE không lỗ kỳ.",
    },
    "MAIN-GOV-01": {
      ssot: "Checklist nguồn kỳ · trạng thái Nháp/Đã chốt",
      next: "Hoàn tất checklist → Chốt kỳ — Decision khóa số theo kỳ đã chốt.",
    },
  };

  /** Decision ← Setting/Intake (tip Focus) */
  var DECISION_PARAM_TIP = {
    "MAIN-CF-01":
      "Nếu lệch TIEN BCTC↔NH ≥ materiality SET-DATA-03 (2%; live 2,4%) hoặc TK stale → nạp lại Tiền mặt & NH (menu Nguồn & ký) hoặc chỉnh ngưỡng tại Ngưỡng số chưa cập nhật (SET-DATA-03).",
    "MAIN-CF-02":
      "Nếu variance / driver / đáy TM lệch → Kịch bản dự báo CF (SET-CF-02): baseline D Miller-Orr floor 2,31 tỷ + Override E (Δ). Đo: thu variance ≤10% · đáy 13W vs floor 2,31 tỷ.",
    "MAIN-CF-04":
      "Nếu open exposure vượt hạn mức hoặc HĐ lệch biên độ / TCTD sai → chỉnh tại TCTD & FX phái sinh (menu Cài đặt CF): đọc A NHNN ref + D policy + Override E. Đo: chưa hedge vs limit · lệch % vs ±band.",
    "MAIN-APAR-01":
      "Nếu tỷ lệ đang dùng hạn mức / nhóm tuổi nợ / Top khách lệch → Hạn mức KH: nguồn công nợ mở + cảnh báo dùng 80% · Top5≤50% + số CFO điều chỉnh. Ưu tiên hạn mức phẳng + nhóm 61–90/90+ ngày.",
    "MAIN-APAR-02":
      "Nếu lịch trả / hạn mức NCC lệch → Hạn mức (Cài đặt APAR) baseline B±E hoặc khớp tiền trên Tiền & thanh khoản. Đo bunching: tuần đỉnh / AP 28 ngày.",
    "MAIN-CFO-01":
      "Nếu WACC / thuế mô hình lệch → Tham số WACC (Cài đặt CFO): baseline D CAPM · Override E chỉ Δ theo kỳ.",
    "MAIN-CFO-02":
      "Nếu sàn khả năng trả nợ / dư địa / quỹ đạo chạm ngưỡng lệch → Cam kết rút vốn: sàn trả nợ ≥1,25× · tỷ lệ tổn thất ước tính 45% (chuẩn Basel — xem Giải thích) · số CFO điều chỉnh · dư địa theo dõi <15% — theo dõi ngày dự kiến chạm ngưỡng.",
    "MAIN-CFO-08":
      "Nếu nhu cầu vốn ngoài / tốc độ tăng trưởng bền lệch → chỉnh cổ tức hoặc kế hoạch doanh thu; cổng hạn mức: Cam kết vay (dư địa) + Sổ hạn mức NH (menu Cài đặt CFO).",
    "MAIN-CFO-03":
      "Nếu lãi suất phi rủi ro / cấu trúc vốn lệch → chỉnh tại Tham số WACC (menu Cài đặt CFO).",
    "MAIN-CFO-05":
      "Nếu hạn mức NH lệch → chỉnh tại Sổ hạn mức ngân hàng (menu Cài đặt CFO). Cổng rút: đối chiếu dư địa trả nợ trên Cam kết vay trước khi xin thêm.",
    "MAIN-CFO-06":
      "Nếu chi phí M&A lệch CF₀ → chỉnh tại Tham số VB-15 (menu Cài đặt CFO): A statutory thresholds + D desk cost/delay + E Δ.",
    "MAIN-CF-03":
      "Nếu chuỗi B03 / OCF·FCF lệch → kiểm Bộ BCTC (menu Nguồn & ký). Nhớ: FCF = OCF − Capex; Δ tiền ≠ FCF.",
    "HOME-00":
      "Nếu kỳ / hồ sơ DN lệch → chỉnh tại Kỳ phân tích hoặc Hồ sơ DN (menu Hệ thống).",
  };

  function qs(name) {
    try {
      return new URLSearchParams(location.search).get(name);
    } catch (e) {
      return null;
    }
  }

  function legacyOn() {
    return qs("legacy") === "1";
  }

  function techOn() {
    return qs("tech") === "1";
  }

  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function screenRole(section) {
    if (!section) return "";
    return (section.getAttribute("data-dd-role") || "").trim();
  }

  function applyBodyMode() {
    var body = document.body;
    if (!body) return;
    if (legacyOn()) {
      body.classList.remove("vn-decision-spa");
      body.classList.add("vn-legacy-spa");
    } else {
      body.classList.add("vn-decision-spa");
      body.classList.remove("vn-legacy-spa");
    }
    body.classList.toggle("vn-tech-nav", techOn());
  }

  function relabelNav() {
    var map = {
      "navgroup-system": "Kỳ & quản trị số",
      "navgroup-evidence": "Thông tin tham khảo",
      "navgroup-audit": "Chỉ kỹ thuật — theo dõi nguồn",
      "navgroup-rehearsal": "Thử phương án",
      "navgroup-cfo": "Tín dụng & hạn mức",
      "navgroup-cf": "Thanh khoản",
      "navgroup-apar": "Công nợ",
    };
    Object.keys(map).forEach(function (id) {
      var g = document.getElementById(id);
      if (!g) return;
      var btn = g.querySelector(".nav-tree-toggle span:last-child");
      if (btn) btn.textContent = map[id];
    });
    var fac = document.querySelector('[data-screen="SET-CFO-03"] .nav-item-name');
    if (fac) fac.textContent = "Sổ hạn mức ngân hàng";
    var reh = document.querySelector('[data-screen="MAIN-CFO-04"] .nav-item-name');
    if (reh) reh.textContent = "Thử phương án";
  }

  function clearRoleChrome(section) {
    if (!section) return;
    section.classList.remove(
      "vn-off-path",
      "vn-role-setting",
      "vn-role-intake",
      "vn-role-defer",
      "vn-role-explore"
    );
    section.querySelectorAll(".vn-gate, .vn-role-note, .fd-sec-brief").forEach(function (el) {
      el.remove();
    });
  }

  function insertAfterHeader(section, el) {
    var main =
      section.querySelector(":scope > main.content") ||
      section.querySelector(":scope > main") ||
      section;
    var header = main.querySelector(
      ":scope > .dd-header, :scope > .page-title, :scope > header.dd-header"
    );
    if (header && header.nextSibling) main.insertBefore(el, header.nextSibling);
    else if (header) header.insertAdjacentElement("afterend", el);
    else if (main.firstChild) main.insertBefore(el, main.firstChild);
    else main.appendChild(el);
  }

  /** Brief 4 câu: H1 sẵn = (1); inject (2)(3)(4). Không hash L1. */
  function insertSecondaryBrief(section) {
    if (!section || section.querySelector(".fd-sec-brief")) return;
    var id = section.id;
    var brief = SECONDARY_BRIEF[id];
    var feed = SETTING_FEEDS[id];
    if (!brief && !feed) return;

    var menu = (feed && feed.menu) || "màn Decision liên quan (menu trái)";
    var ssot =
      (brief && brief.ssot) ||
      "Tham số / số SSOT trên form hoặc bảng bên dưới";
    var next =
      (brief && brief.next) ||
      "Lưu hoặc Áp dụng — rồi mở màn Decision tương ứng trên menu trái.";

    var box = document.createElement("div");
    box.className = "fd-sec-brief";
    box.setAttribute("data-fd-l1", "keep");
    box.setAttribute("role", "note");
    box.innerHTML =
      '<p class="fd-sec-brief__feeds"><strong>Ảnh hưởng:</strong> ' +
      escapeHtml(menu) +
      ".</p>" +
      '<p class="fd-sec-brief__ssot"><strong>Đang sửa:</strong> ' +
      escapeHtml(ssot) +
      "</p>" +
      '<p class="fd-sec-brief__next"><strong>Việc tiếp theo:</strong> ' +
      escapeHtml(next) +
      "</p>";
    insertAfterHeader(section, box);
  }

  function insertDecisionParamTip(section) {
    if (!section || section.querySelector(".fd-param-tip")) return;
    var tip = DECISION_PARAM_TIP[section.id];
    if (!tip) return;
    var main =
      section.querySelector(":scope > main.content") ||
      section.querySelector(":scope > main");
    if (!main) return;
    var el = document.createElement("p");
    el.className = "fd-param-tip";
    el.setAttribute("data-fd-l1", "keep");
    el.textContent = tip;
    var pos =
      main.querySelector(":scope > .dd-section") ||
      main.querySelector(":scope > .fd-flow") ||
      main.querySelector(":scope > .dd-header");
    if (pos) pos.insertAdjacentElement("afterend", el);
    else main.insertBefore(el, main.firstChild);
  }

  function applyRoleChrome(section) {
    if (!section || !section.id) return;
    clearRoleChrome(section);
    if (legacyOn()) return;

    var role = screenRole(section);

    if (
      role === "decision" ||
      role === "decision-drill" ||
      role === "rehearsal"
    ) {
      insertDecisionParamTip(section);
      return;
    }

    if (role === "modal" || role === "chrome") return;

    if (role === "setting" || role === "intake") {
      section.classList.add(role === "setting" ? "vn-role-setting" : "vn-role-intake");
      insertSecondaryBrief(section);
      return;
    }

    if (role === "defer") {
      section.classList.add("vn-role-defer");
      var note = document.createElement("div");
      note.className = "vn-role-note vn-role-note--defer fd-defer-banner";
      note.innerHTML =
        "<strong>Tham chiếu (defer).</strong> Ngoài lộ trình hàng ngày — mở khi cần đào sâu. Sang màn khác: menu trái.";
      insertAfterHeader(section, note);
      insertDecisionParamTip(section);
      return;
    }

    if (role === "explore") {
      section.classList.add("vn-role-explore");
      var ex = document.createElement("div");
      ex.className = "vn-role-note vn-role-note--explore";
      ex.innerHTML =
        "<strong>Explore — ngoài MVP nội địa.</strong> Giữ để nghiên cứu; không trộn journey CFO ngày. Sang màn: menu trái.";
      insertAfterHeader(section, ex);
      return;
    }

    section.classList.add("vn-off-path");
    var gate = document.createElement("div");
    gate.className = "vn-gate";
    gate.innerHTML =
      "<strong>Chưa gắn <code>data-dd-role</code>.</strong> Gắn role theo ROLE-MAP. Sang màn: menu trái.";
    insertAfterHeader(section, gate);
  }

  function ensureJourneyHome() {
    if (document.querySelector("#HOME-00.dd-home")) {
      var vnOld = document.getElementById("vn-home-journey");
      if (vnOld) {
        vnOld.hidden = true;
        vnOld.setAttribute("data-fd-dedupe", "1");
      }
      return;
    }
    var host = document.getElementById("vn-home-journey");
    if (host) host.remove();
    document.querySelectorAll(".vn-journey").forEach(function (el) {
      el.remove();
    });
  }

  function ensureFrameNote(section) {
    if (!section) return;
    section.querySelectorAll(".vn-frame-note").forEach(function (el) {
      el.remove();
    });
  }

  function reconstructActive() {
    applyBodyMode();
    ensureJourneyHome();
    document.querySelectorAll("section.screen-section").forEach(function (sec) {
      applyRoleChrome(sec);
      ensureFrameNote(sec);
    });
    if (window.FdDecisionFixtures && window.FdDecisionFixtures.refreshDecisionTips) {
      window.FdDecisionFixtures.refreshDecisionTips();
    }
    document.querySelectorAll(".di-ctx__title").forEach(function (el) {
      if (el.textContent.indexOf("Ngữ cảnh") !== -1) {
        el.textContent = "Tóm tắt hỗ trợ quyết định";
      }
    });
  }

  function boot() {
    applyBodyMode();
    relabelNav();
    reconstructActive();
    if (typeof setTimeout === "function") {
      setTimeout(reconstructActive, 300);
      setTimeout(reconstructActive, 900);
    }
  }

  if (typeof window !== "undefined") {
    window.FdSecondaryGraph = {
      feeds: SETTING_FEEDS,
      brief: SECONDARY_BRIEF,
      tips: DECISION_PARAM_TIP,
    };
  }

  if (typeof document !== "undefined" && document.addEventListener) {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", boot);
    } else {
      boot();
    }
  }
  if (typeof window !== "undefined" && window.addEventListener) {
    window.addEventListener("hashchange", function () {
      reconstructActive();
    });
  }
})();
