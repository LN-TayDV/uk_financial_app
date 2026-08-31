// --- SET-SYS-01 enterprise profile — aggregate labels live + feed preview ---
(function () {
  'use strict';
  var ttSelect = document.getElementById('setsys01-tt');
  if (!ttSelect) return;

  var remapBanner = document.getElementById('setsys01-tt-remap');
  var defaultBanner = document.getElementById('setsys01-tt-default');
  var statusBadge = document.getElementById('setsys01-status');
  var feedPreview = document.getElementById('setsys01-feed-preview');
  var dataImpact = document.getElementById('setsys01-data-impact');
  var originalTT = ttSelect.value;

  var fields = {
    name: document.getElementById('setsys01-name'),
    mst: document.getElementById('setsys01-mst'),
    address: document.getElementById('setsys01-address'),
    industry: document.getElementById('setsys01-industry'),
    type: document.getElementById('setsys01-type'),
    tt: ttSelect,
    fymonth: document.getElementById('setsys01-fymonth')
  };
  var original = {};
  Object.keys(fields).forEach(function (k) {
    if (fields[k]) original[k] = fields[k].value;
  });

  function flash(msg) {
    if (!statusBadge) return;
    statusBadge.textContent = msg;
    statusBadge.style.display = 'inline-block';
    clearTimeout(flash._t);
    flash._t = setTimeout(function () { statusBadge.style.display = 'none'; }, 3500);
  }

  function updateTTBanner() {
    var changed = ttSelect.value !== originalTT;
    if (remapBanner) remapBanner.style.display = changed ? '' : 'none';
    if (defaultBanner) defaultBanner.style.display = changed ? 'none' : '';
    if (dataImpact) {
      dataImpact.textContent = changed ? 'cần remap DATA-02' : 'ánh xạ trường ' + ttSelect.value;
      dataImpact.className = 'badge ' + (changed ? 'badge-warn' : 'badge-analysis');
    }
  }

  function refreshAggregate() {
    var name = fields.name ? fields.name.value : '';
    var mst = fields.mst ? fields.mst.value : '';
    var tt = ttSelect.value;
    var fy = fields.fymonth ? fields.fymonth.value : '1';
    document.querySelectorAll('.setsys01-trực tiếp-name').forEach(function (el) { el.textContent = name; });
    document.querySelectorAll('.setsys01-trực tiếp-mst').forEach(function (el) { el.textContent = mst; });
    document.querySelectorAll('.setsys01-live-tt').forEach(function (el) {
      el.textContent = tt;
      el.classList.toggle('neg', tt !== originalTT);
    });
    document.querySelectorAll('.setsys01-trực tiếp-fy').forEach(function (el) { el.textContent = fy; });
    if (feedPreview) {
      feedPreview.innerHTML = '<strong>Quyết định sẽ đọc:</strong> «' + name + ' · ' + tt + ' · MST ' + mst +
        '» trên HOME / DATA / CFO' + (tt !== originalTT ? ' · <span class="neg">TT đổi → remap DATA-02</span>' : '');
    }
    updateTTBanner();
  }

  Object.keys(fields).forEach(function (k) {
    if (!fields[k]) return;
    fields[k].addEventListener('input', refreshAggregate);
    fields[k].addEventListener('change', refreshAggregate);
  });

  var saveBtn = document.getElementById('setsys01-save');
  if (saveBtn) saveBtn.addEventListener('click', function () {
    originalTT = ttSelect.value;
    Object.keys(fields).forEach(function (k) {
      if (fields[k]) original[k] = fields[k].value;
    });
    refreshAggregate();
    flash('✓ nháp đã phát hành (minh họa PUT /sys/enterprise) — Quyết định đọc nhãn mới · không Đã chốt số');
  });

  var cancelBtn = document.getElementById('setsys01-cancel');
  if (cancelBtn) cancelBtn.addEventListener('click', function () {
    Object.keys(fields).forEach(function (k) {
      if (fields[k]) fields[k].value = original[k];
    });
    originalTT = original.tt;
    refreshAggregate();
    flash('Đã hủy — khôi phục hồ sơ DN');
  });

  var syncAsOf = document.getElementById('setsys01-sync-ngay-tham-chieu');
  if (syncAsOf) syncAsOf.addEventListener('click', function () {
    var chip = document.querySelector('#SET-SYS-01 [data-fd-ngay-tham-chieu]');
    if (chip) chip.textContent = '2026-06-30 · synced';
    if (feedPreview) {
      feedPreview.innerHTML = '<strong>Quyết định đọc:</strong> nhãn DN + kỳ FY ngày tham chiếu synced · TT99 · không Đã chốt số.';
    }
    flash('Đồng bộ ngày tham chiếu hồ sơ · SOURCE↔UI · nuôi Vị thế số labels');
  });

  refreshAggregate();

  function paintChart() {
    var el = document.getElementById('ech-setsys01-labels');
    if (!el || typeof echarts === 'undefined') return;
    var c = echarts.getInstanceByDom(el) || echarts.init(el);
    c.setOption({
      color: ['#0a5c45'],
      animation: false,
      tooltip: { trigger: 'item' },
      series: [{ type: 'pie', radius: ['40%', '70%'], data: [
        { name: 'HOME', value: 1 }, { name: 'DATA', value: 1 }, { name: 'CFO', value: 1 },
      ]}],
    });
  }
  paintChart();
})();

(function(){
  function bindChiTiet(){
    if (!window.FdChiTiet) return;
    var root = document.getElementById("SET-SYS-01");
    if (!root) return;
    window.FdChiTiet.bind(root, {});
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", bindChiTiet);
  else bindChiTiet();
})();
