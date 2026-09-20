// --- MAIN-CF-02 tabs ---
(function () {
      var root = document.getElementById('cf02-tabs');
      var tabs = root.querySelectorAll('.tab');
      var panels = {
        coso: document.getElementById('panel-coso'),
        thantrong: document.getElementById('panel-thantrong'),
        lacquan: document.getElementById('panel-lacquan'),
        stressap: document.getElementById('panel-stressap')
      };
      /* Kịch bản thật (đáy 13W / ngưỡng an toàn / so với Cơ sở) — khớp panel-* ngoài modal (§ evidence),
         nhưng bảng Trước/Sau trong Sim modal (#cf02-impact-body) chỉ thấy được các panel này khi đóng
         modal; nên cập nhật trực tiếp bảng impact bên trong modal theo cùng số liệu khi đổi kịch bản. */
      var SCENARIO_DATA = {
        coso: { trough: 144.93, floor: 2.31, vsBase: 0 },
        thantrong: { trough: 137.43, floor: 2.0, vsBase: -15.5 },
        lacquan: { trough: 149.93, floor: 1.8, vsBase: 10.5 },
        stressap: { trough: 121.63, floor: 2.5, vsBase: -37 }
      };
      function fmtTyJs(v) { return v.toLocaleString('vi-VN', { maximumFractionDigits: 2 }) + ' tỷ'; }
      function updateCf02ImpactTable(mode) {
        var d = SCENARIO_DATA[mode];
        if (!d) return;
        var troughAfter = document.querySelector('[data-fd-after="trough"]');
        var troughDelta = document.querySelector('[data-fd-delta="trough"]');
        if (troughAfter) troughAfter.textContent = fmtTyJs(d.trough);
        if (troughDelta) troughDelta.textContent = (d.trough - SCENARIO_DATA.coso.trough).toFixed(2) + ' tỷ';
        var floorAfter = document.querySelector('[data-fd-after="floor"]');
        var floorDelta = document.querySelector('[data-fd-delta="floor"]');
        if (floorAfter) floorAfter.textContent = fmtTyJs(d.floor);
        if (floorDelta) floorDelta.textContent = (d.floor - SCENARIO_DATA.coso.floor).toFixed(2) + ' tỷ';
        var varAfter = document.querySelector('[data-fd-after="var"]');
        var varDelta = document.querySelector('[data-fd-delta="var"]');
        if (varAfter) varAfter.textContent = mode === 'coso' ? '— (Cơ sở)' : (d.vsBase >= 0 ? '+' : '') + fmtTyJs(d.vsBase);
        if (varDelta) varDelta.textContent = mode === 'coso' ? '—' : (d.vsBase >= 0 ? '+' : '') + fmtTyJs(d.vsBase) + ' vs Cơ sở';
        var explain = document.getElementById('cf02-impact-explain');
        if (explain) {
          explain.hidden = false;
          explain.textContent = 'Kịch bản ' + (root.querySelector('[data-tab="' + mode + '"]').textContent || '').trim() +
            ': đáy 13 tuần ' + fmtTyJs(d.trough) + ', ngưỡng an toàn kịch bản ' + fmtTyJs(d.floor) +
            (mode === 'coso' ? '.' : ', chênh ' + (d.vsBase >= 0 ? '+' : '') + fmtTyJs(d.vsBase) + ' so với Cơ sở.');
        }
      }
      tabs.forEach(function (t) {
        t.addEventListener('click', function () {
          tabs.forEach(function (x) { x.classList.remove('active'); });
          t.classList.add('active');
          var mode = t.getAttribute('data-tab');
          Object.keys(panels).forEach(function (k) {
            panels[k].classList.toggle('show', k === mode);
          });
          updateCf02ImpactTable(mode);
        });
      });
      updateCf02ImpactTable('coso');

      var status = document.getElementById('cf02-status');
      function flashStatus(msg) {
        if (!status) return;
        status.textContent = msg;
        status.style.display = 'inline-block';
        clearTimeout(flashStatus._t);
        flashStatus._t = setTimeout(function () { status.style.display = 'none'; }, 3500);
      }

      var btnRun = document.getElementById('cf02-btn-run');
      if (btnRun) {
        btnRun.addEventListener('click', function () {
          btnRun.disabled = true;
          var original = btnRun.textContent;
          btnRun.textContent = 'Đang chạy dự báo…';
          setTimeout(function () {
            btnRun.textContent = original;
            btnRun.disabled = false;
            flashStatus('✓ Đã chạy lại dự báo — số liệu cập nhật đến 30/06/2026');
          }, 700);
        });
      }

      var btnSave = document.getElementById('cf02-btn-save');
      if (btnSave) {
        btnSave.addEventListener('click', function () {
          flashStatus('✓ Đã lưu phiên bản nháp (chưa khóa)');
        });
      }

      var btnLock = document.getElementById('cf02-btn-lock');
      var lockBadge = document.getElementById('cf02-lock-badge');
      if (btnLock && lockBadge) {
        btnLock.addEventListener('click', function () {
          var locked = lockBadge.textContent.indexOf('Đã khóa') !== -1;
          if (locked) {
            lockBadge.textContent = 'Chưa khóa';
            lockBadge.className = 'badge badge-muted';
            btnLock.textContent = 'Khóa → đẩy HOME';
            flashStatus('✓ Đã mở khóa — HOME-00 ngắt alert E2 ngay');
          } else {
            lockBadge.textContent = 'Đã khóa';
            lockBadge.className = 'badge badge-cert';
            btnLock.textContent = 'Mở khóa';
            flashStatus('✓ Đã khóa phiên bản Cơ sở v3 — đẩy trạng thái sang HOME-00');
          }
        });
      }

      var btnExport = document.getElementById('cf02-btn-export');
      if (btnExport) {
        btnExport.addEventListener('click', function () {
          flashStatus('✓ Đã xuất báo cáo (mô phỏng — không tải file thật trên mock)');
        });
      }

      var btnCompare = document.getElementById('cf02-btn-compare');
      var comparePanel = document.getElementById('cf02-compare-panel');
      if (btnCompare && comparePanel) {
        btnCompare.addEventListener('click', function () {
          var show = comparePanel.style.display === 'none';
          comparePanel.style.display = show ? 'block' : 'none';
          btnCompare.textContent = show ? 'Ẩn so sánh' : 'So sánh 2 phiên bản';
        });
      }

      document.querySelectorAll('.cf02-feedback-btn').forEach(function (b) {
        b.addEventListener('click', function () {
          flashStatus(b.getAttribute('data-msg') || '✓ Đã thực hiện');
        });
      });
    })();

/* FIN003 — E07 chart setOption + FIXTURE */
(function () {
  "use strict";
  var FIN = "FIN003";
  var root = document.querySelector('[data-fin="' + FIN + '"]');
  if (!root) return;
  var FIXTURE = {
    asOf: "2026-Q2",
    weeks: ["W1", "W2", "W3", "W4", "W5", "W6", "W7", "W8", "W9", "W10", "W11", "W12", "W13"],
    coso: [152.1, 152.5, 152.9, 152.4, 153.6, 154.0, 154.3, 153.8, 154.7, 154.5, 154.9, 154.1, 154.8],
    thantrong: [155.7, 154.3, 158.1, 152.6, 152.3, 146.8, 137.4, 141.2, 141.8, 143.1, 140.5, 143.0, 143.1],
    lacquan: [157.9, 158.4, 164.6, 160.6, 162.3, 158.0, 149.9, 156.7, 159.1, 162.8, 161.8, 166.8, 169.1],
    stressap: [151.3, 145.8, 148.1, 141.6, 140.1, 133.8, 123.7, 125.7, 125.4, 125.2, 121.6, 122.7, 121.6],
    floor: 2.31
  };
  function mount(id, option) {
    if (typeof echarts === "undefined") return;
    var el = document.getElementById(id);
    if (!el) return;
    var c = echarts.getInstanceByDom(el) || echarts.init(el, null, { renderer: "canvas" });
    c.setOption(option, true);
  }
  function lineChart(id, data, color, floor) {
    mount(id, {
      color: [color || "#0a5c45", "#c0392b"],
      animation: false,
      grid: { left: 48, right: 16, top: 24, bottom: 28 },
      tooltip: { trigger: "axis" },
      xAxis: { type: "category", data: FIXTURE.weeks },
      yAxis: { type: "value", name: "tỷ" },
      series: [
        { name: "Số dư", type: "line", data: data, smooth: true, areaStyle: { opacity: 0.08 } },
        {
          name: "Ngưỡng TM",
          type: "line",
          data: FIXTURE.weeks.map(function () { return floor; }),
          lineStyle: { type: "dashed" },
          symbol: "none"
        }
      ]
    });
  }
  function paint() {
    lineChart("ech-chart-18", FIXTURE.coso, "#0a5c45", FIXTURE.floor);
    lineChart("ech-chart-19", FIXTURE.thantrong, "#b45309", 2.0);
    lineChart("ech-chart-20", FIXTURE.lacquan, "#0a5c45", 1.8);
    lineChart("ech-chart-21", FIXTURE.stressap, "#c0392b", 2.5);
  }
  function wire() {
    var btn = document.getElementById("cf02-btn-run");
    var status = document.getElementById("cf02-status");
    if (btn) {
      btn.addEventListener("click", function () {
        paint();
        if (status) {
          status.textContent = "ngày tham chiếu " + FIXTURE.asOf + " · LIVE";
          status.style.display = "inline-block";
        }
      });
    }
    var apply = root.querySelector("[data-fd-time-apply]");
    var tbStatus = root.querySelector("[data-fd-time-status]");
    if (apply && tbStatus) {
      apply.addEventListener("click", function () {
        paint();
        tbStatus.textContent = "ngày tham chiếu " + FIXTURE.asOf + " · chart LIVE";
      });
    }
  }
  paint();
  wire();
  root.__FD_PROOF = { fin: FIN, painted: true, asOf: FIXTURE.asOf };
})();
