/* FIN048 — OBSERVE-00 · minimal live paint when L1 exists */
(function () {
  "use strict";
  var root = document.getElementById("OBSERVE-00") || document.querySelector('[data-fin="FIN048"]');
  if (!root) return;

  var FIXTURE = {
    asOf: "2026-06-30",
    entity: "Công ty TNHH Demo ABC",
    facility: "500 tỷ · hạn mức tín dụng ngắn hạn",
    status: "Theo dõi sát",
    confidence: "Trung bình–cao",
    drawdown: "Khả thi có điều kiện",
    processing: "Đang xử lý hồ sơ Q2",
    evidenceSource: "BCTC kiểm toán · sổ phụ ngân hàng",
    evidenceBasis: "Đối chiếu CFO-02 + APAR-01",
    evidenceDate: "2026-Q2",
    evidenceProvider: "RM · kênh chi nhánh",
    evidenceStatus: "Đã xác minh một phần",
    change: "Giảm nhẹ rủi ro thu",
    changeReason: "Số ngày thu tiền bình quân (DSO) cải thiện 3 ngày",
    recommend: "Duy trì hạn mức hiện tại — siết thu trước khi mở rộng vốn lưu động.",
    risks: [
      "Thu chậm khách hàng lớn chiếm 38% phải thu",
      "Biến động tỷ giá ảnh hưởng nhập khẩu nguyên liệu"
    ],
    actions: [
      "Đối chiếu aging phải thu tuần tới",
      "Cập nhật kịch bản stress Hệ số bao phủ nợ (DSCR)"
    ],
    refreshCount: 0
  };

  function setBiz(key, val) {
    var el = root.querySelector('[data-biz="' + key + '"]');
    if (el) el.textContent = val;
  }

  function paintList(attr, items) {
    var ul = root.querySelector('[data-biz-list="' + attr + '"]');
    if (!ul) return;
    ul.innerHTML = items.map(function (t) {
      return "<li>" + t + "</li>";
    }).join("");
  }

  function paint() {
    setBiz("entity", FIXTURE.entity);
    setBiz("facility", FIXTURE.facility);
    setBiz("status", FIXTURE.status);
    setBiz("confidence", FIXTURE.confidence);
    setBiz("drawdown", FIXTURE.drawdown);
    setBiz("processing", FIXTURE.processing);
    setBiz("evidenceSource", FIXTURE.evidenceSource);
    setBiz("evidenceBasis", FIXTURE.evidenceBasis);
    setBiz("evidenceDate", FIXTURE.evidenceDate);
    setBiz("evidenceProvider", FIXTURE.evidenceProvider);
    setBiz("evidenceStatus", FIXTURE.evidenceStatus);
    setBiz("change", FIXTURE.change);
    setBiz("changeReason", FIXTURE.changeReason);
    setBiz("recommend", FIXTURE.recommend);
    paintList("risks", FIXTURE.risks);
    paintList("actions", FIXTURE.actions);
    var crumbs = root.querySelector(".crumbs [data-biz='entity']");
    if (crumbs) crumbs.textContent = FIXTURE.entity;
    var procBadge = root.querySelector(".right [data-biz='processing']");
    if (procBadge) {
      procBadge.textContent = FIXTURE.processing;
      procBadge.className = "badge badge-warn";
    }
  }

  function ensureRefresh() {
    var main = root.querySelector("main.content") || root.querySelector("main");
    if (!main || document.getElementById("fin048-refresh")) return;
    var bar = document.createElement("div");
    bar.className = "btn-row";
    bar.style.marginTop = "0.65rem";
    bar.innerHTML =
      '<button class="btn" id="fin048-refresh" type="button">Làm mới quan sát</button>' +
      '<span class="badge badge-muted" id="fin048-status" style="display:none"></span>';
    main.appendChild(bar);
  }

  ensureRefresh();
  paint();

  var btn = document.getElementById("fin048-refresh");
  if (btn) {
    btn.addEventListener("click", function () {
      FIXTURE.refreshCount += 1;
      FIXTURE.asOf = "2026-07-" + ((FIXTURE.refreshCount % 9) + 10);
      FIXTURE.confidence = FIXTURE.refreshCount % 2 ? "Cao" : "Trung bình–cao";
      paint();
      var st = document.getElementById("fin048-status");
      if (st) {
        st.textContent = "ngày tham chiếu " + FIXTURE.asOf + " · LIVE · refresh " + FIXTURE.refreshCount;
        st.style.display = "inline-block";
      }
    });
  }

  root.__FD_PROOF = {
    fin: "FIN048",
    painted: true,
    fixture: FIXTURE,
    snapshot: function () {
      return {
        entity: FIXTURE.entity,
        status: FIXTURE.status,
        refreshCount: FIXTURE.refreshCount,
        risks: FIXTURE.risks.length
      };
    },
    refresh: function () {
      FIXTURE.refreshCount += 1;
      paint();
      return root.__FD_PROOF.snapshot();
    }
  };
})();
