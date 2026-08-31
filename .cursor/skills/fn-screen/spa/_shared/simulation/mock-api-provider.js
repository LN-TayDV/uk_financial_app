/**
 * Mock API Provider — GET only · World Model routes
 */
(function (global) {
  "use strict";

  var ROUTE_MAP = {
    "/mock/health": function () {
      return {
        id: "sim-health",
        mode: "SIMULATION",
        source: "MOCK_DATA",
        status: "DEMO_ONLY",
        payload: {
          ok: true,
          worldId:
            (global.SimulationWorld && SimulationWorld.WORLD.worldId) ||
            "SIM-WORLD",
        },
      };
    },
    "/mock/domains": "domains",
    "/mock/domains/cf-01": "world/cf-01",
    "/mock/domains/cf-02": "world/cf-02",
    "/mock/domains/apar-01": "world/apar-01",
    "/mock/domains/apar-02": "world/apar-02",
    "/mock/domains/cfo-02": "world/cfo-02",
    "/mock/domains/cfo-05": "world/cfo-05",
    "/mock/facility": "world/facility",
    "/mock/rehearsal": "world/cfo-04",
    "/mock/system/gov": "world/gov",
    "/mock/system/period": "world/period",
    "/mock/evidence-intake": "world/intake",
    "/mock/domains/apar-open": "world/apar-open",
    "/mock/audit": function () {
      return {
        id: "sim-audit-index",
        mode: "SIMULATION",
        source: "MOCK_DATA",
        status: "DEMO_ONLY",
        payload: {
          decisionContext: {
            objective: "Chỉ mục Audit reference",
            graphNode: "AUDIT",
            notADecision: true,
          },
          domainContext: { domain: "AUDIT", period: "2026-Q2", scenario: "AUDIT_REF" },
          evidenceReferences: [],
          state: { stage: "AUDIT_REF", simStatus: "ok", completeness: "sample" },
          screenData: {
            items: [
              { key: "world/audit-ghub", screenId: "MAIN-DATA-01" },
              { key: "world/audit-form", screenId: "MAIN-FORM-01" },
            ],
          },
        },
      };
    },
    "/mock/audit/g-hub": "world/audit-ghub",
    "/mock/audit/form": "world/audit-form",
  };

  function parseState(path) {
    var q = path.indexOf("?");
    if (q < 0) return { path: path, state: "ok", seed: null };
    var base = path.slice(0, q);
    var params = new URLSearchParams(path.slice(q + 1));
    var seedRaw = params.get("seed");
    var seed = seedRaw != null && seedRaw !== "" ? parseInt(seedRaw, 10) : null;
    if (seed != null && isNaN(seed)) seed = null;
    return {
      path: base,
      state: params.get("state") || "ok",
      seed: seed,
    };
  }

  function delay(ms) {
    return new Promise(function (resolve) {
      setTimeout(resolve, ms);
    });
  }

  function applySynthetic(rec, parsed, screenIdHint) {
    if (!global.SyntheticDataGenerator || parsed.seed == null) return rec;
    var uiState = parsed.state;
    if (uiState === "ok") uiState = "normal";
    return SyntheticDataGenerator.enrich(rec, {
      seed: parsed.seed,
      uiState: uiState,
      screenId: screenIdHint || (rec && rec.screenId) || "",
    });
  }

  var SCREEN_BY_KEY = {
    "world/cf-01": "MAIN-CF-01",
    "world/cf-02": "MAIN-CF-02",
    "world/apar-01": "MAIN-APAR-01",
    "world/apar-02": "MAIN-APAR-02",
    "world/cfo-02": "MAIN-CFO-02",
    "world/cfo-05": "MAIN-CFO-05",
    "world/facility": "SET-CFO-03",
    "world/cfo-04": "MAIN-CFO-04",
    "world/gov": "MAIN-GOV-01",
    "world/period": "SET-SYS-05",
    "world/intake": "MAIN-DATA-02",
    "world/apar-open": "MAIN-DATA-04",
    "world/audit-ghub": "MAIN-DATA-01",
    "world/audit-form": "MAIN-FORM-01",
  };

  var MockApiProvider = {
    get: function (path) {
      var parsed = parseState(path);
      var entry = ROUTE_MAP[parsed.path];
      if (!entry) {
        return Promise.reject(new Error("Simulation API unavailable: " + parsed.path));
      }
      var ms = parsed.state === "slow" ? 900 : 120;
      return delay(ms).then(function () {
        if (parsed.state === "error") throw new Error("Simulation API unavailable");
        if (parsed.state === "empty") {
          return {
            id: "sim-empty",
            mode: "SIMULATION",
            source: "MOCK_DATA",
            status: "DEMO_ONLY",
            payload: null,
            _uiState: "empty",
          };
        }
        var rec;
        var storeKey = typeof entry === "string" ? entry : null;
        if (typeof entry === "function") rec = entry();
        else {
          if (!global.MockDataStore) throw new Error("MockDataStore missing");
          rec = MockDataStore.get(entry);
          if (!rec) throw new Error("Simulation API unavailable: empty store " + entry);
        }
        var screenId = (rec && rec.screenId) || (storeKey && SCREEN_BY_KEY[storeKey]) || "";
        rec = applySynthetic(rec, parsed, screenId);
        rec._uiState = "ok";
        return rec;
      });
    },
    post: function () {
      return Promise.reject(
        new Error("BLOCKED_BY_CONSTITUTION: simulation POST (approve/verify/confirm) forbidden")
      );
    },
    routes: function () {
      return Object.keys(ROUTE_MAP);
    },
  };

  global.MockApiProvider = MockApiProvider;
})(typeof window !== "undefined" ? window : globalThis);
