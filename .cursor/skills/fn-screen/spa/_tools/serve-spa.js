#!/usr/bin/env node
/**
 * SSOT preview server for fn-screen/spa.
 * Prefer this over `python -m http.server` — large spa.html is more reliable.
 *
 *   node _tools/serve-spa.js [port]
 *   → http://127.0.0.1:8765/spa.html
 *
 * Probe: open spa.html?fd_probe=1 — writes _probe_result.json via POST
 */
const http = require("http");
const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname, "..");
const port = Number(process.argv[2] || process.env.PORT || 8765);
const mime = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".ico": "image/x-icon",
  ".map": "application/json",
};

const probeInject = `
<script>
(async function fdProbeAll(){
  if (!/[?&]fd_probe=1/.test(location.search)) return;
  const hashes=["HOME-00","MAIN-CF-01","MAIN-CF-02","MAIN-CF-03","MAIN-APAR-01","MAIN-APAR-02","MAIN-CFO-01","MAIN-CFO-02","MAIN-CFO-04","MAIN-CFO-05","MAIN-CFO-08"];
  const out=[];
  for (const h of hashes){
    location.hash=h;
    await new Promise(r=>setTimeout(r,2200));
    const el=document.getElementById(h);
    const active=!!(el&&el.classList.contains("active"));
    const main=el&&el.querySelector("main.content");
    const mh=main?main.getBoundingClientRect().height:0;
    const h1=el&&el.querySelector("h1");
    const h1vis=!!(h1&&getComputedStyle(h1).display!=="none"&&h1.getBoundingClientRect().height>0);
    const tb=el&&el.querySelector("[data-fd-timebar]");
    const tbVis=!!(tb&&getComputedStyle(tb).display!=="none"&&tb.getBoundingClientRect().height>0);
    const pos=el&&el.querySelector("table.dd-position");
    const posVis=!!(pos&&getComputedStyle(pos).display!=="none"&&pos.getBoundingClientRect().height>0);
    const parkedBone=el?[...el.querySelectorAll("[data-fd-park]")].filter(n=>{
      if(n.getAttribute("data-fd-l1")==="keep")return false;
      if(getComputedStyle(n).display!=="none")return false;
      return!!n.querySelector("h1,[data-fd-timebar],table.dd-position,.dd-header,.fd-top-actions");
    }).length:0;
    let fail="PASS";
    if(!el)fail="missing-section";
    else if(!active||getComputedStyle(el).display==="none")fail="no-active";
    else if(parkedBone>0)fail="park-hidden";
    else if(!h1vis||mh<40)fail="active-but-empty";
    out.push({h,fail,active,mh:Math.round(mh),h1vis,tbVis,posVis,parkedBone,fd:document.body.classList.contains("fd-product"),pm:!!window.ProductModals,h1t:h1&&h1.textContent.trim().slice(0,40)});
  }
  try {
    await fetch("/_probe_result.json",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(out,null,2)});
  } catch(e) {}
  document.title="PROBE_DONE:"+out.filter(r=>r.fail==="PASS").length+"/"+out.length;
})();
</script>
`;

const server = http.createServer(function (req, res) {
  const rawUrl = req.url || "/";
  const uPath = decodeURIComponent(rawUrl.split("?")[0]);
  const qs = rawUrl.includes("?") ? rawUrl.slice(rawUrl.indexOf("?")) : "";

  if (req.method === "POST" && uPath === "/_probe_result.json") {
    const chunks = [];
    req.on("data", (c) => chunks.push(c));
    req.on("end", () => {
      const body = Buffer.concat(chunks).toString("utf8");
      fs.writeFileSync(path.join(root, "_probe_result.json"), body, "utf8");
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end('{"ok":true}');
    });
    return;
  }

  let u = uPath;
  if (u === "/") u = "/spa.html";
  const rel = path.normalize(u).replace(/^(\.\.[/\\])+/, "");
  const fp = path.join(root, rel);
  if (!fp.startsWith(root)) {
    res.writeHead(403);
    res.end("Forbidden");
    return;
  }
  fs.readFile(fp, function (err, data) {
    if (err) {
      res.writeHead(404);
      res.end("Missing " + u);
      return;
    }
    let out = data;
    if (u === "/spa.html" && /fd_probe=1/.test(qs)) {
      let html = data.toString("utf8");
      if (!html.includes("fdProbeAll")) {
        html = html.replace(/<\/body>/i, probeInject + "\n</body>");
      }
      out = Buffer.from(html, "utf8");
    }
    res.writeHead(200, {
      "Content-Type": mime[path.extname(fp)] || "application/octet-stream",
      "Content-Length": out.length,
      "Cache-Control": "no-store",
    });
    res.end(out);
  });
});

server.listen(port, "127.0.0.1", function () {
  console.log("SPA SSOT: " + root);
  console.log("Open:     http://127.0.0.1:" + port + "/spa.html#HOME-00");
  console.log("Probe:    http://127.0.0.1:" + port + "/spa.html?fd_probe=1#HOME-00");
});
