/**
 * Fix CF-01 (and similar) premature </main> that spills btn-row/modal and breaks SPA shell.
 */
const fs = require("fs");
const path = require("path");

function repairFile(p) {
  let h = fs.readFileSync(p, "utf8");
  const before = h;

  /* Pattern: btn-row open → buttons → </main> without closing </div> */
  h = h.replace(
    /(<div class="btn-row"[^>]*>\s*(?:<button[\s\S]*?<\/button>\s*)+)(<\/main>)/i,
    "$1\n      </div>\n    $2"
  );

  /* Move modalMask that sits between </main> and </section> to just before </section> OK,
     but ensure it is inside section and does not break flex — keep after main */
  /* If </main> appears before unclosed structural tags were fixed, re-check balance */

  /* Park L1 junk btn-row "Làm mới số dư" — not Vùng 1 primary */
  h = h.replace(
    /<div class="btn-row"([^>]*)>\s*<button class="btn btn-primary"[^>]*>Làm mới số dư<\/button>/i,
    '<div class="btn-row"$1 data-fd-park="support" hidden>\n        <button class="btn btn-primary" type="button">Làm mới số dư</button>'
  );

  if (h !== before) fs.writeFileSync(p, h, "utf8");
  return h !== before;
}

const ROOT = path.join(__dirname, "..", "_src", "screens");
const ids = ["MAIN-CF-01", "SET-CF-03"];
const done = [];
ids.forEach(function (id) {
  const p = path.join(ROOT, id, "section.html");
  if (fs.existsSync(p) && repairFile(p)) done.push(id);
});
console.log(JSON.stringify({ repaired: done }));
