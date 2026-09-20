/* FIN019D — MAIN-DATA-03 guide step focus + refresh CLICK_PROOF */
(function () {
  "use strict";
  var FIN = "FIN019D";
  var root = document.querySelector('[data-fin="' + FIN + '"]');
  if (!root) return;

  var FIXTURE = {
    asOf: "2026-07-11",
    step: 1,
    maxStep: 4,
    clickCount: 0,
    steps: [
      { n: 1, label: "Mở hàng đợi việc đối chiếu — ưu tiên chưa khớp" },
      { n: 2, label: "Đối chiếu lệch 2,4% vs ngưỡng SET-DATA-03 2%" },
      { n: 3, label: "Xử lý BIDV chưa cập nhật nếu có" },
      { n: 4, label: "Phát hành nháp chỉ khi gate mở — không Đã chốt số" }
    ]
  };

  function ensureControls() {
    var body = root.querySelector("[data-fd-modal-body]") || root;
    if (document.getElementById("fin019d-refresh")) return;
    var bar = document.createElement("div");
    bar.className = "btn-row";
    bar.style.marginTop = "0.65rem";
    bar.innerHTML =
      '<button class="btn" id="fin019d-refresh" type="button">Làm mới hướng dẫn</button>' +
      '<span class="badge badge-muted" id="fin019d-status" style="display:none"></span>';
    body.appendChild(bar);
  }

  function paintChart() {
    var el = document.getElementById("ech-chart-fin019d");
    if (!el || typeof echarts === "undefined") return;
    var c = echarts.getInstanceByDom(el) || echarts.init(el);
    c.setOption({
      color: ["#0a5c45"],
      animation: false,
      grid: { left: 40, right: 8, top: 8, bottom: 24 },
      xAxis: { type: "category", data: FIXTURE.steps.map(function (s) { return "B" + s.n; }) },
      yAxis: { type: "value", max: 4 },
      series: [{ type: "bar", data: FIXTURE.steps.map(function (s) { return s.n; }), barMaxWidth: 16 }]
    });
  }

  function paintSteps() {
    root.querySelectorAll("[data-step]").forEach(function (li) {
      var n = parseInt(li.getAttribute("data-step"), 10);
      li.classList.toggle("dd-row--focus", n === FIXTURE.step);
      li.style.cursor = "pointer";
    });
  }

  function paintBadge(extra) {
    var st = document.getElementById("fin019d-status");
    if (!st) return;
    st.textContent = "ngày tham chiếu " + FIXTURE.asOf + " · Bước " + FIXTURE.step + "/" + FIXTURE.maxStep +
      (extra ? " · " + extra : "") + " · click " + FIXTURE.clickCount;
    st.style.display = "inline-block";
  }

  function wireSteps() {
    root.querySelectorAll("[data-step]").forEach(function (li) {
      li.addEventListener("click", function () {
        FIXTURE.step = parseInt(li.getAttribute("data-step"), 10) || 1;
        paintSteps();
        paintBadge("focus");
      });
    });
  }

  function advanceStep() {
    FIXTURE.step = FIXTURE.step >= FIXTURE.maxStep ? 1 : FIXTURE.step + 1;
    paintSteps();
  }

  ensureControls();
  wireSteps();
  paintSteps();
  paintChart();
  paintBadge("LIVE");

  var btn = document.getElementById("fin019d-refresh");
  if (btn) {
    btn.addEventListener("click", function () {
      FIXTURE.clickCount += 1;
      advanceStep();
      paintChart();
      paintBadge("CLICK_PROOF");
    });
  }

  root.__FD_PROOF = {
    fin: FIN,
    painted: true,
    fixture: FIXTURE,
    CLICK_PROOF: function () {
      FIXTURE.clickCount += 1;
      advanceStep();
      paintBadge("CLICK_PROOF");
      return { clicks: FIXTURE.clickCount, step: FIXTURE.step, badge: document.getElementById("fin019d-status").textContent };
    },
    snapshot: function () {
      return { step: FIXTURE.step, clicks: FIXTURE.clickCount, asOf: FIXTURE.asOf };
    }
  };
})();
