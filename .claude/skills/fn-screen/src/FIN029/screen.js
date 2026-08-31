    // ---- SET-CF-03 ----
    (function () {
      var FIXTURE = {
        asOf: "2026-06-30",
        periodId: "2026-Q2",
        syncCount: 0,
        data: {
          fxMidRate: { value: 25420, pair: "USD/VND", asOf: "2026-07-15" },
          policyBaseline: { tradeBandPct: 5, unhedgedLimitUsd: 500000, minHedgeRatioPct: 60, sourceClass: "D" },
          effective: { tradeBandPct: 5, unhedgedLimitUsd: 500000, minHedgeRatioPct: 60, override: null },
          live: { openExposureUsd: 720000, asOf: "2026-07-15" },
          counterparties: [
            { name: "Vietcombank", instruments: ["Forward", "Swap", "Option"], note: "Đối tác chính" },
            { name: "BIDV", instruments: ["Forward", "Swap"], note: "—" },
            { name: "Techcombank", instruments: ["Forward", "Swap"], note: "—" },
            { name: "HSBC Việt Nam", instruments: ["Forward", "Swap", "Option"], note: "Ưu tiên EUR/JPY" },
            { name: "Agribank", instruments: ["Forward"], note: "—" },
            { name: "MB Bank", instruments: ["Forward", "Swap"], note: "—" },
            { name: "VPBank", instruments: ["Forward", "Swap", "Option"], note: "—" },
            { name: "Standard Chartered VN", instruments: ["Forward", "Swap"], note: "Ưu tiên USD" }
          ]
        }
      };

      var OPEN_EXPOSURE = FIXTURE.data.live.openExposureUsd;
      var BASELINE_LIMIT = FIXTURE.data.policyBaseline.unhedgedLimitUsd;
      var BASELINE_BAND = FIXTURE.data.policyBaseline.tradeBandPct;

      var modal = document.getElementById('setcf03-modal');
      var modalTitleText = 'Thêm TCTD';
      var mName = document.getElementById('setcf03-m-name');
      var mForward = document.getElementById('setcf03-m-forward');
      var mSwap = document.getElementById('setcf03-m-swap');
      var mOption = document.getElementById('setcf03-m-option');
      var mNote = document.getElementById('setcf03-m-note');
      var editingRow = null;

      var statusBadge = document.getElementById('setcf03-status');
      var asOfEl = document.getElementById('setcf03-ngay-tham-chieu');
      var n1Open = document.getElementById('setcf03-n1-open');

      function stampMeta() {
        if (asOfEl) asOfEl.textContent = 'ngày tham chiếu ' + FIXTURE.asOf;
        if (n1Open) n1Open.textContent = Math.round(OPEN_EXPOSURE).toLocaleString('vi-VN');
        var chip = document.querySelector('#SET-CF-03 [data-fd-source-chip]');
        if (chip) chip.textContent = 'A · NHNN · ' + FIXTURE.data.policyBaseline.sourceClass + ' desk';
        if (window.FdFixture) window.FdFixture.stampSource('#SET-CF-03', { asOf: 'ngày tham chiếu ' + FIXTURE.asOf, sourceClass: FIXTURE.data.policyBaseline.sourceClass, source: 'Treasury desk FX policy' });
      }

      function paintPolicyFields() {
        if (fields.biendo) fields.biendo.value = '±' + FIXTURE.data.effective.tradeBandPct + '%';
        if (fields.unhedged) fields.unhedged.value = fmtUsd(FIXTURE.data.effective.unhedgedLimitUsd);
        if (fields.hedgeMin) fields.hedgeMin.value = String(FIXTURE.data.effective.minHedgeRatioPct);
        original.biendo = fields.biendo ? fields.biendo.value : original.biendo;
        original.unhedged = fields.unhedged ? fields.unhedged.value : original.unhedged;
        original.hedgeMin = fields.hedgeMin ? fields.hedgeMin.value : original.hedgeMin;
      }

      function wireCounterpartyRow(row) {
        row.style.cursor = 'pointer';
        row.addEventListener('click', function (e) {
          if (e.target.closest('button')) return;
          document.querySelectorAll('#setcf03-rows tr').forEach(function (r) { r.classList.remove('dd-row--focus'); });
          row.classList.add('dd-row--focus');
          openModal(row);
        });
        var editBtn = row.querySelector('.setcf03-edit');
        if (editBtn) editBtn.addEventListener('click', function () { openModal(row); });
      }

      function paintCounterparties() {
        var tbody = document.getElementById('setcf03-rows');
        if (!tbody) return;
        tbody.innerHTML = FIXTURE.data.counterparties.map(function (cp) {
          var typesStr = cp.instruments.join(', ');
          var noteStr = cp.note || '—';
          return '<tr data-name="' + cp.name + '" data-types="' + typesStr + '" data-note="' + noteStr + '">' +
            '<td>' + cp.name + '</td><td>' + typesStr + '</td><td>' + noteStr +
            '</td><td><button type="button" class="btn btn-ghost setcf03-edit">Sửa</button></td></tr>';
        }).join('');
        tbody.querySelectorAll('tr').forEach(wireCounterpartyRow);
      }

      function flash(msg) {
        if (!statusBadge) return;
        statusBadge.textContent = msg;
        statusBadge.style.display = 'inline-block';
        clearTimeout(flash._t);
        flash._t = setTimeout(function () { statusBadge.style.display = 'none'; }, 3500);
      }

      function openModal(row) {
        editingRow = row || null;
        if (row) {
          modalTitleText = 'Sửa TCTD — ' + row.getAttribute('data-name');
          mName.value = row.getAttribute('data-name');
          var types = row.getAttribute('data-types');
          mForward.checked = types.indexOf('Forward') !== -1;
          mSwap.checked = types.indexOf('Swap') !== -1;
          mOption.checked = types.indexOf('Option') !== -1;
          mNote.value = row.getAttribute('data-note') === '—' ? '' : row.getAttribute('data-note');
        } else {
          modalTitleText = 'Thêm TCTD';
          mName.value = ''; mForward.checked = false; mSwap.checked = false; mOption.checked = false; mNote.value = '';
        }
        if (window.ProductModals && ProductModals.openHost) {
          ProductModals.openHost('setcf03-modal', { title: modalTitleText });
        } else if (modal) {
          modal.classList.add('show');
        }
      }
      function closeModal() {
        if (window.ProductModals && ProductModals.close) ProductModals.close();
        else if (modal) modal.classList.remove('show');
      }

      document.getElementById('setcf03-btn-add').addEventListener('click', function () { openModal(null); });

      var cancelBtn = document.getElementById('setcf03-modal-cancel');
      if (cancelBtn) cancelBtn.addEventListener('click', closeModal);
      var closeX = document.getElementById('setcf03-modal-close-x');
      if (closeX) closeX.addEventListener('click', closeModal);
      if (modal) modal.addEventListener('click', function (e) { if (e.target === modal) closeModal(); });

      document.getElementById('setcf03-modal-save').addEventListener('click', function () {
        if (!mName.value.trim()) { window.alert('Vui lòng nhập tên TCTD.'); return; }
        var types = [];
        if (mForward.checked) types.push('Forward');
        if (mSwap.checked) types.push('Swap');
        if (mOption.checked) types.push('Option');
        var typesStr = types.length ? types.join(', ') : '—';
        var noteStr = mNote.value.trim() || '—';
        if (editingRow) {
          var oldName = editingRow.getAttribute('data-name');
          FIXTURE.data.counterparties.forEach(function (cp) {
            if (cp.name === oldName) {
              cp.name = mName.value.trim();
              cp.instruments = types.slice();
              cp.note = noteStr === '—' ? '' : noteStr;
            }
          });
          flash('✓ Đã cập nhật TCTD ' + mName.value);
        } else {
          FIXTURE.data.counterparties.push({
            name: mName.value.trim(),
            instruments: types.slice(),
            note: noteStr === '—' ? '' : noteStr
          });
          flash('✓ Đã thêm TCTD — whitelist N2 · Rủi ro tỷ giá nhận diện HĐ hợp lệ');
        }
        closeModal();
        paint();
      });

      var fields = {
        biendo: document.getElementById('setcf03-f-biendo'),
        unhedged: document.getElementById('setcf03-f-unhedged'),
        hedgeMin: document.getElementById('setcf03-f-hedge-min')
      };
      var bandDelta = document.getElementById('setcf03-f-band-delta');
      var limitDelta = document.getElementById('setcf03-f-limit-delta');
      var breachPreview = document.getElementById('setcf03-breach-preview');
      var feedPreview = document.getElementById('setcf03-feed-preview');
      var n5Current = document.getElementById('setcf03-n5-current');
      var original = {};
      Object.keys(fields).forEach(function (k) { if (fields[k]) original[k] = fields[k].value; });

      function parseNum(s) {
        return parseFloat(String(s || '0').replace(/[^\d.,-]/g, '').replace(/\./g, '').replace(',', '.')) || 0;
      }
      function parseUsd(s) {
        return parseFloat(String(s || '0').replace(/\./g, '').replace(/[^\d]/g, '')) || 0;
      }
      function fmtUsd(n) {
        return Math.round(n).toLocaleString('vi-VN');
      }
      function parseBand(s) {
        return Math.abs(parseFloat(String(s || '0').replace(/[^\d.,-]/g, '').replace(',', '.'))) || BASELINE_BAND;
      }

      function updateDeltas() {
        var band = parseBand(fields.biendo.value);
        var limit = parseUsd(fields.unhedged.value);
        if (bandDelta) {
          var bd = band - BASELINE_BAND;
          bandDelta.innerHTML = bd
            ? '<span class="badge badge-warn">E · Δ biên ' + (bd > 0 ? '+' : '') + bd + 'pp vs D ±5</span>'
            : '<span class="badge badge-analysis">D chính sách</span> số theo nguồn ±5';
        }
        if (limitDelta) {
          var ld = limit - BASELINE_LIMIT;
          limitDelta.innerHTML = ld
            ? '<span class="badge badge-warn">E · Δ limit ' + (ld > 0 ? '+' : '') + fmtUsd(ld) + ' USD vs D 500k</span>'
            : '<span class="badge badge-analysis">D chính sách</span> số theo nguồn 500.000 USD';
        }
      }

      function updateBreachPreview() {
        if (!breachPreview) return;
        var limit = parseUsd(fields.unhedged.value);
        var band = parseBand(fields.biendo.value);
        var over = OPEN_EXPOSURE - limit;
        var breachHtml;
        if (over > 0) {
          breachHtml = '<strong>Xem trước vượt ngưỡng:</strong> Open FX <strong>' + fmtUsd(OPEN_EXPOSURE) + ' USD</strong> &gt; hạn mức <strong>' + fmtUsd(limit) + ' USD</strong> — <span class="badge badge-warn">vượt +' + fmtUsd(over) + ' · CF-04 watch</span>';
        } else {
          breachHtml = '<strong>Xem trước Đạt:</strong> Open FX <strong>' + fmtUsd(OPEN_EXPOSURE) + ' USD</strong> ≤ hạn mức <strong>' + fmtUsd(limit) + ' USD</strong> — <span class="badge badge-ok">dư địa ' + fmtUsd(-over) + '</span>';
        }
        breachHtml += ' · Biên desk ±' + band + '% (NHNN ref A)';
        breachPreview.innerHTML = breachHtml;
        breachPreview.style.background = over > 0 ? 'var(--warn-soft,#fff8f0)' : 'var(--brand-soft-2,#f0faf5)';
        updateFeedPreview();
      }

      function updateFeedPreview() {
        if (!feedPreview) return;
        var limit = parseUsd(fields.unhedged.value);
        var band = parseBand(fields.biendo.value);
        var over = OPEN_EXPOSURE - limit;
        var breachPart = over > 0 ? 'vượt ngưỡng +' + fmtUsd(over) : 'dư địa ' + fmtUsd(-over);
        feedPreview.innerHTML = '<strong>CF-04:</strong> unhedged limit ' + fmtUsd(limit) + ' USD · open ' +
          fmtUsd(OPEN_EXPOSURE) + ' → ' + breachPart + ' · band ±' + band +
          '% · ngày tham chiếu ' + FIXTURE.asOf + ' · PUT <code>/api/v1/cf/fx-policy</code> → nháp đã phát hành.';
      }

      function onFieldLive() {
        updateDeltas();
        updateBreachPreview();
      }

      if (fields.biendo) fields.biendo.addEventListener('input', onFieldLive);
      if (fields.unhedged) fields.unhedged.addEventListener('input', onFieldLive);

      document.getElementById('setcf03-btn-save').addEventListener('click', function () {
        var band = fields.biendo.value;
        var limit = parseUsd(fields.unhedged.value);
        var hedge = fields.hedgeMin.value;
        var bandNum = parseBand(band);
        var limitK = limit >= 1000 ? Math.round(limit / 1000) + 'k' : fmtUsd(limit);
        var overrides = [];
        if (bandNum !== BASELINE_BAND) overrides.push('band E Δ');
        if (limit !== BASELINE_LIMIT) overrides.push('limit E Δ');
        var ovText = overrides.length ? overrides.join(' · ') : '—';

        if (n5Current) {
          n5Current.setAttribute('data-band', band);
          n5Current.setAttribute('data-unhedged', limitK);
          n5Current.setAttribute('data-hedge', hedge + '%');
          n5Current.setAttribute('data-override', ovText);
          var bandCell = n5Current.querySelector('.setcf03-n5-band');
          var unhCell = n5Current.querySelector('.setcf03-n5-unhedged');
          var hedgeCell = n5Current.querySelector('.setcf03-n5-hedge');
          var ovCell = n5Current.querySelector('.setcf03-n5-override');
          if (bandCell) bandCell.innerHTML = '<strong>' + band + '</strong>';
          if (unhCell) unhCell.innerHTML = '<strong>' + limitK + '</strong>';
          if (hedgeCell) hedgeCell.innerHTML = '<strong>' + hedge + '%</strong>';
          if (ovCell) ovCell.innerHTML = ovText === '—' ? '<strong>—</strong>' : '<strong><span class="badge badge-warn">' + ovText + '</span></strong>';
          n5Current.classList.add('col-current');
        }

        var deltaMsg = [];
        if (limit !== BASELINE_LIMIT) deltaMsg.push('limit E Δ ' + (limit - BASELINE_LIMIT > 0 ? '+' : '') + fmtUsd(limit - BASELINE_LIMIT));
        if (bandNum !== BASELINE_BAND) deltaMsg.push('band E Δ ' + (bandNum - BASELINE_BAND > 0 ? '+' : '') + (bandNum - BASELINE_BAND) + 'pp');
        updateFeedPreview();
        flash('✓ nháp đã phát hành (minh họa PUT /cf/fx-policy)' + (deltaMsg.length ? ' · ' + deltaMsg.join(' · ') : '') + ' — không Đã chốt số');
      });

      document.getElementById('setcf03-btn-cancel').addEventListener('click', function () {
        Object.keys(fields).forEach(function (k) { if (fields[k]) fields[k].value = original[k]; });
        onFieldLive();
        flash('Đã hủy — khôi phục form');
      });

      function paint() {
        stampMeta();
        paintPolicyFields();
        paintCounterparties();
        onFieldLive();
        paintChart();
        paintQueue();
      }

      function doSync() {
        FIXTURE.syncCount = (FIXTURE.syncCount || 0) + 1;
        var day = 24 + ((FIXTURE.syncCount - 1) % 6);
        FIXTURE.asOf = '2026-07-' + (day < 10 ? '0' : '') + day;
        FIXTURE.data.fxMidRate.value = FIXTURE.data.fxMidRate.value + FIXTURE.syncCount * 12;
        FIXTURE.data.fxMidRate.asOf = FIXTURE.asOf;
        FIXTURE.data.live.openExposureUsd = Math.round(FIXTURE.data.live.openExposureUsd * (1 + 0.015 * FIXTURE.syncCount));
        FIXTURE.data.live.asOf = FIXTURE.asOf;
        OPEN_EXPOSURE = FIXTURE.data.live.openExposureUsd;
        FIXTURE.data.effective.unhedgedLimitUsd = Math.max(400000, FIXTURE.data.policyBaseline.unhedgedLimitUsd - FIXTURE.syncCount * 10000);
        paint();
        flash('✓ Đồng bộ NHNN ref · ngày ' + FIXTURE.asOf + ' · tỷ giá ' + FIXTURE.data.fxMidRate.value.toLocaleString('vi-VN') + ' · open ' + fmtUsd(OPEN_EXPOSURE));
      }

      function snapshot() {
        return {
          rows: FIXTURE.data.counterparties.length,
          asOf: FIXTURE.asOf,
          chartLen: FIXTURE.data.counterparties.length,
          openExposureUsd: OPEN_EXPOSURE
        };
      }

      var syncBtn = document.getElementById('setcf03-btn-sync');
      if (syncBtn) syncBtn.addEventListener('click', doSync);

      var QUEUE = [
        { id: "q1", kind: "Breach", obj: "Forward TCB", detail: "+5,38% vượt biên ±5%", open: true },
      ];

      function paintChart() {
        var el = document.getElementById("ech-setcf03-exposure");
        if (!el || typeof echarts === "undefined") return;
        var limit = parseUsd(fields.unhedged.value);
        var c = echarts.getInstanceByDom(el) || echarts.init(el);
        c.setOption({
          color: ["#0a5c45", "#c45a11"],
          animation: false,
          tooltip: { trigger: "axis" },
          xAxis: { type: "category", data: ["Open FX", "Hạn mức"] },
          yAxis: { type: "value", name: "USD k" },
          series: [{ type: "bar", data: [OPEN_EXPOSURE / 1000, limit / 1000], barMaxWidth: 40 }],
        });
      }

      function paintQueue() {
        var tb = document.getElementById("setcf03-queue-body");
        if (!tb) return;
        var open = QUEUE.filter(function (q) { return q.open; });
        if (!open.length) {
          tb.innerHTML = '<tr><td colspan="4"><span class="badge badge-ok">Không vượt ngưỡng</span></td></tr>';
          return;
        }
        tb.innerHTML = open.map(function (q) {
          return "<tr><td>" + q.kind + "</td><td><strong>" + q.obj + "</strong></td><td>" + q.detail +
            '</td><td><button type="button" class="btn setcf03-resolve" data-qid="' + q.id + '">Chấp nhận</button></td></tr>';
        }).join("");
        tb.querySelectorAll(".setcf03-resolve").forEach(function (btn) {
          btn.addEventListener("click", function () {
            QUEUE.forEach(function (q) { if (q.id === btn.getAttribute("data-qid")) q.open = false; });
            OPEN_EXPOSURE = Math.max(parseUsd(fields.unhedged.value), OPEN_EXPOSURE - 100000);
            if (n1Open) n1Open.textContent = fmtUsd(OPEN_EXPOSURE);
            onFieldLive();
            paintChart();
            paintQueue();
            flash("Đã chấp nhận vượt ngưỡng · open ↓");
          });
        });
        var qb = document.getElementById("setcf03-q-badge");
        if (qb) qb.textContent = String(open.length);
      }

      var checkBtn = document.getElementById("setcf03-btn-check");
      if (checkBtn) checkBtn.addEventListener("click", function () {
        onFieldLive();
        flash("Vượt ngưỡng: open " + fmtUsd(OPEN_EXPOSURE) + " vs limit " + fmtUsd(parseUsd(fields.unhedged.value)));
      });

      if (fields.unhedged) fields.unhedged.addEventListener("input", function () { onFieldLive(); paintChart(); });
      paint();

      window.__FD_PROOF = window.__FD_PROOF || {};
      window.__FD_PROOF['SET-CF-03'] = { snapshot: snapshot, sync: doSync };
    })();

(function(){
  function bindChiTiet(){
    if (!window.FdChiTiet) return;
    var root = document.getElementById("SET-CF-03");
    if (!root) return;
    window.FdChiTiet.bind(root, {});
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", bindChiTiet);
  else bindChiTiet();
})();
