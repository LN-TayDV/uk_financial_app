const http = require("http");
const crypto = require("crypto");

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
    req.on("upgrade", (res, socket) => resolve(makeWs(socket)));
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
      const b1 = buf[1];
      const opcode = buf[0] & 0xf;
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
    } else {
      header = Buffer.alloc(4);
      header[0] = 0x81;
      header[1] = 0x80 | 126;
      header.writeUInt16BE(len, 2);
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
          reject(new Error("timeout"));
        }
      }, 30000);
    });
  }
  return { send, socket };
}

const expr = `(() => {
  const id = "MAIN-CF-02";
  const el = document.getElementById(id);
  const main = el && el.querySelector("main.content");
  const h1 = el && el.querySelector("h1");
  function info(n, label) {
    if (!n) return { label: label, missing: true };
    const cs = getComputedStyle(n);
    const r = n.getBoundingClientRect();
    return {
      label: label,
      tag: n.tagName,
      cls: n.className && String(n.className).slice(0, 100),
      display: cs.display,
      visibility: cs.visibility,
      opacity: cs.opacity,
      h: Math.round(r.height),
      w: Math.round(r.width),
      hidden: !!n.hidden,
      park: n.getAttribute("data-fd-park"),
      l1: n.getAttribute("data-fd-l1"),
    };
  }
  return {
    section: info(el, "section"),
    main: info(main, "main"),
    h1: info(h1, "h1"),
    vtable: !!(el && el.querySelector(".fd-vtable")),
    children: main
      ? Array.prototype.map.call(main.children, function (c) {
          return {
            tag: c.tagName,
            cls: String(c.className).slice(0, 50),
            disp: getComputedStyle(c).display,
            h: Math.round(c.getBoundingClientRect().height),
            park: c.getAttribute("data-fd-park"),
            l1: c.getAttribute("data-fd-l1"),
          };
        })
      : [],
  };
})()`;

(async () => {
  const list = JSON.parse(await httpGet("http://127.0.0.1:9222/json"));
  const tab = list.find((t) => /spa\.html/.test(t.url)) || list[0];
  const ws = await wsConnect(tab.webSocketDebuggerUrl);
  await ws.send("Runtime.enable");
  await ws.send("Page.navigate", {
    url: "http://127.0.0.1:8765/spa.html#MAIN-CF-02",
  });
  await new Promise((r) => setTimeout(r, 3000));
  const r = await ws.send("Runtime.evaluate", {
    expression: expr,
    returnByValue: true,
  });
  console.log(JSON.stringify(r.result.value, null, 2));
  // also APAR-02
  await ws.send("Page.navigate", {
    url: "http://127.0.0.1:8765/spa.html#MAIN-APAR-02",
  });
  await new Promise((r) => setTimeout(r, 2500));
  const expr2 = expr.replace(/MAIN-CF-02/g, "MAIN-APAR-02");
  const r2 = await ws.send("Runtime.evaluate", {
    expression: expr2,
    returnByValue: true,
  });
  console.log("---APAR-02---");
  console.log(JSON.stringify(r2.result.value, null, 2));
  ws.socket.end();
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
