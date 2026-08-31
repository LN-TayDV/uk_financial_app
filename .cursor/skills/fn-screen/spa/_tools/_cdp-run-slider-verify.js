const http = require("http");
const fs = require("fs");
const path = require("path");
async function get(url) {
  return new Promise((res, rej) => {
    http.get(url, (r) => { let d = ""; r.on("data", (c) => (d += c)); r.on("end", () => res(d)); }).on("error", rej);
  });
}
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
  const probe = fs.readFileSync(path.join(__dirname, "../_probe_slider_verify.js"), "utf8");
  send("Runtime.evaluate", { expression: probe, awaitPromise: true }).catch(() => {});
  let text = null;
  for (let i = 0; i < 60; i++) {
    await new Promise((r) => setTimeout(r, 1000));
    const r = await send("Runtime.evaluate", { expression: "document.title", returnByValue: true });
    if (r.result && r.result.value === "PROBE_DONE") {
      const out = await send("Runtime.evaluate", { expression: 'document.getElementById("probe-out").textContent', returnByValue: true });
      text = out.result.value;
      break;
    }
  }
  console.log(text);
  ws.close();
}
main().catch((e) => { console.error(e); process.exit(1); });
