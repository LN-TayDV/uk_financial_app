// --- SET-SYS-03 CoA defaults ---
(function () {
  'use strict';
  var rows = document.getElementById('setsys03-rows');
  if (!rows) return;

  var defaultSelect = document.getElementById('setsys03-default');
  var searchInput = document.getElementById('setsys03-search');
  var searchNote = document.getElementById('setsys03-search-note');
  var statusBadge = document.getElementById('setsys03-status');
  var feedPreview = document.getElementById('setsys03-feed-preview');
  var originalDefault = defaultSelect ? defaultSelect.value : 'vcb';

  function flash(msg) {
    if (!statusBadge) return;
    statusBadge.textContent = msg;
    statusBadge.style.display = 'inline-block';
    clearTimeout(flash._t);
    flash._t = setTimeout(function () { statusBadge.style.display = 'none'; }, 3500);
  }

  function updateFeedPreview() {
    if (!feedPreview) return;
    var defRow = rows.querySelector('tr[data-default="1"]');
    var label = defRow ? defRow.getAttribute('data-label') : 'VCB 0123456789';
    var gl = defRow ? defRow.getAttribute('data-gl') : '1121';
    feedPreview.innerHTML = '<strong>SET-CF-01:</strong> default GL ' + gl + ' · ' + label +
      ' rollup tiền · PUT <code>/api/v1/sys/coa-defaults</code> → PublishedDraft.';
  }

  function selectRow(row) {
    rows.querySelectorAll('tr').forEach(function (r) {
      r.classList.toggle('dd-row--focus', r === row);
      var badgeCell = r.children[3];
      if (r === row) {
        badgeCell.innerHTML = '<span class="badge badge-ok">Mặc định</span>';
        r.setAttribute('data-default', '1');
        if (defaultSelect) defaultSelect.value = r.getAttribute('data-id');
      } else {
        badgeCell.textContent = '—';
        r.setAttribute('data-default', '0');
      }
    });
    updateFeedPreview();
  }

  rows.querySelectorAll('tr').forEach(function (row) {
    row.style.cursor = 'pointer';
    row.addEventListener('click', function () { selectRow(row); });
  });

  if (defaultSelect) {
    defaultSelect.addEventListener('change', function () {
      var row = rows.querySelector('tr[data-id="' + defaultSelect.value + '"]');
      if (row) selectRow(row);
    });
  }

  function applyFilter() {
    var q = (searchInput && searchInput.value || '').trim().toLowerCase();
    var shown = 0;
    rows.querySelectorAll('tr').forEach(function (row) {
      var label = row.getAttribute('data-label').toLowerCase();
      var gl = row.getAttribute('data-gl').toLowerCase();
      var show = !q || label.indexOf(q) !== -1 || gl.indexOf(q) !== -1;
      row.style.display = show ? '' : 'none';
      if (show) shown++;
    });
    if (searchNote) {
      if (!q) searchNote.style.display = 'none';
      else {
        searchNote.style.display = 'inline-block';
        searchNote.textContent = shown + '/' + rows.children.length + ' TK khớp';
      }
    }
  }
  if (searchInput) searchInput.addEventListener('input', applyFilter);

  var saveBtn = document.getElementById('setsys03-save');
  if (saveBtn) saveBtn.addEventListener('click', function () {
    originalDefault = defaultSelect ? defaultSelect.value : originalDefault;
    flash('✓ nháp đã phát hành (minh họa PUT /sys/coa-defaults) — SET-CF-01 rollup · không Đã chốt số');
  });
  var cancelBtn = document.getElementById('setsys03-cancel');
  if (cancelBtn) cancelBtn.addEventListener('click', function () {
    if (defaultSelect) defaultSelect.value = originalDefault;
    var row = rows.querySelector('tr[data-id="' + originalDefault + '"]');
    if (row) selectRow(row);
    flash('Đã hủy — khôi phục TK mặc định');
  });

  var initRow = rows.querySelector('tr[data-id="' + originalDefault + '"]');
  if (initRow) selectRow(initRow);

  function paintChart() {
    var el = document.getElementById('ech-setsys03-defaults');
    if (!el || typeof echarts === 'undefined') return;
    var labels = [];
    var vals = [];
    rows.querySelectorAll('tr').forEach(function (row) {
      if (row.style.display === 'none') return;
      labels.push(row.getAttribute('data-label').split(' ')[0]);
      vals.push(row.getAttribute('data-default') === '1' ? 1 : 0.3);
    });
    var c = echarts.getInstanceByDom(el) || echarts.init(el);
    c.setOption({
      color: ['#0a5c45'],
      animation: false,
      xAxis: { type: 'category', data: labels },
      yAxis: { show: false, max: 1 },
      series: [{ type: 'bar', data: vals, barMaxWidth: 28 }],
    });
  }
  var origSelect = selectRow;
  selectRow = function (row) { origSelect(row); paintChart(); };
  if (initRow) selectRow(initRow);
  if (searchInput) searchInput.addEventListener('input', function () { applyFilter(); paintChart(); });
  paintChart();
})();

(function(){
  function bindChiTiet(){
    if (!window.FdChiTiet) return;
    var root = document.getElementById("SET-SYS-03");
    if (!root) return;
    window.FdChiTiet.bind(root, {});
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", bindChiTiet);
  else bindChiTiet();
})();

  function wireCrud040() {
    if (!window.FdCrud) return;
    function open(mode) {
      window.FdCrud.open({
        mode: mode,
        title: (mode === "add" ? "Them" : mode === "edit" ? "Sua" : "Xoa") + " tai khoan ngan hang",
        fields: [
          { id: "gl", label: "TK KT", type: "text", required: true, value: "1121" },
          { id: "bank", label: "Ngan hang · So TK", type: "text", required: true, value: "VCB · 0123456789" }
        ],
        onSave: function () { flash("Da luu nhap TK mac dinh"); }
      });
    }
    var add = document.getElementById("setsys03-btn-add");
    var edit = document.getElementById("setsys03-btn-edit");
    var del = document.getElementById("setsys03-btn-del");
    if (add) add.addEventListener("click", function () { open("add"); });
    if (edit) edit.addEventListener("click", function () { open("edit"); });
    if (del) del.addEventListener("click", function () { open("delete"); });
  }
  wireCrud040();
