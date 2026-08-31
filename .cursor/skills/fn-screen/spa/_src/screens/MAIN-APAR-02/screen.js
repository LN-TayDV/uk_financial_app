    // ---- MAIN-APAR-02 ----
    (function () {
      var bucketRoot = document.getElementById('apar02-bucket-filter');
      var bucketRows = document.querySelectorAll('#apar02-aging-rows tr');
      var bucketNote = document.getElementById('apar02-filter-note');
      if (bucketRoot) {
        bucketRoot.querySelectorAll('button').forEach(function (btn) {
          btn.addEventListener('click', function () {
            bucketRoot.querySelectorAll('button').forEach(function (b) { b.classList.remove('btn-primary'); });
            btn.classList.add('btn-primary');
            var bucket = btn.getAttribute('data-bucket');
            var shown = 0;
            bucketRows.forEach(function (row) {
              var match = bucket === 'all' || row.getAttribute('data-bucket') === bucket;
              row.style.display = match ? '' : 'none';
              if (match) shown++;
            });
            if (bucket === 'all') {
              bucketNote.style.display = 'none';
            } else {
              bucketNote.style.display = 'block';
              bucketNote.textContent = 'Đang lọc bucket "' + bucket + '" — ' + shown + '/' + bucketRows.length + ' dòng.';
            }
          });
        });
      }

      var checks = document.querySelectorAll('.apar02-feed-check');
      var totalEl = document.getElementById('apar02-feed-total');
      function fmt(n) { return n.toLocaleString('vi-VN') + ' ₫'; }
      function recompute() {
        var total = 0, count = 0;
        checks.forEach(function (c) {
          if (c.checked) { total += parseInt(c.getAttribute('data-amount'), 10); count++; }
        });
        totalEl.textContent = count + '/' + checks.length + ' hóa đơn đã chọn feed CF-02 — tổng ' + fmt(total);
      }
      checks.forEach(function (c) { c.addEventListener('change', recompute); });
      recompute();

      var evTabs = document.getElementById('apar02-ev-tabs');
      if (evTabs) {
        var tabs = evTabs.querySelectorAll('.tab');
        var panels = {
          aging: document.getElementById('panel-apar02-aging'),
          schedule: document.getElementById('panel-apar02-schedule')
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
      }

      var status = document.getElementById('apar02-status');
      function flash(msg) {
        status.textContent = msg;
        status.style.display = 'inline-block';
        clearTimeout(flash._t);
        flash._t = setTimeout(function () { status.style.display = 'none'; }, 3000);
      }
      var exportBtn = document.getElementById('apar02-btn-export');
      if (exportBtn) exportBtn.addEventListener('click', function () { flash('✓ Đã xuất lịch thanh toán (mô phỏng)'); });
      var feedBtn = document.getElementById('apar02-btn-feed');
      if (feedBtn) {
        feedBtn.addEventListener('click', function () {
          var count = document.querySelectorAll('.apar02-feed-check:checked').length;
          if (count === 0) { window.alert('Chưa chọn hóa đơn nào để đưa vào giả định dòng tiền.'); return; }
          flash('✓ Đã đưa ' + count + ' hóa đơn vào giả định dòng tiền');
        });
      }

      var APAR02_BASE = { w0: 0.89, w1: 0.68, w2: 0.45, w3: 0.29, ck: 15.4 };
      var APAR02_TOTAL = APAR02_BASE.w0 + APAR02_BASE.w1 + APAR02_BASE.w2 + APAR02_BASE.w3;

      function fmtTy(v) { return v.toLocaleString('vi-VN', { maximumFractionDigits: 2 }) + ' tỷ'; }

      function apar02SimState(pullDays) {
        var f1 = Math.min(1, pullDays / 7);
        var f2 = Math.min(1, Math.max(0, pullDays - 7) / 7);
        var f3 = Math.min(1, Math.max(0, pullDays - 14) / 7);
        var w0 = APAR02_BASE.w0 + APAR02_BASE.w1 * f1 + APAR02_BASE.w2 * f2 + APAR02_BASE.w3 * f3;
        var w1 = APAR02_BASE.w1 * (1 - f1);
        var w2 = APAR02_BASE.w2 * (1 - f2);
        var w3 = APAR02_BASE.w3 * (1 - f3);
        var ck = APAR02_BASE.ck * (pullDays / 21);
        var bunch = (w0 / APAR02_TOTAL) * 100;
        return { w0: w0, w1: w1, w2: w2, w3: w3, ck: ck, bunch: bunch };
      }

      function paintApar02Sim(state) {
        var el = document.getElementById('ech-chart-apar02-sim');
        if (!el || typeof echarts === 'undefined') return;
        var c = echarts.getInstanceByDom(el) || echarts.init(el);
        c.setOption({
          color: ['#94a3b8', '#c45a11'],
          animation: false,
          grid: { left: 40, right: 12, top: 24, bottom: 28 },
          tooltip: { trigger: 'axis' },
          legend: { data: ['Lịch gốc', 'Sau kéo sớm'] },
          xAxis: { type: 'category', data: ['Tuần này', '+1 tuần', '+2 tuần', '+3 tuần'] },
          yAxis: { type: 'value', name: 'tỷ' },
          series: [
            { name: 'Lịch gốc', type: 'bar', data: [APAR02_BASE.w0, APAR02_BASE.w1, APAR02_BASE.w2, APAR02_BASE.w3] },
            { name: 'Sau kéo sớm', type: 'bar', data: [state.w0, state.w1, state.w2, state.w3] }
          ]
        });
      }

      function apar02UpdateSimImpact() {
        var slider = document.getElementById('apar02-slider-pull');
        var pullDays = slider ? +slider.value : 0;
        var pv = document.getElementById('apar02-pull-val');
        if (pv) pv.textContent = pullDays + ' ngày';
        var state = apar02SimState(pullDays);

        var w0after = document.getElementById('apar02-w0');
        var w1after = document.getElementById('apar02-w1');
        var w2after = document.getElementById('apar02-w2');
        var w3after = document.getElementById('apar02-w3');
        if (w0after) w0after.textContent = fmtTy(state.w0);
        if (w1after) w1after.textContent = fmtTy(state.w1);
        if (w2after) w2after.textContent = fmtTy(state.w2);
        if (w3after) w3after.textContent = fmtTy(state.w3);
        var w0d = document.getElementById('apar02-w0d');
        var w1d = document.getElementById('apar02-w1d');
        var w2d = document.getElementById('apar02-w2d');
        var w3d = document.getElementById('apar02-w3d');
        if (w0d) w0d.textContent = (state.w0 - APAR02_BASE.w0 >= 0 ? '+' : '') + (state.w0 - APAR02_BASE.w0).toFixed(2);
        if (w1d) w1d.textContent = (state.w1 - APAR02_BASE.w1).toFixed(2);
        if (w2d) w2d.textContent = (state.w2 - APAR02_BASE.w2).toFixed(2);
        if (w3d) w3d.textContent = (state.w3 - APAR02_BASE.w3).toFixed(2);

        var payAfter = document.getElementById('apar02-impact-body') && document.querySelector('[data-fd-after="pay"]');
        if (payAfter) payAfter.textContent = fmtTy(APAR02_TOTAL) + ' (không đổi — chỉ dịch chuyển)';
        var w0impact = document.querySelector('[data-fd-after="w0"]');
        var w0impactD = document.querySelector('[data-fd-delta="w0"]');
        if (w0impact) w0impact.textContent = fmtTy(state.w0) + ' (' + state.bunch.toFixed(0) + '%)';
        if (w0impactD) {
          var dBunch = state.bunch - (APAR02_BASE.w0 / APAR02_TOTAL) * 100;
          w0impactD.textContent = (dBunch >= 0 ? '+' : '') + dBunch.toFixed(0) + ' đv' + (state.bunch > 35 ? ' — vượt ngưỡng 35%' : '');
        }
        var ckAfter = document.querySelector('[data-fd-after="ck"]');
        var ckDelta = document.querySelector('[data-fd-delta="ck"]');
        if (ckAfter) ckAfter.textContent = state.ck.toFixed(1).replace('.', ',') + ' tr';
        if (ckDelta) ckDelta.textContent = '+' + (state.ck - APAR02_BASE.ck).toFixed(1).replace('.', ',') + ' tr';

        var explain = document.getElementById('apar02-impact-explain');
        if (explain) {
          explain.textContent = pullDays === 0
            ? 'Chưa kéo sớm khoản nào — lịch giữ nguyên.'
            : 'Kéo sớm ' + pullDays + ' ngày → tuần này dồn ' + fmtTy(state.w0) + ' (' + state.bunch.toFixed(0) + '% tổng 4 tuần)' +
              (state.bunch > 35 ? ', vượt ngưỡng cảnh báo 35% bunching' : ', vẫn trong ngưỡng 35%') +
              ' — tiết kiệm chiết khấu sớm ước ' + state.ck.toFixed(1).replace('.', ',') + ' triệu.';
        }

        paintApar02Sim(state);
      }

      var apar02Slider = document.getElementById('apar02-slider-pull');
      if (apar02Slider) apar02Slider.addEventListener('input', apar02UpdateSimImpact);
      apar02UpdateSimImpact();
    })();
