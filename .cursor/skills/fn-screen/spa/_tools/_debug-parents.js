const http = require("http");
const crypto = require("crypto");
function httpGet(url) {
  return new Promise((res, rej) => {
    http.get(url, (r) => { let d = ""; r.on("data", (c) => (d += c)); r.on("end", () => res(d)); }).on("error", rej);
  });
}
function wsConnect(wsUrl) {
  return new Promise((resolve, reject) => {
    const u = new URL(wsUrl);
    const key = crypto.randomBytes(16).toString("base64");
    const req = http.request({ host: u.hostname, port: u.port, path: u.pathname + u.search, headers: { Connection: "Upgrade", Upgrade: "websocket", "Sec-WebSocket-Version": "13", "Sec-WebSocket-Key": key } }, () => {});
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
      const opcode = buf[0] & 0xf;
      let len = buf[1] & 0x7f, off = 2;
      if (len === 126) { if (buf.length < 4) return; len = buf.readUInt16BE(2); off = 4; }
      else if (len === 127) { if (buf.length < 10) return; len = Number(buf.readBigUInt64BE(2)); off = 10; }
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
    if (len < 126) { header = Buffer.alloc(2); header[0] = 0x81; header[1] = 0x80 | len; }
    else { header = Buffer.alloc(4); header[0] = 0x81; header[1] = 0x80 | 126; header.writeUInt16BE(len, 2); }
    const masked = Buffer.alloc(len);
    for (let i = 0; i < len; i++) masked[i] = payload[i] ^ mask[i % 4];
    socket.write(Buffer.concat([header, mask, masked]));
  }
  function send(method, params = {}) {
    const id = nextId++;
    return new Promise((resolve, reject) => {
      pending.set(id, { resolve, reject });
      sendFrame(JSON.stringify({ id, method, params }));
      setTimeout(() => { if (pending.has(id)) { pending.delete(id); reject(new Error("timeout")); } }, 30000);
    });
  }
  return { send, socket };
}

const expr = `(function(){
  function box(n){ if(!n) return null; var r=n.getBoundingClientRect(); return {tag:n.tagName, id:n.id, cls:String(n.className||'').slice(0,60), w:Math.round(r.width), h:Math.round(r.height), disp:getComputedStyle(n).display}; }
  function snap(id){
    if (typeof showScreen==='function') showScreen(id);
    else location.hash='#'+id;
    var el=document.getElementById(id);
    var chain=[]; var n=el; for(var i=0;i<6 && n;i++){ chain.push(box(n)); n=n.parentElement; }
    return {
      id:id,
      count:document.querySelectorAll('[id=\"'+id+'\"]').length,
      activeCount:document.querySelectorAll('.screen-section.active').length,
      chain:chain,
      vw: window.innerWidth,
      vh: window.innerHeight
    };
  }
  return { cf01: snap('MAIN-CF-01'), cf02: (function(){ showScreen('MAIN-CF-02'); return snap('MAIN-CF-02'); })() };
})()`;

(async () => {
  const list = JSON.parse(await httpGet("http://127.0.0.1:9222/json"));
  const tab = list.find((t) => /spa\.html/.test(t.url)) || list[0];
  const ws = await wsConnect(tab.webSocketDebuggerUrl);
  await ws.send("Runtime.enable");
  // wait for layout after load
  await new Promise((r) => setTimeout(r, 1500));
  const r = await ws.send("Runtime.evaluate", { expression: expr, returnByValue: true });
  console.log(JSON.stringify(r.result.value, null, 2));
  ws.socket.end();
})().catch((e) => { console.error(e); process.exit(1); });
