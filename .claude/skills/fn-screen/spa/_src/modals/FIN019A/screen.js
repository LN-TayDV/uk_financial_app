/* FIN019A — MAIN-DATA-03 result KPI live + FIXTURE */
(function () {
  "use strict";
  var FIN = "FIN019A";
  var root = document.querySelector('[data-fin="' + FIN + '"]');
  if (!root) return;
  var FIXTURE = {
    asOf: "2026-07-11",
    matched: 847,
    unmatched: 12,
    variance: "2,4%"
  };
  var status = document.getElementById("fin019a-status");
  var preview = document.getElementById("fin019a-feed-preview");
  var btn = document.getElementById("fin019a-refresh");
  function flash(m) {
    if (!status) return;
    status.textContent = m;
    status.style.display = "inline-block";
    clearTimeout(flash._t);
    flash._t = setTimeout(function () { status.style.display = "none"; }, 2500);
  }
  function paintKpis() {
    var vals = root.querySelectorAll(".kpi .val");
    if (vals[0]) vals[0].textContent = String(FIXTURE.matched);
    if (vals[1]) vals[1].textContent = String(FIXTURE.unmatched);
    if (vals[2]) vals[2].textContent = FIXTURE.variance;
    if (preview) {
      preview.innerHTML =
        "<strong>Kết luận:</strong> trực tiếp " + FIXTURE.variance +
        " &gt; mat 2% → phát hành nháp chặn · không Đã chốt số.";
    }
  }
  if (btn) {
    btn.addEventListener("click", function () {
      flash("ngày tham chiếu " + FIXTURE.asOf + " · matched " + FIXTURE.matched + " · lệch " + FIXTURE.variance);
      paintKpis();
    });
  }
  paintKpis();
  root.__FD_PROOF = { fin: FIN, painted: true, asOf: FIXTURE.asOf };
})();
