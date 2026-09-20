// --- SET-SYS-04 RBAC — count + recolor + role filter + feed preview ---
(function () {
  'use strict';
  var matrix = document.querySelector('#setsys04-matrix tbody');
  if (!matrix) return;

  var countEl = document.getElementById('setsys04-decision-count');
  var statusBadge = document.getElementById('setsys04-status');
  var feedPreview = document.getElementById('setsys04-feed-preview');
  var roleFilter = document.getElementById('setsys04-role-filter');
  var roles = ['KTT', 'CFO', 'GD'];

  function flash(msg) {
    if (!statusBadge) return;
    statusBadge.textContent = msg;
    statusBadge.style.display = 'inline-block';
    clearTimeout(flash._t);
    flash._t = setTimeout(function () { statusBadge.style.display = 'none'; }, 3500);
  }

  function refreshMatrix() {
    var n = 0;
    var locked = [];
    matrix.querySelectorAll('tr').forEach(function (row) {
      var screen = row.getAttribute('data-screen') || '';
      var denied = [];
      var selects = row.querySelectorAll('td[data-role-col] select');
      selects.forEach(function (sel, idx) {
        var val = sel.value;
        if (val === 'Xem' || val === 'Cấu hình') n++;
        if (val === 'Không') denied.push(roles[idx]);
      });
      row.classList.toggle('neg', denied.length > 0);
      var impact = row.querySelector('.setsys04-impact');
      if (impact) {
        impact.innerHTML = denied.length
          ? '<span class="badge badge-warn">ẩn: ' + denied.join(',') + '</span>'
          : '<span class="badge badge-ok">mở đủ 3 role</span>';
      }
      if (denied.length) locked.push(screen + '←' + denied.join('/'));
    });
    if (countEl) countEl.textContent = String(n);
    if (feedPreview) {
      feedPreview.innerHTML = '<strong>Quyết định visibility:</strong> ' + n +
        ' ô Xem/Cấu hình · ' +
        (locked.length ? '<span class="neg">khóa: ' + locked.join('; ') + '</span>' : '<span class="pos">không khóa role</span>') +
        ' — HOME đọc quyền này sau Lưu nháp.';
    }
    return n;
  }

  function applyRoleFilter() {
    var f = roleFilter ? roleFilter.value : 'all';
    document.querySelectorAll('#setsys04-matrix [data-role-col]').forEach(function (el) {
      var col = el.getAttribute('data-role-col');
      var show = f === 'all' || f === col;
      el.style.display = show ? '' : 'none';
    });
  }

  matrix.querySelectorAll('select:not(.readonly)').forEach(function (sel) {
    sel.addEventListener('change', function () { refreshMatrix(); paintChart(); });
  });
  if (roleFilter) roleFilter.addEventListener('change', function () {
    applyRoleFilter();
    flash('Lọc cột vai trò: ' + (roleFilter.value === 'all' ? 'Tất cả' : roles[roleFilter.value]));
  });

  var saveBtn = document.getElementById('setsys04-save');
  if (saveBtn) saveBtn.addEventListener('click', function () {
    refreshMatrix();
    paintChart();
    flash('✓ nháp đã phát hành (minh họa PUT /sys/rbac) — HOME/menu Quyết định đọc visibility · không Đã chốt số');
  });
  var cancelBtn = document.getElementById('setsys04-cancel');
  if (cancelBtn) cancelBtn.addEventListener('click', function () {
    flash('Đã hủy — reload trang để khôi phục ma trận mặc định');
  });

  function paintChart() {
    var el = document.getElementById('ech-setsys04-rbac');
    if (!el || typeof echarts === 'undefined') return;
    var screens = [];
    var counts = [];
    matrix.querySelectorAll('tr').forEach(function (row) {
      screens.push(row.getAttribute('data-screen'));
      var n = 0;
      row.querySelectorAll('td[data-role-col] select').forEach(function (sel) {
        if (sel.value === 'Xem' || sel.value === 'Cấu hình') n++;
      });
      counts.push(n);
    });
    var c = echarts.getInstanceByDom(el) || echarts.init(el);
    c.setOption({
      color: ['#0a5c45'],
      animation: false,
      grid: { left: 44, right: 12, top: 8, bottom: 24 },
      xAxis: { type: 'category', data: screens, axisLabel: { fontSize: 9 } },
      yAxis: { type: 'value', max: 3 },
      series: [{ type: 'bar', data: counts, barMaxWidth: 24 }],
    });
  }

  refreshMatrix();
  paintChart();
})();

(function(){
  function bindChiTiet(){
    if (!window.FdChiTiet) return;
    var root = document.getElementById("SET-SYS-04");
    if (!root) return;
    window.FdChiTiet.bind(root, {});
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", bindChiTiet);
  else bindChiTiet();
})();

  function wireCrud041() {
    if (!window.FdCrud) return;
    function open(mode) {
      window.FdCrud.open({
        mode: mode,
        title: (mode === "add" ? "Them" : mode === "edit" ? "Sua" : "Xoa") + " vai tro RBAC",
        fields: [{ id: "role", label: "Vai tro", type: "text", required: true, value: "CFO" }],
        onSave: function () { flash("Da luu nhap RBAC"); }
      });
    }
    ["setsys04-btn-add", "setsys04-btn-edit", "setsys04-btn-del"].forEach(function (id, i) {
      var btn = document.getElementById(id);
      if (!btn) return;
      btn.addEventListener("click", function () { open(["add", "edit", "delete"][i]); });
    });
  }
  wireCrud041();
