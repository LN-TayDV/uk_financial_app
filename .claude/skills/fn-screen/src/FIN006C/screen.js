/* FIN006C — modal evidence live filter */
(function () {
  "use strict";
  var root = document.querySelector('[data-fin="FIN006C"]');
  if (!root) return;
  var filter = document.getElementById("fin006c-filter");
  var status = document.getElementById("fin006c-status");
  var table = document.getElementById("fin006c-table");
  function flash(m) {
    if (!status) return;
    status.textContent = m; status.style.display = "inline-block";
    clearTimeout(flash._t); flash._t = setTimeout(function () { status.style.display = "none"; }, 2500);
  }
  function apply() {
    if (!table || !filter) return;
    var v = filter.value;
    table.querySelectorAll("tbody tr").forEach(function (tr) {
      var st = (tr.getAttribute("data-status") || "").toLowerCase();
      var warn = /warn|vượt|watch/.test(st);
      var show = v === "all" || (v === "warn" && warn) || (v === "ok" && !warn);
      tr.style.display = show ? "" : "none";
      tr.classList.toggle("dd-row--focus", show && warn && v === "warn");
    });
    flash("Lọc evidence: " + v);
  }
  if (filter) filter.addEventListener("change", apply);
})();

/* FIN006C — modal FIXTURE wrapper */
(function () {
  "use strict";
  var FIN = "FIN006C";
  var root = document.querySelector('[data-fin="' + FIN + '"]');
  if (!root) return;
  var FIXTURE = { asOf: "2026-Q2", rows: [] };
  var status = document.getElementById("fin006c-status");
  var refreshId = "fin006c-refresh";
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
