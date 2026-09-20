// --- SET-CFO-01 WACC preview ---
(function () {
      var FIXTURE = {
        asOf: "2026-06-30",
        periodId: "2026-Q2",
        syncCount: 0,
        data: {
          baseline: { rfPct: 4.2, erpPct: 7.5, beta: 1.15, debtToTotalPct: 35, rdPct: 9.8, taxPct: 20, sourceClass: "D" },
          periodGrid: {
            "2024-Q3": { rfPct: 3.5, erpPct: 7.0, beta: 1.02, debtToTotalPct: 30, rdPct: 9.0 },
            "2024-Q4": { rfPct: 3.6, erpPct: 7.05, beta: 1.04, debtToTotalPct: 30.5, rdPct: 9.1 },
            "2025-Q1": { rfPct: 3.7, erpPct: 7.1, beta: 1.05, debtToTotalPct: 31, rdPct: 9.2 },
            "2025-Q2": { rfPct: 3.8, erpPct: 7.15, beta: 1.06, debtToTotalPct: 31.5, rdPct: 9.3 },
            "2025-Q3": { rfPct: 3.9, erpPct: 7.2, beta: 1.08, debtToTotalPct: 32, rdPct: 9.4 },
            "2025-Q4": { rfPct: 4.0, erpPct: 7.3, beta: 1.10, debtToTotalPct: 33, rdPct: 9.6 },
            "2026-Q1": { rfPct: 4.1, erpPct: 7.4, beta: 1.12, debtToTotalPct: 34, rdPct: 9.7 },
            "2026-Q2": { rfPct: 4.2, erpPct: 7.5, beta: 1.15, debtToTotalPct: 35, rdPct: 9.8 }
          },
          derived: { rePct: 12.825, rdAfterTaxPct: 8.04, waccPct: 11.15 },
          series8q: {
            labels: ["2024-Q3", "2024-Q4", "2025-Q1", "2025-Q2", "2025-Q3", "2025-Q4", "2026-Q1", "2026-Q2"],
            re: [10.8, 11.0, 11.2, 11.5, 11.68, 12.03, 12.39, 12.825],
            rd: [7.2, 7.35, 7.5, 7.6, 7.71, 7.87, 7.95, 8.04],
            wacc: [9.6, 9.8, 10.0, 10.2, 10.41, 10.66, 10.88, 11.15]
          }
        }
      };

      var toNum = function (s) { return parseFloat(String(s).replace(/\./g, '').replace(',', '.')) || 0; };
      var fmt = function (n, d) { return n.toFixed(d).replace('.', ','); };
      var RF_BASELINE = FIXTURE.data.baseline.rfPct;

      var rfInput = document.getElementById('setcfo01-rf');
      var ermInput = document.getElementById('setcfo01-erm');
      var betaInput = document.getElementById('setcfo01-beta');
      var dvInput = document.getElementById('setcfo01-dv');
      var rdInput = document.getElementById('setcfo01-rd');
      var reOut = document.getElementById('setcfo01-re');
      var rdAfterTaxOut = document.getElementById('setcfo01-rd-after-tax');
      var waccOut = document.getElementById('setcfo01-Chi phí vốn bình quân (WACC)');
      var previewFlag = document.getElementById('setcfo01-preview-flag');
      var rfDelta = document.getElementById('setcfo01-rf-delta');
      var statusBadge = document.getElementById('setcfo01-status');
      var feedPreview = document.getElementById('setcfo01-feed-preview');
      var asOfEl = document.getElementById('setcfo01-ngay-tham-chieu');
      var n1Rf = document.getElementById('setcfo01-n1-rf');
      if (!rfInput) return;

      function fmtPctCell(n) { return String(n).replace('.', ','); }

      function stampMeta() {
        if (asOfEl) asOfEl.textContent = FIXTURE.asOf;
        var chip = document.querySelector('#SET-CFO-01 [data-fd-source-chip]');
        if (chip) chip.textContent = FIXTURE.data.baseline.sourceClass + ' · Desk Mô hình định giá tài sản vốn (CAPM)';
        if (window.FdFixture) window.FdFixture.stampSource('#SET-CFO-01', { asOf: FIXTURE.asOf, sourceClass: FIXTURE.data.baseline.sourceClass, source: 'Desk Mô hình định giá tài sản vốn (CAPM)' });
      }

      function paintPeriodGrid() {
        var grid = FIXTURE.data.periodGrid;
        var tbody = document.querySelector('#SET-CFO-01 .card tbody');
        if (!tbody) return;
        var rows = tbody.querySelectorAll('tr');
        var keys = ['rfPct', 'erpPct', 'beta', 'debtToTotalPct', 'rdPct'];
        var periods = ['2025-Q3', '2025-Q4', '2026-Q1', '2026-Q2'];
        rows.forEach(function (row, rIdx) {
          if (rIdx >= keys.length) return;
          var key = keys[rIdx];
          periods.forEach(function (period, cIdx) {
            var cell = row.children[cIdx + 1];
            if (!cell || !grid[period]) return;
            var val = fmtPctCell(grid[period][key]);
            var inp = cell.querySelector('input');
            if (inp) inp.value = val;
          });
        });
        var cur = grid['2026-Q2'];
        if (cur) {
          rfInput.value = fmtPctCell(cur.rfPct);
          ermInput.value = fmtPctCell(cur.erpPct);
          betaInput.value = fmtPctCell(cur.beta);
          dvInput.value = fmtPctCell(cur.debtToTotalPct);
          rdInput.value = fmtPctCell(cur.rdPct);
        }
        if (reOut && FIXTURE.data.derived.rePct) reOut.textContent = fmt(FIXTURE.data.derived.rePct, 3).replace(/0+$/, '').replace(/,$/, '');
        if (rdAfterTaxOut && FIXTURE.data.derived.rdAfterTaxPct) rdAfterTaxOut.textContent = fmt(FIXTURE.data.derived.rdAfterTaxPct, 2);
        if (waccOut && FIXTURE.data.derived.waccPct) waccOut.textContent = fmt(FIXTURE.data.derived.waccPct, 2);
      }

      function flash(msg) {
        if (!statusBadge) return;
        statusBadge.textContent = msg;
        statusBadge.style.display = 'inline-block';
        clearTimeout(flash._t);
        flash._t = setTimeout(function () { statusBadge.style.display = 'none'; }, 3500);
      }

      function highlightPeriodCol(active) {
        document.querySelectorAll('#SET-CFO-01 .col-current').forEach(function (el) {
          el.classList.toggle('col-live', !!active);
        });
      }

      var ebitda = 45000000000, laiVayThucTe = 15000000000, tran = 13500000000, thueSuat = 0.20;
      var trongSoDuoiTran = Math.min(laiVayThucTe, tran) / laiVayThucTe;
      var trongSoVuotTran = 1 - trongSoDuoiTran;
      var heSoRdSauThue = trongSoDuoiTran * (1 - thueSuat) + trongSoVuotTran * 1;

      function updateFeedPreview() {
        if (!feedPreview) return;
        var sum = feedPreview.querySelector('.fd-chi-tiet-sum');
        var wacc = waccOut ? waccOut.textContent : '—';
        var re = reOut ? reOut.textContent : '—';
        var rf = toNum(rfInput.value);
        var d = rf - RF_BASELINE;
        var rfPart = Math.abs(d) < 0.001
          ? 'lãi suất phi rủi ro (Rf) khớp nguồn A 4,2%'
          : 'lãi suất phi rủi ro (Rf) Δ ' + (d > 0 ? '+' : '') + fmt(d, 1) + ' so với 4,2';
        var html = '<strong>Phân tích DuPont/Giá trị hiện tại ròng (NPV):</strong> Chi phí vốn bình quân (WACC) = ' + wacc + '% · chi phí vốn chủ (Re) = ' + re + '% · ' +
          rfPart + ' · nháp đã phát hành.';
        if (sum) sum.innerHTML = html;
      }

      function updateRfDelta() {
        if (!rfDelta) return;
        var d = toNum(rfInput.value) - RF_BASELINE;
        if (Math.abs(d) < 0.001) {
          rfDelta.textContent = '';
          rfDelta.className = 'badge badge-muted';
          return;
        }
        rfDelta.textContent = (d > 0 ? '+' : '') + fmt(d, 1) + ' vs A 4,2';
        rfDelta.className = 'badge ' + (d > 0 ? 'badge-warn' : 'badge-analysis');
      }

      function paintChart(waccLive) {
        var el = document.getElementById('ech-setcfo01-cpvbq');
        if (!el || typeof echarts === 'undefined') return;
        var s = FIXTURE.data.series8q;
        var wacc = s.wacc.slice();
        if (typeof waccLive === 'number' && !isNaN(waccLive)) wacc[wacc.length - 1] = waccLive;
        var c = echarts.getInstanceByDom(el) || echarts.init(el);
        c.setOption({
          color: ['#0a5c45', '#02663c', '#9a3b06'],
          animation: false,
          tooltip: { trigger: 'axis' },
          legend: { data: ['Chi phí vốn bình quân (WACC)', 'chi phí vốn chủ (Re)', 'chi phí vay (Rd) sau thuế'], bottom: 0, textStyle: { fontSize: 11 } },
          grid: { left: 44, right: 12, top: 12, bottom: 36 },
          xAxis: { type: 'category', data: s.labels, axisLabel: { fontSize: 10 } },
          yAxis: { type: 'value', axisLabel: { formatter: '{value}%', fontSize: 10 }, splitLine: { lineStyle: { type: 'dashed' } } },
          series: [
            { name: 'Chi phí vốn bình quân (WACC)', type: 'line', data: wacc, symbolSize: 6, lineStyle: { width: 2.5 } },
            { name: 'chi phí vốn chủ (Re)', type: 'line', data: s.re, symbolSize: 4, lineStyle: { width: 1.5 } },
            { name: 'chi phí nợ vay sau thuế (Rd)', type: 'line', data: s.rd, symbolSize: 4, lineStyle: { width: 1.5 } }
          ]
        });
      }

      function recompute(preview) {
        var rf = toNum(rfInput.value), erm = toNum(ermInput.value), beta = toNum(betaInput.value);
        var dv = toNum(dvInput.value) / 100, rd = toNum(rdInput.value);
        var re = rf + beta * erm;
        var rdAfterTax = rd * heSoRdSauThue;
        var wacc = (1 - dv) * re + dv * rdAfterTax;
        if (reOut) reOut.textContent = fmt(re, 3).replace(/0+$/, '').replace(/,$/, '');
        if (rdAfterTaxOut) rdAfterTaxOut.textContent = fmt(rdAfterTax, 2);
        if (waccOut) waccOut.textContent = fmt(wacc, 2);
        if (previewFlag) {
          if (preview) previewFlag.removeAttribute('hidden');
          else previewFlag.setAttribute('hidden', '');
        }
        updateRfDelta();
        highlightPeriodCol(preview);
        updateFeedPreview();
        paintChart(wacc);
      }

      [rfInput, ermInput, betaInput, dvInput, rdInput].forEach(function (el) {
        el.addEventListener('input', function () { recompute(true); });
        el.addEventListener('focus', function () { highlightPeriodCol(true); });
      });

      var applyBeta = document.getElementById('setcfo01-apply-beta');
      if (applyBeta) applyBeta.addEventListener('click', function () {
        var rel = document.getElementById('setcfo01-beta-relever');
        if (rel) betaInput.value = rel.value.replace('.', ',');
        recompute(true);
        flash('✓ Áp dụng Hệ số beta (β) relever (D) → ô Q2 — class E Δ vs số theo nguồn desk');
      });

      var saveBtn = document.getElementById('setcfo01-save');
      var saveTop = document.getElementById('setcfo01-save-top');
      var cancelBtn = document.getElementById('setcfo01-cancel');
      var syncBtn = document.getElementById('setcfo01-sync');
      function doSave() {
        recompute(false);
        highlightPeriodCol(false);
        flash('✓ nháp đã phát hành — Phân tích DuPont/Giá trị hiện tại ròng (NPV) đọc Chi phí vốn bình quân (WACC) · không Đã chốt số');
      }
      if (saveBtn) saveBtn.addEventListener('click', doSave);
      if (saveTop) saveTop.addEventListener('click', doSave);
      if (syncBtn) syncBtn.addEventListener('click', doSyncDesk);
      if (cancelBtn) cancelBtn.addEventListener('click', function () {
        rfInput.value = '4,2';
        recompute(false);
        highlightPeriodCol(false);
        flash('Đã hủy — khôi phục xem trước');
      });

      function doSyncDesk() {
        FIXTURE.syncCount = (FIXTURE.syncCount || 0) + 1;
        var day = 24 + ((FIXTURE.syncCount - 1) % 6);
        FIXTURE.asOf = '2026-07-' + (day < 10 ? '0' : '') + day;
        var cur = FIXTURE.data.periodGrid['2026-Q2'];
        cur.rfPct = Math.round((cur.rfPct + 0.05) * 100) / 100;
        FIXTURE.data.baseline.rfPct = cur.rfPct;
        rfInput.value = fmtPctCell(cur.rfPct);
        FIXTURE.data.series8q.wacc = FIXTURE.data.series8q.wacc.map(function (v, i) {
          return Math.round((v + 0.02 + i * 0.001) * 1000) / 1000;
        });
        stampMeta();
        paintPeriodGrid();
        recompute(true);
        flash('✓ Đồng bộ desk Mô hình định giá tài sản vốn · ngày ' + FIXTURE.asOf + ' · lãi suất phi rủi ro ' + fmtPctCell(cur.rfPct) + '% · 8 kỳ');
      }

      stampMeta();
      paintPeriodGrid();
      recompute(false);
      updateFeedPreview();

      window.__FD_PROOF = window.__FD_PROOF || {};
      window.__FD_PROOF['SET-CFO-01'] = {
        snapshot: function () {
          return {
            rows: FIXTURE.data.series8q.labels.length,
            asOf: FIXTURE.asOf,
            chartLen: FIXTURE.data.series8q.wacc.length,
            wacc: FIXTURE.data.series8q.wacc[FIXTURE.data.series8q.wacc.length - 1],
            rf: FIXTURE.data.periodGrid['2026-Q2'].rfPct
          };
        },
        sync: doSyncDesk
      };
    })();

(function(){
  function bindChiTiet(){
    if (!window.FdChiTiet) return;
    var root = document.getElementById("SET-CFO-01");
    if (!root) return;
    window.FdChiTiet.bind(root, {});
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", bindChiTiet);
  else bindChiTiet();
})();
