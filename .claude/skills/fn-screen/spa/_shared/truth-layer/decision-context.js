/**
 * Decision Context — shared component for ALL screens
 *
 * Architecture:
 *   Design Intelligence → TruthStore → PresentationModel → Decision Context → Detail Analysis
 *
 * Rules:
 * - Screens MUST NOT invent status / confidence / recommendation / decision delta
 * - Detail HTML below is supporting / demo operational only
 * - When TruthStore.loadVerified(payload): this strip updates everywhere — no SPA rewrite
 *
 * HOME-00 uses expanded brief (#di-home-brief); OBSERVE-00 IS the full context page.
 * All other screens get the compact .di-ctx strip (same View Model).
 */
(function (global) {
  "use strict";

  var SKIP_MOUNT = {
    "HOME-00": true, // expanded brief = same model
    "OBSERVE-00": true, // full decision page
  };

  var TEMPLATE =
    '<div class="di-ctx__head">' +
    '<div class="di-ctx__head-left">' +
    '<strong class="di-ctx__title">Ngữ cảnh quyết định</strong>' +
    '<span class="di-ctx__mode" data-di-ctx="mode">—</span>' +
    "</div>" +
    '<a class="di-ctx__link" href="#OBSERVE-00">Xem đầy đủ hỗ trợ quyết định</a>' +
    "</div>" +
    '<div class="di-ctx__grid">' +
    '<div class="di-ctx__cell"><span>Trạng thái DN</span><strong data-di-ctx="status">—</strong></div>' +
    '<div class="di-ctx__cell"><span>Mức độ tin cậy</span><strong data-di-ctx="confidence">—</strong></div>' +
    '<div class="di-ctx__cell"><span>So với đánh giá trước</span><strong data-di-ctx="change">—</strong></div>' +
    '<div class="di-ctx__cell"><span>Bằng chứng</span><strong data-di-ctx="evidence">—</strong></div>' +
    "</div>" +
    '<p class="di-ctx__basis"><span>Căn cứ:</span> <strong data-di-ctx="basis">—</strong></p>' +
    '<p class="di-ctx__rec" data-di-ctx="recommend">—</p>' +
    '<p class="di-ctx__note">' +
    '<span data-di-ctx="processing">—</span>' +
    " · Phân tích bên dưới là dữ liệu vận hành minh họa — không thay thế kết luận từ khối này." +
    "</p>";

  function setText(root, key, text) {
    var nodes = root.querySelectorAll('[data-di-ctx="' + key + '"]');
    for (var i = 0; i < nodes.length; i++) {
      nodes[i].textContent = text == null || text === "" ? "—" : String(text);
    }
  }

  function fill(root, view, store) {
    if (!root || !view) return;
    setText(root, "mode", store && store.isDemo() ? "Minh họa" : "Đã gắn bằng chứng gốc");
    setText(root, "status", view.entityStatus);
    setText(root, "confidence", view.confidenceText);
    setText(root, "change", view.changeVsPrior);
    setText(root, "evidence", view.evidenceStatus);
    setText(root, "basis", view.evidenceBasis);
    setText(root, "recommend", view.recommendation);
    setText(root, "processing", view.processingText);
    root.classList.toggle("di-ctx--demo", !!(store && store.isDemo()));
    root.classList.toggle("di-ctx--verified", !!(store && !store.isDemo()));
  }

  function mountOne(section) {
    var id = section.id;
    if (!id || SKIP_MOUNT[id]) return null;
    var existing = section.querySelector(":scope > .di-ctx, :scope > main .di-ctx");
    if (existing) return existing;

    var host =
      section.querySelector(":scope > main.content") ||
      section.querySelector(":scope > main") ||
      section;

    var el = document.createElement("div");
    el.className = "di-ctx";
    el.setAttribute("data-di-ctx-root", id);
    el.setAttribute("role", "region");
    el.setAttribute("aria-label", "Ngữ cảnh hỗ trợ quyết định (chung toàn SPA)");
    el.innerHTML = TEMPLATE;

    var pageTitle = host.querySelector(":scope > .page-title");
    if (pageTitle && pageTitle.parentNode === host) {
      if (pageTitle.nextSibling) {
        host.insertBefore(el, pageTitle.nextSibling);
      } else {
        host.appendChild(el);
      }
    } else if (host.firstChild) {
      host.insertBefore(el, host.firstChild);
    } else {
      host.appendChild(el);
    }

    section.setAttribute("data-screen-role", "detail-analysis");
    section.setAttribute("data-decision-source", "TruthStore");
    return el;
  }

  function demoteLegacyDecisionChrome(root) {
    root = root || document;
    /* CERT badge → Minh họa (không giả xác nhận thực tế) */
    var certs = root.querySelectorAll(".badge-cert");
    for (var i = 0; i < certs.length; i++) {
      var c = certs[i];
      if (c.getAttribute("data-di-demoted") === "1") continue;
      c.classList.remove("badge-cert");
      c.classList.add("badge-muted");
      c.textContent = "Minh họa";
      c.setAttribute("data-di-demoted", "1");
      c.title = "Số liệu minh họa — chưa phải hồ sơ đã xác minh";
    }
    /* Kỳ CERT → Kỳ tham chiếu */
    var metas = root.querySelectorAll(".ri-meta-row, .content");
    for (var m = 0; m < metas.length; m++) {
      walkTextReplace(metas[m], /Kỳ CERT/g, "Kỳ tham chiếu");
      walkTextReplace(metas[m], /chỉ CERT/g, "đã chốt (minh họa)");
      walkTextReplace(metas[m], /Nguồn: G4 BCTC · chỉ CERT/g, "Nguồn: BCTC · đã chốt (minh họa)");
    }
    /* radar-banner = cue phân tích, không phải nguồn kết luận */
    var banners = root.querySelectorAll(".radar-banner");
    for (var b = 0; b < banners.length; b++) {
      var ban = banners[b];
      if (ban.getAttribute("data-di-role") === "supporting") continue;
      ban.setAttribute("data-di-role", "supporting");
      ban.classList.add("di-supporting-cue");
      if (!ban.querySelector(".di-supporting-tag")) {
        var tag = document.createElement("span");
        tag.className = "di-supporting-tag";
        tag.textContent = "Phân tích hỗ trợ · minh họa";
        ban.insertBefore(tag, ban.firstChild);
      }
    }
  }

  function walkTextReplace(node, re, replacement) {
    if (!node) return;
    var walker = document.createTreeWalker(node, NodeFilter.SHOW_TEXT, null);
    var n;
    while ((n = walker.nextNode())) {
      if (!n.nodeValue) continue;
      var next = n.nodeValue.replace(re, replacement);
      if (next !== n.nodeValue) n.nodeValue = next;
    }
  }

  var DecisionContext = {
    TEMPLATE_VERSION: "1.0",

    mountAll: function () {
      var sections = document.querySelectorAll("section.screen-section");
      for (var i = 0; i < sections.length; i++) {
        mountOne(sections[i]);
      }
      demoteLegacyDecisionChrome(document);
      return DecisionContext;
    },

    renderAll: function () {
      if (!global.TruthStore || !global.PresentationModel) return;
      var view = PresentationModel.toExecutiveView(TruthStore);
      if (!view) return;

      var roots = document.querySelectorAll(".di-ctx");
      for (var i = 0; i < roots.length; i++) {
        fill(roots[i], view, TruthStore);
      }

      /* HOME expanded brief — same View Model (HOME is entry, not a second system) */
      var home = document.getElementById("di-home-brief");
      if (home) {
        setBiz(home, "data-home-biz", "status", view.entityStatus);
        setBiz(home, "data-home-biz", "confidence", view.confidenceText);
        setBiz(home, "data-home-biz", "change", view.changeVsPrior);
        setBiz(home, "data-home-biz", "evidence", view.evidenceStatus);
        setBiz(home, "data-home-biz", "recommend", view.recommendation);
        setBiz(home, "data-home-biz", "processing", view.processingText);
        home.setAttribute("data-decision-source", "TruthStore");
      }
    },

    refresh: function () {
      DecisionContext.mountAll();
      DecisionContext.renderAll();
    },
  };

  function setBiz(root, attr, id, text) {
    var n = root.querySelector("[" + attr + "='" + id + "']");
    if (n) n.textContent = text == null || text === "" ? "—" : String(text);
  }

  global.DecisionContext = DecisionContext;
})(typeof window !== "undefined" ? window : globalThis);
