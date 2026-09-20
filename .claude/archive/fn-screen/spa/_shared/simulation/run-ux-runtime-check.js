const { spawn } = require("child_process");
const chrome = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const url = "http://127.0.0.1:8765/spa.html#MAIN-CFO-04";
const p = spawn(
  chrome,
  [
    "--headless=new",
    "--disable-gpu",
    "--virtual-time-budget=20000",
    "--timeout=25000",
    "--dump-dom",
    url,
  ],
  { windowsHide: true }
);
let h = "";
p.stdout.on("data", (d) => (h += d));
p.on("close", () => {
  console.log("bytes", h.length);
  console.log("dd-scenario", /dd-scenario/.test(h));
  console.log("cfo04-impact", /cfo04-impact-body/.test(h));
  console.log("fd-product", /fd-product/.test(h));
  console.log("ux-strip", /ux-enduser-gate-strip|UX Gate PASS|UX Gate FAIL/.test(h));
  const m = h.match(/data-pass="([01])"/);
  console.log("data-pass", m && m[1]);
  process.exit(0);
});
setTimeout(() => {
  p.kill();
  console.log("timeout", h.length);
  process.exit(2);
}, 40000);
