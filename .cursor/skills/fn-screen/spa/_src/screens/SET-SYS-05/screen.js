// --- SET-SYS-05 period local preview + flash ---
(function () {
  'use strict';
  var periodSel = document.getElementById('set-sys05-period');
  if (!periodSel) return;

  var asofInput = document.getElementById('set-sys05-ngay-tham-chieu');
  var grainSel = document.getElementById('set-sys05-grain');
  var asofPreview = document.getElementById('setsys05-ngay-tham-chieu-preview');
  var periodPreview = document.getElementById('setsys05-period-preview');
  var feedPreview = document.getElementById('setsys05-feed-preview');
  var currentLabel = document.getElementById('period-current-label');
  var statusBadge = document.getElementById('setsys05-status');

  var PERIOD_LABELS = {
    '2026-Q1': 'Quý I/2026',
    '2026-Q2': 'Quý II/2026',
    '2026-Q3': 'Quý III/2026',
    '2026-06': 'Tháng 06/2026'
  };

  function flash(msg) {
    if (!statusBadge) return;
    statusBadge.textContent = msg;
    statusBadge.style.display = 'inline-block';
    clearTimeout(flash._t);
    flash._t = setTimeout(function () { statusBadge.style.display = 'none'; }, 3500);
  }

  function updatePreview() {
    var pid = periodSel.value;
    if (periodPreview) periodPreview.textContent = pid;
    if (asofPreview && asofInput) asofPreview.textContent = asofInput.value;
    if (currentLabel) currentLabel.textContent = PERIOD_LABELS[pid] || pid;
    updateFeedPreview();
  }

  function updateFeedPreview() {
    if (!feedPreview) return;
    var pid = periodSel ? periodSel.value : '2026-Q2';
    var asof = asofInput ? asofInput.value : '2026-06-30';
    var grain = grainSel ? grainSel.value : 'Q';
    feedPreview.innerHTML = '<strong>Vị thế số snapshot:</strong> ngày tham chiếu=' + asof + ' · periodId=' + pid +
      ' · grain ' + grain + ' → mọi Position &amp; aging · PUT <code>/api/v1/sys/period</code> → PublishedDraft.';
  }

  periodSel.addEventListener('change', function () { updatePreview(); paintChart(); });
  if (asofInput) asofInput.addEventListener('input', updatePreview);
  if (grainSel) grainSel.addEventListener('change', updatePreview);
  updatePreview();

  var saveBtn = document.getElementById('set-sys05-save');
  if (saveBtn && !saveBtn.getAttribute('data-fd-local-flash')) {
    saveBtn.setAttribute('data-fd-local-flash', '1');
    saveBtn.addEventListener('click', function () {
      updatePreview();
      flash('✓ Áp dụng kỳ nháp — ngày tham chiếu ' + (asofInput ? asofInput.value : '') + ' · ≠ GOV Đã chốt số');
    });
  }

  var cancelBtn = document.getElementById('set-sys05-cancel');
  if (cancelBtn && !cancelBtn.getAttribute('data-fd-local-flash')) {
    cancelBtn.setAttribute('data-fd-local-flash', '1');
    cancelBtn.addEventListener('click', function () {
      periodSel.value = '2026-Q2';
      if (asofInput) asofInput.value = '2026-06-30';
      updatePreview();
      flash('Đã hủy — khôi phục kỳ 2026-Q2');
    });
  }

  function paintChart() {
    var el = document.getElementById('ech-setsys05-period');
    if (!el || typeof echarts === 'undefined') return;
    var c = echarts.getInstanceByDom(el) || echarts.init(el);
    c.setOption({
      color: ['#0a5c45'],
      animation: false,
      xAxis: { type: 'category', data: ['2026-Q1', '2026-Q2', '2026-Q3'] },
      yAxis: { show: false },
      series: [{
        type: 'bar',
        data: [
          { value: 0.5, itemStyle: { color: '#ccc' } },
          { value: 1, itemStyle: { color: '#0a5c45' } },
          { value: 0.3, itemStyle: { color: '#ccc' } },
        ],
        barMaxWidth: 36,
      }],
    });
  }
  paintChart();
})();

(function(){
  function bindChiTiet(){
    if (!window.FdChiTiet) return;
    var root = document.getElementById("SET-SYS-05");
    if (!root) return;
    window.FdChiTiet.bind(root, {});
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", bindChiTiet);
  else bindChiTiet();
})();
