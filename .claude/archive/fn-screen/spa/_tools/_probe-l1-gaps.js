const http=require("http");const crypto=require("crypto");
function httpGet(url){return new Promise((res,rej)=>http.get(url,r=>{let d="";r.on("data",c=>d+=c);r.on("end",()=>res(d));}).on("error",rej));}
function wsConnect(wsUrl){return new Promise((resolve,reject)=>{const u=new URL(wsUrl);const key=crypto.randomBytes(16).toString("base64");const req=http.request({host:u.hostname,port:u.port,path:u.pathname+u.search,headers:{Connection:"Upgrade",Upgrade:"websocket","Sec-WebSocket-Version":"13","Sec-WebSocket-Key":key}},()=>{});req.on("upgrade",(res,socket)=>resolve(makeWs(socket)));req.on("error",reject);req.end();});}
function makeWs(socket){let buf=Buffer.alloc(0);const pending=new Map();let nextId=1;socket.on("data",(chunk)=>{buf=Buffer.concat([buf,chunk]);while(true){if(buf.length<2)return;const opcode=buf[0]&0xf;let len=buf[1]&0x7f,off=2;if(len===126){if(buf.length<4)return;len=buf.readUInt16BE(2);off=4;}else if(len===127){if(buf.length<10)return;len=Number(buf.readBigUInt64BE(2));off=10;}if(buf.length<off+len)return;const payload=buf.slice(off,off+len);buf=buf.slice(off+len);if(opcode===1){try{const msg=JSON.parse(payload.toString("utf8"));if(msg.id&&pending.has(msg.id)){const {resolve,reject}=pending.get(msg.id);pending.delete(msg.id);if(msg.error)reject(new Error(JSON.stringify(msg.error)));else resolve(msg.result);}}catch(_){}}}});function sendFrame(data){const payload=Buffer.from(data);const len=payload.length;let header;const mask=crypto.randomBytes(4);if(len<126){header=Buffer.alloc(2);header[0]=0x81;header[1]=0x80|len;}else{header=Buffer.alloc(4);header[0]=0x81;header[1]=0x80|126;header.writeUInt16BE(len,2);}const masked=Buffer.alloc(len);for(let i=0;i<len;i++)masked[i]=payload[i]^mask[i%4];socket.write(Buffer.concat([header,mask,masked]));}function send(method,params={}){const id=nextId++;return new Promise((resolve,reject)=>{pending.set(id,{resolve,reject});sendFrame(JSON.stringify({id,method,params}));setTimeout(()=>{if(pending.has(id)){pending.delete(id);reject(new Error("timeout"));}},30000);});}return{send,socket};}
const EXPR=`(async()=>{
  const ids=["HOME-00","MAIN-CF-01","MAIN-CF-02","MAIN-CF-03","MAIN-APAR-01","MAIN-APAR-02","MAIN-CFO-01","MAIN-CFO-02","MAIN-CFO-04","MAIN-CFO-05","MAIN-CFO-08"];
  const btnH=parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--btn-h"))||25;
  const out=[];
  for(const id of ids){
    location.hash="#"+id;
    if(typeof showScreen==="function") showScreen(id);
    await new Promise(r=>setTimeout(r,600));
    const sec=document.getElementById(id);
    const main=sec&&sec.querySelector("main.content");
    const h1=sec&&sec.querySelector("h1");
    const ask=sec&&(sec.querySelector("main .home-board > .fd-flow, main.content > .fd-flow")||sec.querySelector(".dd-header")||h1);
    const v1=sec&&sec.querySelector(".fd-screen-actions.fd-top-actions, .fd-top-actions");
    const nav=sec&&sec.querySelector(".fd-screen-actions--nav, #home-dd-actions");
    const v1end = nav && nav.getBoundingClientRect().height>0 ? nav : v1;
    const tb=sec&&sec.querySelector("[data-fd-timebar],.fd-timebar");
    const ws=sec&&(sec.querySelector(".fd-workspace")||sec.querySelector(".dd-section:has(table.dd-position)"));
    const pos=sec&&sec.querySelector("table.dd-position");
    const box=el=>{if(!el)return null;const r=el.getBoundingClientRect();const cs=getComputedStyle(el);return{t:Math.round(r.top),b:Math.round(r.bottom),h:Math.round(r.height),vis:r.height>0&&cs.display!=="none"};};
    const B=box(h1),A=box(ask),V=box(v1),VE=box(v1end),T=box(tb),W=box(ws),P=box(pos),M=box(main);
    const gap=(a,b)=> (a&&b)? Math.max(0,b.t-a.b):null;
    const gHV=gap(A||B,V), gVT=gap(VE||V,T), gTW=gap(T,W);
    const orderOk = B&&V&&T && B.t<=V.t+4 && V.t<=T.t+4;
    const fail=[];
    if(!sec||!sec.classList.contains("active")) fail.push("no-active");
    if(!M||M.h<=0) fail.push("empty");
    if(!B||!B.vis) fail.push("no-h1");
    if(!V||!V.vis) fail.push("no-v1");
    if(!orderOk) fail.push("order");
    if(gTW!=null && gTW>2*btnH) fail.push("gap-tb-ws>"+gTW);
    if(gHV!=null && gHV>28) fail.push("gap-ask-v1>"+gHV);
    if(gVT!=null && gVT>28) fail.push("gap-v1-tb>"+gVT);
    out.push({id,fail:fail.length?fail.join("|"):"PASS",gHV,gVT,gTW,orderOk});
  }
  return out;
})()`;
(async()=>{
  const list=JSON.parse(await httpGet("http://127.0.0.1:9222/json"));
  const tab=list.find(t=>/spa\.html/.test(t.url))||list[0];
  const ws=await wsConnect(tab.webSocketDebuggerUrl);
  await ws.send("Runtime.enable");
  await ws.send("Page.reload",{ignoreCache:true});
  await new Promise(r=>setTimeout(r,3500));
  const r=await ws.send("Runtime.evaluate",{expression:EXPR,awaitPromise:true,returnByValue:true});
  console.log(JSON.stringify(r.result.value,null,2));
  const pass=r.result.value.filter(x=>x.fail==="PASS").length;
  console.log("PASS",pass+"/"+r.result.value.length);
  ws.socket.end();
})().catch(e=>{console.error(e);process.exit(1);});
