/* FIN006A — MAIN-APAR-01 result live (util vs SET-APAR-01 80%) */
(function () {
  "use strict";
  var FIN = "FIN006A";
  var root = document.querySelector('[data-fin="' + FIN + '"]');
  var FIXTURE = { asOf: "2026-Q2", periods: { "2026-Q1": { util: 74, top5: 55, dso: 34 }, "2026-Q2": { util: 92, top5: 63, dso: 37 } } };
  if (!root) return;
  var preview = document.getElementById("fin006a-feed-preview");
  var status = document.getElementById("fin006a-status");
  var period = document.getElementById("fin006a-period");
  var refresh = document.getElementById("fin006a-refresh");
  function flash(m) {
    if (!status) return;
    status.textContent = m;
    status.style.display = "inline-block";
    clearTimeout(flash._t);
    flash._t = setTimeout(function () {
      status.style.display = "none";
    }, 2200);
  }
  function paint() {
    var p = period ? period.value : "2026-Q2";
    var util = p === "2026-Q1" ? 74 : 92;
    var top5 = p === "2026-Q1" ? 55 : 63;
    var dso = p === "2026-Q1" ? 34 : 37;
    var utilEl = root.querySelector('[data-kpi="util"] .val');
    var topEl = root.querySelector('[data-kpi="top5"] .val');
    var dsoEl = root.querySelector('[data-kpi="Số ngày thu tiền bình quân (DSO)"] .val');
    if (utilEl) utilEl.textContent = util + "%";
    if (topEl) topEl.textContent = top5 + "%";
    if (dsoEl) dsoEl.textContent = dso + " ngày";
    var gate = util > 80 || top5 > 50 ? "EXCEPTION" : "Đạt";
    if (preview) {
      preview.innerHTML =
        "<strong>Main đọc:</strong> kỳ " +
        p +
        " · util " +
        util +
        "% vs SET-APAR-01 80% · Top5 " +
        top5 +
        "% → " +
        gate +
        " · không Đã chốt số.";
    }
    flash("KPI kỳ " + p);
  }
  if (period) period.addEventListener("change", paint);
  if (refresh) refresh.addEventListener("click", paint);
  paint();
  root.__FD_PROOF = { fin: FIN, painted: true, asOf: FIXTURE.asOf };
})();
