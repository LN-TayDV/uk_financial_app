// --- MAIN-FORM-01 tabs + catalog live ---
(function () {
      var root = document.getElementById('form01-tabs');
      if (!root) return;
      var tabs = root.querySelectorAll('.tab');
      var panels = {
        danhmuc: document.getElementById('panel-danhmuc'),
        p1: document.getElementById('panel-p1'),
        p2: document.getElementById('panel-p2'),
        p3: document.getElementById('panel-p3'),
        p4: document.getElementById('panel-p4'),
        p5: document.getElementById('panel-p5'),
        lotrinh: document.getElementById('panel-lotrinh')
      };
      tabs.forEach(function (t) {
        t.addEventListener('click', function () {
          tabs.forEach(function (x) { x.classList.remove('active'); });
          t.classList.add('active');
          var mode = t.getAttribute('data-tab');
          Object.keys(panels).forEach(function (k) {
            if (panels[k]) panels[k].classList.toggle('show', k === mode);
          });
        });
      });

      var searchInput = document.getElementById('form01-search');
      var statusFilter = document.getElementById('form01-status-filter');
      var searchNote = document.getElementById('form01-search-note');
      var catalogRows = document.querySelectorAll('#form01-catalog-rows tr');
      var detailTitle = document.getElementById('form01-detail-title');
      var detailFeed = document.getElementById('form01-detail-feed');
      var detailExpr = document.getElementById('form01-detail-expr');
      var feedPreview = document.getElementById('form01-feed-preview');

      var METRIC_META = {
        '#30': { title: '#30 — Tỷ suất sinh lời trên vốn chủ (ROE) (DuPont)', feed: 'Phân tích DuPont CFO-01 · HOME metrics', expr: 'Tỷ suất sinh lời trên vốn chủ (ROE) = (LNST / DoanhThu) × (DoanhThu / TS) × (TS / VCSH)' },
        '#88': { title: '#88 — Chi phí vốn bình quân (WACC)', feed: 'SET-CFO-01 · CFO-03 Giá trị hiện tại ròng (NPV) (frozen)', expr: 'Chi phí vốn bình quân (WACC) = tỷ lệ vốn chủ trên tổng vốn (E/V)×chi phí vốn chủ (Re) + tỷ lệ nợ trên tổng vốn (D/V)×Rd_sau_thuế' },
        '#1': { title: '#1 — Vốn lưu động ròng (NWC)', feed: 'CF-02 · CFO-04', expr: 'Vốn lưu động ròng (NWC) = CA − CL' }
      };

      function applyFilter() {
        var q = (searchInput.value || '').trim().toLowerCase();
        var status = statusFilter.value;
        var shown = 0;
        catalogRows.forEach(function (row) {
          var cells = row.querySelectorAll('td');
          var code = cells[0].textContent.toLowerCase();
          var name = cells[1].textContent.toLowerCase();
          var rowStatus = cells[4].textContent.trim();
          var matchQ = !q || code.indexOf(q) !== -1 || name.indexOf(q) !== -1;
          var matchStatus = status === 'all' || rowStatus.indexOf(status) !== -1;
          var show = matchQ && matchStatus;
          row.style.display = show ? '' : 'none';
          if (show) shown++;
        });
        if (!q && status === 'all') {
          searchNote.style.display = 'none';
        } else {
          searchNote.style.display = 'inline-block';
          searchNote.textContent = shown + '/' + catalogRows.length + ' công thức khớp';
        }
      }
      if (searchInput) searchInput.addEventListener('input', applyFilter);
      if (statusFilter) statusFilter.addEventListener('change', applyFilter);

      function showDetail(row) {
        catalogRows.forEach(function (r) { r.classList.remove('dd-row--focus'); });
        row.classList.add('dd-row--focus');
        var metric = row.getAttribute('data-metric') || row.querySelector('td').textContent.trim();
        var meta = METRIC_META[metric] || {
          title: metric + ' — ' + (row.querySelectorAll('td')[1] ? row.querySelectorAll('td')[1].textContent : ''),
          feed: row.getAttribute('data-feed') || 'MAIN-FORM-01 catalog',
          expr: row.getAttribute('data-expr') || '—'
        };
        if (detailTitle) detailTitle.textContent = meta.title;
        if (detailFeed) detailFeed.innerHTML = 'Nuôi Quyết định: <strong>' + (meta.feed || row.getAttribute('data-feed') || '—') + '</strong>';
        if (detailExpr) detailExpr.textContent = meta.expr || row.getAttribute('data-expr') || '—';
        updateFeedPreview(row, metric, meta);
      }

      function updateFeedPreview(row, metric, meta) {
        if (!feedPreview) return;
        row = row || document.querySelector('#form01-catalog-rows tr.dd-row--focus') ||
          document.querySelector('#form01-catalog-rows tr[data-metric="#30"]');
        metric = metric || (row ? (row.getAttribute('data-metric') || row.querySelector('td').textContent.trim()) : '#30');
        meta = meta || METRIC_META[metric] || {};
        var ver = row && row.querySelectorAll('td')[3] ? row.querySelectorAll('td')[3].textContent.trim() : 'v1.0';
        var feed = meta.feed || (row ? row.getAttribute('data-feed') : '') || 'MAIN-FORM-01 catalog';
        feedPreview.innerHTML = '<strong>Catalog:</strong> metric ' + metric + ' · version ' + ver +
          ' · feeds ' + feed + ' · GET <code>/api/v1/form/metrics</code>.';
      }

      catalogRows.forEach(function (row) {
        row.style.cursor = 'pointer';
        row.addEventListener('click', function () { showDetail(row); });
      });
      var roeRow = document.querySelector('#form01-catalog-rows tr[data-metric="#30"]');
      if (roeRow) showDetail(roeRow);

      var catalogBody = document.getElementById('form01-catalog-rows');
      var sortState = { col: null, dir: 1 };
      document.querySelectorAll('#form01-catalog-head th[data-sort]').forEach(function (th) {
        th.addEventListener('click', function () {
          var col = parseInt(th.getAttribute('data-sort'), 10);
          var isNum = th.hasAttribute('data-sort-num');
          sortState.dir = (sortState.col === col) ? -sortState.dir : 1;
          sortState.col = col;
          document.querySelectorAll('#form01-catalog-head .sort-ind').forEach(function (s) { s.textContent = ''; });
          th.querySelector('.sort-ind').textContent = sortState.dir === 1 ? ' ▲' : ' ▼';
          var rows = Array.prototype.slice.call(catalogBody.querySelectorAll('tr'));
          rows.sort(function (a, b) {
            var av = a.querySelectorAll('td')[col].textContent.trim();
            var bv = b.querySelectorAll('td')[col].textContent.trim();
            if (isNum) {
              av = parseInt(av.replace('#', ''), 10) || 0;
              bv = parseInt(bv.replace('#', ''), 10) || 0;
              return (av - bv) * sortState.dir;
            }
            return av.localeCompare(bv, 'vi') * sortState.dir;
          });
          rows.forEach(function (r) { catalogBody.appendChild(r); });
        });
      });

      var roadmapBtn = document.getElementById('form01-btn-roadmap');
      if (roadmapBtn) {
        roadmapBtn.addEventListener('click', function () {
          tabs.forEach(function (x) { x.classList.remove('active'); });
          root.querySelector('[data-tab="lotrinh"]').classList.add('active');
          Object.keys(panels).forEach(function (k) { if (panels[k]) panels[k].classList.toggle('show', k === 'lotrinh'); });
        });
      }
    })();

/* INTAKE-LIVE Tính */
(function () {
  var root = document.getElementById("MAIN-FORM-01");
  if (!root) return;
  var note = document.getElementById("form01-search-note");
  root.querySelectorAll(".btn-row-run").forEach(function (b) {
    b.addEventListener("click", function (e) {
      e.preventDefault();
      var tr = b.closest("tr");
      root.querySelectorAll("tr.is-soft-row").forEach(function (r) { r.classList.remove("is-soft-row"); });
      if (tr) tr.classList.add("is-soft-row");
      var code = tr ? (tr.getAttribute("data-metric") || tr.cells[0].textContent) : "";
      if (note) { note.style.display = "inline-block"; note.textContent = "Đã tính " + code + " · kết quả minh họa"; }
      var feed = document.getElementById("form01-feed-preview");
      if (feed) feed.innerHTML = "<strong>Catalog:</strong> vừa tính " + code + " · nuôi màn quyết định liên kết.";
    });
  });
  var tryBtn = document.getElementById("form01-btn-try");
  if (tryBtn) tryBtn.addEventListener("click", function () {
    var val = root.querySelector(".x-card .val");
    if (val) val.textContent = "19,2%";
    if (note) { note.style.display = "inline-block"; note.textContent = "Tính thử Tỷ suất sinh lời trên vốn chủ (ROE) → 19,2% (nháp)"; }
  });
  var freezeBtn = document.getElementById("form01-btn-freeze");
  if (freezeBtn) freezeBtn.addEventListener("click", function () {
    var badge = root.querySelector("#form01-catalog-rows tr.dd-row--focus td:nth-child(5) .badge, #form01-catalog-rows tr[data-metric='#30'] td:nth-child(5) .badge");
    if (badge) { badge.className = "badge badge-muted"; badge.textContent = "Đóng băng"; }
    if (note) { note.style.display = "inline-block"; note.textContent = "Đã đóng băng chỉ số đang chọn · nháp"; }
    paintFormChart();
  });
  function paintFormChart() {
    var el = document.getElementById("ech-form01-status");
    if (!el || typeof echarts === "undefined") return;
    var active = root.querySelectorAll("#form01-catalog-rows .badge-ok").length;
    var frozen = root.querySelectorAll("#form01-catalog-rows .badge-muted").length;
    var c = echarts.getInstanceByDom(el) || echarts.init(el);
    c.setOption({
      color: ["#0a5c45", "#9a3b06"],
      animation: false,
      tooltip: { trigger: "item" },
      series: [{ type: "pie", radius: ["40%", "70%"], data: [{ name: "Hoạt động", value: active || 12 }, { name: "Đóng băng", value: frozen || 2 }] }],
    });
  }
  paintFormChart();
})();

(function(){
  function bindChiTiet(){
    if (!window.FdChiTiet) return;
    var root = document.getElementById("MAIN-FORM-01");
    if (!root) return;
    window.FdChiTiet.bind(root, {});
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", bindChiTiet);
  else bindChiTiet();
})();
