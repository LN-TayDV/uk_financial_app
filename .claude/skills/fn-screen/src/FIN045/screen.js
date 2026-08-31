// --- SET-FORM-02 sandbox run ---
(function () {
  'use strict';
  var runBtn = document.getElementById('setform02-run');
  if (!runBtn) return;

  var formulaSel = document.getElementById('setform02-formula');
  var vDt = document.getElementById('setform02-v-dt');
  var vLnst = document.getElementById('setform02-v-lnst');
  var vCa = document.getElementById('setform02-v-ca');
  var vCl = document.getElementById('setform02-v-cl');
  var expected = document.getElementById('setform02-expected');
  var resultEl = document.getElementById('setform02-result');
  var passBadge = document.getElementById('setform02-pass-badge');
  var statusBadge = document.getElementById('setform02-status');
  var feedPreview = document.getElementById('setform02-feed-preview');

  function parseNum(s) { return parseFloat(String(s).replace(/\./g, '').replace(/[^\d.-]/g, '')) || 0; }
  function fmtVND(n) { return Math.round(n).toLocaleString('vi-VN'); }

  function flash(msg) {
    if (!statusBadge) return;
    statusBadge.textContent = msg;
    statusBadge.style.display = 'inline-block';
    clearTimeout(flash._t);
    flash._t = setTimeout(function () { statusBadge.style.display = 'none'; }, 3500);
  }

  function updateFeedPreview() {
    if (!feedPreview) return;
    var formula = formulaSel ? formulaSel.options[formulaSel.selectedIndex].text : '#4 OCF';
    var pass = passBadge ? passBadge.textContent : 'ĐẠT';
    var passClass = pass === 'ĐẠT' ? 'badge badge-ok' : 'badge badge-warn';
    feedPreview.innerHTML = '<strong>Môi trường thử:</strong> ' + formula + ' · kỳ vọng vs actual → <span class="' +
      passClass + '">' + pass + '</span> · quality gate MAIN-FORM-01 · POST <code>/api/v1/form/sandbox/run</code>.';
  }

  function mockRun() {
    var dt = parseNum(vDt && vDt.value);
    var lnst = parseNum(vLnst && vLnst.value);
    var ca = parseNum(vCa && vCa.value);
    var cl = parseNum(vCl && vCl.value);
    var formula = formulaSel ? formulaSel.value : 'ocf';
    var actual = 0;
    if (formula === 'ocf') {
      var nwc = ca - cl;
      var deltaNwc = 150000000;
      actual = lnst - deltaNwc;
    } else if (formula === 'tslvc') {
      var ts = ca * 1.5;
      var vcsh = ts * 0.45;
      actual = vcsh ? (lnst / vcsh) * 100 : 0;
      if (resultEl) resultEl.value = actual.toFixed(2).replace('.', ',') + '%';
      var expPct = parseFloat(String(expected.value).replace(',', '.')) || 18.5;
      var pass = Math.abs(actual - expPct) < 0.5;
      if (passBadge) {
        passBadge.textContent = pass ? 'ĐẠT' : 'KHÔNG ĐẠT';
        passBadge.className = 'badge ' + (pass ? 'badge-ok' : 'badge-warn');
      }
      updateFeedPreview();
      return actual;
    } else if (formula === 'thu-ngay') {
      actual = dt ? (ca / dt) * 365 : 0;
      if (resultEl) resultEl.value = Math.round(actual).toString();
      var expDso = parseNum(expected.value);
      var passDso = Math.abs(actual - expDso) <= 2;
      if (passBadge) {
        passBadge.textContent = passDso ? 'ĐẠT' : 'KHÔNG ĐẠT';
        passBadge.className = 'badge ' + (passDso ? 'badge-ok' : 'badge-warn');
      }
      updateFeedPreview();
      return actual;
    }
    if (resultEl) resultEl.value = fmtVND(actual);
    var exp = parseNum(expected && expected.value);
    var passOcf = Math.abs(actual - exp) < 1;
    if (passBadge) {
      passBadge.textContent = passOcf ? 'ĐẠT' : 'KHÔNG ĐẠT';
      passBadge.className = 'badge ' + (passOcf ? 'badge-ok' : 'badge-warn');
    }
    updateFeedPreview();
    return actual;
  }

  runBtn.addEventListener('click', function () {
    mockRun();
    flash('✓ Chạy thử môi trường thử — kết quả minh họa · không kho số đã chốt');
  });

  [vDt, vLnst, vCa, vCl, formulaSel, expected].forEach(function (el) {
    if (el) el.addEventListener('input', mockRun);
    if (el && el.tagName === 'SELECT') el.addEventListener('change', mockRun);
  });

  var saveBtn = document.getElementById('setform02-save');
  if (saveBtn) saveBtn.addEventListener('click', function () {
    flash('✓ Lưu nháp ca kiểm thử — local môi trường thử · không Đã chốt số');
  });

  mockRun();
})();

(function () {
  var root = document.getElementById("SET-FORM-02");
  if (!root) return;
  root.querySelectorAll(".btn-row-run, button").forEach(function (b) {
    if ((b.textContent || "").indexOf("Chạy lại") < 0) return;
    b.classList.add("btn-row-run");
    b.addEventListener("click", function () {
      var tr = b.closest("tr");
      if (tr) tr.classList.add("is-soft-row");
      var st = document.getElementById("setform02-status");
      if (st) { st.textContent = "Đã chạy lại môi trường thử · kết quả cập nhật"; st.style.display = "inline-block"; }
    });
  });
})();

(function(){
  function bindChiTiet(){
    if (!window.FdChiTiet) return;
    var root = document.getElementById("SET-FORM-02");
    if (!root) return;
    window.FdChiTiet.bind(root, {});
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", bindChiTiet);
  else bindChiTiet();
})();

  function wireCrud045() {
    if (!window.FdCrud) return;
    function open(mode) {
      window.FdCrud.open({
        mode: mode,
        title: (mode === "add" ? "Them" : mode === "edit" ? "Sua" : "Xoa") + " ca kiem thu",
        fields: [
          { id: "formula", label: "Cong thuc", type: "text", required: true, value: "#4 OCF" },
          { id: "expected", label: "Ky vong", type: "text", required: true, value: "2500000000" }
        ],
        onSave: function () { flash("Da luu ca kiem thu"); }
      });
    }
    ["setform02-btn-add", "setform02-btn-edit", "setform02-btn-del"].forEach(function (id, i) {
      var btn = document.getElementById(id);
      if (!btn) return;
      btn.addEventListener("click", function () { open(["add", "edit", "delete"][i]); });
    });
  }
  wireCrud045();

(function () {
  "use strict";
  var FIN = "FIN045";
  var FIXTURE = { asOf: "2026-Q2", sandbox: "SET-FORM-02", pass: "ĐẠT" };
  var root = document.getElementById("SET-FORM-02");
  if (!root) return;
  function paint() {
    var passBadge = document.getElementById("setform02-pass-badge");
    if (passBadge) FIXTURE.pass = passBadge.textContent || FIXTURE.pass;
    var feed = document.getElementById("setform02-feed-preview");
    if (feed) feed.dataset.fdPainted = "1";
  }
  paint();
  root.__FD_PROOF = { fin: FIN, painted: true, asOf: FIXTURE.asOf, pass: FIXTURE.pass };
})();
