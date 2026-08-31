const http = require("http");
const fs = require("fs");
const path = require("path");
const { execSync } = require("child_process");

function get(url) {
  return new Promise((res, rej) => {
    http
      .get(url, (r) => {
        let d = "";
        r.on("data", (c) => (d += c));
        r.on("end", () => res(d));
      })
      .on("error", rej);
  });
}

async function loadWs() {
  try {
    return require("ws");
  } catch (e) {
    execSync('npm install ws@8.18.0 --no-save --prefix "' + __dirname + '"', {
      stdio: "inherit",
    });
    return require(path.join(__dirname, "node_modules", "ws"));
  }
}

async function main() {
  const WebSocket = await loadWs();
  const list = JSON.parse(await get("http://127.0.0.1:9222/json"));
  const tab = list.find((t) => /spa\.html/.test(t.url)) || list[0];
  if (!tab) throw new Error("no chrome tab on :9222");

  const ws = new WebSocket(tab.webSocketDebuggerUrl);
  let id = 1;
  const pending = new Map();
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
      if (msg.error) reject(new Error(JSON.stringify(msg.error)));
      else resolve(msg.result);
    }
  });
  await new Promise((r) => ws.on("open", r));
  await send("Runtime.enable");

  const probe = fs.readFileSync(path.join(__dirname, "../_probe_inline.js"), "utf8");
  await send("Runtime.evaluate", { expression: probe });

  let text = null;
  for (let i = 0; i < 45; i++) {
    await new Promise((r) => setTimeout(r, 1000));
    const r = await send("Runtime.evaluate", {
      expression:
        'document.getElementById("probe-out") && document.getElementById("probe-out").textContent',
      returnByValue: true,
    });
    if (r.result && r.result.value) {
      text = r.result.value;
      break;
    }
  }
  if (!text) throw new Error("probe timeout");
  console.log(text);
  fs.writeFileSync(path.join(__dirname, "../_probe_result.json"), text);
  ws.close();
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
