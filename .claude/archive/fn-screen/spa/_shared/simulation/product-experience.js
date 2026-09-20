/**
 * SPA Product Mode — user journey UX (Language Boundary Part 5)
 * Internal: SimulationWorld.PRODUCT_JOURNEYS · External: business Vietnamese
 * Never writes TruthStore. Never invents Primary / authority.
 */
(function () {
  "use strict";

  var ROLE_UI = {
    Decision: "Bắt đầu",
    Domain: "Phân tích",
    Scenario: "Kịch bản",
    Evidence: "Thông tin tham khảo",
    Rehearsal: "Thử phương án",
    Observe: "Hồ sơ quyết định",
    Risk: "Rủi ro liên quan",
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

  function currentScreen() {
    return (location.hash || "#HOME-00").replace(/^#/, "").split("?")[0];
  }

  function roleLabel(role) {
    return ROLE_UI[role] || role;
  }

  function bindDomainRail(screenId) {
    /* DELETE: journey wizard — sidebar navigates; screen content decides */
    var section = document.getElementById(screenId);
    if (!section) return;
    section.querySelectorAll(".px-rail-host, .px-rail").forEach(function (el) {
      el.remove();
    });
  }

  function renderHomeProduct() {
    var root = document.getElementById("px-home-product");
    if (!root || !window.SimulationWorld) return;

    var world = SimulationWorld.WORLD || {};
    var journeys = SimulationWorld.PRODUCT_JOURNEYS || {};
    var mode = simOn()
      ? "Đang xem với số liệu mẫu"
      : "Hỗ trợ quyết định";
    var recEl = document.querySelector("[data-home-biz='recommend']");
    var recText = (recEl && recEl.textContent && recEl.textContent.trim()) || "";
    if (!recText || recText === "—") {
      recText =
        (journeys.receivable && journeys.receivable.nextActionHint) ||
        "Chọn một hướng phân tích bên dưới để tiếp tục.";
    }

    var html = "";
    html += '<div class="px-context" id="px-product-context">';
    html += '<span class="px-context__mode">' + escapeHtml(mode) + "</span>";
    html +=
      '<span class="px-context__meta">' +
      escapeHtml(world.entityLabel || "Doanh nghiệp mẫu") +
      " · kỳ " +
      escapeHtml(world.period || "") +
      "</span>";
    html +=
      '<span class="px-context__note">Chưa dùng để phê duyệt hay xác minh hồ sơ thật</span>';
    html += "</div>";

    html += '<div class="px-next" id="px-next-action">';
    html += '<p class="px-next__label">Việc nên làm tiếp</p>';
    html += '<p class="px-next__text">' + escapeHtml(recText) + "</p>";
    html +=
      '<div class="px-next__actions"><a class="btn btn-primary" href="#MAIN-APAR-01">Bắt đầu: Công nợ</a>';
    html += '<a class="btn" href="#MAIN-CF-01">Hoặc: Thanh khoản</a>';
    html +=
      '<a class="btn" href="#OBSERVE-00">Xem hồ sơ hỗ trợ quyết định</a></div>';
    html += "</div>";

    html += '<div class="px-domains" aria-label="Hướng phân tích">';
    html +=
      '<p class="px-domains__kicker">Chọn hướng xem — mỗi hướng trả lời một câu hỏi quyết định</p>';
    html += '<div class="px-domains__grid">';

    Object.keys(journeys).forEach(function (key) {
      var j = journeys[key];
      var entry = j.steps[1] || j.steps[0];
      html += '<article class="px-domain">';
      html += "<h3>" + escapeHtml(j.label) + "</h3>";
      html += "<p>" + escapeHtml(j.question) + "</p>";
      html +=
        '<p class="px-domain__path">' +
        j.steps
          .map(function (s) {
            return escapeHtml(s.label);
          })
          .join(" → ") +
        "</p>";
      html +=
        '<a class="btn btn-primary" href="#' +
        escapeHtml(entry.screenId) +
        '">Xem: ' +
        escapeHtml(j.label) +
        "</a>";
      html += "</article>";
    });

    html += "</div></div>";
    root.innerHTML = html;
  }

  function refresh() {
    renderHomeProduct();
    var id = currentScreen();
    if (window.SimulationWorld && SimulationWorld.PRODUCT_JOURNEYS) {
      Object.keys(SimulationWorld.PRODUCT_JOURNEYS).forEach(function (key) {
        SimulationWorld.PRODUCT_JOURNEYS[key].steps.forEach(function (s) {
          if (s.screenId === id) bindDomainRail(id);
        });
      });
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    refresh();
    setTimeout(renderHomeProduct, 400);
  });
  window.addEventListener("hashchange", refresh);

  globalThis.ProductExperience = {
    refresh: refresh,
  };
})();
