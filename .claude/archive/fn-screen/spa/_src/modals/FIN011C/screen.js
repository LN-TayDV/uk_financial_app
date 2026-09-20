/* FIN011C — modal live */
(function () {
  "use strict";
  var FIN = "FIN011C";
  var root = document.querySelector('[data-fin="' + FIN + '"]');
  if (!root) return;
  var DATA = [{"name":"Tỷ suất sinh lời trên vốn chủ (ROE)","val":19.8,"src":"Sim"},{"name":"Chi phí vốn bình quân (WACC)","val":11.8,"src":"Sim"},{"name":"Dòng tiền tự do cho vốn chủ (FCFE) kỳ","val":4.85,"src":"Sim"},{"name":"Rủi ro WC","val":2,"src":"Rule"}];

  function paintOrder() {
    var modeEl = document.getElementById("fin011c-sort");
    var mode = modeEl ? modeEl.value : "val";
    var rows = DATA.slice().sort(function (a, b) {
      return mode === "name" ? a.name.localeCompare(b.name) : b.val - a.val;
    });
    var body = document.getElementById("fin011c-body");
    if (body) {
      body.innerHTML = rows.map(function (r, i) {
        return "<tr data-name=\"" + r.name + "\"><td class=\"num\">" + (i + 1) + "</td><td>" + r.name +
          "</td><td class=\"num\">" + r.val + "</td><td>" + r.src + "</td></tr>";
      }).join("");
      body.querySelectorAll("tr").forEach(function (tr) {
        tr.style.cursor = "pointer";
        tr.addEventListener("click", function () {
          body.querySelectorAll("tr").forEach(function (x) { x.classList.remove("dd-row--focus"); });
          tr.classList.add("dd-row--focus");
          paintBars(rows, tr.getAttribute("data-name"));
          var st = document.getElementById("fin011c-status");
          if (st) { st.textContent = "Focus " + tr.getAttribute("data-name"); st.style.display = "inline-block"; }
        });
      });
    }
    paintBars(rows, null);
  }

  function paintBars(rows, focus) {
    var el = document.getElementById("ech-chart-fin011c");
    if (!el || typeof echarts === "undefined") return;
    var c = echarts.getInstanceByDom(el) || echarts.init(el);
    c.setOption({
      color: ["#0a5c45"],
      animation: false,
      grid: { left: 100, right: 20, top: 12, bottom: 24 },
      tooltip: { trigger: "axis" },
      xAxis: { type: "value" },
      yAxis: { type: "category", data: rows.map(function (r) { return r.name; }), inverse: true },
      series: [{
        type: "bar",
        data: rows.map(function (r) {
          return { value: r.val, itemStyle: focus && r.name === focus ? { color: "#2563eb" } : undefined };
        }),
        barMaxWidth: 18
      }]
    });
  }

  var sortEl = document.getElementById("fin011c-sort");
  if (sortEl) sortEl.addEventListener("change", paintOrder);
  var btn = document.getElementById("fin011c-refresh");
  if (btn) btn.addEventListener("click", paintOrder);
  paintOrder();
  root.__FD_PROOF = { fin: FIN, painted: true };
})();
