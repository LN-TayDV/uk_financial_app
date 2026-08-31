/**
 * Full SPA scan gate — Registry L1 + sidebar nav + secondary brief/tip.
 * Output: matrix rows with U/B/P0 flags. Exit 2 if P0 or incomplete.
 */
const http = require("http");
const crypto = require("crypto");
const fs = require("fs");
const path = require("path");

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
      }, 180000);
    });
  }
  return { send, socket };
}

const EXPR = `(async()=>{
  const nav=[...document.querySelectorAll('a.nav-item[data-screen], a.nav-top-item[data-screen]')]
    .map(a=>({id:a.getAttribute('data-screen'),role:a.getAttribute('data-dd-role')||'',tab:(a.closest('[id^=navgroup-]')||{}).id||'top'}));
  const seen=new Set();
  const ids=[];
  for(const n of nav){ if(n.id&&!seen.has(n.id)){ seen.add(n.id); ids.push(n); } }
  /* also L1 sections in DOM not in nav — skip chrome/modal (not L1 product surfaces) */
  [...document.querySelectorAll('section.screen-section[id]')].forEach(sec=>{
    const role=sec.getAttribute('data-dd-role')||'';
    if(role==='chrome'||role==='modal') return;
    if(!seen.has(sec.id) && /^(HOME|MAIN-|SET-|UI-)/.test(sec.id)){
      seen.add(sec.id);
      ids.push({id:sec.id,role:role,tab:'orphan-dom'});
    }
  });
  const h1s=[];
  const out=[];
  for(const row of ids){
    const id=row.id;
    location.hash='#'+id;
    if(typeof showScreen==='function') showScreen(id);
    await new Promise(r=>setTimeout(r,220));
    const sec=document.getElementById(id);
    const main=sec&&(sec.querySelector('main.content')||sec.querySelector('main'));
    const role=(sec&&sec.getAttribute('data-dd-role'))||row.role||'';
    const fin=sec&&sec.getAttribute('data-fin')||'';
    const h1=sec&&sec.querySelector('h1');
    const h1t=(h1&&h1.textContent||'').replace(/\\s+/g,' ').trim();
    if(h1t) h1s.push({id,h1:h1t});
    const kids=main?[...main.children].filter(el=>{
      const s=getComputedStyle(el);
      return s.display!=='none'&&s.visibility!=='hidden'&&el.getBoundingClientRect().height>2;
    }):[];
    const contentH=kids.reduce((s,el)=>s+el.getBoundingClientRect().height,0);
    const mh=main?main.getBoundingClientRect().height:0;
    const onlyTopbar=sec&&sec.querySelector('.topbar')&&contentH<40;
    const brief=main&&main.querySelector('.fd-sec-brief');
    const tip=main&&main.querySelector('.fd-param-tip');
    const metaVis=[...(main?main.querySelectorAll(':scope > .ri-meta-row, .vn-role-note--setting, .vn-role-note--intake'):[])]
      .filter(el=>getComputedStyle(el).display!=='none'&&el.getBoundingClientRect().height>8
        && /Lớp:\\s*Setting|Lớp Setting/i.test(el.textContent||''));
    const hashL1=[...(main?main.querySelectorAll(':scope > .btn-row a[href^="#"], :scope > .fd-setting-actions a[href^="#"], :scope > .fd-intake-actions a[href^="#"], :scope > .ri-meta-row a[href^="#"]'):[])]
      .filter(a=>getComputedStyle(a).display!=='none'&&a.getBoundingClientRect().height>0);
    const bone={
      decision: !!(h1&&(main.querySelector('.fd-flow,[data-fd-timebar],.dd-section,.dd-header'))),
      intake: !!(h1&&(brief||main.querySelector('.fd-sec-fetch,.fd-sec-board,.period-bar,.import-bar,.tabs,table'))),
      setting: !!(h1&&(brief||main.querySelector('.fd-setting-actions,.form-grid,.card,table.data'))),
      defer: !!(main&&(main.querySelector('.fd-defer-banner,.vn-role-note--defer,.fd-param-tip,.btn-row,.banner-warn,.dd-header')||contentH>60)),
      explore: contentH>40||!!h1,
      'decision-drill': !!(h1&&contentH>40),
      rehearsal: !!(h1&&contentH>40),
      chrome: true,
      modal: true
    };
    const U=[], B=[], P=[];
    if(role==='chrome'||role==='modal'){
      out.push({SPA_ID:id,FIN:fin,role,Tab:row.tab,blank:false,U:'N/A',B:'N/A',pri:'skip-chrome',Feeds:false,brief:false,tip:false,hashL1:0,meta:0,h1:h1t.slice(0,56),contentH:Math.round(contentH)});
      continue;
    }
    if(!sec||!sec.classList.contains('active')) { U.push('U1'); P.push('P0'); }
    if(onlyTopbar||(mh>80&&contentH<mh*0.12)) { U.push('U1-blank'); P.push('P0'); }
    const boneOk=bone[role]!==undefined?bone[role]:!!(h1&&contentH>40);
    if(!boneOk) { U.push('U2'); P.push('P0'); }
    if(metaVis.length) U.push('U5');
    if(hashL1.length) U.push('U6');
    if(!h1t||h1t.length<8) B.push('B1');
    if(role==='setting'||role==='intake'){
      if(!brief) B.push('B3');
      else {
        const t=brief.textContent||'';
        if(!/Ảnh hưởng/i.test(t)||!/Đang sửa/i.test(t)||!/Việc tiếp theo/i.test(t)) B.push('B3');
      }
      const g=window.FdSecondaryGraph&&window.FdSecondaryGraph.feeds[id];
      if(!g) B.push('B4');
    }
    if(role==='decision'||role==='defer'){
      /* tip optional except known pairs */
      if((id==='MAIN-CF-01'||id==='MAIN-CF-04')&&!tip) B.push('B4');
    }
    const uScore=U.length?('FAIL:'+U.join(',')):'PASS';
    const bScore=B.length?('FAIL:'+B.join(',')):'PASS';
    const pri=P.length?'P0':(U.includes('U5')||U.includes('U6')||B.includes('B3')?'P2':(B.length?'P2':'ok'));
    out.push({
      SPA_ID:id,FIN:fin,role,Tab:row.tab,
      blank:!!(onlyTopbar||(contentH<40&&role!=='chrome')),
      U:uScore,B:bScore,pri,
      Feeds:!!(window.FdSecondaryGraph&&window.FdSecondaryGraph.feeds[id]),
      brief:!!brief,tip:!!tip,
      hashL1:hashL1.length,meta:metaVis.length,
      h1:h1t.slice(0,56),contentH:Math.round(contentH)
    });
  }
  /* B7 soft: H1 similarity */
  function sim(a,b){
    a=a.toLowerCase(); b=b.toLowerCase();
    if(a===b) return 1;
    const wa=new Set(a.split(/[^\\p{L}\\p{N}]+/u).filter(Boolean));
    const wb=new Set(b.split(/[^\\p{L}\\p{N}]+/u).filter(Boolean));
    let inter=0; wa.forEach(w=>{ if(wb.has(w)) inter++; });
    return inter/Math.max(wa.size,wb.size,1);
  }
  const dups=[];
  for(let i=0;i<h1s.length;i++) for(let j=i+1;j<h1s.length;j++){
    const s=sim(h1s[i].h1,h1s[j].h1);
    if(s>=0.8) dups.push([h1s[i].id,h1s[j].id,Math.round(s*100)]);
  }
  return {rows:out,dups,navCount:nav.length,scanned:out.length};
})()`;

(async () => {
  const list = JSON.parse(await httpGet("http://127.0.0.1:9222/json"));
  const tab = list.find((t) => /spa\.html/.test(t.url)) || list[0];
  if (!tab) throw new Error("no CDP tab");
  const ws = await wsConnect(tab.webSocketDebuggerUrl);
  await ws.send("Runtime.enable");
  await ws.send("Page.enable");
  await ws.send("Page.reload", { ignoreCache: true });
  await new Promise((r) => setTimeout(r, 2800));
  const r = await ws.send("Runtime.evaluate", {
    expression: EXPR,
    awaitPromise: true,
    returnByValue: true,
  });
  if (!r.result || !r.result.value) {
    console.error("eval failed", JSON.stringify(r, null, 2).slice(0, 800));
    process.exit(1);
  }
  const { rows, dups, navCount, scanned } = r.result.value;
  const p0 = rows.filter((x) => x.pri === "P0");
  const fail = rows.filter((x) => x.U !== "PASS" || x.B !== "PASS");
  const outPath = path.join(
    __dirname,
    "..",
    "..",
    "quality",
    "SPA-SCAN-MATRIX-LATEST.json"
  );
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, JSON.stringify({ scanned, navCount, dups, rows }, null, 2), "utf8");

  console.log("SCANNED", scanned, "NAV", navCount, "P0", p0.length, "FAIL_UB", fail.length, "DUP_H1", dups.length);
  if (p0.length) {
    console.log("P0_ROWS", JSON.stringify(p0.map((x) => ({ id: x.SPA_ID, U: x.U, B: x.B })), null, 2));
  }
  if (fail.length && fail.length <= 40) {
    console.log(
      "FAIL_ROWS",
      JSON.stringify(
        fail.map((x) => ({ id: x.SPA_ID, role: x.role, U: x.U, B: x.B, pri: x.pri })),
        null,
        2
      )
    );
  }
  if (dups.length) console.log("DUP_H1", JSON.stringify(dups));
  /* markdown table summary */
  const md = [
    "| SPA_ID | FIN | role | Tab | blank | U | B | Feeds | brief | tip | Dup? | Note |",
    "|--------|-----|------|-----|-------|---|---|-------|-------|-----|------|------|",
    ...rows.map((x) => {
      const note = x.pri === "P0" ? "P0" : x.U !== "PASS" || x.B !== "PASS" ? x.pri : "ok";
      return `| ${x.SPA_ID} | ${x.FIN || "—"} | ${x.role} | ${x.Tab} | ${x.blank} | ${x.U} | ${x.B} | ${x.Feeds} | ${x.brief} | ${x.tip} | — | ${note} |`;
    }),
  ].join("\n");
  fs.writeFileSync(
    path.join(path.dirname(outPath), "SPA-SCAN-MATRIX-LATEST.md"),
    `# SPA Scan Matrix\n\nScanned ${scanned} · nav ${navCount} · P0=${p0.length} · FAIL_UB=${fail.length} · H1-dup flags=${dups.length}\n\n${md}\n`,
    "utf8"
  );
  console.log("WROTE", outPath);
  ws.socket.end();
  if (p0.length) process.exit(2);
  if (scanned < navCount) process.exit(3);
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
