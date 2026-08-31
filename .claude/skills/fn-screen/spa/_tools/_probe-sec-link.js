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
    "SET-CF-03","SET-CF-01","SET-SYS-01","SET-SYS-05","SET-APAR-01","SET-CFO-01","SET-DATA-01",
    "MAIN-DATA-01","MAIN-DATA-02","MAIN-DATA-03","MAIN-FORM-01","MAIN-CF-01","MAIN-CF-04"
  ];
  const out=[];
  for(const id of ids){
    location.hash="#"+id;
    if(typeof showScreen==="function") showScreen(id);
    await new Promise(r=>setTimeout(r,550));
    const sec=document.getElementById(id);
    const main=sec&&sec.querySelector("main.content");
    const role=sec&&sec.getAttribute("data-dd-role");
    const h1=sec&&sec.querySelector("h1");
    const brief=main&&main.querySelector(".fd-sec-brief");
    const tip=main&&main.querySelector(".fd-param-tip");
    const metaVis=[...(main?main.querySelectorAll(":scope > .ri-meta-row"):[])]
      .filter(el=>getComputedStyle(el).display!=="none"&&el.getBoundingClientRect().height>0);
    const lopSetting=[...(main?main.querySelectorAll(".vn-role-note, .fd-sec-brief, .ri-meta-row"):[])]
      .filter(el=>/Lớp:\\s*Setting|Lớp Setting\\./i.test(el.textContent||"")&&getComputedStyle(el).display!=="none"&&el.getBoundingClientRect().height>0);
    const hashL1=[...(main?main.querySelectorAll(":scope > .ri-meta-row a[href^='#'], :scope > .btn-row a[href^='#'], :scope > .fd-setting-actions a[href^='#']"):[])]
      .filter(a=>getComputedStyle(a).display!=="none"&&a.getBoundingClientRect().height>0);
    const feedsTxt=brief?(brief.textContent||""):"";
    const graph=window.FdSecondaryGraph&&window.FdSecondaryGraph.feeds[id];
    const fail=[];
    if(!sec||!sec.classList.contains("active")) fail.push("no-active");
    if(!h1) fail.push("no-h1");
    if((role==="setting"||role==="intake") && !brief) fail.push("no-brief");
    if((role==="setting"||role==="intake") && brief){
      if(!/Ảnh hưởng/i.test(feedsTxt)) fail.push("brief-no-feeds");
      if(!/Đang sửa/i.test(feedsTxt)) fail.push("brief-no-ssot");
      if(!/Việc tiếp theo/i.test(feedsTxt)) fail.push("brief-no-next");
    }
    if(id==="SET-CF-03" && brief && !/Rủi ro tỷ giá|CF-04|MAIN-CF-04/i.test(feedsTxt)) fail.push("cf03-feed-unclear");
    if(role==="decision" && !tip && (id==="MAIN-CF-01"||id==="MAIN-CF-04")) fail.push("no-param-tip");
    if(metaVis.length) fail.push("meta-visible");
    if(lopSetting.length) fail.push("lop-setting-dup");
    if(hashL1.length) fail.push("hash-l1:"+hashL1.length);
    if((role==="setting"||role==="intake") && !graph) fail.push("orphan-no-feeds");
    out.push({id,role,fail:fail.length?fail.join("|"):"PASS",feedsMenu:graph&&graph.menu,briefOk:!!brief,tipOk:!!tip});
  }
  return out;
})()`;

(async () => {
  const list = JSON.parse(await httpGet("http://127.0.0.1:9222/json"));
  const tab = list.find((t) => /spa\.html/.test(t.url)) || list[0];
  if (!tab) throw new Error("no CDP tab — open spa.html with --remote-debugging-port=9222");
  const ws = await wsConnect(tab.webSocketDebuggerUrl);
  await ws.send("Runtime.enable");
  /* hard reload to pick new JS */
  await ws.send("Page.enable");
  await ws.send("Page.reload", { ignoreCache: true });
  await new Promise((r) => setTimeout(r, 2500));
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
