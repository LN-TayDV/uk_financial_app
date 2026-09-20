/**
 * Legacy Experience Simplification — Phase 1 mark + Phase 2 collapse
 * Does NOT add Decision Dashboard features.
 * Escape: ?legacy=1 or ?density=full
 */
(function (global) {
  "use strict";

  function qs(name) {
    try {
      return new URLSearchParams(location.search).get(name);
    } catch (e) {
      return null;
    }
  }

  function escapeOn() {
    return qs("legacy") === "1" || qs("density") === "full";
  }

  function mark(el, action, reason) {
    if (!el) return;
    el.setAttribute("data-legacy-status", "OBSOLETE");
    el.setAttribute("data-legacy-action", action);
    if (reason) el.setAttribute("data-legacy-reason", reason);
  }

  function wrapDisclose(el, summaryText, action) {
    if (!el || el.closest("details.legacy-disclose")) return;
    /* Product View: keep node in DOM for ProductModals; do not add L1 accordion */
    if (document.body.classList.contains("fd-product") && !escapeOn()) {
      mark(el, action || "MOVE_TO_AUDIT", summaryText);
      el.setAttribute("data-legacy-phase", "2");
      el.classList.add("fd-modal-source");
      return;
    }
    mark(el, action || "MOVE_TO_AUDIT", summaryText);
    el.setAttribute("data-legacy-phase", "2");
    var details = document.createElement("details");
    details.className = "legacy-disclose vx-disclose";
    details.setAttribute("data-legacy-phase", "2");
    var sum = document.createElement("summary");
    sum.textContent = summaryText || "Chi tiết / thông tin kỹ thuật (không cần để quyết định)";
    var parent = el.parentNode;
    parent.insertBefore(details, el);
    details.appendChild(sum);
    details.appendChild(el);
  }

  function collapse(el, reason) {
    if (!el) return;
    mark(el, "COLLAPSE", reason);
    el.setAttribute("data-legacy-phase", "2");
    el.classList.add("legacy-collapsed");
  }

  function demoteKpis(root, keep) {
    if (!root) return;
    mark(root, "COLLAPSE", "KPI wall");
    root.setAttribute("data-legacy-phase", "2");
    root.classList.add("legacy-kpi-demote");
    root.setAttribute("data-legacy-keep", String(keep || 2));
    var kpis = root.querySelectorAll(":scope > .kpi");
    for (var i = 0; i < kpis.length; i++) {
      if (i >= keep) {
        kpis[i].classList.add("legacy-collapsed");
        mark(kpis[i], "COLLAPSE", "excess KPI");
        kpis[i].setAttribute("data-legacy-phase", "2");
      }
    }
  }

  function simplifyCf01(section) {
    var main = section.querySelector("main");
    if (!main) return;
    wrapDisclose(main.querySelector(":scope > .ri-meta-row"), "Nguồn & thời điểm số liệu", "MOVE_TO_AUDIT");
    /* Compact situation strip; avoid double slide with live impact */
    var pageRead = main.querySelector(":scope > .biz-read");
    if (pageRead) {
      pageRead.classList.add("fd-situation-compact");
      mark(pageRead, "MERGE", "Situation strip — numbers below");
    }
    var overview = section.querySelector("#panel-overview");
    if (overview) {
      var hero = overview.querySelector(":scope > .card.ok");
      mark(hero, "MERGE", "Duplicates KPI headline");
      demoteKpis(overview.querySelector(":scope > .kpis"), 2);
      var grids = overview.querySelectorAll(":scope > .grid-2");
      if (grids[1]) wrapDisclose(grids[1], "Biểu đồ bổ sung", "COLLAPSE");
      var tables = overview.querySelectorAll(":scope > .card .table-wrap, :scope > .card");
      /* transaction card often last large card — mark second table card if present */
    }
    var add = section.querySelector("#panel-add");
    wrapDisclose(add, "Thêm tài khoản (cấu hình)", "MOVE_TO_AUDIT");
    section.querySelectorAll(".panel .kpis").forEach(function (k, idx) {
      if (idx === 0) return; /* overview handled */
      demoteKpis(k, 2);
    });
  }

  function simplifyCf02(section) {
    var main = section.querySelector("main");
    if (!main) return;
    wrapDisclose(main.querySelector(":scope > .ri-meta-row"), "Nhóm rủi ro & nguồn giả định", "MOVE_TO_AUDIT");
    /* Keep #cf02-scenario-banner live (CashExperience paints it). Collapse static page biz-read instead. */
    var pageReads = main.querySelectorAll(":scope > .biz-read");
    pageReads.forEach(function (el) {
      if (el.id === "cf02-scenario-banner") return;
      collapse(el, "Static slide banner — evidence below");
    });
    /* Collapse duplicate per-panel biz-read under scenario panels (keep first metrics) */
    section.querySelectorAll(".panel > .biz-read").forEach(function (el) {
      collapse(el, "Duplicate scenario prose — use live banner + table");
    });
    var side = section.querySelector("#panel-coso .side-panel");
    if (side) {
      var cards = side.querySelectorAll(".x-card");
      for (var i = 3; i < cards.length; i++) collapse(cards[i], "Excess summary card");
      var hist = side.querySelector("h3");
      /* collapse historical block: find h3 Số thực tế */
      var hs = side.querySelectorAll("h3");
      for (var h = 0; h < hs.length; h++) {
        if (/Số thực tế|12 tháng/i.test(hs[h].textContent || "")) {
          var blockStart = hs[h];
          var wrap = document.createElement("div");
          wrap.className = "legacy-audit-chunk";
          var n = blockStart.nextSibling;
          blockStart.parentNode.insertBefore(wrap, blockStart);
          wrap.appendChild(blockStart);
          while (n && !(n.nodeType === 1 && n.tagName === "H3")) {
            var next = n.nextSibling;
            wrap.appendChild(n);
            n = next;
          }
          /* also pull following table-wrap / notes until hr or btn */
          wrapDisclose(wrap, "Số thực tế 12 tháng & phương pháp (audit)", "MOVE_TO_AUDIT");
          break;
        }
      }
    }
  }

  function simplifyApar01(section) {
    var main = section.querySelector("main");
    if (!main) return;
    wrapDisclose(main.querySelector(":scope > .ri-meta-row"), "Chỉ số phụ (thời gian thu / chu kỳ)", "MOVE_TO_AUDIT");
    demoteKpis(main.querySelector(":scope > .kpis"), 2);
    var grid2 = main.querySelector(":scope > .grid-2");
    wrapDisclose(grid2, "Lịch sử 24 tháng & biểu đồ bổ sung", "MOVE_TO_AUDIT");
  }

  function simplifyApar02(section) {
    var main = section.querySelector("main");
    if (!main) return;
    wrapDisclose(main.querySelector(":scope > .ri-meta-row"), "Nguồn tham khảo", "MOVE_TO_AUDIT");
    demoteKpis(main.querySelector(":scope > .kpis"), 2);
    var xstrip = main.querySelector(".grid-3");
    if (xstrip && xstrip.querySelector(".x-card")) {
      wrapDisclose(xstrip, "Lịch dạng thẻ (trùng bảng bên dưới)", "COLLAPSE");
    }
    var grid2 = main.querySelector(":scope > .grid-2");
    wrapDisclose(grid2, "Lịch sử DPO 24 tháng & biểu đồ", "MOVE_TO_AUDIT");
  }

  function simplifyCfo02(section) {
    var main = section.querySelector("main");
    if (!main) return;
    wrapDisclose(main.querySelector(".ri-meta-row"), "Meta kỳ / nguồn", "MOVE_TO_AUDIT");
    wrapDisclose(main.querySelector(".ri-disclaimer"), "Ghi chú phương pháp / pháp lý chi tiết", "MOVE_TO_AUDIT");
    /* duplicate bank-grade card: heuristic — card-h containing bank-grade or KPI trùng */
    main.querySelectorAll(".card").forEach(function (c) {
      var h = (c.querySelector(".card-h") || {}).textContent || "";
      if (/bank-grade|KPI hạn chế|cùng bộ covenant/i.test(h)) collapse(c, "Duplicate covenant KPI wall");
      if (/X1|X2|Altman chi tiết|Merton|KMV/i.test(h)) wrapDisclose(c, "Chi tiết mô hình (audit)", "MOVE_TO_AUDIT");
    });
    var period = main.querySelector(".period-bar");
    if (period) collapse(period, "Stub / secondary until wired");
  }

  function simplifyCfo04(section) {
    var main = section.querySelector("main");
    if (!main) return;
    wrapDisclose(main.querySelector(".ri-meta-row"), "Plan Δ / meta", "MOVE_TO_AUDIT");
    main.querySelectorAll(".ix-panel, .card, .panel").forEach(function (c) {
      var t = (c.textContent || "").slice(0, 200);
      var h = (c.querySelector("h3, .card-h") || {}).textContent || "";
      if (/Lease|thuê tài chính|ma trận nhạy|sensitivity/i.test(h + t)) {
        wrapDisclose(c, "Tham khảo nâng cao (audit)", "MOVE_TO_AUDIT");
      }
    });
  }

  function simplifyCfo05(section) {
    var main = section.querySelector("main");
    if (!main) return;
    demoteKpis(main.querySelector(":scope > .kpis, .kpis"), 2);
    var banners = main.querySelectorAll(".banner-warn, .radar-banner");
    for (var i = 1; i < banners.length; i++) collapse(banners[i], "Duplicate VB-11 / radar message");
    if (banners[0]) mark(banners[0], "MERGE", "Keep one legal note");
    main.querySelectorAll(".card").forEach(function (c) {
      var h = (c.querySelector(".card-h") || {}).textContent || "";
      if (/Đề xuất|thứ tự|xếp hạng|Proposal/i.test(h)) collapse(c, "Ranking without real DN limits");
      if (/8 quý|8Q|chuỗi dư nợ/i.test(h)) wrapDisclose(c, "Chuỗi dư nợ chi tiết (audit)", "MOVE_TO_AUDIT");
    });
  }

  var HANDLERS = {
    "MAIN-CF-01": simplifyCf01,
    "MAIN-CF-02": simplifyCf02,
    "MAIN-APAR-01": simplifyApar01,
    "MAIN-APAR-02": simplifyApar02,
    "MAIN-CFO-02": simplifyCfo02,
    "MAIN-CFO-04": simplifyCfo04,
    "MAIN-CFO-05": simplifyCfo05,
  };

  function run() {
    if (!document.body) return;
    document.body.classList.add("legacy-simplify");
    if (escapeOn()) {
      document.body.classList.add("legacy-escape");
      return;
    }
    document.body.classList.remove("legacy-escape");
    Object.keys(HANDLERS).forEach(function (id) {
      var section = document.getElementById(id);
      if (!section) return;
      section.setAttribute("data-legacy-audit", "1");
      try {
        HANDLERS[id](section);
      } catch (e) {
        console.warn("[legacy-simplify]", id, e);
      }
    });
  }

  global.LegacySimplify = { run: run, mark: mark };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () {
      setTimeout(run, 180);
    });
  } else {
    setTimeout(run, 180);
  }
})(typeof window !== "undefined" ? window : globalThis);
