const http = require("http");
http
  .get("http://127.0.0.1:8765/spa.html", (res) => {
    const d = [];
    res.on("data", (c) => d.push(c));
    res.on("end", () => {
      const t = Buffer.concat(d).toString("utf8");
      console.log({
        status: res.statusCode,
        len: t.length,
        cong: t.includes("C\u00F4ng ty"),
        cf01h1: t.includes("\u0111\u1ee7 ti\u1ec1n"),
        fetch: t.includes("fd-timebar__fetch"),
        apar: t.includes('id="MAIN-APAR-02"'),
      });
    });
  })
  .on("error", (e) => {
    console.error(String(e));
    process.exit(1);
  });
