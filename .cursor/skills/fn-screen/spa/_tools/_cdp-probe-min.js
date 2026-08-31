/**
 * Minimal CDP client (no npm deps) — evaluate probe in headless Chrome :9222
 */
const http = require("http");
const crypto = require("crypto");
const net = require("net");
const fs = require("fs");
const path = require("path");

function httpGet(url) {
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

function wsConnect(wsUrl) {
  return new Promise((resolve, reject) => {
    const u = new URL(wsUrl);
    const key = crypto.randomBytes(16).toString("base64");
    const req = http.request(
      {
        host: u.hostname,
        port: u.port,
        path: u.pathname + u.search,
        headers: {
          Connection: "Upgrade",
          Upgrade: "websocket",
          "Sec-WebSocket-Version": "13",
          "Sec-WebSocket-Key": key,
        },
      },
      () => {}
    );
    req.on("upgrade", (res, socket) => {
      resolve(makeWs(socket));
    });
    req.on("error", reject);
    req.end();
  });
}

function makeWs(socket) {
  let buf = Buffer.alloc(0);
  const pending = new Map();
  let nextId = 1;
  socket.on("data", (chunk) => {
    buf = Buffer.concat([buf, chunk]);
    while (true) {
      if (buf.length < 2) return;
      const b0 = buf[0];
      const b1 = buf[1];
      const opcode = b0 & 0xf;
      let len = b1 & 0x7f;
      let off = 2;
      if (len === 126) {
        if (buf.length < 4) return;
        len = buf.readUInt16BE(2);
        off = 4;
      } else if (len === 127) {
        if (buf.length < 10) return;
        len = Number(buf.readBigUInt64BE(2));
        off = 10;
      }
      if (buf.length < off + len) return;
      const payload = buf.slice(off, off + len);
      buf = buf.slice(off + len);
      if (opcode === 1) {
        try {
          const msg = JSON.parse(payload.toString("utf8"));
          if (msg.id && pending.has(msg.id)) {
            const { resolve, reject } = pending.get(msg.id);
            pending.delete(msg.id);
            if (msg.error) reject(new Error(JSON.stringify(msg.error)));
            else resolve(msg.result);
          }
        } catch (_) {}
      }
    }
  });
  function sendFrame(data) {
    const payload = Buffer.from(data);
    const len = payload.length;
    let header;
    const mask = crypto.randomBytes(4);
    if (len < 126) {
      header = Buffer.alloc(2);
      header[0] = 0x81;
      header[1] = 0x80 | len;
    } else if (len < 65536) {
      header = Buffer.alloc(4);
      header[0] = 0x81;
      header[1] = 0x80 | 126;
      header.writeUInt16BE(len, 2);
    } else {
      header = Buffer.alloc(10);
      header[0] = 0x81;
      header[1] = 0x80 | 127;
      header.writeBigUInt64BE(BigInt(len), 2);
    }
    const masked = Buffer.alloc(len);
    for (let i = 0; i < len; i++) masked[i] = payload[i] ^ mask[i % 4];
    socket.write(Buffer.concat([header, mask, masked]));
  }
  function send(method, params = {}) {
    const id = nextId++;
    return new Promise((resolve, reject) => {
      pending.set(id, { resolve, reject });
      sendFrame(JSON.stringify({ id, method, params }));
      setTimeout(() => {
        if (pending.has(id)) {
          pending.delete(id);
          reject(new Error("cdp timeout " + method));
        }
      }, 60000);
    });
  }
  return { send, socket };
}

async function main() {
  const list = JSON.parse(await httpGet("http://127.0.0.1:9222/json"));
  const tab = list.find((t) => /spa\.html/.test(t.url)) || list[0];
  if (!tab) throw new Error("no tab");
  const ws = await wsConnect(tab.webSocketDebuggerUrl);
  await ws.send("Runtime.enable");
  const probe = fs.readFileSync(path.join(__dirname, "../_probe_inline.js"), "utf8");
  await ws.send("Runtime.evaluate", { expression: probe });
  let text = null;
  for (let i = 0; i < 50; i++) {
    await new Promise((r) => setTimeout(r, 1000));
    const r = await ws.send("Runtime.evaluate", {
      expression:
        'document.getElementById("probe-out") && document.getElementById("probe-out").textContent',
      returnByValue: true,
    });
    if (r && r.result && r.result.value) {
      text = r.result.value;
      break;
    }
  }
  if (!text) throw new Error("probe timeout");
  fs.writeFileSync(path.join(__dirname, "../_probe_result.json"), text);
  console.log(text);
  ws.socket.end();
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
