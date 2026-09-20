/* FIN047 — UI-PERIOD-BAR · minimal live paint when L1 exists */
(function () {
  "use strict";
  var root = document.getElementById("UI-PERIOD-BAR") || document.querySelector('[data-fin="FIN047"]');
  if (!root) return;

  var FIXTURE = {
    asOf: "2026-Q2",
    grain: "Q",
    from: "2024-Q3",
    to: "2026-Q2",
    mode: "RANGE",
    certOnly: true,
    refreshCount: 0,
    presets: [
      { label: "12M", months: 12 },
      { label: "24M", months: 24 },
      { label: "8Q", quarters: 8 },
      { label: "5Y", years: 5 },
      { label: "13W", weeks: 13 }
    ]
  };

  function findPeriodBar() {
    return root.querySelector(".period-bar") || root.querySelector("[data-fd-timebar]") || root.querySelector(".card-b");
  }

  function ensureStatus() {
    var host = findPeriodBar();
    if (!host || document.getElementById("fin047-live-status")) return;
    var note = document.createElement("p");
    note.className = "toolbar-note";
    note.id = "fin047-live-status";
    note.style.marginTop = "0.45rem";
    host.appendChild(note);
  }

  function readInputs() {
    var selects = root.querySelectorAll(".period-bar select");
    var inputs = root.querySelectorAll('.period-bar input[type="text"]');
    if (selects[0]) FIXTURE.grain = selects[0].value.indexOf("Quý") >= 0 ? "Q" : FIXTURE.grain;
    if (inputs[0]) FIXTURE.from = inputs[0].value || FIXTURE.from;
    if (inputs[1]) FIXTURE.to = inputs[1].value || FIXTURE.to;
    var chk = root.querySelector('.period-bar input[type="checkbox"]');
    if (chk) FIXTURE.certOnly = chk.checked;
  }

  function paint() {
    ensureStatus();
    readInputs();
    var st = document.getElementById("fin047-live-status");
    if (st) {
      st.innerHTML = "<strong>Live:</strong> grain <code>" + FIXTURE.grain + "</code> · " +
        FIXTURE.from + " → " + FIXTURE.to + " · mode " + FIXTURE.mode +
        (FIXTURE.certOnly ? " · chỉ kỳ đã chốt" : "") +
        " · ngày tham chiếu " + FIXTURE.asOf;
    }
    var emit = root.querySelector(".toolbar-note code");
    if (emit) {
      emit.textContent = JSON.stringify({
        grain: FIXTURE.grain,
        from: FIXTURE.from,
        to: FIXTURE.to,
        mode: FIXTURE.mode,
        certOnly: FIXTURE.certOnly
      });
    }
  }

  function wireApply() {
    var apply = root.querySelector(".period-bar .btn-primary");
    if (apply) apply.addEventListener("click", function () {
      FIXTURE.refreshCount += 1;
      paint();
    });
    root.querySelectorAll(".btn-row .btn").forEach(function (b) {
      b.addEventListener("click", function () {
        var t = (b.textContent || "").trim();
        FIXTURE.presets.forEach(function (p) {
          if (p.label === t) FIXTURE.mode = "RANGE";
        });
        FIXTURE.refreshCount += 1;
        paint();
      });
    });
  }

  paint();
  wireApply();

  root.__FD_PROOF = {
    fin: "FIN047",
    painted: true,
    fixture: FIXTURE,
    snapshot: function () {
      paint();
      return {
        grain: FIXTURE.grain,
        from: FIXTURE.from,
        to: FIXTURE.to,
        refreshCount: FIXTURE.refreshCount
      };
    },
    refresh: function () {
      FIXTURE.refreshCount += 1;
      paint();
      return root.__FD_PROOF.snapshot();
    }
  };
})();
