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

const ORDER = [
  "HOME-00", "MAIN-GOV-01", "MAIN-CFO-01", "MAIN-CFO-02", "MAIN-CFO-03", "MAIN-CFO-04",
  "MAIN-CFO-05", "MAIN-CFO-06", "MAIN-CFO-07", "SET-CFO-01", "SET-CFO-02", "SET-CFO-03",
  "MAIN-CFO-08", "MAIN-CFO-09", "SET-CFO-04", "MAIN-CF-01", "MAIN-CF-02", "MAIN-CF-03",
  "MAIN-CF-04", "SET-CF-01", "SET-CF-02", "SET-CF-03", "MAIN-APAR-01", "MAIN-APAR-02",
  "SET-APAR-01", "MAIN-DATA-01", "MAIN-DATA-02", "MAIN-DATA-03", "MAIN-DATA-04",
  "MAIN-DATA-05", "MAIN-DATA-06", "SET-DATA-01", "SET-DATA-02", "SET-DATA-03",
  "MAIN-FORM-01", "MAIN-FORM-02", "SET-FORM-01", "SET-FORM-02", "SET-SYS-01", "SET-SYS-02",
  "SET-SYS-03", "SET-SYS-04", "SET-SYS-05", "SET-SYS-07", "MAIN-SIIF-00",
];

async function main() {
  const WebSocket = await loadWs();
  const list = JSON.parse(await get("http://127.0.0.1:9222/json"));
  const tab = list.find((t) => /spa\.html/.test(t.url) && t.type === "page") || list.find((t) => t.type === "page");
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
  await send("Page.enable");
  await send("Page.reload", { ignoreCache: true });
  await new Promise((r) => setTimeout(r, 2500));

  await send("Runtime.evaluate", {
    expression: "window.__SPA_ORDER__ = " + JSON.stringify(ORDER) + "; document.title='PROBE_RUNNING';",
  });

  const probe = fs.readFileSync(path.join(__dirname, "../_probe_click_audit.js"), "utf8");
  send("Runtime.evaluate", { expression: probe, awaitPromise: true, timeout: 600000 }).catch((e) =>
    console.error("probe eval error (may be fine if async):", e.message)
  );

  let text = null;
  const maxWaitSec = 480;
  for (let i = 0; i < maxWaitSec; i++) {
    await new Promise((r) => setTimeout(r, 1000));
    const r = await send("Runtime.evaluate", {
      expression: 'document.title',
      returnByValue: true,
    });
    if (i % 15 === 0) console.error("...waiting", i, "s, title=", r.result && r.result.value);
    if (r.result && r.result.value === "PROBE_DONE") {
      const out = await send("Runtime.evaluate", {
        expression: 'document.getElementById("probe-out") && document.getElementById("probe-out").textContent',
        returnByValue: true,
      });
      text = out.result && out.result.value;
      break;
    }
  }
  if (!text) throw new Error("probe timeout after " + maxWaitSec + "s");
  fs.writeFileSync(path.join(__dirname, "../_probe_click_audit_result.json"), text);
  console.log("Wrote _probe_click_audit_result.json (" + text.length + " bytes)");
  ws.close();
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
