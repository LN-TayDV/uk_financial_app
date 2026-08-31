/* FIN007C — modal evidence live filter + FIXTURE */
(function () {
  "use strict";
  var FIN = "FIN007C";
  var root = document.querySelector('[data-fin="' + FIN + '"]');
  if (!root) return;
  var FIXTURE = {
    asOf: "2026-Q2",
    rows: [
      { name: "Tuần đỉnh", val: "1,45 tỷ", ref: "phải trả người bán 28ngày", delta: "45%", status: "warn bunch", note: "≤35%" },
      { name: "Thép Miền Nam", val: "890tr", ref: "hạn mức 1,20 tỷ", delta: "74%", status: "ok", note: "terms 30" }
    ]
  };
  var filter = document.getElementById("fin007c-filter");
  var status = document.getElementById("fin007c-status");
  var table = document.getElementById("fin007c-table");
  function flash(m) {
    if (!status) return;
    status.textContent = m;
    status.style.display = "inline-block";
    clearTimeout(flash._t);
    flash._t = setTimeout(function () { status.style.display = "none"; }, 2500);
  }
  function paintTable() {
    if (!table) return;
    var body = table.querySelector("tbody");
    if (!body) return;
    body.innerHTML = FIXTURE.rows.map(function (r) {
      var badge = /warn/.test(r.status)
        ? '<span class="badge badge-ok">WARN bunch</span>'
        : '<span class="badge badge-ok">Đạt</span>';
      return '<tr data-status="' + r.status + '"><td>' + r.name + '</td><td class="num">' + r.val +
        '</td><td class="num">' + r.ref + '</td><td class="num">' + r.delta +
        '</td><td>' + badge + '</td><td>' + r.note + "</td></tr>";
    }).join("");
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
    flash("Lọc evidence: " + v + " · ngày tham chiếu " + FIXTURE.asOf);
  }
  if (filter) filter.addEventListener("change", apply);
  paintTable();
  apply();
  root.__FD_PROOF = { fin: FIN, painted: true, asOf: FIXTURE.asOf };
})();
