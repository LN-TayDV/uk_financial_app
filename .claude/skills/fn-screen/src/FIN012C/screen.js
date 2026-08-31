/* FIN012C — modal evidence TCTD table‖chart (R4) */
(function () {
  "use strict";
  var root = document.querySelector('[data-fin="FIN012C"]');
  if (!root) return;

  var DATA = [
    { tctd: "Vietcombank", room: 16969.6, util: 0.4, debt: 70.4 },
    { tctd: "BIDV", room: 11767.9, util: 0.4, debt: 52.1 },
    { tctd: "Techcombank", room: 8986, util: 0.4, debt: 38 },
    { tctd: "VPBank", room: 7294, util: 0.4, debt: 26 },
  ];

  var tabs = root.querySelectorAll("#fin012c-tabs .tab");
  var panels = {
    room: document.getElementById("panel-fin012c-room"),
    order: document.getElementById("panel-fin012c-order"),
  };
  tabs.forEach(function (t) {
    t.addEventListener("click", function () {
      tabs.forEach(function (x) { x.classList.remove("active"); });
      t.classList.add("active");
      var mode = t.getAttribute("data-tab");
      Object.keys(panels).forEach(function (k) {
        if (panels[k]) panels[k].classList.toggle("show", k === mode);
      });
      if (mode === "room") paintRoom();
      if (mode === "order") paintOrder();
    });
  });

  function paintRoom() {
    var el = document.getElementById("ech-chart-fin012c-room");
    if (!el || typeof echarts === "undefined") return;
    var c = echarts.getInstanceByDom(el) || echarts.init(el);
    c.setOption({
      color: ["#0a5c45"],
      animation: false,
      grid: { left: 88, right: 24, top: 12, bottom: 28 },
      tooltip: { trigger: "axis" },
      xAxis: { type: "value", name: "Util%", max: 1 },
      yAxis: { type: "category", data: DATA.map(function (d) { return d.tctd; }), inverse: true },
      series: [{ type: "bar", data: DATA.map(function (d) { return d.util; }), barMaxWidth: 18,
        markLine: { data: [{ xAxis: 0.8, name: "watch minh họa" }], lineStyle: { type: "dashed", color: "#c45a11" } } }],
    });
  }

  function paintOrder() {
    var modeEl = document.getElementById("fin012c-order-sort");
    var mode = modeEl ? modeEl.value : "room";
    var rows = DATA.slice().sort(function (a, b) {
      return mode === "util" ? a.util - b.util || b.room - a.room : b.room - a.room;
    });
    var body = document.getElementById("fin012c-order-body");
    if (body) {
      body.innerHTML = rows
        .map(function (r, i) {
          return (
            "<tr data-tctd=\"" + r.tctd + "\"><td class=\"num\">" + (i + 1) + "</td><td>" +
            (i === 0 ? "<strong>" + r.tctd + "</strong>" : r.tctd) +
            "</td><td class=\"num\">" + r.room.toLocaleString("vi-VN", { maximumFractionDigits: 1 }) +
            " tỷ</td><td class=\"num\">" + String(r.util).replace(".", ",") +
            "%</td><td>" + (i === 0 ? '<span class="badge badge-ok">Ưu tiên</span>' : '<span class="badge badge-muted">Tiếp</span>') +
            "</td></tr>"
          );
        })
        .join("");
      body.querySelectorAll("tr").forEach(function (tr) {
        tr.style.cursor = "pointer";
        tr.addEventListener("click", function () {
          body.querySelectorAll("tr").forEach(function (x) { x.classList.remove("dd-row--focus"); });
          tr.classList.add("dd-row--focus");
          paintOrderBars(rows, tr.getAttribute("data-tctd"));
          var st = document.getElementById("fin012c-status");
          if (st) { st.textContent = "Focus " + tr.getAttribute("data-tctd"); st.style.display = "inline-block"; }
        });
      });
    }
    paintOrderBars(rows, null);
  }

  function paintOrderBars(rows, focus) {
    var el = document.getElementById("ech-chart-fin012c-order");
    if (!el || typeof echarts === "undefined") return;
    var c = echarts.getInstanceByDom(el) || echarts.init(el);
    var names = rows.map(function (r) { return r.tctd; });
    c.setOption({
      color: ["#0a5c45"],
      animation: false,
      grid: { left: 100, right: 20, top: 12, bottom: 24 },
      tooltip: { trigger: "axis" },
      xAxis: { type: "value", name: "tỷ" },
      yAxis: { type: "category", data: names, inverse: true },
      series: [{
        type: "bar",
        data: rows.map(function (r) {
          return {
            value: +r.room.toFixed(1),
            itemStyle: focus && r.tctd === focus ? { color: "#2563eb" } : undefined,
          };
        }),
        barMaxWidth: 20,
      }],
    });
  }

  var sortEl = document.getElementById("fin012c-order-sort");
  if (sortEl) sortEl.addEventListener("change", paintOrder);

  paintRoom();
  paintOrder();
})();
