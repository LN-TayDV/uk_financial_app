/**
 * P3 — CTA Constitution correction
 * Rewrites link text/context for DEFER / FORM / G-HUB targets.
 * Routes preserved. No TruthStore / Decision changes.
 */
(function () {
  "use strict";

  var DEFER_RE = /#(MAIN-CFO-03|MAIN-CFO-06|MAIN-CFO-07|MAIN-CFO-09|MAIN-CF-04|SET-CF-03)\b/i;
  var AUDIT_RE = /#(MAIN-FORM-01|MAIN-FORM-02|SET-FORM-01|SET-FORM-02|MAIN-DATA-01|SET-DATA-01|SET-DATA-02|MAIN-SIIF-00)\b/i;

  function screenFromHref(href) {
    if (!href) return "";
    var m = href.match(/#([A-Za-z0-9_-]+)/);
    return m ? m[1] : "";
  }

  function plainTextOnly(a) {
    return a.children.length === 0;
  }

  function applyOne(a) {
    if (a.getAttribute("data-cta-context") === "1") return;
    /* Skip sidebar nav — already classified */
    if (a.classList.contains("nav-item") || a.classList.contains("nav-top-item")) return;

    var href = a.getAttribute("href") || "";
    var sid = screenFromHref(href);
    if (!sid) return;

    if (DEFER_RE.test(href)) {
      var dref =
        window.SimulationAdapter &&
        SimulationAdapter.relatedReference({ type: "DEFER", screenId: sid });
      if (plainTextOnly(a)) {
        a.textContent = (dref && dref.labelVi) || "Xem tham chiếu mô phỏng (DEFER)";
      }
      a.title = "Tham chiếu mô phỏng · không nằm trên Decision path · route giữ nguyên";
      a.classList.add("cta-sim-ref");
      a.setAttribute("data-cta-context", "1");
      a.setAttribute("data-cta-kind", "defer-reference");
      return;
    }

    if (AUDIT_RE.test(href)) {
      var aref =
        window.SimulationAdapter &&
        SimulationAdapter.relatedReference({ type: "AUDIT", screenId: sid });
      var t = (a.textContent || "").trim();
      if (plainTextOnly(a)) {
        if (/Mở FORM|FORM #|FORM Phase|\? FORM|Mở Policy inbox|DATA-01\s*→/i.test(t)) {
          a.textContent = (aref && aref.labelVi) || "Mở tham chiếu Audit";
        } else if (/^Input Hub$/i.test(t) || /^DATA-01$/i.test(t)) {
          a.textContent = "Tham chiếu Audit · hub tín hiệu";
        } else if (/^←\s*Hub/i.test(t) || /^←\s*Ma trận/i.test(t)) {
          a.textContent = "← Tham chiếu Audit · hub";
        } else if (/→\s*Xem MAIN-CFO/i.test(t)) {
          /* shouldn't hit audit */ 
        }
      }
      a.title = "Tham chiếu Audit / kỹ thuật · không phải Evidence hay Decision";
      a.classList.add("cta-audit-ref");
      a.setAttribute("data-cta-context", "1");
      a.setAttribute("data-cta-kind", "audit-reference");
    }
  }

  function run() {
    document.querySelectorAll('a[href*="#"]').forEach(applyOne);
  }

  document.addEventListener("DOMContentLoaded", run);
  window.addEventListener("hashchange", run);
})();
