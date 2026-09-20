const http = require("http");
const fs = require("fs");
const path = require("path");
async function get(url) {
  return new Promise((res, rej) => {
    http.get(url, (r) => { let d = ""; r.on("data", (c) => (d += c)); r.on("end", () => res(d)); }).on("error", rej);
  });
}
const ORDER = ["MAIN-DATA-01","MAIN-DATA-02","MAIN-DATA-03","MAIN-DATA-04","MAIN-DATA-05","MAIN-DATA-06",
  "MAIN-GOV-01","MAIN-FORM-01","MAIN-FORM-02","SET-CF-01","SET-CF-02","SET-CF-03","SET-CFO-01","SET-CFO-02",
  "SET-CFO-03","SET-CFO-04","SET-APAR-01","SET-DATA-01","SET-DATA-02","SET-DATA-03","SET-SYS-01","SET-SYS-02",
  "SET-SYS-03","SET-SYS-04","SET-SYS-05","SET-SYS-07","SET-FORM-01","SET-FORM-02"];
async function main() {
  const WebSocket = require("ws");
  const list = JSON.parse(await get("http://127.0.0.1:9222/json"));
  const tab = list.find((t) => /spa\.html/.test(t.url) && t.type === "page") || list.find((t) => t.type === "page");
  const ws = new WebSocket(tab.webSocketDebuggerUrl);
  let id = 1; const pending = new Map();
  function send(method, params = {}) {
    const i = id++;
    return new Promise((resolve, reject) => {
      pending.set(i, { resolve, reject });
      ws.send(JSON.stringify({ id: i, method, params }));
    });
  }
  ws.on("message", (data) => {
    const msg = JSON.parse(data.toString());
    if (msg.id && pending.has(msg.id)) {
      const { resolve, reject } = pending.get(msg.id);
      pending.delete(msg.id);
      if (msg.error) reject(new Error(JSON.stringify(msg.error))); else resolve(msg.result);
    }
  });
  await new Promise((r) => ws.on("open", r));
  await send("Runtime.enable");
  await send("Page.enable");
  await send("Page.reload", { ignoreCache: true });
  await new Promise((r) => setTimeout(r, 2500));
  await send("Runtime.evaluate", { expression: "window.__SEC_ORDER__ = " + JSON.stringify(ORDER) + ";" });
  const probe = fs.readFileSync(path.join(__dirname, "../_probe_secondary_audit.js"), "utf8");
  send("Runtime.evaluate", { expression: probe, awaitPromise: true, timeout: 600000 }).catch(() => {});
  let text = null;
  for (let i = 0; i < 200; i++) {
    await new Promise((r) => setTimeout(r, 1000));
    const r = await send("Runtime.evaluate", { expression: "document.title", returnByValue: true });
    if (i % 20 === 0) console.error("...", i, "s");
    if (r.result && r.result.value === "PROBE_DONE") {
      const out = await send("Runtime.evaluate", { expression: 'document.getElementById("probe-out").textContent', returnByValue: true });
      text = out.result.value;
      break;
    }
  }
  fs.writeFileSync(path.join(__dirname, "../_probe_secondary_audit_result.json"), text);
  console.log("wrote", text.length, "bytes");
  ws.close();
}
main().catch((e) => { console.error(e); process.exit(1); });
