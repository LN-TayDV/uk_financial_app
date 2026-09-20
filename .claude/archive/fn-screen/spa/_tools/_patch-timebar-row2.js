const fs = require("fs");
const path = require("path");
const root = path.join(__dirname, "..", "_src", "screens");
const ids = [
  "MAIN-APAR-01",
  "MAIN-APAR-02",
  "MAIN-CF-01",
  "MAIN-CF-02",
  "MAIN-CFO-01",
  "MAIN-CFO-02",
  "MAIN-CFO-08",
];
ids.forEach((id) => {
  const p = path.join(root, id, "section.html");
  let h = fs.readFileSync(p, "utf8");
  if (!h.includes("data-fd-timebar")) return;
  if (!/data-fd-l1\s*=\s*["']keep["']/.test(h)) {
    h = h.replace(/(data-fd-timebar)(\r?\n)/, '$1$2        data-fd-l1="keep"$2');
  }
  if (!/data-fd-row\s*=\s*["']2["']/.test(h)) {
    if (/data-fd-l1="keep"/.test(h)) {
      h = h.replace(/(data-fd-l1="keep")(\r?\n)/, '$1$2        data-fd-row="2"$2');
    } else {
      h = h.replace(/(data-fd-timebar)(\r?\n)/, '$1$2        data-fd-row="2"$2');
    }
  }
  fs.writeFileSync(p, h);
  console.log("patched", id);
});
