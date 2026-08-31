/**
 * Runtime probe via Puppeteer-less: use playwright if present, else chrome CDP via child.
 * Falls back to jsdom-less fetch + instruction. Prefer puppeteer-core / playwright.
 */
const http = require("http");
const fs = require("fs");
const path = require("path");
const { spawnSync } = require("child_process");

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

const spaDir = path.resolve(__dirname, "..");
const outJson = path.join(spaDir, "_probe_result.json");

async function tryPlaywright() {
  let pw;
  try {
    pw = require("playwright");
  } catch (e) {
    try {
      pw = require("playwright-core");
    } catch (e2) {
      return null;
    }
  }
  const browser = await pw.chromium.launch({ headless: true });
  const page = await browser.newPage({ viewport: { width: 1400, height: 900 } });
  const results = [];
  page.on("pageerror", (err) => {
    results.push({ type: "pageerror", msg: String(err) });
  });
  for (const h of hashes) {
    await page.goto(`http://127.0.0.1:8765/spa.html#${h}`, {
      waitUntil: "domcontentloaded",
      timeout: 30000,
    });
    await page.waitForTimeout(2200);
    const row = await page.evaluate((id) => {
      const el = document.getElementById(id);
      const active = !!(el && el.classList.contains("active"));
      const allActive = [...document.querySelectorAll(".screen-section.active")].map((x) => x.id);
      const main = el && el.querySelector("main.content");
      const mh = main ? main.getBoundingClientRect().height : 0;
      const h1 = el && el.querySelector("h1");
      const h1t = h1 ? h1.textContent.trim().slice(0, 60) : null;
      const csH1 = h1 ? getComputedStyle(h1) : null;
      const h1vis = !!(
        h1 &&
        csH1.display !== "none" &&
        csH1.visibility !== "hidden" &&
        h1.getBoundingClientRect().height > 0
      );
      const tb = el && el.querySelector("[data-fd-timebar]");
      const tbVis = tb
        ? getComputedStyle(tb).display !== "none" && tb.getBoundingClientRect().height > 0
        : false;
      const pos = el && el.querySelector("table.dd-position");
      const posVis = pos
        ? getComputedStyle(pos).display !== "none" && pos.getBoundingClientRect().height > 0
        : false;
      const parkedBone = el
        ? [...el.querySelectorAll("[data-fd-park]")].filter((n) => {
            if (n.getAttribute("data-fd-l1") === "keep") return false;
            return !!n.querySelector(
              "h1, [data-fd-timebar], table.dd-position, .fd-top-actions, .dd-header"
            );
          }).length
        : 0;
      const hiddenPark = el
        ? [...el.querySelectorAll("[data-fd-park]")].filter(
            (n) => getComputedStyle(n).display === "none"
          ).length
        : 0;
      const defer = el
        ? [...el.querySelectorAll("*")].some((n) =>
            /đang chờ bằng chứng/i.test((n.textContent || "").slice(0, 80))
          )
        : false;
      const secDisp = el ? getComputedStyle(el).display : null;
      const fd = document.body.classList.contains("fd-product");
      let fail = "PASS";
      if (!el) fail = "missing-section";
      else if (!active) fail = "no-active";
      else if (parkedBone > 0) fail = "park-hidden";
      else if (!h1vis && mh < 40) fail = "active-but-empty";
      else if (h1vis && !posVis && !tbVis && mh < 80) fail = "active-but-empty";
      return {
        h: id,
        fail,
        active,
        allActive,
        mh: Math.round(mh),
        h1t,
        h1vis,
        tbVis,
        posVis,
        parkedBone,
        hiddenPark,
        secDisp,
        fd,
        defer,
        pm: !!window.ProductModals,
      };
    }, h);
    results.push(row);
  }
  await browser.close();
  return results.filter((r) => r.h);
}

(async () => {
  let results = await tryPlaywright();
  if (!results) {
    // chrome dump fallback — write probe page that posts to file via title
    console.error("playwright not available");
    process.exit(2);
  }
  fs.writeFileSync(outJson, JSON.stringify(results, null, 2));
  console.log(JSON.stringify(results, null, 2));
  const fails = results.filter((r) => r.fail !== "PASS");
  console.log("FAIL_COUNT", fails.length);
  process.exit(fails.length ? 1 : 0);
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
