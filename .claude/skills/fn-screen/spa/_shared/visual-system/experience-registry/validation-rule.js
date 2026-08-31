/**
 * Validation Rules — Product Experience Operating System
 */
(function (global) {
  "use strict";

  var FORBIDDEN_UI = [
    "TruthStore",
    "Decision Context",
    "Simulation World",
    "ScenarioState",
    "Domain Adapter",
    "InteractionEngine",
    "REFERENCE_ONLY",
  ];

  var AUTHORITY = ["approved", "verified", "confirmed", "finalDecision"];

  function languageOk(text) {
    if (!text) return true;
    return !FORBIDDEN_UI.some(function (t) {
      return String(text).indexOf(t) !== -1;
    });
  }

  function authorityOk(obj) {
    var blob = JSON.stringify(obj || {});
    return !AUTHORITY.some(function (k) {
      return new RegExp('"' + k + '"\\s*:\\s*true').test(blob);
    });
  }

  function contractShape(c) {
    var need = [
      "screen",
      "domain",
      "userQuestion",
      "purpose",
      "story",
      "visualPattern",
      "interaction",
      "nextAction",
      "testCase",
    ];
    var missing = need.filter(function (k) {
      return c[k] == null || c[k] === "";
    });
    return { ok: missing.length === 0, missing: missing };
  }

  function journeyOk(c) {
    return {
      entry: !!(c.purpose && c.userQuestion),
      understanding: !!(c.story && c.story.mainStory),
      exploration: !!(c.interaction && c.interaction.meaningful),
      traceability: !!(c.story && c.story.levels && c.story.levels.L3),
      continuation: !!(c.nextAction && c.nextAction.length),
    };
  }

  global.ExperienceValidationRule = {
    FORBIDDEN_UI: FORBIDDEN_UI,
    languageOk: languageOk,
    authorityOk: authorityOk,
    contractShape: contractShape,
    journeyOk: journeyOk,
  };
})(typeof window !== "undefined" ? window : globalThis);
