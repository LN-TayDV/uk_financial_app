/**
 * Single dump-dom UX gate — all screens live in one spa.html
 */
const { spawn } = require("child_process");

const CHROME =
  process.env.CHROME_PATH ||
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const URL = process.env.SPA_URL || "http://127.0.0.1:8765/spa.html#HOME-00";
const SCREENS = ["HOME-00", "MAIN-CF-01", "MAIN-CF-02", "MAIN-APAR-01", "MAIN-CFO-04"];

function dumpDom(url) {
  return new Promise((resolve, reject) => {
    const args = [
      "--headless=new",
      "--disable-gpu",
      "--no-first-run",
      "--no-default-browser-check",
      "--virtual-time-budget=12000",
      "--timeout=20000",
      "--dump-dom",
      url,
    ];
    const child = spawn(CHROME, args, { windowsHide: true });
    let html = "";
    let err = "";
    const killer = setTimeout(() => {
      try {
        child.kill();
      } catch (e) {}
      reject(new Error("chrome timeout"));
    }, 45000);
    child.stdout.on("data", (d) => (html += d.toString("utf8")));
    child.stderr.on("data", (d) => (err += d.toString("utf8")));
    child.on("close", (code) => {
      clearTimeout(killer);
      if (!html || html.length < 2000) {
        reject(new Error("dump failed code=" + code + " " + err.slice(0, 300)));
        return;
      }
      resolve(html);
    });
  });
}

function sectionChunk(html, id) {
  const start = html.indexOf('id="' + id + '"');
  if (start < 0) return "";
  const from = html.lastIndexOf("<section", start);
  const next = html.indexOf('<section class="screen-section', start + 10);
  return html.slice(from >= 0 ? from : start, next > 0 ? next : start + 80000);
}

function checkScreen(html, id) {
  const chunk = sectionChunk(html, id);
  const fails = [];
  if (!chunk) return { id, pass: false, fails: ["section missing"] };
  if (!/dd-header/i.test(chunk)) fails.push("Q1 no dd-header");
  if (
    !/dd-position|home-position-body|cf01-position-body|cf02-position-body|apar01-position-body|cfo04-position-body/i.test(
      chunk
    )
  )
    fails.push("Q2 no position");
  if (id !== "HOME-00" && !/ech-chart|chart-host/i.test(chunk)) fails.push("Q3 no chart");
  if (
    (id === "MAIN-CF-01" ||
      id === "MAIN-CF-02" ||
      id === "MAIN-APAR-01" ||
      id === "MAIN-CFO-04") &&
    !/dd-impact|impact-body/i.test(chunk)
  )
    fails.push("Q4 no impact");
  if (!/dd-actions/i.test(chunk)) fails.push("Q5 no actions");
  return { id, pass: fails.length === 0, fails };
}

async function main() {
  console.log("dump", URL);
  const html = await dumpDom(URL);
  console.log("dom bytes", html.length);
  if (/ux-enduser-gate-strip|UX Gate/i.test(html)) {
    const m = html.match(/UX Gate (PASS|FAIL)[\s\S]{0,500}/i);
    console.log(
      "strip:",
      m
        ? m[0]
            .replace(/<[^>]+>/g, " ")
            .replace(/\s+/g, " ")
            .trim()
            .slice(0, 300)
        : "present"
    );
  } else {
    console.log("strip: not yet painted (static dump may precede JS strip)");
  }
  const results = SCREENS.map((id) => checkScreen(html, id));
  results.forEach((r) => {
    console.log(r.id, r.pass ? "PASS" : "FAIL", r.fails.join("; "));
  });
  // nav IA checks
  const navPass =
    /Tiền có đủ không\?/i.test(html) &&
    /Tiền đang kẹt ở đâu\?/i.test(html) &&
    /Có nên vay thêm\?/i.test(html) &&
    /Nếu đổi giả định thì sao\?/i.test(html);
  console.log("nav-decision-IA", navPass ? "PASS" : "FAIL");
  const all = results.every((r) => r.pass) && navPass;
  console.log("=== OVERALL", all ? "PASS" : "FAIL", "===");
  process.exit(all ? 0 : 1);
}

main().catch((e) => {
  console.error(e);
  process.exit(2);
});
