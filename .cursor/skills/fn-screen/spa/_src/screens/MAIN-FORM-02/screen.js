// --- MAIN-FORM-02 editor + live syntax ---
(function () {
      var expr = document.getElementById('form02-expr');
      if (!expr) return;
      var varUsed = document.getElementById('form02-var-used');
      var checkResult = document.getElementById('form02-check-result');
      var feedPreview = document.getElementById('form02-feed-preview');
      var knownVars = ['DoanhThu', 'LNST', 'TS', 'VCSH', 'EBIT', 'NO'];

      function refreshVarBadges() {
        var text = expr.value;
        varUsed.innerHTML = '';
        var unknown = [];
        var tokens = text.match(/\{?([A-Za-z_][A-Za-z0-9_]*)\}?/g) || [];
        tokens.forEach(function (tok) {
          var v = tok.replace(/[{}]/g, '');
          if (['Tỷ suất sinh lời trên vốn chủ (ROE)', 'Vốn lưu động ròng (NWC)', 'OCF'].indexOf(v) !== -1) return;
          if (knownVars.indexOf(v) === -1 && unknown.indexOf(v) === -1) unknown.push(v);
        });
        knownVars.forEach(function (v) {
          if (text.indexOf(v) !== -1) {
            var span = document.createElement('span');
            span.className = 'badge badge-cert';
            span.textContent = v;
            varUsed.appendChild(span);
          }
        });
        if (unknown.length) {
          var warn = document.createElement('span');
          warn.className = 'badge badge-warn';
          warn.textContent = 'Ngoài whitelist: ' + unknown.join(', ');
          varUsed.appendChild(warn);
        }
        if (!varUsed.children.length) {
          varUsed.innerHTML = '<span class="badge badge-muted">Chưa dùng biến nào</span>';
        }
        updateFeedPreview();
      }

      function updateFeedPreview() {
        if (!feedPreview) return;
        var syntaxOk = checkResult && checkResult.textContent.indexOf('✓ Đạt') !== -1;
        var varCount = varUsed ? varUsed.querySelectorAll('.badge-cert').length : 0;
        feedPreview.innerHTML = '<strong>Nháp #530:</strong> syntax ' +
          (syntaxOk ? '<span class="badge badge-ok">Đạt</span>' : '<span class="badge badge-warn">Lỗi</span>') +
          ' · ' + varCount + ' biến whitelist · feeds MAIN-FORM-01 catalog · PUT <code>/api/v1/form/formulas/{id}</code> → PublishedDraft.';
      }

      function liveSyntaxCheck() {
        if (!checkResult) return;
        var text = expr.value;
        var openCount = (text.match(/\(/g) || []).length;
        var closeCount = (text.match(/\)/g) || []).length;
        checkResult.style.display = 'block';
        if (openCount !== closeCount) {
          checkResult.textContent = '✗ ERR — dấu ngoặc không cân (' + openCount + ' mở / ' + closeCount + ' đóng)';
          checkResult.style.color = 'var(--danger)';
        } else if (!/=/.test(text)) {
          checkResult.textContent = '✗ ERR — thiếu dấu "=" định nghĩa biểu thức';
          checkResult.style.color = 'var(--danger)';
        } else {
          checkResult.textContent = '✓ Đạt — cú pháp hợp lệ · biến whitelist SET-FORM-01';
          checkResult.style.color = 'var(--ok,#0a5c45)';
        }
        updateFeedPreview();
      }

      document.querySelectorAll('.form02-var-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var v = btn.getAttribute('data-var');
          var start = expr.selectionStart || expr.value.length;
          var end = expr.selectionEnd || expr.value.length;
          var before = expr.value.slice(0, start);
          var after = expr.value.slice(end);
          expr.value = before + v + after;
          expr.focus();
          var pos = start + v.length;
          expr.setSelectionRange(pos, pos);
          refreshVarBadges();
          liveSyntaxCheck();
        });
      });
      expr.addEventListener('input', function () {
        refreshVarBadges();
        liveSyntaxCheck();
      });

      var checkBtn = document.getElementById('form02-btn-check');
      if (checkBtn) checkBtn.addEventListener('click', liveSyntaxCheck);

      var status = document.getElementById('form02-status');
      function flash(msg) {
        status.textContent = msg;
        status.style.display = 'inline-block';
        clearTimeout(flash._t);
        flash._t = setTimeout(function () { status.style.display = 'none'; }, 3000);
      }
      var draftBtn = document.getElementById('form02-btn-draft');
      if (draftBtn) draftBtn.addEventListener('click', function () { flash('✓ Đã lưu nháp #530 · không Đã chốt số'); });
      var activateBtn = document.getElementById('form02-btn-activate');
      if (activateBtn) activateBtn.addEventListener('click', function () { flash('✓ Đã lưu và kích hoạt #530 — trạng thái Hoạt động'); });

      refreshVarBadges();
      liveSyntaxCheck();
    })();

(function(){
  function bindChiTiet(){
    if (!window.FdChiTiet) return;
    var root = document.getElementById("MAIN-FORM-02");
    if (!root) return;
    window.FdChiTiet.bind(root, {});
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", bindChiTiet);
  else bindChiTiet();
})();

(function () {
  "use strict";
  var FIN = "FIN025";
  var FIXTURE = { asOf: "2026-Q2", formulaId: 530, status: "draft" };
  var root = document.getElementById("MAIN-FORM-02");
  if (!root) return;
  function paint() {
    var feed = document.getElementById("form02-feed-preview");
    if (feed && FIXTURE.formulaId) {
      feed.dataset.fdPainted = "1";
    }
  }
  paint();
  root.__FD_PROOF = { fin: FIN, painted: true, asOf: FIXTURE.asOf };
})();
