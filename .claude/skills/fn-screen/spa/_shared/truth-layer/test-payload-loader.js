/**
 * Test payload loader — QA only, NOT live M-003 Primary
 *
 * Usage: spa.html?truthCase=1 | 2 | 3
 *   1 = No Delta (normal path)
 *   2 = Blocked (restriction, no release)
 *   3 = Major Decision Candidate
 *
 * Also: ?truthCase=demo → reload demo dataset
 * Clears with: remove query / hard refresh without param
 */
(function (global) {
  "use strict";

  var CASE_FILES = {
    "1": "test-payloads/case-1-no-delta.json",
    "2": "test-payloads/case-2-blocked-no-release.json",
    "3": "test-payloads/case-3-major-candidate.json",
  };

  function param(name) {
    try {
      var m = new RegExp("[?&]" + name + "=([^&]*)").exec(location.search);
      return m ? decodeURIComponent(m[1]) : null;
    } catch (e) {
      return null;
    }
  }

  function stripExpect(payload) {
    var p = JSON.parse(JSON.stringify(payload));
    delete p._expect;
    delete p.id;
    delete p.title;
    delete p.classification;
    return p;
  }

  function loadCase(n) {
    var file = CASE_FILES[n];
    if (!file || !global.TruthStore) return Promise.reject(new Error("missing case/store"));
    var base = document.currentScript && document.currentScript.src
      ? document.currentScript.src.replace(/[^/]+$/, "")
      : "_shared/truth-layer/";
    return fetch(base + file, { cache: "no-store" })
      .then(function (r) {
        if (!r.ok) throw new Error("HTTP " + r.status + " " + file);
        return r.json();
      })
      .then(function (raw) {
        var payload = stripExpect(raw);
        TruthStore.loadVerified(payload);
        console.info("[truthCase=" + n + "]", raw.title || raw.id, "loaded — TEST ONLY");
        return raw;
      });
  }

  function boot() {
    var c = param("truthCase");
    if (!c || !global.TruthStore) return;
    if (c === "demo") {
      if (global.DEMO_TRUTH_DATASET) {
        TruthStore.loadDemo(DEMO_TRUTH_DATASET);
        console.info("[truthCase=demo] demo dataset restored");
      }
      return;
    }
    if (!CASE_FILES[c]) {
      console.warn("[truthCase] unknown case:", c, "use 1|2|3|demo");
      return;
    }
    loadCase(c).catch(function (err) {
      console.error("[truthCase] failed", err);
    });
  }

  global.TruthTestPayloads = {
    loadCase: loadCase,
    cases: CASE_FILES,
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})(typeof window !== "undefined" ? window : globalThis);
