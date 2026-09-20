/**
 * Bind Simulation — ?sim=1 · user-facing panel (Language Boundary Part 5)
 * Engineering identifiers stay in code/data; visible copy is business language.
 * Never writes TruthStore.
 */
(function () {
  "use strict";

  var SCREEN_LABEL = {
    "HOME-00": "Tình hình DN",
    "OBSERVE-00": "Hồ sơ hỗ trợ quyết định",
    "MAIN-CF-01": "Tiền & thanh khoản",
    "MAIN-CF-02": "Dự báo dòng tiền",
    "MAIN-APAR-01": "Công nợ khách",
    "MAIN-APAR-02": "Phải trả & lịch",
    "MAIN-CFO-02": "Cam kết vay",
    "MAIN-CFO-04": "Thử phương án",
    "MAIN-CFO-05": "Huy động & hạn mức",
    "SET-CFO-03": "Sổ hạn mức",
    "MAIN-DATA-02": "Hồ sơ tham khảo",
    "MAIN-GOV-01": "Chốt số kỳ",
    "SET-SYS-05": "Kỳ phân tích",
    "MAIN-DATA-01": "Theo dõi nguồn tín hiệu",
    "MAIN-DATA-04": "Công nợ mở (hỗ trợ)",
    "MAIN-FORM-01": "Thư viện công thức",
  };

  var COL_LABEL = {
    account: "Tài khoản",
    balance: "Số dư",
    simStatus: "Mức theo dõi",
    week: "Tuần",
    gap: "Khoảng trống",
    customer: "Khách hàng",
    aging: "Tuổi nợ",
    amount: "Số tiền",
    vendor: "Nhà cung cấp",
    due: "Đến hạn",
    metric: "Chỉ tiêu",
    value: "Giá trị",
    facility: "Hạn mức",
    room: "Dư địa",
    bank: "Ngân hàng",
    product: "Sản phẩm",
    limit: "Hạn mức",
    step: "Bước",
    status: "Trạng thái",
    field: "Mục",
    invoice: "Hóa đơn",
  };

  var STATUS_LABEL = {
    ok: "Ổn",
    watch: "Cần theo dõi",
    alert: "Cảnh báo",
  };

  var STAGE_LABEL = {
    EXPLORE: "Đang phân tích",
    REHEARSAL: "Đang thử phương án",
    INTAKE: "Đang nạp hồ sơ",
    GOVERNANCE: "Đang chốt kỳ",
    AUDIT_REF: "Đang xem nguồn kỹ thuật",
  };

  var DOMAIN_LABEL = {
    CASH: "Dòng tiền / thanh khoản",
    AR: "Công nợ phải thu",
    AP: "Công nợ phải trả",
    CREDIT: "Tín dụng / cam kết vay",
    FACILITY: "Hạn mức tín dụng",
    INTAKE: "Nạp hồ sơ",
    AUDIT: "Theo dõi nguồn",
    PERIOD: "Kỳ phân tích",
    GOVERNANCE: "Chốt số kỳ",
  };

  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function screenLabel(id) {
    return SCREEN_LABEL[id] || id;
  }

  function ensureBanner() {
    var main = document.querySelector(".app-main");
    if (!main) return;
    var el = document.getElementById("sim-mode-banner");
    if (!el) {
      el = document.createElement("div");
      el.id = "sim-mode-banner";
      el.className = "sim-banner";
      el.setAttribute("role", "status");
      var truth = document.getElementById("truth-demo-banner");
      if (truth && truth.parentNode === main) truth.insertAdjacentElement("afterend", el);
      else main.insertBefore(el, main.firstChild);
    }
    el.hidden = false;
    var entity =
      (window.SimulationWorld && SimulationWorld.WORLD && SimulationWorld.WORLD.entityLabel) ||
      "doanh nghiệp mẫu";
    var period =
      (window.SimulationWorld && SimulationWorld.WORLD && SimulationWorld.WORLD.period) || "";
    var hasSeed =
      window.SimulationAdapter &&
      SimulationAdapter.seed &&
      SimulationAdapter.seed() != null;
    el.textContent =
      (hasSeed
        ? "Đang xem với số liệu mẫu (biến thể để thử giao diện) · "
        : "Đang xem với số liệu mẫu · ") +
      entity +
      (period ? " · " + period : "") +
      " — chỉ để thử nghiệm, không dùng để phê duyệt · tắt: bỏ ?sim=1";
  }

  function panelHost(section) {
    var existing = section.querySelector(":scope > main .sim-panel, :scope > .sim-panel");
    if (existing) return existing;
    var host =
      section.querySelector(":scope > main.content") ||
      section.querySelector(":scope > main") ||
      section;
    var el = document.createElement("div");
    el.className = "sim-panel";
    el.setAttribute("data-sim-panel", section.id);
    var after =
      host.querySelector(":scope > .dd-header") ||
      host.querySelector(".home-board > .dd-header") ||
      host.querySelector(":scope > .di-ctx") ||
      host.querySelector(":scope > .di-home-brief") ||
      host.querySelector(":scope > .page-title");
    if (after && after.parentNode) after.insertAdjacentElement("afterend", el);
    else if (host.firstChild) host.insertBefore(el, host.firstChild);
    else host.appendChild(el);
    return el;
  }

  function cellValue(col, val) {
    if (col === "simStatus") return STATUS_LABEL[val] || String(val);
    return String(val);
  }

  function renderTable(rows) {
    if (!rows || !rows.length) return "";
    var cols = Object.keys(rows[0]).filter(function (c) {
      return c !== "simStatus" || true;
    });
    var html = '<table class="sim-panel__table"><thead><tr>';
    cols.forEach(function (c) {
      html += "<th>" + escapeHtml(COL_LABEL[c] || c) + "</th>";
    });
    html += "</tr></thead><tbody>";
    rows.forEach(function (r) {
      html += "<tr>";
      cols.forEach(function (c) {
        html += "<td>" + escapeHtml(cellValue(c, r[c])) + "</td>";
      });
      html += "</tr>";
    });
    return html + "</tbody></table>";
  }

  function renderPayload(panel, rec) {
    var copy = (window.SimTypes && SimTypes.COPY) || {};
    if (!rec || rec._uiState === "empty" || rec.payload == null) {
      panel.innerHTML =
        '<p class="sim-panel__state">' + (copy.empty || "Chưa có số liệu mẫu") + "</p>";
      return;
    }
    var p = rec.payload;
    var dc = p.decisionContext || {};
    var dom = p.domainContext || {};
    var st = p.state || {};
    var sd = p.screenData || {};
    var refs = p.evidenceReferences || [];
    var journey = p.journey || {};

    var html = "";
    html += '<div class="sim-panel__head">';
    html += "<strong>Số liệu mẫu — minh họa</strong>";
    html += '<span class="sim-panel__badge">Không phê duyệt</span>';
    html += '<span class="sim-panel__badge">Chỉ tham khảo</span>';
    html += "</div>";

    html += '<div class="sim-panel__block">';
    html += "<h4>Bạn đang xem</h4>";
    html += "<p>" + escapeHtml(sd.title || dc.objective || "Phân tích hỗ trợ quyết định") + "</p>";
    html += "</div>";

    html += '<div class="sim-panel__block">';
    html += "<h4>Mục đích</h4>";
    html += "<p>" + escapeHtml(dc.objective || "—") + "</p>";
    html +=
      '<p class="sim-panel__note">' +
      escapeHtml(DOMAIN_LABEL[dom.domain] || dom.domain || "Phân tích") +
      (dom.period ? " · Kỳ " + escapeHtml(dom.period) : "") +
      (dom.entityLabel ? " · " + escapeHtml(dom.entityLabel) : "") +
      "</p>";
    html += "</div>";

    html += '<div class="sim-panel__block">';
    html += "<h4>Thông tin tham khảo</h4>";
    if (!refs.length) {
      html += '<p class="sim-panel__note">Chưa gắn thông tin tham khảo cho màn này</p>';
    } else {
      html += "<ul class=\"sim-panel__list\">";
      refs.forEach(function (r) {
        html +=
          "<li>" +
          escapeHtml(r.label) +
          " <em>(chỉ tham khảo)</em></li>";
      });
      html += "</ul>";
      html +=
        '<p class="sim-panel__note">Đây là thông tin hỗ trợ — chưa phải hồ sơ đã xác minh để phê duyệt.</p>';
    }
    if (sd.evidenceExperience) {
      var ee = sd.evidenceExperience;
      html += '<div class="sim-panel__evidence">';
      html +=
        "<p><strong>Nguồn liên quan:</strong> " +
        escapeHtml(ee.sourceRelationship || "—") +
        "</p>";
      html += "<p><strong>Bối cảnh:</strong> " + escapeHtml(ee.context || "—") + "</p>";
      html +=
        "<p><strong>Dùng để làm gì:</strong> " +
        escapeHtml(ee.usageInDecision || "—") +
        "</p>";
      html += "</div>";
    }
    html += "</div>";

    if (sd.auditExperience) {
      var ae = sd.auditExperience;
      html += '<div class="sim-panel__block">';
      html += "<h4>Chúng ta đi tới đây như thế nào?</h4>";
      html +=
        "<p><strong>Nguồn đã dùng:</strong> " + escapeHtml(ae.references || "—") + "</p>";
      html += "<p><strong>Lịch sử:</strong> " + escapeHtml(ae.history || "—") + "</p>";
      html +=
        "<p><strong>Liên hệ:</strong> " + escapeHtml(ae.relationships || "—") + "</p>";
      html += "<p><strong>Dấu vết:</strong> " + escapeHtml(ae.trace || "—") + "</p>";
      html +=
        '<p class="sim-panel__note">Phần này chỉ giúp theo dõi nguồn — không phải bước ra quyết định kinh doanh.</p>';
      html += "</div>";
    }

    html += '<div class="sim-panel__block">';
    html += "<h4>Trạng thái phân tích</h4>";
    html +=
      "<p>" +
      escapeHtml(STAGE_LABEL[st.stage] || st.stage || "Đang xem") +
      " · " +
      escapeHtml(STATUS_LABEL[st.simStatus] || st.simStatus || "—") +
      "</p>";
    html += "</div>";

    if (sd.rehearsalPurpose) {
      html += '<div class="sim-panel__block">';
      html += "<h4>Thử phương án</h4>";
      html += "<p>" + escapeHtml(sd.rehearsalPurpose) + "</p>";
      html += "</div>";
    }
    if (sd.riskContext) {
      html +=
        '<p class="sim-panel__note"><strong>Bối cảnh rủi ro:</strong> ' +
        escapeHtml(sd.riskContext) +
        "</p>";
    }
    if (sd.comparisonNote) {
      html +=
        '<p class="sim-panel__note"><strong>So sánh phương án:</strong> ' +
        escapeHtml(sd.comparisonNote) +
        "</p>";
    }
    if (sd.note) {
      html += '<p class="sim-panel__note">' + escapeHtml(sd.note) + "</p>";
    }
    if (sd.assumptions && sd.assumptions.length) {
      html += "<p><strong>Giả định đang dùng</strong></p><ul class=\"sim-panel__list\">";
      sd.assumptions.forEach(function (a) {
        html +=
          "<li>" + escapeHtml(a.name) + ": " + escapeHtml(a.value) + "</li>";
      });
      html += "</ul>";
    }
    if (sd.impactPreview) {
      html +=
        '<p class="sim-panel__note"><strong>Nếu làm vậy thì sao:</strong> ' +
        escapeHtml(sd.impactPreview) +
        "</p>";
    }
    if (sd.cashAvailableNote || sd.overdueShareNote) {
      html += '<p class="sim-panel__note">';
      if (sd.cashAvailableNote) html += escapeHtml(sd.cashAvailableNote) + " · ";
      if (sd.weeksCoverNote) html += escapeHtml(sd.weeksCoverNote) + " · ";
      if (sd.overdueShareNote) html += escapeHtml(sd.overdueShareNote) + " · ";
      if (sd.topConcentrationNote) html += escapeHtml(sd.topConcentrationNote);
      html += "</p>";
    }
    html += renderTable(sd.rows);
    if (sd.scenarios && sd.scenarios.length) {
      html += "<p><strong>Các phương án đang so sánh</strong></p>";
      html += "<ul class=\"sim-panel__list\">";
      sd.scenarios.forEach(function (s) {
        html +=
          "<li><strong>" +
          escapeHtml(s.name) +
          "</strong> · ảnh hưởng tiền: " +
          escapeHtml(s.cashDelta || "") +
          " · " +
          escapeHtml(s.note || "") +
          "</li>";
      });
      html += "</ul>";
    }
    if (sd.files && sd.files.length) {
      html += "<p><strong>Hồ sơ đã nạp (mẫu)</strong></p><ul class=\"sim-panel__list\">";
      sd.files.forEach(function (f) {
        html +=
          "<li>" +
          escapeHtml(f.name) +
          " · " +
          escapeHtml(f.kind || "") +
          "</li>";
      });
      html += "</ul>";
    }
    if (sd.packs && sd.packs.length) {
      html += "<p><strong>Nhóm tín hiệu</strong></p><ul class=\"sim-panel__list\">";
      sd.packs.forEach(function (x) {
        html +=
          "<li>" +
          escapeHtml(x.code) +
          " · " +
          escapeHtml(x.label) +
          "</li>";
      });
      html += "</ul>";
    }
    if (sd.formulas && sd.formulas.length) {
      html += "<p><strong>Công thức tham khảo</strong></p><ul class=\"sim-panel__list\">";
      sd.formulas.forEach(function (f) {
        html += "<li>" + escapeHtml(f.id) + " · " + escapeHtml(f.name) + "</li>";
      });
      html += "</ul>";
    }

    html += '<div class="sim-panel__block">';
    html += "<h4>Bạn có thể làm tiếp</h4>";
    if (journey.note) {
      html += '<p class="sim-panel__note">' + escapeHtml(journey.note) + "</p>";
    }
    var path = journey.productPath || journey.nextSuggested || [];
    if (path.length) {
      html += '<ol class="sim-panel__path">';
      path.forEach(function (id) {
        html +=
          '<li><a href="#' +
          escapeHtml(id) +
          '">' +
          escapeHtml(screenLabel(id)) +
          "</a></li>";
      });
      html += "</ol>";
    }
    if (journey.nextSuggested && journey.nextSuggested.length) {
      html += "<p>Gợi ý bước kế: ";
      journey.nextSuggested.forEach(function (id, i) {
        if (i) html += " · ";
        html +=
          '<a href="#' +
          escapeHtml(id) +
          '">' +
          escapeHtml(screenLabel(id)) +
          "</a>";
      });
      html += "</p>";
    }
    html += "</div>";

    html +=
      '<p class="sim-panel__foot">Số liệu mẫu · không dùng để phê duyệt hay xác minh hồ sơ thật</p>';
    panel.innerHTML = html;
  }

  function bindScreen(screenId) {
    /* DELETE: sim-panel journey / explanation block — use screen dashboard only */
    var section = document.getElementById(screenId);
    if (!section) return;
    section.querySelectorAll(".sim-panel").forEach(function (p) {
      p.remove();
    });
  }

  function refresh() {
    if (!window.SimulationAdapter || !SimulationAdapter.isEnabled()) {
      var b = document.getElementById("sim-mode-banner");
      if (b) b.hidden = true;
      document.querySelectorAll(".sim-panel").forEach(function (p) {
        p.hidden = true;
      });
      document.documentElement.classList.remove("sim-mode");
      if (window.ProductExperience) ProductExperience.refresh();
      return;
    }
    document.documentElement.classList.add("sim-mode");
    ensureBanner();
    document.querySelectorAll(".sim-panel").forEach(function (p) {
      p.hidden = false;
    });
    var id = (location.hash || "#HOME-00").replace(/^#/, "").split("?")[0];
    bindScreen(id);
    if (window.ProductExperience) ProductExperience.refresh();
  }

  document.addEventListener("DOMContentLoaded", refresh);
  window.addEventListener("hashchange", refresh);
})();
