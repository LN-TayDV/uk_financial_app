/* FIN019C — MAIN-DATA-03 evidence live filter + FIXTURE */
(function () {
  "use strict";
  var FIN = "FIN019C";
  var root = document.querySelector('[data-fin="' + FIN + '"]');
  if (!root) return;
  var FIXTURE = {
    asOf: "2026-07-11",
    rows: [
      { item: "GL↔NH lệch", val: "2,4%", threshold: "≤2%", status: "warn", note: "Phát hành nháp chặn" },
      { item: "Chưa khớp", val: "12", threshold: "0", status: "warn", note: "hàng đợi việc" },
      { item: "Matched", val: "847", threshold: "—", status: "ok", note: "đối chiếu" }
    ]
  };
  var filter = document.getElementById("fin019c-filter");
  var status = document.getElementById("fin019c-status");
  var table = document.getElementById("fin019c-table");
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
      var badge = r.status === "warn"
        ? '<span class="badge badge-warn">' + (r.item.indexOf("Chưa") === 0 ? "Theo dõi" : "VƯỢT") + "</span>"
        : '<span class="badge badge-ok">Đạt</span>';
      return '<tr data-status="' + r.status + '"><td>' + r.item + '</td><td class="num">' + r.val +
        '</td><td class="num">' + r.threshold + '</td><td>' + badge + '</td><td>' + r.note + "</td></tr>";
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
    flash("Lọc evidence: " + v);
  }
  if (filter) filter.addEventListener("change", apply);
  var sync = document.getElementById("fin019c-sync");
  var asof = document.getElementById("fin019c-ngay-tham-chieu");
  if (sync) {
    sync.addEventListener("click", function () {
      if (asof) asof.textContent = FIXTURE.asOf + " · synced";
      var feed = document.getElementById("fin019c-feed-preview");
      if (feed) {
        feed.innerHTML =
          "<strong>Main sẽ đọc:</strong> data-fd-intake=recon-queue · SET-DATA-03 mat 2% · asOf synced · live " +
          FIXTURE.rows[0].val + ".";
      }
      flash("Synced ngày tham chiếu · paired SET-DATA-03");
    });
  }
  paintTable();
  apply();
  root.__FD_PROOF = { fin: FIN, painted: true, asOf: FIXTURE.asOf };
})();
