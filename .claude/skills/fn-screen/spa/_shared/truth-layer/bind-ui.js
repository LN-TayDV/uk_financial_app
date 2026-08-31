/**
 * Bind UI — ngôn ngữ CFO/CBTD + Decision Context toàn SPA
 *
 * HOME / OBSERVE / mọi màn sâu ← cùng PresentationModel(TruthStore)
 * Không cho màn sâu tự kết luận decision state.
 */
(function () {
  "use strict";

  function $(sel, root) {
    return (root || document).querySelector(sel);
  }

  function setBiz(root, attr, id, text) {
    var n = root.querySelector("[" + attr + "='" + id + "']");
    if (n) n.textContent = text == null || text === "" ? "—" : String(text);
  }

  function renderList(el, items) {
    if (!el) return;
    el.innerHTML = "";
    (items || []).forEach(function (t) {
      var li = document.createElement("li");
      li.textContent = t;
      el.appendChild(li);
    });
  }

  function renderBanner() {
    var el = $("#truth-demo-banner");
    if (!el || !window.TruthStore || !window.PresentationModel) return;
    var view = PresentationModel.toExecutiveView(TruthStore);
    var demo = TruthStore.isDemo();
    el.hidden = false;
    el.className = "truth-banner " + (demo ? "truth-banner--demo" : "truth-banner--verified");
    el.innerHTML = demo
      ? "<strong>Bản minh họa</strong> — dữ liệu chưa phải hồ sơ thật · không dùng để phê duyệt · <a href=\"#OBSERVE-00\">Xem hỗ trợ quyết định</a>"
      : "<strong>Đã gắn bằng chứng gốc</strong> — có thể dùng cho họp xét duyệt · <a href=\"#OBSERVE-00\">Xem hỗ trợ quyết định</a>";
    if (view && view.processingText) {
      el.innerHTML += " · " + view.processingText;
    }
  }

  function renderObserve() {
    var root = $("#OBSERVE-00");
    if (!root || !window.TruthStore || !window.PresentationModel) return;
    var view = PresentationModel.toExecutiveView(TruthStore);
    if (!view) return;

    setBiz(root, "data-biz", "entity", view.entityName);
    setBiz(root, "data-biz", "status", view.entityStatus);
    setBiz(root, "data-biz", "confidence", view.confidenceText);
    setBiz(root, "data-biz", "change", view.changeVsPrior);
    setBiz(root, "data-biz", "changeReason", view.changeReason);
    setBiz(root, "data-biz", "evidenceStatus", view.evidenceStatus);
    setBiz(root, "data-biz", "evidenceSource", view.evidenceSource);
    setBiz(root, "data-biz", "evidenceBasis", view.evidenceBasis);
    setBiz(root, "data-biz", "evidenceDate", view.evidenceDate);
    setBiz(root, "data-biz", "evidenceProvider", view.evidenceProvider);
    setBiz(root, "data-biz", "facility", view.facilityText);
    setBiz(root, "data-biz", "drawdown", view.drawdownText);
    setBiz(root, "data-biz", "recommend", view.recommendation);
    setBiz(root, "data-biz", "processing", view.processingText);

    renderList(root.querySelector("[data-biz-list='risks']"), view.risks);
    renderList(root.querySelector("[data-biz-list='actions']"), view.nextActions);

    var audit = root.querySelector("[data-audit-panel]");
    if (audit) {
      var show = PresentationModel.isAuditMode();
      audit.hidden = !show;
      if (show && view._audit) {
        var pre = audit.querySelector("[data-audit='json']");
        if (pre) pre.textContent = JSON.stringify(view._audit, null, 2);
      }
    }
  }

  function refresh() {
    renderBanner();
    if (window.DecisionContext) {
      DecisionContext.refresh();
    }
    renderObserve();
    document.documentElement.classList.toggle(
      "di-audit",
      !!(window.PresentationModel && PresentationModel.isAuditMode())
    );
  }

  document.addEventListener("DOMContentLoaded", refresh);
  window.addEventListener("truthstore:change", refresh);
  window.addEventListener("hashchange", function () {
    if (window.DecisionContext) DecisionContext.renderAll();
    var id = (location.hash || "").replace(/^#/, "");
    if (id === "OBSERVE-00") renderObserve();
  });
})();
