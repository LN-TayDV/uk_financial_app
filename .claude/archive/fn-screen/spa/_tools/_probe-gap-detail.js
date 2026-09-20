const http=require("http");const crypto=require("crypto");
function httpGet(url){return new Promise((res,rej)=>http.get(url,r=>{let d="";r.on("data",c=>d+=c);r.on("end",()=>res(d));}).on("error",rej));}
function wsConnect(wsUrl){return new Promise((resolve,reject)=>{const u=new URL(wsUrl);const key=crypto.randomBytes(16).toString("base64");const req=http.request({host:u.hostname,port:u.port,path:u.pathname+u.search,headers:{Connection:"Upgrade",Upgrade:"websocket","Sec-WebSocket-Version":"13","Sec-WebSocket-Key":key}},()=>{});req.on("upgrade",(res,socket)=>resolve(makeWs(socket)));req.on("error",reject);req.end();});}
function makeWs(socket){let buf=Buffer.alloc(0);const pending=new Map();let nextId=1;socket.on("data",(chunk)=>{buf=Buffer.concat([buf,chunk]);while(true){if(buf.length<2)return;const opcode=buf[0]&0xf;let len=buf[1]&0x7f,off=2;if(len===126){if(buf.length<4)return;len=buf.readUInt16BE(2);off=4;}else if(len===127){if(buf.length<10)return;len=Number(buf.readBigUInt64BE(2));off=10;}if(buf.length<off+len)return;const payload=buf.slice(off,off+len);buf=buf.slice(off+len);if(opcode===1){try{const msg=JSON.parse(payload.toString("utf8"));if(msg.id&&pending.has(msg.id)){const {resolve,reject}=pending.get(msg.id);pending.delete(msg.id);if(msg.error)reject(new Error(JSON.stringify(msg.error)));else resolve(msg.result);}}catch(_){}}}});function sendFrame(data){const payload=Buffer.from(data);const len=payload.length;let header;const mask=crypto.randomBytes(4);if(len<126){header=Buffer.alloc(2);header[0]=0x81;header[1]=0x80|len;}else{header=Buffer.alloc(4);header[0]=0x81;header[1]=0x80|126;header.writeUInt16BE(len,2);}const masked=Buffer.alloc(len);for(let i=0;i<len;i++)masked[i]=payload[i]^mask[i%4];socket.write(Buffer.concat([header,mask,masked]));}function send(method,params={}){const id=nextId++;return new Promise((resolve,reject)=>{pending.set(id,{resolve,reject});sendFrame(JSON.stringify({id,method,params}));setTimeout(()=>{if(pending.has(id)){pending.delete(id);reject(new Error("timeout"));}},30000);});}return{send,socket};}
const EXPR=`(()=>{
  if(typeof showScreen==="function") showScreen("MAIN-CF-01");
  const sec=document.getElementById("MAIN-CF-01");
  const main=sec.querySelector("main.content");
  const kids=[...main.children].filter(el=>getComputedStyle(el).display!=="none").map(el=>{
    const r=el.getBoundingClientRect();
    return {cls:String(el.className).slice(0,55),t:Math.round(r.top),b:Math.round(r.bottom),h:Math.round(r.height)};
  });
  for(let i=0;i<kids.length-1;i++) kids[i].gap=Math.max(0,kids[i+1].t-kids[i].b);
  const tb=main.querySelector("[data-fd-timebar]");
  const pos=main.querySelector("table.dd-position");
  const chain=[];
  let n=pos;
  while(n && n!==main){ const r=n.getBoundingClientRect(); const cs=getComputedStyle(n); chain.push({tag:n.tagName,cls:String(n.className).slice(0,40),t:Math.round(r.top),padT:cs.paddingTop,mt:cs.marginTop,h:Math.round(r.height)}); n=n.parentElement; }
  const orderOk = (()=>{
    const h1=main.querySelector("h1");
    const v1=main.querySelector(".fd-screen-actions,.fd-top-actions");
    const tbr=main.querySelector("[data-fd-timebar]");
    if(!h1||!v1||!tbr) return false;
    return h1.getBoundingClientRect().top <= v1.getBoundingClientRect().top && v1.getBoundingClientRect().top <= tbr.getBoundingClientRect().top;
  })();
  return {orderOk, mainGap:getComputedStyle(main).gap, kids, tbBottom:tb&&Math.round(tb.getBoundingClientRect().bottom), posTop:pos&&Math.round(pos.getBoundingClientRect().top), gapTP: tb&&pos? Math.round(pos.getBoundingClientRect().top-tb.getBoundingClientRect().bottom):null, chain};
})()`;
(async()=>{
  const list=JSON.parse(await httpGet("http://127.0.0.1:9222/json"));
  const tab=list.find(t=>/spa\.html/.test(t.url))||list[0];
  const ws=await wsConnect(tab.webSocketDebuggerUrl);
  await ws.send("Runtime.enable");
  // reload to pick CSS
  await ws.send("Page.reload",{ignoreCache:true});
  await new Promise(r=>setTimeout(r,3500));
  const r=await ws.send("Runtime.evaluate",{expression:EXPR,returnByValue:true});
  console.log(JSON.stringify(r.result.value,null,2));
  ws.socket.end();
})().catch(e=>{console.error(e);process.exit(1);});
