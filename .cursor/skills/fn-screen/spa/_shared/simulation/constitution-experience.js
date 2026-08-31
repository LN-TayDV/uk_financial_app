/**
 * Constitution Experience — make every constitutional slot visible in UI
 * Layer-1 business Vietnamese only (Language Boundary Part 5)
 * Feeds: catalog + DomainAdapters + ScenarioState + SimulationWorld
 * Does NOT invent Primary / approval / TruthStore writes
 */
(function (global) {
  "use strict";

  var DOMAIN_UI = {
    CASH: {
      label: "Thanh khoản / dòng tiền",
      related: ["Dòng tiền vào", "Dòng tiền ra", "Số dư khả dụng"],
    },
    AR: {
      label: "Công nợ phải thu",
      related: ["Khách hàng", "Tuổi nợ", "Ưu tiên thu"],
    },
    AP: {
      label: "Công nợ phải trả",
      related: ["Nhà cung cấp", "Lịch đến hạn", "Áp lực chi"],
    },
    CREDIT: {
      label: "Tín dụng / cam kết vay",
      related: ["Hạn mức", "Khả năng trả nợ", "Dư địa"],
    },
    FACILITY: {
      label: "Sổ hạn mức TCTD",
      related: ["Ngân hàng", "Dung lượng hạn mức", "Room phía TCTD"],
    },
    REHEARSAL: {
      label: "Thử phương án",
      related: ["Giả định", "So sánh phương án", "Ảnh hưởng tiền"],
    },
    GOVERNANCE: {
      label: "Quản trị kỳ phân tích",
      related: ["Nguồn dữ liệu", "Checklist", "KPI xem trước"],
    },
    PERIOD: {
      label: "Kỳ phân tích",
      related: ["Kỳ đang xem", "So sánh kỳ", "Chuỗi lịch sử"],
    },
  };

  /** Experience catalog — Constitution → user copy (KEEP Decision screens) */
  var CATALOG = {
    "HOME-00": {
      domain: "CASH",
      viewing: "Tình hình doanh nghiệp — điểm vào quyết định",
      purpose: "Chọn hướng phân tích trước khi đào sâu miền",
      question: "DN đang ở đâu và nên xem gì trước?",
      refs: ["Trạng thái DN (minh họa)", "Gợi ý bước tiếp"],
      time: "Kỳ tham chiếu đang gắn trên toàn SPA",
      audit: "Ngữ cảnh lấy từ hồ sơ hỗ trợ quyết định — chưa phải bằng chứng gốc đã xác minh",
      next: [{ href: "#MAIN-APAR-01", label: "Công nợ" }, { href: "#MAIN-CF-01", label: "Thanh khoản" }],
      rehearsal: false,
    },
    "OBSERVE-00": {
      domain: "CREDIT",
      viewing: "Hồ sơ hỗ trợ quyết định",
      purpose: "Xem căn cứ · mức tin cậy · khuyến nghị hỗ trợ (không phải phê duyệt)",
      question: "Quyết định đang dựa trên thông tin nào?",
      refs: ["Căn cứ trình bày", "Mức tin cậy"],
      time: "So với đánh giá trước (nếu có)",
      audit: "Mọi thay đổi trạng thái phải truy về nguồn trình bày — không bịa Primary",
      next: [{ href: "#HOME-00", label: "Tình hình DN" }, { href: "#MAIN-DATA-02", label: "Nạp hồ sơ tham khảo" }],
      rehearsal: false,
    },
    "MAIN-CF-01": {
      domain: "CASH",
      viewing: "Khả năng cân đối dòng tiền / tiền khả dụng",
      purpose: "Đánh giá khả năng đáp ứng nhu cầu chi trong các kỳ tới",
      question: "Nếu tiền vào chậm hoặc chi tăng, thanh khoản đổi thế nào?",
      refs: ["Số dư ngân hàng (mẫu)", "Chuỗi tuần gần nhất (mẫu)"],
      time: "Hiện tại: số dư · Lịch sử: 4 tuần · Tới: thử giả định chậm thu/chi tăng",
      audit: "Kết quả thử dựa trên giả định bạn chỉnh — không phải số dư đã xác nhận",
      next: [{ href: "#MAIN-CF-02", label: "Dự báo dòng tiền" }, { href: "#MAIN-CFO-04", label: "Thử phương án" }],
      rehearsal: true,
    },
    "MAIN-CF-02": {
      domain: "CASH",
      viewing: "Dự báo dòng tiền 13 tuần",
      purpose: "Phát hiện tuần sát ngưỡng trước khi cam kết chi",
      question: "Kịch bản nào làm thanh khoản căng hơn?",
      refs: ["Dự báo mẫu", "Ngưỡng an toàn tham chiếu"],
      time: "Hiện tại: kịch bản chọn · Lịch sử: chuỗi tuần · Tới: stress AP",
      audit: "Mỗi tab kịch bản đổi giả định thu-chi — truy từ kịch bản đang chọn",
      next: [{ href: "#MAIN-CFO-04", label: "Thử phương án" }, { href: "#MAIN-APAR-01", label: "Công nợ khách" }],
      rehearsal: true,
    },
    "MAIN-APAR-01": {
      domain: "AR",
      viewing: "Công nợ khách & ưu tiên thu",
      purpose: "Hiểu ai đang làm chậm vốn lưu động",
      question: "Nếu khách trả chậm thêm, rủi ro thu hồi đổi thế nào?",
      refs: ["Aging phải thu (mẫu)", "Tỷ trọng khách lớn (mẫu)"],
      time: "Hiện tại: aging · Lịch sử: xu hướng kỳ · Tới: giả định chậm thêm",
      audit: "Tác động mô phỏng từ số ngày chậm bạn chọn",
      next: [{ href: "#MAIN-CFO-04", label: "Ảnh hưởng lên tiền" }, { href: "#MAIN-CF-02", label: "Dự báo dòng tiền" }],
      rehearsal: true,
    },
    "MAIN-APAR-02": {
      domain: "AP",
      viewing: "Phải trả & lịch đến hạn",
      purpose: "Tránh dồn chi khi thu chậm",
      question: "Nếu phải trả dồn sớm, áp lực lịch đổi thế nào?",
      refs: ["Lịch AP (mẫu)", "Bucket aging (mẫu)"],
      time: "Hiện tại: đến hạn 7 ngày · Lịch sử: DPO · Tới: kéo lịch sớm",
      audit: "Áp lực lịch = giả định kéo trả sớm — không phải lệnh thanh toán",
      next: [{ href: "#MAIN-CF-02", label: "Ảnh hưởng dòng tiền" }, { href: "#MAIN-APAR-01", label: "Đối chiếu phải thu" }],
      rehearsal: true,
    },
    "MAIN-CFO-02": {
      domain: "CREDIT",
      viewing: "Cam kết vay & khả năng trả nợ",
      purpose: "Xem sát ngưỡng trước khi xin hạn mức thêm",
      question: "Nếu dùng hạn mức nhiều hơn, dư địa đổi thế nào?",
      refs: ["Chỉ tiêu cam kết (mẫu)", "Khả năng trả nợ mẫu"],
      time: "Hiện tại: mức dùng · Lịch sử: chuỗi kỳ · Tới: tăng utilization",
      audit: "Dư địa mô phỏng từ mức sử dụng bạn kéo — không phải hạn mức đã duyệt",
      next: [{ href: "#SET-CFO-03", label: "Sổ hạn mức" }, { href: "#MAIN-CFO-04", label: "Thử phương án" }],
      rehearsal: true,
    },
    "MAIN-CFO-04": {
      domain: "REHEARSAL",
      viewing: "Không gian thử phương án",
      purpose: "Đổi giả định và xem ảnh hưởng trước khi quyết",
      question: "Nếu đổi kỳ thu/trả, nợ/vốn hoặc stress lợi nhuận thì sao?",
      refs: ["Giả định tham chiếu (mẫu)", "Kế hoạch đã lưu (minh họa)"],
      time: "Hiện tại: giả định slider · So sánh: 2 kế hoạch · Không chốt quyết định",
      audit: "Mỗi góc nhìn (WC / APV / Thuê / Đòn bẩy) cùng một ngữ cảnh thử — khác câu hỏi",
      next: [{ href: "#MAIN-CF-02", label: "Dự báo dòng tiền" }, { href: "#OBSERVE-00", label: "Hồ sơ hỗ trợ" }],
      rehearsal: true,
    },
    "MAIN-CFO-05": {
      domain: "CREDIT",
      viewing: "Huy động vốn & room tín dụng",
      purpose: "Hiểu dư địa huy động khi nhu cầu vốn đổi",
      question: "Nếu nhu cầu vốn tăng, dư địa huy động đổi thế nào?",
      refs: ["Dư nợ theo TCTD (mẫu)", "Trần VB-11 phía NH (tham khảo)"],
      time: "Hiện tại: dư nợ · Lịch sử: 8Q · Tới: nhu cầu vốn thêm",
      audit: "Room mô phỏng ≠ hạn mức DN đã được cấp",
      next: [{ href: "#MAIN-CFO-02", label: "Cam kết vay" }, { href: "#SET-CFO-03", label: "Sổ hạn mức" }],
      rehearsal: true,
    },
    "SET-CFO-03": {
      domain: "FACILITY",
      viewing: "Sổ hạn mức TCTD",
      purpose: "Xem dung lượng hạn mức phía ngân hàng (không phải trần DN)",
      question: "Nếu sổ hạn mức được dùng nhiều hơn, phần còn lại đổi thế nào?",
      refs: ["Danh sách TCTD (mẫu)", "% hạn mức áp dụng (tham khảo)"],
      time: "Hiện tại: mức dùng sổ · Tham chiếu: mốc % VB-11",
      audit: "Thử mức dùng chỉ để hiểu dung lượng — không đồng nghĩa đã cấp cho DN",
      next: [{ href: "#MAIN-CFO-05", label: "Huy động vốn" }, { href: "#MAIN-CFO-02", label: "Cam kết vay" }],
      rehearsal: true,
    },
    "MAIN-GOV-01": {
      domain: "GOVERNANCE",
      viewing: "Quản trị chốt số kỳ",
      purpose: "Hiểu đang theo dõi gì trước khi đóng băng KPI",
      question: "Điều gì đang được theo dõi · giai đoạn nào · hồ sơ nào tham chiếu?",
      refs: ["Nguồn dữ liệu kỳ", "Checklist", "KPI xem trước"],
      time: "Kỳ đang xem trên thanh kỳ · không chốt tại vùng thử",
      audit: "Vùng này chỉ xem trước — không phê duyệt · không xác nhận bằng chứng",
      next: [{ href: "#SET-SYS-05", label: "Kỳ phân tích" }, { href: "#OBSERVE-00", label: "Hồ sơ hỗ trợ" }],
      rehearsal: true,
    },
    "SET-SYS-05": {
      domain: "PERIOD",
      viewing: "Kỳ phân tích",
      purpose: "Chọn khung so sánh kỳ để hiểu cùng một quyết định dưới góc thời gian khác",
      question: "Đang so sánh / xem xét theo khung kỳ nào?",
      refs: ["Kỳ đang xem", "Trạng thái dữ liệu kỳ"],
      time: "QoQ · YoY · Chuỗi 4 kỳ — đổi khung không đổi số đã chốt",
      audit: "Khung so sánh là giả định xem — không phát sinh quyết định mới",
      next: [{ href: "#MAIN-GOV-01", label: "Quản trị chốt kỳ" }, { href: "#HOME-00", label: "Tình hình DN" }],
      rehearsal: true,
    },
    "MAIN-DATA-02": {
      domain: "AR",
      viewing: "Nạp hồ sơ tham khảo",
      purpose: "Gắn thông tin hỗ trợ — chưa thay hồ sơ đã xác minh",
      question: "Hồ sơ nào đang được dùng làm tham khảo?",
      refs: ["File đã nạp (mẫu)", "Loại hồ sơ"],
      time: "asOf nạp · không phải kỳ chốt Truth",
      audit: "Intake = tham chiếu hỗ trợ — không phải Primary Evidence",
      next: [{ href: "#OBSERVE-00", label: "Hồ sơ hỗ trợ quyết định" }, { href: "#HOME-00", label: "Tình hình DN" }],
      rehearsal: false,
    },
  };

  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function simOn() {
    return window.SimulationAdapter && SimulationAdapter.isEnabled();
  }

  function domainPack(key) {
    return DOMAIN_UI[key] || { label: "Phân tích", related: [] };
  }

  function ensureShell(section) {
    var existing = section.querySelector(".cx-shell");
    if (existing) return existing;
    var host =
      section.querySelector(":scope > main.content") ||
      section.querySelector(":scope > main") ||
      section;
    var el = document.createElement("div");
    el.className = "cx-shell";
    el.setAttribute("data-cx-root", section.id);
    el.setAttribute("role", "region");
    el.setAttribute("aria-label", "Khung hiểu quyết định");
    var after =
      host.querySelector(":scope > .dd-header") ||
      host.querySelector(".home-board > .dd-header") ||
      host.querySelector(":scope > .page-title") ||
      host.querySelector(":scope > .di-ctx") ||
      host.querySelector(":scope > .di-home-brief");
    if (after && after.parentNode) after.insertAdjacentElement("afterend", el);
    else if (host.firstChild) host.insertBefore(el, host.firstChild);
    else host.appendChild(el);
    return el;
  }

  function renderShell(screenId, entry) {
    var section = document.getElementById(screenId);
    if (!section || !entry) return null;
    var shell = ensureShell(section);
    var dom = domainPack(entry.domain);
    var adapter = window.DomainAdapters && DomainAdapters.get(screenId);
    var question = (adapter && adapter.question) || entry.question;
    var st = window.ScenarioState && ScenarioState.get && ScenarioState.get();
    var liveSame = st && st.screenId === screenId;
    var assumptionText = "Chưa đổi giả định — đang xem điều kiện tham chiếu.";
    var impactText = entry.rehearsal
      ? "Chỉnh giả định trong vùng «Thử giả định» bên dưới để xem tác động mô phỏng."
      : "Màn này định hướng / tham khảo — không có nút thử giả định tại chỗ.";
    if (liveSame && st.explanation) {
      impactText = st.explanation;
      assumptionText = "Đang dùng giả định vừa chỉnh trên màn này (mô phỏng).";
    }

    var period =
      (window.SimulationWorld && SimulationWorld.WORLD && SimulationWorld.WORLD.period) || "2026-Q2";

    var html = "";
    html += '<div class="cx-shell__head">';
    html += "<strong>Mục đích &amp; cách hiểu màn này</strong>";
    html +=
      '<span class="cx-shell__badge">' +
      (simOn() ? "Số liệu mẫu" : "Minh họa") +
      "</span>";
    html += '<span class="cx-shell__badge">Không phê duyệt</span>';
    html += "</div>";

    /* D Decision */
    html += '<div class="cx-shell__slot" data-cx-slot="D">';
    html += "<h4>Mục đích xem xét</h4>";
    html += "<p>" + escapeHtml(entry.purpose) + "</p>";
    html += "<h4>Bạn đang xem</h4>";
    html += "<p>" + escapeHtml(entry.viewing) + "</p>";
    html += '<p class="cx-shell__q"><strong>Câu hỏi:</strong> ' + escapeHtml(question) + "</p>";
    html += "</div>";

    /* M Domain */
    html += '<div class="cx-shell__slot" data-cx-slot="M">';
    html += "<h4>Tình hình / góc nhìn</h4>";
    html += "<p>" + escapeHtml(dom.label) + "</p>";
    if (dom.related.length) {
      html += '<p class="cx-shell__note"><strong>Liên quan:</strong> ' + escapeHtml(dom.related.join(" · ")) + "</p>";
    }
    html += "</div>";

    /* E Evidence */
    html += '<div class="cx-shell__slot" data-cx-slot="E">';
    html += "<h4>Thông tin hỗ trợ</h4>";
    html += "<ul class=\"cx-shell__list\">";
    (entry.refs || []).forEach(function (r) {
      html += "<li>" + escapeHtml(r) + "</li>";
    });
    html += "</ul>";
    html +=
      '<p class="cx-shell__warn">Thông tin đang dùng: số liệu minh họa — <strong>chưa thay thế hồ sơ thực tế / hồ sơ xác minh</strong>.</p>';
    html += "</div>";

    /* S Simulation */
    html += '<div class="cx-shell__slot" data-cx-slot="S">';
    html += "<h4>Môi trường thử nghiệm</h4>";
    html +=
      "<p>" +
      (simOn()
        ? "Đang xem với số liệu mẫu — chỉ để thử nghiệm."
        : "Đang xem bản minh họa — thêm ?sim=1 để nạp bộ số liệu mẫu đầy đủ.") +
      "</p>";
    html +=
      '<p class="cx-shell__note">Kỳ đang gắn: <strong>' +
      escapeHtml(period) +
      "</strong> · không dùng để phê duyệt</p>";
    html += "</div>";

    /* R Rehearsal */
    html += '<div class="cx-shell__slot" data-cx-slot="R">';
    html += "<h4>Thử phương án</h4>";
    html += '<div class="cx-shell__rehearse">';
    html += '<div><span class="cx-shell__tag">Điều kiện hiện tại</span><p>' + escapeHtml(assumptionText) + "</p></div>";
    html +=
      "<div><span class=\"cx-shell__tag\">Thay đổi giả định</span><p>" +
      (entry.rehearsal
        ? "Dùng thanh kéo / tab / lựa chọn trong vùng thử trên màn."
        : "Không có điều khiển thử tại màn này — chuyển sang Thử phương án nếu cần.") +
      "</p></div>";
    html +=
      '<div><span class="cx-shell__tag">Ảnh hưởng dự kiến</span><p data-cx-impact>' +
      escapeHtml(impactText) +
      "</p></div>";
    html += "</div>";
    html += "</div>";

    /* T Time */
    html += '<div class="cx-shell__slot" data-cx-slot="T">';
    html += "<h4>Theo thời gian (quá khứ · hiện tại · tới)</h4>";
    html += "<p>" + escapeHtml(entry.time) + "</p>";
    html += "</div>";

    /* A Audit */
    html += '<div class="cx-shell__slot" data-cx-slot="A">';
    html += "<h4>Theo dõi kết quả / nguồn</h4>";
    html += "<p>" + escapeHtml(entry.audit) + "</p>";
    if (liveSame && st.inputs) {
      var parts = [];
      Object.keys(st.inputs).forEach(function (k) {
        if (k.indexOf("__") === 0) return;
        parts.push(k + " = " + st.inputs[k]);
      });
      if (parts.length) {
        html +=
          '<p class="cx-shell__note"><strong>Đã thử giả định:</strong> ' +
          escapeHtml(parts.join(" · ")) +
          "</p>";
      }
    }
    html +=
      '<p class="cx-shell__note"><a href="#MAIN-DATA-01">Theo dõi nguồn tín hiệu</a> · <a href="#OBSERVE-00">Hồ sơ hỗ trợ quyết định</a></p>';
    html += "</div>";

    /* J Journey */
    html += '<div class="cx-shell__slot" data-cx-slot="J">';
    html += "<h4>Bạn đang ở đâu · bước tiếp</h4>";
    html += '<p class="cx-shell__note">Màn hiện tại: <strong>' + escapeHtml(screenId.replace(/^MAIN-|^SET-/, "")) + "</strong></p>";
    if (entry.next && entry.next.length) {
      html += '<p class="cx-shell__next">Có thể xem tiếp: ';
      entry.next.forEach(function (n, i) {
        if (i) html += " · ";
        html += '<a href="' + escapeHtml(n.href) + '">' + escapeHtml(n.label) + "</a>";
      });
      html += "</p>";
    }
    html += "</div>";

    shell.innerHTML = html;
    section.setAttribute("data-cx-complete", "1");
    return shell;
  }

  function refreshImpact(screenId) {
    var st = window.ScenarioState && ScenarioState.get && ScenarioState.get();
    if (!st || st.screenId !== screenId || !st.explanation) return;
    var section = document.getElementById(screenId);
    if (!section) return;
    var el = section.querySelector("[data-cx-impact]");
    if (el) el.textContent = st.explanation;
    var assume = section.querySelector('.cx-shell__rehearse .cx-shell__tag');
    /* update first block text */
    var blocks = section.querySelectorAll(".cx-shell__rehearse > div p");
    if (blocks[0]) blocks[0].textContent = "Đang dùng giả định vừa chỉnh trên màn này (mô phỏng).";
    if (blocks[2]) blocks[2].textContent = st.explanation;
  }

  function mountAll() {
    /* DELETE: cx-shell explanation museum — dashboard screens own the UI */
    document.querySelectorAll(".cx-shell").forEach(function (el) {
      el.remove();
    });
  }

  function mountActive() {
    var id = (location.hash || "#HOME-00").replace(/^#/, "").split("?")[0];
    var section = document.getElementById(id);
    if (section) {
      section.querySelectorAll(".cx-shell").forEach(function (el) {
        el.remove();
      });
    }
  }

  function renderShell() {
    /* no-op */
  }

  function boot() {
    mountAll();
    mountActive();
  }

  if (typeof document !== "undefined" && document.addEventListener) {
    document.addEventListener("DOMContentLoaded", boot);
  }
  if (typeof window !== "undefined" && window.addEventListener) {
    window.addEventListener("hashchange", mountActive);
  }

  /* Sync rehearsal impact into constitutional shell */
  if (global.ScenarioState && ScenarioState.subscribe) {
    ScenarioState.subscribe(function (st) {
      if (st && st.screenId) refreshImpact(st.screenId);
    });
  }

  global.ConstitutionExperience = {
    CATALOG: CATALOG,
    slots: ["D", "M", "E", "S", "R", "T", "A", "J"],
    mountAll: mountAll,
    renderShell: renderShell,
    refreshImpact: refreshImpact,
    boot: boot,
  };
})(typeof window !== "undefined" ? window : globalThis);
