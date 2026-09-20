const http = require("http");
const crypto = require("crypto");

function httpGet(url) {
  return new Promise((res, rej) =>
    http
      .get(url, (r) => {
        let d = "";
        r.on("data", (c) => (d += c));
        r.on("end", () => res(d));
      })
      .on("error", rej)
  );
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
    req.on("upgrade", (_r, socket) => resolve(makeWs(socket)));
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
      let len = buf[1] & 0x7f,
        off = 2;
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
      try {
        const msg = JSON.parse(payload.toString());
        if (msg.id && pending.has(msg.id)) {
          const { resolve, reject } = pending.get(msg.id);
          pending.delete(msg.id);
          if (msg.error) reject(new Error(JSON.stringify(msg.error)));
          else resolve(msg.result);
        }
      } catch (_) {}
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
          reject(new Error("timeout " + method));
        }
      }, 15000);
    });
  }
  return { send, socket };
}

(async () => {
  const list = JSON.parse(await httpGet("http://127.0.0.1:9222/json"));
  const tab = list.find((t) => /spa\.html/.test(t.url)) || list[0];
  const ws = await wsConnect(tab.webSocketDebuggerUrl);
  await ws.send("Page.enable");
  await ws.send("Runtime.enable");
  await ws.send("Page.navigate", {
    url: "http://127.0.0.1:8765/spa.html#MAIN-APAR-02",
  });
  await new Promise((r) => setTimeout(r, 2500));

  const r = await ws.send("Runtime.evaluate", {
    returnByValue: true,
    expression: `(() => {
      const leak = /^(Chạy mô phỏng|Lưu thành kế hoạch|So sánh kịch bản)$/i;
      const all = [...document.querySelectorAll("button, a.btn, .btn")].filter((b) => {
        const t = (b.textContent || "").replace(/\\s+/g, " ").trim();
        return leak.test(t) || b.hasAttribute("data-fd-cfo04");
      });
      const cssHide = !!document.styleSheets;
      let ruleHit = false;
      try {
        for (const ss of document.styleSheets) {
          for (const rule of ss.cssRules || []) {
            if (rule.cssText && rule.cssText.indexOf("data-fd-cfo04") >= 0) ruleHit = true;
          }
        }
      } catch (e) {}
      return {
        hash: location.hash,
        active: [...document.querySelectorAll("section.screen-section.active")].map((s) => s.id),
        ruleHit,
        pm: !!(window.ProductModals && ProductModals.restoreAllScreenActions),
        buttons: all.map((b) => {
          const r = b.getBoundingClientRect();
          const cs = getComputedStyle(b);
          let chain = [];
          let n = b;
          for (let i = 0; i < 6 && n; i++) {
            chain.push(
              (n.id ? "#" + n.id : "") +
                (n.className && typeof n.className === "string"
                  ? "." + n.className.trim().split(/\\s+/).slice(0, 3).join(".")
                  : n.tagName)
            );
            n = n.parentElement;
          }
          return {
            text: (b.textContent || "").trim().slice(0, 36),
            attrs: {
              cfo04: b.getAttribute("data-fd-cfo04"),
              z1: b.hasAttribute("data-fd-zone1-local"),
            },
            display: cs.display,
            visibility: cs.visibility,
            position: cs.position,
            visible: r.width > 0 && r.height > 0 && cs.display !== "none",
            rect: { x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height) },
            chain,
          };
        }),
      };
    })()`,
  });

  console.log(JSON.stringify(r.result.value, null, 2));
  ws.socket.end();
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
