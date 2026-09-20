const fs = require("fs");
const path = require("path");
const root = path.join(__dirname, "..", "_src", "screens");
const changed = [];
for (const id of fs.readdirSync(root)) {
  const p = path.join(root, id, "section.html");
  if (!fs.existsSync(p)) continue;
  let h = fs.readFileSync(p, "utf8");
  const before = h;
  h = h.replace(
    /<tr><td colspan="\d+" class="toolbar-note">[^<]*(?:bảng cập nhật|Đang tải mô phỏng|bên dưới)[^<]*<\/td><\/tr>/gi,
    ""
  );
  h = h.replace(/<span class="toolbar-note">So ngành:[^<]*<\/span>/gi, "");
  h = h.replace(
    /<section class="dd-section" aria-label="Xu hướng"[^>]*>\s*<h2[^>]*>[^<]*<\/h2>\s*<\/section>/gi,
    ""
  );
  h = h.replace(/\n{3,}/g, "\n\n");
  if (h !== before) {
    fs.writeFileSync(p, h, "utf8");
    changed.push(id);
  }
}
console.log(JSON.stringify({ n: changed.length, changed }, null, 2));
