/**
 * End-user UX Gate — recursive checks for Financial Decision Dashboard
 * Pass = manager can answer 5 questions from DOM on product screens.
 * Does not expand domains. Visible strip for agent/browser validation.
 */
(function (global) {
  "use strict";

  var PRODUCT = ["HOME-00", "MAIN-CF-01", "MAIN-CF-02", "MAIN-APAR-01", "MAIN-CFO-04"];

  function $(id) {
    return document.getElementById(id);
  }

  function visible(el) {
    if (!el) return false;
    if (el.hidden || el.getAttribute("aria-hidden") === "true") return false;
    var st = window.getComputedStyle(el);
    return st.display !== "none" && st.visibility !== "hidden" && st.opacity !== "0";
  }

  function screenChecks(id) {
    var section = $(id);
    if (!section) return { id: id, pass: false, fails: ["missing section"] };
    var fails = [];
    var header = section.querySelector(".dd-header h1");
    if (!header || !String(header.textContent || "").trim()) fails.push("Q1 missing Decision Header");
    var pos = section.querySelector(".dd-position, #home-position-body, #cf01-position-body, #cf02-position-body, #apar01-position-body, #cfo04-position-body");
    if (!pos) fails.push("Q2 missing Position");
    if (id !== "HOME-00") {
      var chart = section.querySelector(".chart-host, [id^='ech-chart']");
      if (!chart) fails.push("Q3 missing Chart");
    }
    if (id === "MAIN-CF-01" || id === "MAIN-CF-02" || id === "MAIN-APAR-01" || id === "MAIN-CFO-04") {
      var impact = section.querySelector(".dd-impact, [id$='-impact-body']");
      if (!impact) fails.push("Q4 missing Before/After Impact");
      var slider = section.querySelector('input[type="range"], #cf02-tabs .tab');
      if (!slider) fails.push("Q4 missing scenario control");
    }
    var actions = section.querySelector(".dd-actions");
    if (!actions || !actions.querySelector("a.btn")) fails.push("Q5 missing Actions");
    /* Presentation debt still visible? */
    var bad = section.querySelector("main > .biz-read:not([hidden]), main > .radar-banner:not([hidden])");
    if (bad && visible(bad) && !section.classList.contains("dd-home")) {
      fails.push("Presentation chrome still visible in L1");
    }
    return { id: id, pass: fails.length === 0, fails: fails };
  }

  function showStrip() {
    return /(?:\?|&)uxgate=1(?:&|$)/.test(location.search || "");
  }

  function runAll() {
    var results = PRODUCT.map(screenChecks);
    var pass = results.every(function (r) {
      return r.pass;
    });
    global.__UX_ENDUSER_GATE__ = { pass: pass, results: results };
    var strip = $("ux-enduser-gate-strip");
    /* Product UI: never show gate strip unless ?uxgate=1 (dev only) */
    if (!showStrip()) {
      if (strip) strip.remove();
      return global.__UX_ENDUSER_GATE__;
    }
    if (!strip) {
      strip = document.createElement("div");
      strip.id = "ux-enduser-gate-strip";
      strip.className = "ux-gate-strip";
      document.body.appendChild(strip);
    }
    strip.setAttribute("data-pass", pass ? "1" : "0");
    var bits = results.map(function (r) {
      return r.id.replace("MAIN-", "") + ":" + (r.pass ? "PASS" : "FAIL");
    });
    strip.innerHTML =
      "<strong>UX Gate " +
      (pass ? "PASS" : "FAIL") +
      "</strong> " +
      bits.join(" · ") +
      (pass
        ? ""
        : " — " +
          results
            .filter(function (r) {
              return !r.pass;
            })
            .map(function (r) {
              return r.id + "[" + r.fails.join("; ") + "]";
            })
            .join(" | "));
    return global.__UX_ENDUSER_GATE__;
  }

  function boot() {
    document.body.classList.add("fd-product");
    var leftover = $("ux-enduser-gate-strip");
    if (leftover && !showStrip()) leftover.remove();
    setTimeout(runAll, 400);
    setTimeout(runAll, 1200);
    window.addEventListener("hashchange", function () {
      setTimeout(runAll, 200);
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();

  global.UxEnduserGate = { runAll: runAll, screenChecks: screenChecks };
})(typeof window !== "undefined" ? window : globalThis);
