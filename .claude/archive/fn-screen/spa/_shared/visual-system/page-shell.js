/**
 * Visual System — Page Shell + Decision Assistant Behavior
 * Flow: Situation → Insight → Reason → Exploration → Understanding → Next step
 * Does not change TruthStore / Decision Graph / Simulation authority
 */
(function (global) {
  "use strict";

  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function qs(name) {
    try {
      return new URLSearchParams(location.search).get(name);
    } catch (e) {
      return null;
    }
  }

  function densityFull() {
    return qs("density") === "full" || qs("legacy") === "1";
  }

  function ensureStage(section) {
    var existing = section.querySelector(".vx-stage");
    if (existing) return existing;
    var main =
      section.querySelector(":scope > main.content") ||
      section.querySelector(":scope > main") ||
      section;
    var stage = document.createElement("div");
    stage.className = "vx-stage vx-page-shell da-stage";
    stage.setAttribute("data-vx-root", section.id);
    stage.setAttribute("data-visual-system", "1");
    stage.setAttribute("data-decision-assistant", "1");
    var after = main.querySelector(":scope > .page-title");
    if (after && after.parentNode === main) after.insertAdjacentElement("afterend", stage);
    else if (main.firstChild) main.insertBefore(stage, main.firstChild);
    else main.appendChild(stage);
    return stage;
  }

  function renderHero(story) {
    return (
      '<section class="vx-l1 vx-hero da-situation" data-vx-level="1" data-vs-pattern="hero-section" data-da="situation" aria-label="Tình huống &amp; điểm cần chú ý">' +
      '<p class="vx-l1__q da-question">' +
      escapeHtml(story.question) +
      "</p>" +
      '<p class="da-insight-kicker">Điểm cần chú ý</p>' +
      '<h2 class="vx-l1__msg da-insight">' +
      escapeHtml(story.message) +
      "</h2>" +
      '<p class="vx-l1__signal da-situation-detail">' +
      escapeHtml(story.signal || "") +
      "</p>" +
      "</section>"
    );
  }

  function renderInsight(story) {
    var html =
      '<section class="vx-l2 vx-insight da-reason" data-vx-level="2" data-vs-pattern="insight-panel" data-da="reason" aria-label="Vì sao">' +
      "<h3>Vì sao quan trọng</h3>" +
      "<p>" +
      escapeHtml(story.why) +
      "</p>";
    if (story.impact) {
      html += '<p class="da-impact"><strong>Ảnh hưởng:</strong> ' + escapeHtml(story.impact) + "</p>";
    }
    html += "</section>";
    return html;
  }

  function renderExploreTease(story) {
    return (
      '<section class="vx-l4-tease vx-simulation-tease da-explore" data-vx-level="4" data-vs-pattern="simulation-panel" data-da="explore" aria-label="Khám phá">' +
      "<h3>" +
      escapeHtml(story.exploreQuestion || "Bạn muốn thử điều gì?") +
      "</h3>" +
      "<p>" +
      escapeHtml(story.explore) +
      "</p>" +
      '<p class="vx-l4-tease__hint">Giải thích trước — kéo giả định bên dưới để xem ý nghĩa kinh doanh.</p>' +
      "</section>"
    );
  }

  function renderNextGuide(story) {
    if (!story.nextSteps || !story.nextSteps.length) return "";
    var html =
      '<section class="da-next" data-da="next" aria-label="Bước suy nghĩ tiếp">' +
      "<h3>Bạn có thể xem tiếp</h3>" +
      "<ul>";
    story.nextSteps.forEach(function (s) {
      html +=
        '<li><span class="da-next__intent">' +
        escapeHtml(s.intent) +
        "</span> " +
        '<a href="' +
        escapeHtml(s.href) +
        '">' +
        escapeHtml(s.label) +
        "</a></li>";
    });
    html += "</ul></section>";
    return html;
  }

  function renderDomainBridge(story) {
    if (!story.domainBridge) return "";
    var b = story.domainBridge;
    return (
      '<section class="da-bridge" data-da="domain" aria-label="Liên hệ miền nghiệp vụ">' +
      '<p class="da-bridge__kicker">Liên hệ nghiệp vụ</p>' +
      "<p><strong>" +
      escapeHtml(b.observation) +
      "</strong></p>" +
      "<p>" +
      escapeHtml(b.causeHint) +
      ' — <a href="' +
      escapeHtml(b.href) +
      '">' +
      escapeHtml(b.linkLabel) +
      "</a></p>" +
      "</section>"
    );
  }

  function promoteSimulation(section, story) {
    var main =
      section.querySelector(":scope > main.content") ||
      section.querySelector(":scope > main");
    if (!main) return;
    var ix = main.querySelector(":scope > .ix-panel");
    var stage = main.querySelector(":scope > .vx-stage");
    if (ix && stage) {
      stage.insertAdjacentElement("afterend", ix);
      ix.classList.add("vx-l4", "vx-simulation", "da-rehearsal");
      ix.setAttribute("data-vs-pattern", "simulation-panel");
      ix.setAttribute("data-da", "rehearsal");
      var h3 = ix.querySelector("h3");
      if (h3 && story && story.exploreQuestion && !h3.getAttribute("data-da-q")) {
        h3.setAttribute("data-da-q", "1");
        h3.textContent = story.exploreQuestion;
      }
      var note = ix.querySelector(".toolbar-note");
      if (note && story && story.explore && !note.getAttribute("data-da-explore")) {
        note.setAttribute("data-da-explore", "1");
        note.textContent = story.explore;
      }
    }
  }

  function placeGuides(section, story) {
    var main =
      section.querySelector(":scope > main.content") ||
      section.querySelector(":scope > main");
    if (!main) return;

    var old = main.querySelectorAll(":scope > .da-next, :scope > .da-bridge");
    for (var i = 0; i < old.length; i++) {
      if (old[i].getAttribute("data-da-mounted") === "1") old[i].remove();
    }

    var nextHtml = renderNextGuide(story);
    var bridgeHtml = renderDomainBridge(story);
    if (!nextHtml && !bridgeHtml) return;

    var wrap = document.createElement("div");
    wrap.className = "da-guides";
    wrap.setAttribute("data-da-mounted", "1");
    wrap.innerHTML = nextHtml + bridgeHtml;

    var ix = main.querySelector(":scope > .ix-panel.da-rehearsal, :scope > .ix-panel");
    var tabs = main.querySelector(":scope > .tabs, :scope > #cf02-tabs");
    var anchor = ix || tabs;
    if (anchor) anchor.insertAdjacentElement("afterend", wrap);
    else {
      var stage = main.querySelector(":scope > .vx-stage");
      if (stage) stage.insertAdjacentElement("afterend", wrap);
      else main.appendChild(wrap);
    }
  }

  function frameCf02Exploration(section, story) {
    if (section.id !== "MAIN-CF-02" || !story) return;
    var main =
      section.querySelector(":scope > main.content") ||
      section.querySelector(":scope > main");
    if (!main) return;
    var tabs = main.querySelector("#cf02-tabs");
    if (!tabs) return;
    var existing = main.querySelector(".da-cf02-explore");
    if (existing) existing.remove();
    var box = document.createElement("div");
    box.className = "da-cf02-explore da-explore-inline";
    box.setAttribute("data-da", "explore");
    box.innerHTML =
      "<h3>" +
      escapeHtml(story.exploreQuestion || "Bạn muốn thử điều gì với dòng tiền?") +
      "</h3>" +
      "<p>" +
      escapeHtml(story.explore || "") +
      "</p>" +
      '<p class="toolbar-note">Sau khi chọn kịch bản: xem điều thay đổi → mức ảnh hưởng → ý nghĩa kinh doanh (khối bên dưới).</p>';
    tabs.insertAdjacentElement("beforebegin", box);
  }

  function discloseEvidence(section) {
    if (densityFull()) return;
    var main =
      section.querySelector(":scope > main.content") ||
      section.querySelector(":scope > main");
    if (!main) return;
    var cx = main.querySelector(":scope > .cx-shell");
    if (cx && !cx.closest("details.vx-l3")) {
      var wrap = document.createElement("details");
      wrap.className = "vx-l3 vx-disclose vx-evidence";
      wrap.setAttribute("data-vx-level", "3");
      wrap.setAttribute("data-vs-pattern", "evidence-panel");
      var sum = document.createElement("summary");
      sum.textContent = "Thông tin hỗ trợ · mục đích đầy đủ · theo dõi nguồn";
      wrap.appendChild(sum);
      cx.parentNode.insertBefore(wrap, cx);
      wrap.appendChild(cx);
    }
    var di = main.querySelector(":scope > .di-ctx");
    if (di) {
      di.classList.add("vx-meta", "vx-audit");
      di.setAttribute("data-vs-pattern", "audit-panel");
    }
    var radar = main.querySelector(":scope > .radar-banner");
    if (radar) radar.classList.add("vx-l2-support", "vx-explanation");
    var kpis = main.querySelector(":scope > .kpis");
    if (kpis) kpis.classList.add("vx-demote-kpis");
  }

  function mount(screenId) {
    /* Product View: no vx-stage museum — screen + modals only */
    if (document.body.classList.contains("fd-product") && !densityFull()) {
      var sectionEarly = document.getElementById(screenId);
      if (sectionEarly) {
        var old = sectionEarly.querySelector(".vx-stage");
        if (old) old.remove();
      }
      return sectionEarly || null;
    }

    var reg = global.VisualSystemRegistry || (global.VisualSystem && VisualSystem.registry);
    if (!reg) return null;
    var story = reg.STORIES[screenId];
    if (!story) return null;
    var section = document.getElementById(screenId);
    if (!section) return null;

    section.setAttribute("data-vx-product", "1");
    section.setAttribute("data-visual-system", "enforced");
    section.setAttribute("data-decision-assistant", "1");

    /* Product Screen System (.dd-*) owns first viewport — do not inject vx collage */
    if (
      section.classList.contains("dd-cash") ||
      section.classList.contains("dd-home") ||
      section.classList.contains("dd-ar") ||
      section.classList.contains("dd-scenario") ||
      section.classList.contains("dd-credit") ||
      section.querySelector(":scope > main .dd-header, .home-board > .dd-header")
    ) {
      var oldStage = section.querySelector(".vx-stage");
      if (oldStage) oldStage.remove();
      return section;
    }

    var p = section.querySelector(".page-title p");
    if (p && !p.getAttribute("data-vx-sub")) {
      p.setAttribute("data-vx-sub", "1");
      p.textContent = story.question;
    }
    var h1 = section.querySelector(".page-title h1");
    if (h1 && !h1.getAttribute("data-da-title")) {
      h1.setAttribute("data-da-title", "1");
      /* Keep short domain label; question lives in L1 */
    }

    if (densityFull()) {
      var st = section.querySelector(".vx-stage");
      if (st) st.remove();
      return section;
    }

    var stage = ensureStage(section);
    stage.innerHTML =
      renderHero(story) +
      '<div class="vx-story-row">' +
      renderInsight(story) +
      renderExploreTease(story) +
      "</div>";

    promoteSimulation(section, story);
    frameCf02Exploration(section, story);
    placeGuides(section, story);
    discloseEvidence(section);
    return section;
  }

  function mountAll() {
    var reg = global.VisualSystemRegistry || (global.VisualSystem && VisualSystem.registry);
    if (!reg) return;
    if (document.body) {
      if (densityFull()) {
        document.body.classList.remove("vx-visual");
        document.body.classList.add("vx-density-full");
      } else {
        document.body.classList.add("vx-visual");
        document.body.classList.remove("vx-density-full");
      }
      document.body.classList.add("da-assistant");
    }
    reg.productIds().forEach(mount);
  }

  global.VisualSystem = global.VisualSystem || {};
  global.VisualSystem.pageShell = {
    mount: mount,
    mountAll: mountAll,
    patterns: {
      hero: "hero-section",
      insight: "insight-panel",
      evidence: "evidence-panel",
      simulation: "simulation-panel",
      audit: "audit-panel",
      explanation: "explanation-panel",
      next: "next-guide",
      domain: "domain-bridge",
    },
  };
})(typeof window !== "undefined" ? window : globalThis);
