/**
 * FD fixture binder — SOURCE↔UI pair (demo).
 * Screens call FdFixture.apply(id, data) after loading embedded contract snapshots
 * that MUST match mock/api/*.json shape (asOf, sourceClass, baseline, live, links).
 */
(function (global) {
  "use strict";
  function setText(sel, text) {
    var el = typeof sel === "string" ? document.querySelector(sel) : sel;
    if (el) el.textContent = text;
  }
  function setHtml(sel, html) {
    var el = typeof sel === "string" ? document.querySelector(sel) : sel;
    if (el) el.innerHTML = html;
  }
  global.FdFixture = {
    version: "1.0",
    setText: setText,
    setHtml: setHtml,
    /** Stamp asOf + source chip on a host */
    stampSource: function (hostSel, meta) {
      var host = typeof hostSel === "string" ? document.querySelector(hostSel) : hostSel;
      if (!host || !meta) return;
      var asOf = host.querySelector("[data-fd-ngay-tham-chieu], [data-fd-asof]") || host;
      if (asOf.hasAttribute && (asOf.hasAttribute("data-fd-ngay-tham-chieu") || asOf.hasAttribute("data-fd-asof"))) {
        asOf.textContent = meta.asOf || meta.periodId || "";
      }
      var chip = host.querySelector("[data-fd-source-chip]");
      if (chip) {
        chip.textContent = (meta.sourceClass || "?") + (meta.source ? " · " + meta.source : "");
        chip.className = "badge badge-source";
      }
    }
  };
})(window);
