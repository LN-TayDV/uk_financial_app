const http=require("http");const crypto=require("crypto");
function httpGet(url){return new Promise((res,rej)=>http.get(url,r=>{let d="";r.on("data",c=>d+=c);r.on("end",()=>res(d));}).on("error",rej));}
function wsConnect(wsUrl){return new Promise((resolve,reject)=>{const u=new URL(wsUrl);const key=crypto.randomBytes(16).toString("base64");const req=http.request({host:u.hostname,port:u.port,path:u.pathname+u.search,headers:{Connection:"Upgrade",Upgrade:"websocket","Sec-WebSocket-Version":"13","Sec-WebSocket-Key":key}},()=>{});req.on("upgrade",(res,socket)=>resolve(makeWs(socket)));req.on("error",reject);req.end();});}
function makeWs(socket){let buf=Buffer.alloc(0);const pending=new Map();let nextId=1;socket.on("data",(chunk)=>{buf=Buffer.concat([buf,chunk]);while(true){if(buf.length<2)return;const opcode=buf[0]&0xf;let len=buf[1]&0x7f,off=2;if(len===126){if(buf.length<4)return;len=buf.readUInt16BE(2);off=4;}else if(len===127){if(buf.length<10)return;len=Number(buf.readBigUInt64BE(2));off=10;}if(buf.length<off+len)return;const payload=buf.slice(off,off+len);buf=buf.slice(off+len);if(opcode===1){try{const msg=JSON.parse(payload.toString("utf8"));if(msg.id&&pending.has(msg.id)){const {resolve,reject}=pending.get(msg.id);pending.delete(msg.id);if(msg.error)reject(new Error(JSON.stringify(msg.error)));else resolve(msg.result);}}catch(_){}}}});function sendFrame(data){const payload=Buffer.from(data);const len=payload.length;let header;const mask=crypto.randomBytes(4);if(len<126){header=Buffer.alloc(2);header[0]=0x81;header[1]=0x80|len;}else{header=Buffer.alloc(4);header[0]=0x81;header[1]=0x80|126;header.writeUInt16BE(len,2);}const masked=Buffer.alloc(len);for(let i=0;i<len;i++)masked[i]=payload[i]^mask[i%4];socket.write(Buffer.concat([header,mask,masked]));}function send(method,params={}){const id=nextId++;return new Promise((resolve,reject)=>{pending.set(id,{resolve,reject});sendFrame(JSON.stringify({id,method,params}));setTimeout(()=>{if(pending.has(id)){pending.delete(id);reject(new Error("timeout"));}},30000);});}return{send,socket};}
const EXPR=`(async()=>{
  const ids=["SET-SYS-01","SET-SYS-05","SET-CF-01","SET-DATA-01","MAIN-DATA-01","MAIN-GOV-01","MAIN-CF-04","MAIN-CFO-03","SET-SYS-02","SET-SYS-07","MAIN-FORM-01","SET-APAR-01","SET-SYS-03","SET-SYS-04","MAIN-DATA-02","SET-CFO-01"];
  const out=[];
  for(const id of ids){
    location.hash="#"+id;
    if(typeof showScreen==="function") showScreen(id);
    await new Promise(r=>setTimeout(r,550));
    const sec=document.getElementById(id);
    const main=sec&&sec.querySelector("main.content");
    const role=sec&&sec.getAttribute("data-dd-role");
    const h1=sec&&sec.querySelector("h1");
    const form=sec&&(sec.querySelector(".form-grid, form, .field, .ix-panel")||sec.querySelector("table.data select")||sec.querySelector(".panel.show table, .panel.show .toolbar"));
    const table=sec&&sec.querySelector("table");
    const cta=sec&&sec.querySelector(".fd-setting-actions, .fd-intake-actions, .fd-defer-actions, main > .btn-row");
    const ctaVis=cta&&getComputedStyle(cta).display!=="none"&&!cta.hidden&&cta.getBoundingClientRect().height>0;
    const formH=form?Math.round(form.getBoundingClientRect().height):0;
    const note=sec&&sec.querySelector(".vn-role-note");
    const noteH=note?Math.round(note.getBoundingClientRect().height):0;
    const kids=main?[...main.children].filter(el=>getComputedStyle(el).display!=="none"&&el.getBoundingClientRect().height>0).map(el=>({cls:String(el.className).slice(0,36),h:Math.round(el.getBoundingClientRect().height)})):[];
    const contentH=kids.reduce((s,k)=>s+k.h,0);
    const mh=main?Math.round(main.getBoundingClientRect().height):0;
    const fail=[];
    if(!sec||!sec.classList.contains("active")) fail.push("no-active");
    if(!h1||h1.getBoundingClientRect().height<=0) fail.push("no-h1");
    if(role==="setting" && formH<40 && !(sec.querySelector("table.data")&&sec.querySelector("table.data").getBoundingClientRect().height>40)) fail.push("form-collapsed");
    if(role==="setting" && !ctaVis) fail.push("no-cta");
    if(role==="intake" && !table && formH<40) fail.push("no-hub");
    if(role==="defer" && !ctaVis && !(note&&/HOME|menu|Thanh khoản|Tình hình/i.test(note.textContent||""))) fail.push("no-defer-cta");
    if(noteH>80) fail.push("note-museum");
    if(mh>0 && contentH < mh*0.35 && role!=="defer") fail.push("sparse-white");
    out.push({id,role,fail:fail.length?fail.join("|"):"PASS",formH,ctaVis,noteH,contentH,mh});
  }
  return out;
})()`;
(async()=>{
  const list=JSON.parse(await httpGet("http://127.0.0.1:9222/json"));
  const tab=list.find(t=>/spa\.html/.test(t.url))||list[0];
  const ws=await wsConnect(tab.webSocketDebuggerUrl);
  await ws.send("Runtime.enable");
  const r=await ws.send("Runtime.evaluate",{expression:EXPR,awaitPromise:true,returnByValue:true});
  const rows=r.result.value;
  console.log(JSON.stringify(rows,null,2));
  const pass=rows.filter(x=>x.fail==="PASS").length;
  console.log("PASS",pass+"/"+rows.length);
  ws.socket.end();
})().catch(e=>{console.error(e);process.exit(1);});

