(async () => {
  window.alert = function () {};
  window.confirm = function () { return true; };
  window.prompt = function () { return ""; };
  function sleep(ms) { return new Promise((r) => setTimeout(r, ms)); }
  function visibleChartHosts(root) {
    return [...root.querySelectorAll(".chart-host")].map((el) => {
      const r = el.getBoundingClientRect();
      const cv = el.querySelector("canvas");
      return { id: el.id, w: Math.round(r.width), h: Math.round(r.height), hasCanvas: !!cv };
    });
  }
  const order = window.__SEC_ORDER__ || [];
  const out = [];
  for (const hash of order) {
    location.hash = hash;
    await sleep(650);
    const sec = document.getElementById(hash);
    if (!sec || !sec.classList.contains("active")) { out.push({ hash, error: "not-active" }); continue; }
    const charts = visibleChartHosts(sec);
    const zeroCharts = charts.filter((c) => c.w === 0 || c.h === 0 || !c.hasCanvas);
    // click every button with an id inside Vùng1/toolbar to check for JS errors / no-op
    const buttons = [...sec.querySelectorAll("button[id]")].slice(0, 12);
    const btnResults = [];
    for (const b of buttons) {
      const before = sec.innerHTML.length;
      let errored = false;
      try { b.click(); } catch (e) { errored = true; }
      await sleep(120);
      const after = sec.innerHTML.length;
      btnResults.push({ id: b.id, label: (b.textContent || "").trim().slice(0, 30), errored, domChanged: before !== after });
    }
    out.push({ hash, chartsTotal: charts.length, zeroCharts, btnResults });
  }
  let pre = document.getElementById("probe-out");
  if (!pre) { pre = document.createElement("pre"); pre.id = "probe-out"; document.documentElement.appendChild(pre); }
  pre.textContent = JSON.stringify(out);
  document.title = "PROBE_DONE";
})();
