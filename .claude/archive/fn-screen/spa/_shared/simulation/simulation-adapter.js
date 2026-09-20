/**
 * Simulation Adapter — screenId → World Model route
 * Does NOT touch TruthStore / Decision / Evidence authority
 */
(function (global) {
  "use strict";

  var SCREEN_ROUTE = {
    "MAIN-CF-01": "/mock/domains/cf-01",
    "MAIN-CF-02": "/mock/domains/cf-02",
    "MAIN-APAR-01": "/mock/domains/apar-01",
    "MAIN-APAR-02": "/mock/domains/apar-02",
    "MAIN-CFO-02": "/mock/domains/cfo-02",
    "MAIN-CFO-04": "/mock/rehearsal",
    "MAIN-CFO-05": "/mock/domains/cfo-05",
    "SET-CFO-03": "/mock/facility",
    "MAIN-GOV-01": "/mock/system/gov",
    "SET-SYS-05": "/mock/system/period",
    "MAIN-DATA-02": "/mock/evidence-intake",
    "MAIN-DATA-04": "/mock/domains/apar-open",
    "MAIN-DATA-01": "/mock/audit/g-hub",
    "MAIN-FORM-01": "/mock/audit/form",
  };

  var DEFER_SCREENS = {
    "MAIN-CFO-03": true,
    "MAIN-CFO-06": true,
    "MAIN-CFO-07": true,
    "MAIN-CFO-09": true,
    "MAIN-CF-04": true,
    "SET-CF-03": true,
  };

  var AUDIT_SCREENS = {
    "MAIN-FORM-01": true,
    "MAIN-FORM-02": true,
    "SET-FORM-01": true,
    "SET-FORM-02": true,
    "MAIN-DATA-01": true,
    "SET-DATA-01": true,
    "SET-DATA-02": true,
    "MAIN-SIIF-00": true,
  };

  function SimulationAdapter() {}

  SimulationAdapter.isEnabled = function () {
    try {
      return /[?&]sim=1(?:&|$)/.test(location.search);
    } catch (e) {
      return false;
    }
  };

  SimulationAdapter.seed = function () {
    if (global.SyntheticDataGenerator) {
      return SyntheticDataGenerator.parseSeed(location.search);
    }
    return null;
  };

  SimulationAdapter.uiState = function () {
    if (global.SyntheticDataGenerator) {
      return SyntheticDataGenerator.parseUiState(location.search, "normal");
    }
    return "normal";
  };

  SimulationAdapter.routeForScreen = function (screenId) {
    return SCREEN_ROUTE[screenId] || null;
  };

  SimulationAdapter.loadForScreen = function (screenId, state) {
    var route = SimulationAdapter.routeForScreen(screenId);
    if (!route || !global.MockApiProvider) return Promise.resolve(null);
    var qs = [];
    var st = state || SimulationAdapter.uiState();
    if (st && st !== "normal") qs.push("state=" + encodeURIComponent(st));
    var seed = SimulationAdapter.seed();
    if (seed != null) qs.push("seed=" + encodeURIComponent(String(seed)));
    if (qs.length) route += (route.indexOf("?") >= 0 ? "&" : "?") + qs.join("&");
    return MockApiProvider.get(route);
  };

  SimulationAdapter.relatedReference = function (opts) {
    opts = opts || {};
    var screenId = opts.screenId || "";
    var type = opts.type;
    if (!type) {
      if (DEFER_SCREENS[screenId]) type = "DEFER";
      else if (AUDIT_SCREENS[screenId]) type = "AUDIT";
      else type = "SIM";
    }
    if (type === "DEFER") {
      return {
        kind: "simulation-reference",
        labelVi: "Xem tham chiếu mô phỏng (DEFER)",
        href: "#" + screenId,
      };
    }
    if (type === "AUDIT") {
      return {
        kind: "audit-reference",
        labelVi: "Mở tham chiếu Audit",
        href: "#" + screenId,
      };
    }
    return {
      kind: "simulation-reference",
      labelVi: "Xem tham chiếu mô phỏng",
      href: screenId ? "#" + screenId : "#",
    };
  };

  global.SimulationAdapter = SimulationAdapter;
})(typeof window !== "undefined" ? window : globalThis);
