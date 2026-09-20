/* FIN001B — HOME sim live · no TruthStore */
(function () {
  "use strict";
  var FIN = "FIN001B";
  var root = document.querySelector('[data-fin="' + FIN + '"]');
  var FIXTURE = { asOf: "2026-Q2" };
  if (!root) return;
  var preview = document.getElementById("fin001b-feed-preview");
  var status = document.getElementById("fin001b-status");
  var headEl = document.getElementById("fin001b-head");
  var gateEl = document.getElementById("fin001b-gate");
  var applyBtn = document.getElementById("fin001b-sim-apply");
  var HEAD = 8;

  function flash(m) {
    if (!status) return;
    status.textContent = m;
    status.style.display = "inline-block";
    clearTimeout(flash._t);
    flash._t = setTimeout(function () { status.style.display = "none"; }, 2500);
  }

  function update() {
    var watch = 15;
    var shock = 0;
    root.querySelectorAll("[data-sim-key]").forEach(function (el) {
      var k = el.getAttribute("data-sim-key");
      var out = el.parentNode.querySelector("[data-sim-out]");
      if (k === "watch") {
        watch = parseInt(el.value, 10) || 15;
        if (out) out.textContent = watch + "%";
      }
      if (k === "shockDT") {
        shock = parseInt(el.value, 10) || 0;
        if (out) out.textContent = shock + "%";
      }
    });
    var adj = Math.max(0, HEAD - shock * 0.15);
    if (headEl) headEl.textContent = adj.toFixed(1).replace(".", ",") + "%";
    var watchStatus = adj < watch ? "Theo dõi" : "Đạt";
    if (gateEl) {
      gateEl.textContent = watchStatus;
      gateEl.className = "val " + (watchStatus === "WATCH" ? "neg" : "pos");
    }
    if (preview) {
      preview.innerHTML = "<strong>Xem trước (draft):</strong> dư địa " + adj.toFixed(1).replace(".", ",") +
        "% vs watch " + watch + "% → <span class=\"" + (watchStatus === "WATCH" ? "neg" : "pos") + "\">" + watchStatus +
        "</span> · shock DT " + shock + "% — không Đã chốt số.";
    }
  }

  root.querySelectorAll("[data-sim-key]").forEach(function (el) {
    el.addEventListener("input", update);
  });
  if (applyBtn) applyBtn.addEventListener("click", function () {
    update();
    flash("✓ Sim nháp HOME — không kho số đã chốt");
  });
  update();
  root.__FD_PROOF = { fin: FIN, painted: true, asOf: FIXTURE.asOf };
})();
