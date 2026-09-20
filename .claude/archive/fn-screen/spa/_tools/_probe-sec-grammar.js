const http = require("http");
const crypto = require("crypto");
function httpGet(url) {
  return new Promise((res, rej) =>
    http.get(url, (r) => {
      let d = "";
      r.on("data", (c) => (d += c));
      r.on("end", () => res(d));
    }).on("error", rej)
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

const EXPR = `(async()=>{
  const ids=[
    "MAIN-DATA-01","MAIN-DATA-02","MAIN-DATA-03","MAIN-DATA-04","MAIN-DATA-05","MAIN-DATA-06",
    "MAIN-GOV-01","SET-SYS-01","SET-SYS-05","SET-CF-01","SET-APAR-01","SET-CFO-01","SET-DATA-01",
    "MAIN-FORM-01","SET-FORM-01"
  ];
  const out=[];
  for(const id of ids){
    location.hash="#"+id;
    if(typeof showScreen==="function") showScreen(id);
    await new Promise(r=>setTimeout(r,600));
    const sec=document.getElementById(id);
    const main=sec&&sec.querySelector("main.content");
    const role=sec&&sec.getAttribute("data-dd-role");
    const h1=sec&&sec.querySelector(".dd-header h1, h1");
    const h1t=(h1&&h1.textContent||"").replace(/\\s+/g," ").trim();
    const ctx=main&&main.querySelector(":scope > .fd-sec-ctx, :scope > .fd-setting-ctx, :scope > .ri-meta-row");
    const fetch=main&&main.querySelector(":scope > .fd-sec-fetch, :scope > .fd-setting-actions");
    const drop=main&&main.querySelector(".fd-sec-drop, :scope > .dropzone");
    const board=main&&main.querySelector(":scope > .fd-sec-board");
    const floatKpi=[...(main?main.querySelectorAll(":scope > .kpis:not([hidden]):not(.fd-sec-kpis-legacy)"):[])]
      .filter(el=>getComputedStyle(el).display!=="none"&&el.getBoundingClientRect().height>20);
    const asOfLab=[...(main?main.querySelectorAll("label, .fd-sec-label, th"):[])]
      .some(el=>/^\\s*asOf\\s*$/i.test((el.textContent||"").trim()));
    const dzH=drop?Math.round(drop.getBoundingClientRect().height):0;
    const posSim=!!(sec&&(sec.querySelector(".fd-position, .fd-sim, [data-fd-zone='position']")));
    const cta=main&&main.querySelector(".fd-setting-actions, .fd-sec-fetch .btn, .fd-intake-actions, main > .btn-row .btn");
    const kids=main?[...main.children].filter(el=>getComputedStyle(el).display!=="none"&&el.getBoundingClientRect().height>0)
      .map(el=>String(el.className||el.tagName).slice(0,28)):[];
    const fail=[];
    if(!sec||!sec.classList.contains("active")) fail.push("no-active");
    if(!h1||h1.getBoundingClientRect().height<=0) fail.push("no-h1");
    if(role==="intake" && !/\\?\\s*$/.test(h1t)) fail.push("h1-not-question");
    if(role==="intake" && !ctx) fail.push("no-ctx");
    if(role==="intake" && !fetch) fail.push("no-fetch");
    if(role==="setting" && !main.querySelector(".fd-setting-actions")) fail.push("no-set-cta");
    if(asOfLab) fail.push("raw-asOf");
    if(floatKpi.length) fail.push("float-kpi:"+floatKpi.length);
    if(drop && dzH>90) fail.push("dropzone-hero:"+dzH);
    if(role==="setting" && posSim) fail.push("decision-fake");
    if(role==="intake" && !cta) fail.push("no-cta");
    out.push({id,role,fail:fail.length?fail.join("|"):"PASS",h1:h1t.slice(0,48),dzH,board:!!board,kids:kids.slice(0,8)});
  }
  return out;
})()`;

(async () => {
  const list = JSON.parse(await httpGet("http://127.0.0.1:9222/json"));
  const tab = list.find((t) => /spa\.html/.test(t.url)) || list[0];
  if (!tab) throw new Error("no CDP tab");
  const ws = await wsConnect(tab.webSocketDebuggerUrl);
  await ws.send("Runtime.enable");
  const r = await ws.send("Runtime.evaluate", {
    expression: EXPR,
    awaitPromise: true,
    returnByValue: true,
  });
  const rows = r.result.value;
  console.log(JSON.stringify(rows, null, 2));
  const pass = rows.filter((x) => x.fail === "PASS").length;
  console.log("PASS", pass + "/" + rows.length);
  ws.socket.end();
  if (pass < rows.length) process.exit(2);
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
