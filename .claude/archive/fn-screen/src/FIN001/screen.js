/* FIN001 — HOME-00 Position/Focus live (Local VN · SET-CFO-02 watch 15%) */
(function () {
  "use strict";
  var FIN = "FIN001";
  var root = document.getElementById("HOME-00") || document.querySelector('[data-fin="' + FIN + '"]');
  if (!root) return;
  var FIXTURE = {
    asOf: "2026-Q2",
    asOfDate: "2026-06-30",
    rows: [
      { kpi: "Tiền khả dụng", val: "154 tỷ", thresh: "≥100 tỷ" },
      { kpi: "Quá hạn PT", val: "45%", thresh: "≤30%" },
      { kpi: "Hệ số bao phủ nợ (DSCR) head", val: "8%", thresh: "watch 15%" }
    ]
  };
  var applyBtn = root.querySelector("[data-fd-time-apply]");
  var asOf = root.querySelector('[data-fd-time="ngay-tham-chieu"]');
  var status = root.querySelector("[data-fd-time-status]");
  var focusTitle = root.querySelector(".fd-primary-focus__title");
  var focusBody = root.querySelector(".fd-primary-focus__body");
  var headCell = root.querySelector('[data-fd-home="Hệ số bao phủ nợ (DSCR)-head"] .num strong');

  function paint() {
    var v = asOf ? asOf.value : "2026-06-30";
    if (status) {
      status.textContent =
        "Ngày " + v + " · phải thu quá hạn 45% · dư địa trả nợ 8% (theo dõi dưới 15%) · chưa chốt số";
    }
    if (focusTitle) {
      focusTitle.textContent =
        "Tiền mặt ổn nhưng vốn đang kẹt ở khách quá hạn; khả năng trả nợ còn hẹp — siết thu trước, chưa xin hạn mức (ngày " +
        v +
        ").";
    }
    if (focusBody) {
      focusBody.innerHTML =
        '<ol class="fd-focus-list">' +
        "<li>Tỷ lệ phải thu quá hạn khoảng <strong>45%</strong> — tiền bị giữ ở khách, không phải thiếu tồn quỹ.</li>" +
        "<li>Dư địa trả nợ còn khoảng <strong>8%</strong>, dưới mức theo dõi <strong>15%</strong> — cam kết vay đang Theo dõi (ngày " +
        v +
        ").</li>" +
        "<li>Việc tiếp: ưu tiên thu hồi nợ quá hạn; chưa xin thêm hạn mức cho đến khi thu về và dư địa hồi.</li>" +
        "<li>Lưu nháp chưa phải số đã chốt — mở Số kiểm chứng để đối chiếu trước khi trình hội đồng.</li>" +
        "</ol>";
    }
    if (headCell) headCell.textContent = "8%";
  }

  if (applyBtn) applyBtn.addEventListener("click", paint);
  if (asOf) asOf.addEventListener("change", paint);
  root.querySelectorAll("[data-fd-time-preset]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      root.querySelectorAll("[data-fd-time-preset]").forEach(function (b) {
        b.classList.remove("btn-primary");
      });
      btn.classList.add("btn-primary");
      paint();
    });
  });
  paint();
  root.__FD_PROOF = { fin: FIN, painted: true, asOf: FIXTURE.asOf };
})();

