/**
 * Visual Constitution runtime — delegates to Visual Design System (enforced)
 * Escape: ?density=full | ?legacy=1
 * Keeps VisualConstitution.STORIES alias for older tests
 */
(function (global) {
  "use strict";

  function boot() {
    if (global.VisualSystem && VisualSystem.pageShell) {
      VisualSystem.pageShell.mountAll();
      if (typeof setTimeout === "function") {
        setTimeout(function () {
          VisualSystem.pageShell.mountAll();
        }, 400);
        setTimeout(function () {
          VisualSystem.pageShell.mountAll();
        }, 1100);
      }
    }
  }

  if (typeof document !== "undefined" && document.addEventListener) {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
    else boot();
  }
  if (typeof window !== "undefined" && window.addEventListener) {
    window.addEventListener("hashchange", function () {
      if (global.VisualSystem && VisualSystem.pageShell) {
        var id = (location.hash || "#HOME-00").replace(/^#/, "").split("?")[0];
        VisualSystem.pageShell.mount(id);
      }
    });
  }

  var reg = global.VisualSystemRegistry;
  global.VisualConstitution = {
    STORIES: reg ? reg.STORIES : {},
    levels: ["L1", "L2", "L3", "L4"],
    mountAll: function () {
      if (global.VisualSystem && VisualSystem.pageShell) VisualSystem.pageShell.mountAll();
    },
    mountScreen: function (id) {
      if (global.VisualSystem && VisualSystem.pageShell) VisualSystem.pageShell.mount(id);
    },
  };
})(typeof window !== "undefined" ? window : globalThis);
