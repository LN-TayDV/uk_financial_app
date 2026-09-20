// --- SET-CFO-04 VB-15 save/cancel + live preview ---
(function () {
      var FIXTURE = {
        asOf: "2026-06-30",
        periodId: "2026-Q2",
        syncCount: 0,
        data: {
          thresholdsBaseline: { combinedMarketSharePct: 20, combinedAssetsVnd: 800000000000, combinedRevenueVnd: 1000000000000, sourceClass: "A" },
          effectiveThresholds: { combinedMarketSharePct: 20, combinedAssetsVnd: 800000000000, combinedRevenueVnd: 1000000000000, override: null },
          complianceEstimate: { delayDaysBaseline: 45, costVndBaseline: 800000000, effectiveDelayDays: 45, effectiveCostVnd: 800000000, override: null },
          history: [
            { period: "2024-Q3", delayDays: 40, costVnd: 700000000, source: "D desk", override: null },
            { period: "2024-Q4", delayDays: 42, costVnd: 720000000, source: "D desk", override: null },
            { period: "2025-Q1", delayDays: 43, costVnd: 740000000, source: "D desk", override: null },
            { period: "2025-Q2", delayDays: 44, costVnd: 760000000, source: "D desk", override: null },
            { period: "2025-Q3", delayDays: 45, costVnd: 750000000, source: "D desk", override: null },
            { period: "2025-Q4", delayDays: 45, costVnd: 780000000, source: "D desk", override: null },
            { period: "2026-Q1", delayDays: 45, costVnd: 800000000, source: "D desk", override: null },
            { period: "2026-Q2", delayDays: 45, costVnd: 800000000, source: "D desk", override: null, current: true }
          ]
        }
      };

      var statusBadge = document.getElementById('setcfo04-status');
      function flash(msg) {
        if (!statusBadge) return;
        statusBadge.textContent = msg;
        statusBadge.style.display = 'inline-block';
        clearTimeout(flash._t);
        flash._t = setTimeout(function () { statusBadge.style.display = 'none'; }, 3500);
      }

      var fields = {
        share: document.getElementById('setcfo04-f-share'),
        assets: document.getElementById('setcfo04-f-assets'),
        revenue: document.getElementById('setcfo04-f-revenue'),
        delay: document.getElementById('setcfo04-f-delay'),
        cost: document.getElementById('setcfo04-f-cost')
      };
      var baselines = {
        share: document.getElementById('setcfo04-baseline-share'),
        assets: document.getElementById('setcfo04-baseline-assets'),
        revenue: document.getElementById('setcfo04-baseline-revenue'),
        delay: document.getElementById('setcfo04-baseline-delay'),
        cost: document.getElementById('setcfo04-baseline-cost')
      };
      var breachThreshold = document.getElementById('setcfo04-breach-threshold');
      var feedPreview = document.getElementById('setcfo04-feed-preview');
      var histDelay = document.getElementById('setcfo04-hist-delay');
      var histCost = document.getElementById('setcfo04-hist-cost');
      var histDelta = document.getElementById('setcfo04-hist-delta');
      var asOfEl = document.getElementById('setcfo04-ngay-tham-chieu');
      var n1Share = document.getElementById('setcfo04-n1-share');
      var original = {};
      Object.keys(fields).forEach(function (k) { if (fields[k]) original[k] = fields[k].value; });

      function fmtVndUi(n) {
        return Math.round(n).toLocaleString('vi-VN');
      }

      function stampMeta() {
        if (asOfEl) asOfEl.textContent = 'ngày tham chiếu ' + FIXTURE.asOf;
        if (n1Share) n1Share.textContent = String(FIXTURE.data.thresholdsBaseline.combinedMarketSharePct);
        var chip = document.querySelector('#SET-CFO-04 [data-fd-source-chip]');
        if (chip) chip.textContent = FIXTURE.data.thresholdsBaseline.sourceClass + ' · Luật Cạnh tranh 2018 · VB-15';
        if (window.FdFixture) window.FdFixture.stampSource('#SET-CFO-04', { asOf: 'ngày tham chiếu ' + FIXTURE.asOf, sourceClass: FIXTURE.data.thresholdsBaseline.sourceClass, source: 'VB-15 thresholds' });
      }

      function paintFields() {
        var tb = FIXTURE.data.thresholdsBaseline;
        var eff = FIXTURE.data.effectiveThresholds;
        var comp = FIXTURE.data.complianceEstimate;
        if (baselines.share) baselines.share.value = String(tb.combinedMarketSharePct) + '%';
        if (baselines.assets) baselines.assets.value = fmtVndUi(tb.combinedAssetsVnd);
        if (baselines.revenue) baselines.revenue.value = fmtVndUi(tb.combinedRevenueVnd);
        if (baselines.delay) baselines.delay.value = String(comp.delayDaysBaseline);
        if (baselines.cost) baselines.cost.value = fmtVndUi(comp.costVndBaseline);
        if (fields.share) fields.share.value = String(eff.combinedMarketSharePct) + '%';
        if (fields.assets) fields.assets.value = fmtVndUi(eff.combinedAssetsVnd);
        if (fields.revenue) fields.revenue.value = fmtVndUi(eff.combinedRevenueVnd);
        if (fields.delay) fields.delay.value = String(comp.effectiveDelayDays);
        if (fields.cost) fields.cost.value = fmtVndUi(comp.effectiveCostVnd);
        Object.keys(fields).forEach(function (k) { if (fields[k]) original[k] = fields[k].value; });
      }

      function toNum(s) { return parseFloat(String(s).replace(/\./g, '').replace(',', '.')) || 0; }

      function updateBreachPreview() {
        if (breachThreshold && fields.share) {
          breachThreshold.textContent = fields.share.value.replace(/[^\d,]/g, '') || '20';
        }
        updateFeedPreview();
      }

      function updateFeedPreview() {
        if (!feedPreview) return;
        var share = fields.share ? fields.share.value.replace(/[^\d,]/g, '') : '20';
        var delay = fields.delay ? fields.delay.value : '45';
        var cost = fields.cost ? fields.cost.value : '800.000.000';
        feedPreview.innerHTML = '<strong>CFO-06 / VB-15:</strong> CF₀ delay ' + delay + ' ngày · cost ' + cost +
          ' ₫ · threshold share ' + share + '% · ngày tham chiếu ' + FIXTURE.asOf + ' · PUT <code>/api/v1/cfo/vb15-params</code> → nháp đã phát hành.';
      }

      function hasDelta() {
        return Object.keys(fields).some(function (k) {
          if (!fields[k] || !baselines[k]) return false;
          return fields[k].value !== baselines[k].value;
        });
      }

      if (fields.share) fields.share.addEventListener('input', updateBreachPreview);
      if (fields.delay) fields.delay.addEventListener('input', updateFeedPreview);
      if (fields.cost) fields.cost.addEventListener('input', updateFeedPreview);

      var saveBtn = document.getElementById('setcfo04-save');
      var cancelBtn = document.getElementById('setcfo04-cancel');
      if (saveBtn) saveBtn.addEventListener('click', function () {
        if (histDelay && fields.delay) histDelay.innerHTML = '<strong>' + fields.delay.value + '</strong>';
        if (histCost && fields.cost) histCost.innerHTML = '<strong>' + fields.cost.value + '</strong>';
        if (histDelta) {
          histDelta.innerHTML = hasDelta()
            ? '<span class="badge badge-warn">E · Δ</span>'
            : '—';
        }
        var cur = FIXTURE.data.history.filter(function (h) { return h.current; })[0];
        if (cur && fields.delay && fields.cost) {
          cur.delayDays = parseInt(fields.delay.value, 10) || cur.delayDays;
          cur.costVnd = toNum(fields.cost.value) || cur.costVnd;
        }
        paintChart();
        flash('✓ nháp đã phát hành (minh họa PUT /cfo/vb15-params) — Giá trị hiện tại ròng (NPV) M&A đọc ngưỡng + CF₀ · không Đã chốt số');
      });
      if (cancelBtn) cancelBtn.addEventListener('click', function () {
        Object.keys(fields).forEach(function (k) {
          if (fields[k] && baselines[k]) fields[k].value = baselines[k].value;
          else if (fields[k]) fields[k].value = original[k];
        });
        updateBreachPreview();
        paintChart();
        flash('Đã hủy — khôi phục số theo nguồn A/D');
      });

      function paintChart() {
        var el = document.getElementById("ech-setcfo04-thresholds");
        if (!el || typeof echarts === "undefined") return;
        var share = parseFloat((fields.share ? fields.share.value : "20").replace(/[^\d]/g, "")) || 20;
        var c = echarts.getInstanceByDom(el) || echarts.init(el);
        c.setOption({
          color: ["#0a5c45", "#02663c", "#9a3b06"],
          animation: false,
          tooltip: { trigger: "axis" },
          xAxis: { type: "category", data: ["Thị phần %", "TS (tr tỷ)", "DT (tr tỷ)"] },
          yAxis: { type: "value" },
          series: [{ type: "bar", data: [share, 800, 1000], barMaxWidth: 36 }],
        });
      }

      function paintHistory() {
        var cards = document.querySelectorAll('#SET-CFO-04 .card');
        var histCard = cards.length > 2 ? cards[2] : null;
        var tbody = histCard ? histCard.querySelector('tbody') : null;
        if (!tbody || !FIXTURE.data.history) return;
        tbody.innerHTML = FIXTURE.data.history.map(function (h) {
          var rowCls = h.current ? ' class="is-soft-row"' : '';
          var periodCell = h.current ? '<strong>' + h.period + '</strong>' : h.period;
          var delayCell = h.current ? '<strong>' + h.delayDays + '</strong>' : h.delayDays;
          var costCell = h.current ? '<strong>' + fmtVndUi(h.costVnd) + '</strong>' : fmtVndUi(h.costVnd);
          var srcCell = h.current ? '<strong>' + h.source + '</strong>' : h.source;
          var ovCell = h.override || '—';
          if (h.current) {
            return '<tr id="setcfo04-history-current"' + rowCls + '><td>' + periodCell + '</td><td class="num" id="setcfo04-hist-delay">' +
              delayCell + '</td><td class="num" id="setcfo04-hist-cost">' + costCell + '</td><td>' + srcCell +
              '</td><td id="setcfo04-hist-delta">' + ovCell + '</td></tr>';
          }
          return '<tr' + rowCls + '><td>' + periodCell + '</td><td class="num">' + delayCell + '</td><td class="num">' +
            costCell + '</td><td>' + srcCell + '</td><td>' + ovCell + '</td></tr>';
        }).join('');
        histDelay = document.getElementById('setcfo04-hist-delay');
        histCost = document.getElementById('setcfo04-hist-cost');
        histDelta = document.getElementById('setcfo04-hist-delta');
      }

      function paint() {
        stampMeta();
        paintFields();
        updateBreachPreview();
        paintChart();
        paintHistory();
      }

      function doSync() {
        FIXTURE.syncCount = (FIXTURE.syncCount || 0) + 1;
        var day = 24 + ((FIXTURE.syncCount - 1) % 6);
        FIXTURE.asOf = '2026-07-' + (day < 10 ? '0' : '') + day;
        FIXTURE.data.complianceEstimate.effectiveDelayDays = FIXTURE.data.complianceEstimate.delayDaysBaseline + FIXTURE.syncCount;
        FIXTURE.data.complianceEstimate.effectiveCostVnd = FIXTURE.data.complianceEstimate.costVndBaseline + FIXTURE.syncCount * 15000000;
        FIXTURE.data.effectiveThresholds.combinedMarketSharePct = FIXTURE.data.thresholdsBaseline.combinedMarketSharePct + (FIXTURE.syncCount % 2);
        var cur = FIXTURE.data.history.filter(function (h) { return h.current; })[0];
        if (cur) {
          cur.delayDays = FIXTURE.data.complianceEstimate.effectiveDelayDays;
          cur.costVnd = FIXTURE.data.complianceEstimate.effectiveCostVnd;
        }
        paint();
        flash('✓ Đồng bộ VB-15 · ngày ' + FIXTURE.asOf + ' · delay ' + FIXTURE.data.complianceEstimate.effectiveDelayDays + ' ngày · ' + FIXTURE.data.history.length + ' kỳ');
      }

      function snapshot() {
        return {
          rows: FIXTURE.data.history.length,
          asOf: FIXTURE.asOf,
          chartLen: FIXTURE.data.history.length,
          delayDays: FIXTURE.data.complianceEstimate.effectiveDelayDays
        };
      }

      if (fields.share) fields.share.addEventListener("input", paintChart);

      var saveRow = document.querySelector('#SET-CFO-04 .fd-setting-actions');
      if (saveRow && !document.getElementById('setcfo04-btn-sync')) {
        var syncBtn = document.createElement('button');
        syncBtn.type = 'button';
        syncBtn.className = 'btn';
        syncBtn.id = 'setcfo04-btn-sync';
        syncBtn.textContent = 'Đồng bộ VB-15';
        saveRow.insertBefore(syncBtn, saveRow.firstChild);
        syncBtn.addEventListener('click', doSync);
      }

      paint();

      window.__FD_PROOF = window.__FD_PROOF || {};
      window.__FD_PROOF['SET-CFO-04'] = { snapshot: snapshot, sync: doSync };
    })();

(function(){
  function bindChiTiet(){
    if (!window.FdChiTiet) return;
    var root = document.getElementById("SET-CFO-04");
    if (!root) return;
    window.FdChiTiet.bind(root, {});
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", bindChiTiet);
  else bindChiTiet();
})();

  function wireCrud() {
    if (!window.FdCrud) return;
    var add = document.getElementById("setcfo04-btn-add");
    var edit = document.getElementById("setcfo04-btn-edit");
    var del = document.getElementById("setcfo04-btn-del");
    function open(mode, title) {
      window.FdCrud.open({
        mode: mode,
        title: title,
        fields: [
          { id: "period", label: "Kỳ", type: "text", required: true, value: FIXTURE.periodId },
          { id: "delay", label: "Độ trễ (ngày)", type: "text", required: true, value: String(FIXTURE.data.complianceEstimate.effectiveDelayDays) },
          { id: "cost", label: "Chi phí tuân thủ (₫)", type: "text", required: true, value: String(FIXTURE.data.complianceEstimate.effectiveCostVnd) }
        ],
        onSave: function () { flash("Da luu nhap lich su VB-15"); }
      });
    }
    if (add) add.addEventListener("click", function () { open("add", "Them ky lich su VB-15"); });
    if (edit) edit.addEventListener("click", function () { open("edit", "Sua ky lich su VB-15"); });
    if (del) del.addEventListener("click", function () { open("delete", "Xoa ky lich su VB-15"); });
  }
  wireCrud();

