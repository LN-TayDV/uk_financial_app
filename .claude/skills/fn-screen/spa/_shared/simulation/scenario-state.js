/**
 * Scenario State — interactive Simulation rehearsal state
 * NOT TruthStore · NOT authority · SIMULATION ONLY
 */
(function (global) {
  "use strict";

  var listeners = [];
  var state = {
    screenId: null,
    perspective: null,
    inputs: {},
    outcome: null,
    explanation: "",
    nextSteps: [],
    mode: "SIMULATION",
    notADecision: true,
  };

  function notify() {
    listeners.forEach(function (fn) {
      try {
        fn(get());
      } catch (e) {}
    });
  }

  function get() {
    return JSON.parse(JSON.stringify(state));
  }

  function reset(screenId, defaults) {
    state.screenId = screenId || null;
    state.perspective = (defaults && defaults.perspective) || null;
    state.inputs = Object.assign({}, (defaults && defaults.inputs) || {});
    state.outcome = null;
    state.explanation = "";
    state.nextSteps = [];
    state.mode = "SIMULATION";
    state.notADecision = true;
    notify();
  }

  function setInput(key, value) {
    state.inputs[key] = value;
    notify();
  }

  function setInputs(obj) {
    Object.keys(obj || {}).forEach(function (k) {
      state.inputs[k] = obj[k];
    });
    notify();
  }

  function setPerspective(p) {
    state.perspective = p;
    notify();
  }

  function setResult( partial ) {
    partial = partial || {};
    state.outcome = partial.outcome || state.outcome;
    state.explanation = partial.explanation || state.explanation;
    state.nextSteps = partial.nextSteps || state.nextSteps;
    notify();
  }

  function subscribe(fn) {
    listeners.push(fn);
    return function () {
      listeners = listeners.filter(function (x) {
        return x !== fn;
      });
    };
  }

  global.ScenarioState = {
    get: get,
    reset: reset,
    setInput: setInput,
    setInputs: setInputs,
    setPerspective: setPerspective,
    setResult: setResult,
    subscribe: subscribe,
  };
})(typeof window !== "undefined" ? window : globalThis);
