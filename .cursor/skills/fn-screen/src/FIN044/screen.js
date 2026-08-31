// --- SET-FORM-01 variable registry ---
(function () {
  'use strict';
  var rows = document.getElementById('setform01-rows');
  if (!rows) return;

  var form = {
    code: document.getElementById('setform01-f-code'),
    name: document.getElementById('setform01-f-name'),
    type: document.getElementById('setform01-f-type'),
    source: document.getElementById('setform01-f-source'),
    baseline: document.getElementById('setform01-f-baseline'),
    bctc: document.getElementById('setform01-f-bctc'),
    desc: document.getElementById('setform01-f-desc')
  };
  var formMode = document.getElementById('setform01-form-mode');
  var searchInput = document.getElementById('setform01-search');
  var searchNote = document.getElementById('setform01-search-note');
  var statusBadge = document.getElementById('setform01-status');
  var feedPreview = document.getElementById('setform01-feed-preview');
  var selectedRow = null;

  function flash(msg) {
    if (!statusBadge) return;
    statusBadge.textContent = msg;
    statusBadge.style.display = 'inline-block';
    clearTimeout(flash._t);
    flash._t = setTimeout(function () { statusBadge.style.display = 'none'; }, 3500);
  }

  function updateFeedPreview() {
    if (!feedPreview) return;
    var code = form.code ? form.code.value : '{DoanhThu}';
    var bctc = form.bctc ? form.bctc.value : 'B02 dòng 01';
    var hasDelta = form.bctc && form.baseline && form.bctc.value !== form.baseline.value;
    feedPreview.innerHTML = '<strong>MAIN-FORM-02:</strong> biến ' + code + ' → ' + bctc +
      (hasDelta ? ' · <span class="badge badge-warn">E · Δ</span>' : '') +
      ' · feeds Dupont/explain · PUT <code>/api/v1/form/variables</code> → PublishedDraft.';
  }

  function loadRow(row) {
    selectedRow = row;
    rows.querySelectorAll('tr').forEach(function (r) { r.classList.toggle('dd-row--focus', r === row); });
    form.code.value = row.getAttribute('data-code');
    form.name.value = row.getAttribute('data-name');
    form.type.value = row.getAttribute('data-type');
    form.source.value = row.getAttribute('data-source');
    form.baseline.value = row.getAttribute('data-baseline');
    form.bctc.value = row.getAttribute('data-bctc');
    form.desc.value = row.getAttribute('data-desc') || '';
    if (formMode) formMode.textContent = row.getAttribute('data-code');
    updateFeedPreview();
  }

  document.querySelectorAll('.setform01-edit').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      loadRow(btn.closest('tr'));
    });
  });
  rows.querySelectorAll('tr').forEach(function (row) {
    row.addEventListener('click', function () { loadRow(row); });
  });

  function applyFilter() {
    var q = (searchInput && searchInput.value || '').trim().toLowerCase();
    var shown = 0;
    rows.querySelectorAll('tr').forEach(function (row) {
      var code = row.getAttribute('data-code').toLowerCase();
      var name = row.getAttribute('data-name').toLowerCase();
      var show = !q || code.indexOf(q) !== -1 || name.indexOf(q) !== -1;
      row.style.display = show ? '' : 'none';
      if (show) shown++;
    });
    if (searchNote) {
      if (!q) searchNote.style.display = 'none';
      else {
        searchNote.style.display = 'inline-block';
        searchNote.textContent = shown + '/' + rows.children.length + ' biến khớp';
      }
    }
  }
  if (searchInput) searchInput.addEventListener('input', applyFilter);

  ['code', 'name', 'type', 'source', 'bctc'].forEach(function (k) {
    if (form[k]) form[k].addEventListener('input', updateFeedPreview);
    if (form[k] && form[k].tagName === 'SELECT') form[k].addEventListener('change', updateFeedPreview);
  });

  var saveBtn = document.getElementById('setform01-save');
  if (saveBtn) saveBtn.addEventListener('click', function () {
    if (selectedRow) {
      selectedRow.setAttribute('data-code', form.code.value);
      selectedRow.setAttribute('data-name', form.name.value);
      selectedRow.setAttribute('data-type', form.type.value);
      selectedRow.setAttribute('data-source', form.source.value);
      selectedRow.setAttribute('data-bctc', form.bctc.value);
      selectedRow.setAttribute('data-desc', form.desc.value);
      var cells = selectedRow.children;
      cells[0].textContent = form.code.value;
      cells[1].textContent = form.name.value;
      cells[2].textContent = form.type.value;
      cells[3].textContent = form.source.value;
      cells[4].textContent = form.bctc.value;
      var deltaCell = selectedRow.querySelector('.setform01-delta');
      if (deltaCell) {
        deltaCell.innerHTML = form.bctc.value !== form.baseline.value
          ? '<span class="badge badge-warn">E · Δ</span>'
          : '—';
      }
    }
    updateFeedPreview();
    flash('✓ nháp đã phát hành (minh họa PUT /form/variables) — whitelist MAIN-FORM-02 · không Đã chốt số');
  });

  var cancelBtn = document.getElementById('setform01-cancel');
  if (cancelBtn) cancelBtn.addEventListener('click', function () {
    if (selectedRow) loadRow(selectedRow);
    flash('Đã hủy — khôi phục biến');
  });

  var first = rows.querySelector('tr');
  if (first) loadRow(first);
})();

(function () {
  var b = document.getElementById("setform01-add");
  if (!b) return;
  b.addEventListener("click", function () {
    if (!window.FdCrud) return;
    window.FdCrud.open({
      mode: "add",
      title: "Thêm biến",
      sourceLine: "Whitelist công thức · nháp · chưa kích hoạt catalog",
      fields: [
        { id: "code", label: "Mã biến", type: "text", required: true, group: "other", value: "{BienMoi}" },
        { id: "name", label: "Tên hiển thị", type: "text", required: true, group: "adjust", value: "Biến mới" },
        { id: "type", label: "Kiểu", type: "select", required: true, group: "adjust", value: "number", options: ["number", "percent", "text"] },
        { id: "period", label: "Kỳ áp dụng", type: "select", required: true, group: "period", value: "2026-Q2", options: ["2026-Q1", "2026-Q2"] },
        { id: "source", label: "Nguồn chỉ đọc", type: "text", readonly: true, group: "source", value: "Nháp form" }
      ],
      preview: function (vals) {
        return "Thêm biến <strong>" + vals.code + "</strong> vào whitelist · MAIN-FORM-02 đọc sau phát hành nháp";
      },
      validate: function (vals) {
        var e = {};
        if (!vals.code || vals.code.indexOf("{") !== 0) e.code = "Mã biến dạng {TenBien}.";
        if (!vals.name || !String(vals.name).trim()) e.name = "Nhập tên hiển thị.";
        return Object.keys(e).length ? e : null;
      },
      onSave: function (vals) {
        var tb = document.querySelector("#SET-FORM-01 table.data tbody");
        if (!tb) return;
        var tr = document.createElement("tr");
        tr.className = "dd-row--just-saved";
        tr.innerHTML =
          "<td>" + vals.code + "</td><td>" + vals.name + "</td><td>" + vals.type +
          "</td><td>" + vals.source + '</td><td><button type="button" class="btn btn-row-edit">Sửa</button></td>';
        tb.appendChild(tr);
        setTimeout(function () { tr.classList.remove("dd-row--just-saved"); }, 2500);
        var st = document.getElementById("setform01-status");
        if (st) {
          st.textContent = "Đã thêm biến nháp " + vals.code;
          st.style.display = "inline-block";
        }
      }
    });
  });
})();

(function(){
  function bindChiTiet(){
    if (!window.FdChiTiet) return;
    var root = document.getElementById("SET-FORM-01");
    if (!root) return;
    window.FdChiTiet.bind(root, {});
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", bindChiTiet);
  else bindChiTiet();
})();

(function () {
  "use strict";
  var FIN = "FIN044";
  var FIXTURE = { asOf: "2026-Q2", variables: 12, whitelist: "SET-FORM-01" };
  var root = document.getElementById("SET-FORM-01");
  if (!root) return;
  function paint() {
    var rows = document.getElementById("setform01-rows");
    if (rows) FIXTURE.variables = rows.querySelectorAll("tr").length;
    var feed = document.getElementById("setform01-feed-preview");
    if (feed) feed.dataset.fdPainted = "1";
  }
  paint();
  root.__FD_PROOF = { fin: FIN, painted: true, asOf: FIXTURE.asOf, count: FIXTURE.variables };
})();
