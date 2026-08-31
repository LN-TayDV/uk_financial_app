/* FIN007D — modal guide step highlight + FIXTURE */
(function () {
  "use strict";
  var FIN = "FIN007D";
  var root = document.querySelector('[data-fin="' + FIN + '"]');
  if (!root) return;
  var FIXTURE = {
    asOf: "2026-Q2",
    steps: [
      "Đọc Vị thế số: bunching 45% và 890tr đến hạn 7 ngày.",
      "Khớp chi với MAIN-CF-01 tiền khả dụng trước khi trả.",
      "Mở Số kiểm chứng bunching (FIN007C) — lọc WARN.",
      "Thử Sim kéo trả (FIN007B) — xem tuần đỉnh, không kho số đã chốt.",
      "Đóng modal → L1 giữ data-fd-ap=bunch."
    ]
  };
  var status = document.getElementById("fin007d-status");
  function flash(m) {
    if (!status) return;
    status.textContent = m;
    status.style.display = "inline-block";
    clearTimeout(flash._t);
    flash._t = setTimeout(function () { status.style.display = "none"; }, 2500);
  }
  function paintSteps() {
    var items = root.querySelectorAll(".fd-guide-step");
    items.forEach(function (li, i) {
      if (!FIXTURE.steps[i]) return;
      li.innerHTML = "<strong>Bước " + (i + 1) + ".</strong> " + FIXTURE.steps[i];
    });
  }
  root.querySelectorAll(".fd-guide-step").forEach(function (li) {
    li.style.cursor = "pointer";
    li.addEventListener("click", function () {
      root.querySelectorAll(".fd-guide-step").forEach(function (x) { x.classList.remove("dd-row--focus"); });
      li.classList.add("dd-row--focus");
      flash("Bước " + (li.getAttribute("data-step") || "?") + " — đóng modal → thao tác trên L1");
    });
  });
  paintSteps();
  root.__FD_PROOF = { fin: FIN, painted: true, asOf: FIXTURE.asOf };
})();
