const fs = require("fs");
const spa = fs.readFileSync(
  require("path").join(__dirname, "..", "spa.html"),
  "utf8"
);
function slice(id) {
  const a = spa.indexOf('id="' + id + '"');
  if (a < 0) return "";
  const b = spa.indexOf("<section", a + 10);
  return spa.slice(a, b > 0 ? b : a + 12000);
}
for (const id of ["MAIN-CF-01", "MAIN-APAR-02"]) {
  const s = slice(id);
  console.log("---", id);
  console.log("Cong ty", s.includes("C\u00F4ng ty"));
  console.log("h1", /<h1>[^<]{10,}/.test(s));
  console.log("fetch", s.includes("fd-timebar__fetch"));
  console.log("Preset", s.includes("Preset k\u1ef3"));
  console.log("position tr", (s.match(/<tr>/g) || []).length);
  console.log("focus", s.includes("fd-primary-focus"));
  console.log("mojibake", /C\u00c3\u008ang|ï¿½|Cﾃｴng/.test(s));
}
