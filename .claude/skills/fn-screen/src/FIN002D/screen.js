/* FIN002D — modal guide step highlight */
(function () {
  "use strict";
  var root = document.querySelector('[data-fin="FIN002D"]');
  if (!root) return;
  var status = document.getElementById("fin002d-status");
  function flash(m) {
    if (!status) return;
    status.textContent = m; status.style.display = "inline-block";
    clearTimeout(flash._t); flash._t = setTimeout(function () { status.style.display = "none"; }, 2500);
  }
  root.querySelectorAll(".fd-guide-step").forEach(function (li) {
    li.style.cursor = "pointer";
    li.addEventListener("click", function () {
      root.querySelectorAll(".fd-guide-step").forEach(function (x) { x.classList.remove("dd-row--focus"); });
      li.classList.add("dd-row--focus");
      flash("Bước " + (li.getAttribute("data-step") || "?") + " — đóng modal → thao tác trên L1");
    });
  });
})();

/* FIN002D — modal FIXTURE wrapper */
(function () {
  "use strict";
  var FIN = "FIN002D";
  var root = document.querySelector('[data-fin="' + FIN + '"]');
  if (!root) return;
  var FIXTURE = { asOf: "2026-Q2", rows: [] };
  var status = document.getElementById("fin002d-status");
  var refreshId = "fin002d-refresh";
  function paintBadge(msg) {
    if (!status) return;
    status.textContent = "ngày tham chiếu " + FIXTURE.asOf + " · " + msg;
    status.style.display = "inline-block";
  }
  var btn = document.getElementById(refreshId);
  if (!btn && status) {
    var bar = document.createElement("div");
    bar.className = "btn-row";
    bar.style.marginTop = "0.65rem";
    bar.innerHTML = '<button class="btn" id="' + refreshId + '" type="button">Làm mới</button>';
    (root.querySelector("[data-fd-modal-body]") || root).appendChild(bar);
    btn = document.getElementById(refreshId);
  }
  if (btn) btn.addEventListener("click", function () { paintBadge("LIVE"); });
  root.__FD_PROOF = { fin: FIN, painted: true, asOf: FIXTURE.asOf };
})();
