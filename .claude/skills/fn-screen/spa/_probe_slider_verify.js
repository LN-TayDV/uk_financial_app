(async () => {
  function sleep(ms) { return new Promise((r) => setTimeout(r, ms)); }
  function setSlider(el, val) {
    var proto = window.HTMLInputElement.prototype;
    var setter = Object.getOwnPropertyDescriptor(proto, "value").set;
    setter.call(el, String(val));
    el.dispatchEvent(new Event("input", { bubbles: true }));
  }
  const cases = [
    { hash: "MAIN-CFO-01", trig: "[data-fd-open-sim]", slider: "#cfo01-slider-margin", read: "#cfo01-roe-sim", val: 2 },
    { hash: "MAIN-CF-01", trig: "[data-fd-open-sim]", slider: "#cf01-slider-inflow", read: "#cf01-cash-sim", val: 30 },
    { hash: "MAIN-APAR-02", trig: "[data-fd-open-sim]", slider: "#apar02-slider-pull", read: "#apar02-w0", val: 21 },
    { hash: "MAIN-CFO-02", trig: "[data-fd-open-sim]", slider: "#cfo02-slider-util", read: "#cfo02-hsbpn-sim", val: 98 },
    { hash: "MAIN-CFO-05", trig: "[data-fd-open-sim]", slider: "#cfo05-slider-need", read: "#cfo05-debt-sim", val: 30 },
  ];
  const out = [];
  for (const c of cases) {
    location.hash = c.hash;
    await sleep(600);
    const sec = document.getElementById(c.hash);
    const trig = sec && sec.querySelector(c.trig);
    if (!trig) { out.push({ ...c, error: "trigger-not-found" }); continue; }
    trig.click();
    await sleep(500);
    const readEl = document.querySelector(c.read);
    const before = readEl ? readEl.textContent.trim() : null;
    const slider = document.querySelector(c.slider);
    if (!slider) { out.push({ ...c, before, error: "slider-not-found" }); continue; }
    setSlider(slider, c.val);
    await sleep(300);
    const after = readEl ? readEl.textContent.trim() : null;
    out.push({ hash: c.hash, before, after, changed: before !== after });
    document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
    await sleep(300);
  }
  let pre = document.getElementById("probe-out");
  if (!pre) { pre = document.createElement("pre"); pre.id = "probe-out"; document.documentElement.appendChild(pre); }
  pre.textContent = JSON.stringify(out);
  document.title = "PROBE_DONE";
})();
