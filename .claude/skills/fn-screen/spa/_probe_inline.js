(async () => {
  const hashes = [
    "HOME-00",
    "MAIN-CF-01",
    "MAIN-CF-02",
    "MAIN-CF-03",
    "MAIN-APAR-01",
    "MAIN-APAR-02",
    "MAIN-CFO-01",
    "MAIN-CFO-02",
    "MAIN-CFO-04",
    "MAIN-CFO-05",
    "MAIN-CFO-08",
  ];
  const out = [];
  for (const h of hashes) {
    location.hash = h;
    await new Promise((r) => setTimeout(r, 2200));
    const el = document.getElementById(h);
    const active = !!(el && el.classList.contains("active"));
    const main = el && el.querySelector("main.content");
    const mh = main ? main.getBoundingClientRect().height : 0;
    const h1 = el && el.querySelector("h1");
    const h1vis = !!(
      h1 &&
      getComputedStyle(h1).display !== "none" &&
      h1.getBoundingClientRect().height > 0
    );
    const tb = el && el.querySelector("[data-fd-timebar]");
    const tbVis = !!(
      tb &&
      getComputedStyle(tb).display !== "none" &&
      tb.getBoundingClientRect().height > 0
    );
    const pos = el && el.querySelector("table.dd-position");
    const posVis = !!(
      pos &&
      getComputedStyle(pos).display !== "none" &&
      pos.getBoundingClientRect().height > 0
    );
    const parkedBone = el
      ? [...el.querySelectorAll("[data-fd-park]")].filter((n) => {
          if (n.getAttribute("data-fd-l1") === "keep") return false;
          if (getComputedStyle(n).display !== "none") return false;
          return !!n.querySelector(
            "h1,[data-fd-timebar],table.dd-position,.dd-header,.fd-top-actions"
          );
        }).length
      : 0;
    let fail = "PASS";
    if (!el) fail = "missing-section";
    else if (!active || getComputedStyle(el).display === "none") fail = "no-active";
    else if (parkedBone > 0) fail = "park-hidden";
    else if (!h1vis || mh < 40) fail = "active-but-empty";
    out.push({
      h,
      fail,
      active,
      mh: Math.round(mh),
      h1vis,
      tbVis,
      posVis,
      parkedBone,
      fd: document.body.classList.contains("fd-product"),
      pm: !!window.ProductModals,
      h1t: h1 && h1.textContent.trim().slice(0, 40),
      allActive: [...document.querySelectorAll(".screen-section.active")].map((x) => x.id),
    });
  }
  let pre = document.getElementById("probe-out");
  if (!pre) {
    pre = document.createElement("pre");
    pre.id = "probe-out";
    document.documentElement.appendChild(pre);
  }
  pre.textContent = JSON.stringify(out);
  document.title = "PROBE_DONE";
})();
