/**
 * Compat shim — Decision Rehearsal lives in:
 *   domain-adapters.js + bind-rehearsal.js + interaction-engine.js
 * Kept so older docs / runners that reference bind-interaction.js still resolve.
 */
(function () {
  "use strict";
  if (typeof globalThis.BindRehearsal !== "undefined") {
    globalThis.BindInteraction = globalThis.BindRehearsal;
  }
})();
