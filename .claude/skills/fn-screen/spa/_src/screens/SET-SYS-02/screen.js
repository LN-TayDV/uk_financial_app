// --- SET-SYS-02 tax ladder ---
(function () {
  'use strict';
  var table = document.querySelector('#SET-SYS-02 .data tbody');
  if (!table) return;

  var statusBadge = document.getElementById('setsys02-status');
  var yearLabel = document.getElementById('setsys02-year-label');
  var rateInput = document.getElementById('setsys02-rate-edit');
  var rateDelta = document.getElementById('setsys02-rate-delta');
  var feedPreview = document.getElementById('setsys02-feed-preview');
  var LAW_BASELINE = 20;
  var selectedYear = '2026';
  var yearInputs = {};

  function flash(msg) {
    if (!statusBadge) return;
    statusBadge.textContent = msg;
    statusBadge.style.display = 'inline-block';
    clearTimeout(flash._t);
    flash._t = setTimeout(function () { statusBadge.style.display = 'none'; }, 3500);
  }

  table.querySelectorAll('input.cell-input').forEach(function (inp) {
    var th = inp.closest('td');
    var colIdx = Array.prototype.indexOf.call(inp.closest('tr').children, th);
    var yearTh = table.closest('table').querySelectorAll('thead th')[colIdx];
    var year = yearTh ? yearTh.textContent.replace(/[^\d]/g, '').slice(0, 4) : '';
    if (year) yearInputs[year] = inp;
    inp.closest('td').style.cursor = 'pointer';
    inp.addEventListener('focus', function () { selectYear(year, inp); });
  });

  function selectYear(year, inp) {
    selectedYear = year;
    if (yearLabel) yearLabel.textContent = year;
    if (rateInput) rateInput.value = inp ? inp.value : '';
    table.querySelectorAll('td').forEach(function (td) { td.classList.remove('col-current'); });
    if (inp) inp.closest('td').classList.add('col-current');
    updateRateDelta();
    updateFeedPreview();
  }

  function updateFeedPreview() {
    if (!feedPreview || !rateInput) return;
    var tc = parseFloat(rateInput.value.replace(',', '.')) || 20;
    feedPreview.innerHTML = '<strong>Chi phí vốn bình quân (WACC) #88:</strong> Tc = ' + tc + '% từ thuế ladder ' + selectedYear +
      ' · SET-CFO-01 đọc sau Lưu nháp · PUT <code>/api/v1/sys/tax</code> → PublishedDraft.';
  }

  function updateRateDelta() {
    if (!rateDelta || !rateInput) return;
    var v = parseFloat(rateInput.value.replace(',', '.')) || 0;
    var d = v - LAW_BASELINE;
    if (Math.abs(d) < 0.001) {
      rateDelta.textContent = '';
      return;
    }
    rateDelta.textContent = (d > 0 ? '+' : '') + d.toFixed(0) + '% vs luật 20%';
    rateDelta.className = 'badge badge-warn';
  }

  if (rateInput) {
    rateInput.addEventListener('input', function () {
      if (yearInputs[selectedYear]) yearInputs[selectedYear].value = rateInput.value;
      updateRateDelta();
      updateFeedPreview();
    });
  }

  if (yearInputs['2026']) selectYear('2026', yearInputs['2026']);
  updateFeedPreview();

  function paintChart() {
    var el = document.getElementById('ech-setsys02-tax');
    if (!el || typeof echarts === 'undefined') return;
    var years = ['2024', '2025', '2026', '2027', '2028'];
    var vals = years.map(function (y) { return parseFloat((yearInputs[y] ? yearInputs[y].value : '20').replace(',', '.')) || 20; });
    var c = echarts.getInstanceByDom(el) || echarts.init(el);
    c.setOption({
      color: ['#0a5c45'],
      animation: false,
      tooltip: { trigger: 'axis' },
      xAxis: { type: 'category', data: years },
      yAxis: { type: 'value', name: '%', min: 0, max: 25 },
      series: [{ type: 'line', data: vals, symbolSize: 6 }],
    });
  }
  if (rateInput) rateInput.addEventListener('input', paintChart);
  paintChart();

  var saveBtn = document.getElementById('setsys02-save');
  if (saveBtn) saveBtn.addEventListener('click', function () {
    flash('✓ nháp đã phát hành (minh họa PUT /sys/tax) — Tc → SET-CFO-01 Chi phí vốn bình quân (WACC) · không Đã chốt số');
  });
  var cancelBtn = document.getElementById('setsys02-cancel');
  if (cancelBtn) cancelBtn.addEventListener('click', function () {
    if (yearInputs[selectedYear] && rateInput) rateInput.value = '20';
    if (yearInputs[selectedYear]) yearInputs[selectedYear].value = '20';
    updateRateDelta();
    flash('Đã hủy — khôi phục thuế suất');
  });
})();

(function(){
  function bindChiTiet(){
    if (!window.FdChiTiet) return;
    var root = document.getElementById("SET-SYS-02");
    if (!root) return;
    window.FdChiTiet.bind(root, {});
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", bindChiTiet);
  else bindChiTiet();
})();
