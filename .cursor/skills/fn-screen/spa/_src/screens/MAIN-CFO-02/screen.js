/* MAIN-CFO-02 — VN L1 · fixture 8Q · table‖chart · tabs live */
(function () {
  "use strict";
  var root = document.getElementById("cfo02-tabs");
  if (!root) return;

  /* Fixture: dư địa khả năng trả nợ 8 quý (minh họa) */
  var ROOM_8Q = [
    { q: "24Q3", label: "2024-Q3", dscr: 1.58, room: 26, icr: 5.1, lev: 2.2 },
    { q: "24Q4", label: "2024-Q4", dscr: 1.55, room: 24, icr: 5.0, lev: 2.3 },
    { q: "25Q1", label: "2025-Q1", dscr: 1.52, room: 22, icr: 4.8, lev: 2.4 },
    { q: "25Q2", label: "2025-Q2", dscr: 1.5, room: 20, icr: 4.7, lev: 2.45 },
    { q: "25Q3", label: "2025-Q3", dscr: 1.48, room: 18, icr: 4.6, lev: 2.5 },
    { q: "25Q4", label: "2025-Q4", dscr: 1.48, room: 14, icr: 4.5, lev: 2.5 },
    { q: "26Q1", label: "2026-Q1", dscr: 1.4, room: 10, icr: 4.3, lev: 2.7 },
    { q: "26Q2", label: "2026-Q2", dscr: 1.35, room: 8, icr: 4.2, lev: 2.8 },
  ];
  var WATCH = 15;
  var BREACH_Q = "26Q4F";

  var tabs = root.querySelectorAll(".tab");
  var panels = {
    zscore: document.getElementById("panel-zscore"),
    covenant: document.getElementById("panel-covenant"),
  };
  tabs.forEach(function (t) {
    t.addEventListener("click", function () {
      tabs.forEach(function (x) {
        x.classList.remove("active");
      });
      t.classList.add("active");
      var mode = t.getAttribute("data-tab");
      Object.keys(panels).forEach(function (k) {
        if (panels[k]) panels[k].classList.toggle("show", k === mode);
      });
      if (mode === "covenant") {
        setTimeout(function () {
          paintCovTab();
          paintHeadroomChart();
        }, 0);
      }
    });
  });

  function paintRoomLine(elId, highlightQ) {
    var el = document.getElementById(elId);
    if (!el || typeof echarts === "undefined") return;
    var cats = ROOM_8Q.map(function (r) {
      return r.q;
    });
    var vals = ROOM_8Q.map(function (r) {
      return r.room;
    });
    var c = echarts.getInstanceByDom(el) || echarts.init(el);
    c.setOption(
      {
        color: ["#c45a11"],
        animation: false,
        grid: { left: 44, right: 16, top: 28, bottom: 28 },
        tooltip: {
          trigger: "axis",
          formatter: function (p) {
            var i = p[0].dataIndex;
            var r = ROOM_8Q[i];
            return (
              r.label +
              "<br/>Dư địa: " +
              r.room +
              "%<br/>Khả năng trả nợ: " +
              String(r.dscr).replace(".", ",") +
              "×"
            );
          },
        },
        xAxis: { type: "category", data: cats, axisLabel: { fontSize: 10 } },
        yAxis: { type: "value", name: "Dư địa %", min: 0, max: 30 },
        series: [
          {
            type: "line",
            data: vals.map(function (v, i) {
              var hi = highlightQ && ROOM_8Q[i].q === highlightQ;
              return {
                value: v,
                itemStyle: hi ? { color: "#2563eb" } : undefined,
                symbolSize: hi ? 12 : 6,
              };
            }),
            smooth: true,
            showSymbol: true,
            lineStyle: { width: 2, color: "#c45a11" },
            markLine: {
              silent: true,
              data: [
                {
                  yAxis: WATCH,
                  lineStyle: { color: "#b42318", type: "dashed" },
                  label: { formatter: "Theo dõi " + WATCH + "%" },
                },
                {
                  xAxis: "26Q2",
                  lineStyle: { color: "#64748b", type: "dotted" },
                  label: { formatter: "→ chạm ~Q4/26" },
                },
              ],
            },
          },
        ],
      },
      true
    );
    c.off("click");
    c.on("click", function (params) {
      if (params.dataIndex == null) return;
      var q = ROOM_8Q[params.dataIndex].q;
      syncTrendRows(q);
      paintRoomLine(elId, q);
    });
  }

  function syncTrendRows(q) {
    var body = document.getElementById("cfo02-head-trend-body");
    if (!body) return;
    body.querySelectorAll("tr").forEach(function (tr) {
      tr.classList.toggle("dd-row--focus", tr.getAttribute("data-q") === q);
    });
  }

  function paintHeadroomChart() {
    paintRoomLine("ech-chart-2", null);
  }

  function paintCovTab() {
    var body = document.getElementById("cfo02-cov-tab-body");
    if (body) {
      body.innerHTML = ROOM_8Q.map(function (r, i) {
        var prev = i ? ROOM_8Q[i - 1].room : null;
        var dlt = prev == null ? "—" : (r.room - prev > 0 ? "+" : "") + (r.room - prev) + " đ%";
        var dltClass = prev != null && r.room - prev < 0 ? "neg" : "";
        var roomClass = r.room < WATCH ? "neg" : "pos";
        var hi = i === ROOM_8Q.length - 1 ? ' style="background:var(--warn-soft)"' : "";
        return (
          "<tr" +
          hi +
          "><td>" +
          (i === ROOM_8Q.length - 1 ? "<strong>" + r.label + "</strong>" : r.label) +
          "</td><td>" +
          String(r.icr).replace(".", ",") +
          "</td><td>" +
          String(r.lev).replace(".", ",") +
          "</td><td>" +
          String(r.dscr).replace(".", ",") +
          '</td><td class="' +
          roomClass +
          '">' +
          (i === ROOM_8Q.length - 1 ? "<strong>" + r.room + "%</strong>" : r.room + "%") +
          '</td><td class="' +
          dltClass +
          '">' +
          dlt +
          "</td></tr>"
        );
      }).join("");
    }
    paintHeadroomChart();
  }

  paintRoomLine("ech-chart-cfo02-position", "26Q2");
  paintRoomLine("ech-chart-cfo02-head-trend", "26Q2");

  var trendBody = document.getElementById("cfo02-head-trend-body");
  if (trendBody) {
    trendBody.querySelectorAll("tr").forEach(function (tr) {
      tr.style.cursor = "pointer";
      tr.addEventListener("click", function () {
        var q = tr.getAttribute("data-q");
        syncTrendRows(q);
        paintRoomLine("ech-chart-cfo02-head-trend", q);
        paintRoomLine("ech-chart-cfo02-position", q);
      });
    });
  }

  var posBody = document.getElementById("cfo02-position-body");
  if (posBody) {
    posBody.querySelectorAll("tr[data-series]").forEach(function (tr) {
      tr.style.cursor = "pointer";
      tr.addEventListener("click", function () {
        posBody.querySelectorAll("tr").forEach(function (x) {
          x.classList.remove("dd-row--focus");
        });
        tr.classList.add("dd-row--focus");
        paintRoomLine("ech-chart-cfo02-position", "26Q2");
      });
    });
  }

  /* 4Q / 8Q presets → filter trend table + charts */
  document.querySelectorAll('[data-fd-time-preset]').forEach(function (btn) {
    btn.addEventListener("click", function () {
      var preset = btn.getAttribute("data-fd-time-preset");
      var n = preset === "4Q" ? 4 : 8;
      var slice = ROOM_8Q.slice(-n);
      var body = document.getElementById("cfo02-head-trend-body");
      if (body) {
        body.querySelectorAll("tr").forEach(function (tr) {
          var q = tr.getAttribute("data-q");
          var show = slice.some(function (r) {
            return r.q === q;
          });
          tr.style.display = show ? "" : "none";
        });
      }
      paintRoomLine("ech-chart-cfo02-head-trend", "26Q2");
      paintRoomLine("ech-chart-cfo02-position", "26Q2");
    });
  });

  var zoneColor = { "An toàn": "#027a48", "Cảnh báo": "#f79009", "Nguy hiểm": "#f04438" };
  function setZGauge(zNum, zone) {
    var el = document.getElementById("cfo02-gauge-chart");
    if (!el || typeof echarts === "undefined") return;
    var c = echarts.getInstanceByDom(el) || echarts.init(el, null, { renderer: "canvas" });
    var color = zoneColor[zone] || "#f79009";
    c.setOption(
      {
        animation: false,
        series: [
          {
            type: "gauge",
            startAngle: 180,
            endAngle: 0,
            min: 1.0,
            max: 4.2,
            radius: "100%",
            center: ["50%", "70%"],
            axisLine: {
              lineStyle: {
                width: 12,
                color: [
                  [0.35, "#b42318"],
                  [0.55, "#f79009"],
                  [1, "#027a48"],
                ],
              },
            },
            pointer: { width: 4, length: "65%", itemStyle: { color: color } },
            axisTick: { show: false },
            splitLine: { length: 8, lineStyle: { color: "#3a4352" } },
            axisLabel: { color: "#0f1216", fontSize: 10, fontWeight: 600, distance: 12 },
            detail: { show: false },
            data: [{ value: zNum }],
          },
        ],
      },
      true
    );
  }
  setZGauge(2.71, "Cảnh báo");
  var zRows = document.querySelectorAll("#cfo02-z-rows .z-row");
  var gaugeVal = document.getElementById("cfo02-gauge-val");
  var gaugeZone = document.getElementById("cfo02-gauge-zone");
  var gaugePeriod = document.getElementById("cfo02-gauge-period");
  var xEls = {
    x1: document.getElementById("cfo02-x1"),
    x2: document.getElementById("cfo02-x2"),
    x3: document.getElementById("cfo02-x3"),
    x4: document.getElementById("cfo02-x4"),
    x5: document.getElementById("cfo02-x5"),
  };
  zRows.forEach(function (row) {
    row.addEventListener("click", function () {
      var z = row.getAttribute("data-z");
      var zone = row.getAttribute("data-zone");
      var zoneBadge = row.getAttribute("data-zone-badge");
      if (gaugeVal) gaugeVal.textContent = z;
      if (gaugePeriod) gaugePeriod.textContent = row.getAttribute("data-period");
      if (gaugeZone) {
        gaugeZone.textContent = "Vùng: " + zone;
        gaugeZone.className = "badge " + zoneBadge;
      }
      setZGauge(parseFloat(z.replace(",", ".")), zone);
      if (xEls.x1) xEls.x1.textContent = row.getAttribute("data-x1");
      if (xEls.x2) xEls.x2.textContent = row.getAttribute("data-x2");
      if (xEls.x3) xEls.x3.textContent = row.getAttribute("data-x3");
      if (xEls.x4) xEls.x4.textContent = row.getAttribute("data-x4");
      if (xEls.x5) xEls.x5.textContent = row.getAttribute("data-x5");
    });
  });

  paintCovTab();
})();

/* FIN009 — Sim: kéo mức dùng hạn mức → khả năng trả nợ (DSCR) & dư địa cam kết vay */
(function () {
  "use strict";
  var BASE = { util: 72, dscr: 1.35, floor: 1.25, k: 0.008 };

  function fmtX(v) { return v.toLocaleString("vi-VN", { maximumFractionDigits: 2 }) + "×"; }

  function cfo02SimState(util) {
    var dscr = BASE.dscr - (util - BASE.util) * BASE.k;
    var headroom = (dscr - BASE.floor) / BASE.floor * 100;
    var facilityRoom = 100 - util;
    return { dscr: dscr, headroom: headroom, facilityRoom: facilityRoom };
  }

  function paintCfo02Sim(state) {
    var el = document.getElementById("ech-chart-cfo02-sim");
    if (!el || typeof echarts === "undefined") return;
    var c = echarts.getInstanceByDom(el) || echarts.init(el);
    c.setOption({
      color: ["#0a5c45", "#c45a11"],
      animation: false,
      grid: { left: 40, right: 12, top: 24, bottom: 28 },
      tooltip: { trigger: "axis" },
      legend: { data: ["Dư địa lịch sử", "Sau giả định"] },
      xAxis: { type: "category", data: ["2025-Q4", "2026-Q1", "2026-Q2", "Mô phỏng"] },
      yAxis: { type: "value", name: "%" },
      series: [
        { name: "Dư địa lịch sử", type: "bar", data: [14, 10, 8, null] },
        { name: "Sau giả định", type: "bar", data: [null, null, null, +state.headroom.toFixed(1)] },
      ],
    });
  }

  function cfo02UpdateSimImpact() {
    var slider = document.getElementById("cfo02-slider-util");
    var util = slider ? +slider.value : BASE.util;
    var uv = document.getElementById("cfo02-util-val");
    if (uv) uv.textContent = util + "%";
    var state = cfo02SimState(util);

    var roomSim = document.getElementById("cfo02-room-sim");
    var hsbpnSim = document.getElementById("cfo02-hsbpn-sim");
    var headSim = document.getElementById("cfo02-head-sim");
    if (roomSim) roomSim.textContent = state.facilityRoom.toFixed(0) + "%";
    if (hsbpnSim) hsbpnSim.textContent = fmtX(state.dscr);
    if (headSim) headSim.textContent = state.headroom.toFixed(0) + "%";

    var uAfter = document.querySelector('[data-fd-after="util"]');
    var uDelta = document.querySelector('[data-fd-delta="util"]');
    if (uAfter) uAfter.textContent = util + "%";
    if (uDelta) uDelta.textContent = (util - BASE.util >= 0 ? "+" : "") + (util - BASE.util) + " đv";
    var hAfter = document.querySelector('[data-fd-after="hsbpn"]');
    var hDelta = document.querySelector('[data-fd-delta="hsbpn"]');
    if (hAfter) hAfter.textContent = fmtX(state.dscr);
    if (hDelta) hDelta.textContent = (state.dscr - BASE.dscr >= 0 ? "+" : "") + (state.dscr - BASE.dscr).toFixed(2) + "×";
    var headAfter = document.querySelector('[data-fd-after="head"]');
    var headDelta = document.querySelector('[data-fd-delta="head"]');
    if (headAfter) headAfter.textContent = state.headroom.toFixed(0) + "%" + (state.headroom < 0 ? " — VI PHẠM sàn" : "");
    if (headDelta) headDelta.textContent = (state.headroom - 8 >= 0 ? "+" : "") + (state.headroom - 8).toFixed(0) + " đv";

    var explain = document.getElementById("cfo02-impact-explain");
    if (explain) {
      explain.textContent = util === BASE.util
        ? "Chưa đổi mức dùng hạn mức — giữ nguyên vị thế hiện tại."
        : "Mức dùng hạn mức " + util + "% → khả năng trả nợ (DSCR) mô phỏng " + fmtX(state.dscr) + " (sàn hợp đồng " + fmtX(BASE.floor) + ")" +
          (state.dscr < BASE.floor ? " — VI PHẠM sàn hợp đồng, cần dừng rút thêm ngay." : ", dư địa còn " + state.headroom.toFixed(0) + "%.");
    }

    paintCfo02Sim(state);
  }

  var cfo02Slider = document.getElementById("cfo02-slider-util");
  if (cfo02Slider) cfo02Slider.addEventListener("input", cfo02UpdateSimImpact);
  cfo02UpdateSimImpact();
})();
