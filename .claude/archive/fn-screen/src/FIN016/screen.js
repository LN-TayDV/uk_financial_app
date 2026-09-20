// --- MAIN-CFO-09 tabs + VB-16 modal ---
(function () {
      var root = document.getElementById('cfo09-tabs');
      if (!root) return;
      var tabs = root.querySelectorAll('.tab');
      var panels = {
        dividend: document.getElementById('panel-dividend'),
        issuance: document.getElementById('panel-issuance')
      };
      tabs.forEach(function (t) {
        t.addEventListener('click', function () {
          tabs.forEach(function (x) { x.classList.remove('active'); });
          t.classList.add('active');
          var mode = t.getAttribute('data-tab');
          Object.keys(panels).forEach(function (k) {
            panels[k].classList.toggle('show', k === mode);
          });
        });
      });

      var modal = document.getElementById('vb16-modal');
      var openBtn = document.getElementById('btn-open-vb16');
      var closeBtn = document.getElementById('btn-cancel-vb16');
      var confirmBtn = document.getElementById('btn-confirm-vb16');
      if (openBtn) openBtn.addEventListener('click', function () {
        if (!modal) return;
        if (window.ProductModals && ProductModals.openHost) ProductModals.openHost(modal);
        else modal.classList.add('show');
      });
      if (closeBtn) closeBtn.addEventListener('click', function () {
        if (window.ProductModals && ProductModals.close) ProductModals.close();
        else if (modal) modal.classList.remove('show');
      });
      if (confirmBtn) confirmBtn.addEventListener('click', function () {
        if (window.ProductModals && ProductModals.close) ProductModals.close();
        else if (modal) modal.classList.remove('show');
      });
    })();

(function () {
  "use strict";
  var FIN = "FIN016";
  var FIXTURE = { asOf: "2026-Q2", tabs: ["dividend", "issuance"] };
  var root = document.getElementById("cfo09-tabs");
  if (!root) return;
  function paint() {
    var active = root.querySelector(".tab.active");
    var mode = active ? active.getAttribute("data-tab") : FIXTURE.tabs[0];
    FIXTURE.activeTab = mode;
  }
  root.querySelectorAll(".tab").forEach(function (t) {
    t.addEventListener("click", paint);
  });
  paint();
  root.__FD_PROOF = { fin: FIN, painted: true, asOf: FIXTURE.asOf, tab: FIXTURE.activeTab };
})();
