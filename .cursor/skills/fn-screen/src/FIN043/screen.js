// --- SET-SYS-07 locale — aggregate table + filter + recolor + feed preview ---
(function () {
  'use strict';
  var sampleEl = document.getElementById('setsys07-sample-num');
  if (!sampleEl) return;

  var decimalsSel = document.getElementById('setsys07-decimals');
  var moneyFmtSel = document.getElementById('setsys07-money-fmt');
  var currencySel = document.getElementById('setsys07-currency');
  var statusBadge = document.getElementById('setsys07-status');
  var feedPreview = document.getElementById('setsys07-feed-preview');
  var surfaceFilter = document.getElementById('setsys07-surface-filter');
  var agg = document.querySelector('#setsys07-agg tbody');

  var SAMPLE_MONEY = 15000000000;
  var SAMPLE_PCT = 18.456;

  function flash(msg) {
    if (!statusBadge) return;
    statusBadge.textContent = msg;
    statusBadge.style.display = 'inline-block';
    clearTimeout(flash._t);
    flash._t = setTimeout(function () { statusBadge.style.display = 'none'; }, 3500);
  }

  function fmtMoney(n) {
    var useComma = moneyFmtSel && moneyFmtSel.value === 'comma';
    var s = Math.round(n).toLocaleString(useComma ? 'en-US' : 'vi-VN');
    var cur = currencySel ? currencySel.value : 'VND';
    return s + (cur === 'USD' ? ' $' : ' ₫');
  }

  function fmtPct(n) {
    var d = decimalsSel ? parseInt(decimalsSel.value, 10) : 1;
    return n.toFixed(d).replace('.', ',') + '%';
  }

  function updateAggregate() {
    var money = fmtMoney(SAMPLE_MONEY);
    var pct = fmtPct(SAMPLE_PCT);
    var cur = currencySel ? currencySel.value : 'VND';
    var usdWarn = cur === 'USD';
    if (agg) {
      agg.querySelectorAll('tr').forEach(function (row) {
        var m = row.querySelector('.setsys07-m');
        var p = row.querySelector('.setsys07-p');
        var c = row.querySelector('.setsys07-c');
        var q = row.querySelector('.setsys07-q');
        if (m) m.textContent = money;
        if (p) p.textContent = pct;
        if (c) c.textContent = cur;
        row.classList.toggle('neg', usdWarn);
        if (q) {
          q.innerHTML = usdWarn
            ? '<span class="badge badge-warn">display ≠ book</span>'
            : '<span class="badge badge-ok">sổ đạt</span>';
        }
      });
    }
    sampleEl.textContent = money + ' · ' + pct;
    sampleEl.classList.toggle('neg', usdWarn);
    updateFeedPreview();
  }

  function updateFeedPreview() {
    if (!feedPreview || !sampleEl) return;
    var cur = currencySel ? currencySel.value : 'VND';
    feedPreview.innerHTML = '<strong>HOME / GOV / CF:</strong> format sample «' + sampleEl.textContent +
      '» · đơn vị ' + cur +
      (cur === 'USD' ? ' · <span class="neg">chỉ display — book vẫn VND</span>' : '') +
      ' · PUT <code>/api/v1/sys/locale</code> → PublishedDraft.';
  }

  function applyFilter() {
    var f = surfaceFilter ? surfaceFilter.value : 'all';
    if (!agg) return;
    agg.querySelectorAll('tr').forEach(function (row) {
      var s = row.getAttribute('data-surface');
      row.style.display = (f === 'all' || f === s) ? '' : 'none';
    });
  }

  [decimalsSel, moneyFmtSel, currencySel].forEach(function (el) {
    if (el) el.addEventListener('change', function () { updateAggregate(); paintChart(); });
  });
  if (surfaceFilter) surfaceFilter.addEventListener('change', function () {
    applyFilter();
    paintChart();
    flash('Lọc surface: ' + surfaceFilter.value);
  });

  function paintChart() {
    var el = document.getElementById('ech-setsys07-format');
    if (!el || typeof echarts === 'undefined') return;
    var surfaces = [];
    var vals = [];
    if (agg) {
      agg.querySelectorAll('tr').forEach(function (row) {
        if (row.style.display === 'none') return;
        surfaces.push(row.getAttribute('data-surface'));
        vals.push(currencySel && currencySel.value === 'USD' ? 0.6 : 1);
      });
    }
    var c = echarts.getInstanceByDom(el) || echarts.init(el);
    c.setOption({
      color: ['#0a5c45', '#c45a11'],
      animation: false,
      xAxis: { type: 'category', data: surfaces },
      yAxis: { type: 'value', max: 1.2 },
      series: [{ type: 'bar', data: vals, barMaxWidth: 28 }],
    });
  }

  updateAggregate();

  var saveBtn = document.getElementById('setsys07-save');
  if (saveBtn) saveBtn.addEventListener('click', function () {
    updateAggregate();
    flash('✓ nháp đã phát hành (minh họa PUT /sys/locale) — định dạng HOME/GOV · không Đã chốt số');
  });
  var cancelBtn = document.getElementById('setsys07-cancel');
  if (cancelBtn) cancelBtn.addEventListener('click', function () {
    if (decimalsSel) decimalsSel.value = '1';
    if (moneyFmtSel) moneyFmtSel.value = 'dot';
    if (currencySel) currencySel.value = 'VND';
    updateAggregate();
    paintChart();
    flash('Đã hủy — khôi phục locale mặc định');
  });

  paintChart();
})();

(function(){
  function bindChiTiet(){
    if (!window.FdChiTiet) return;
    var root = document.getElementById("SET-SYS-07");
    if (!root) return;
    window.FdChiTiet.bind(root, {});
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", bindChiTiet);
  else bindChiTiet();
})();

  function wireCrud043() {
    if (!window.FdCrud) return;
    function open(mode) {
      window.FdCrud.open({
        mode: mode,
        title: (mode === "add" ? "Them" : mode === "edit" ? "Sua" : "Xoa") + " surface locale",
        fields: [{ id: "surface", label: "Surface", type: "text", required: true, value: "HOME" }],
        onSave: function () { flash("Da luu nhap locale"); }
      });
    }
    ["setsys07-btn-add", "setsys07-btn-edit", "setsys07-btn-del"].forEach(function (id, i) {
      var btn = document.getElementById(id);
      if (!btn) return;
      btn.addEventListener("click", function () { open(["add", "edit", "delete"][i]); });
    });
  }
  wireCrud043();
