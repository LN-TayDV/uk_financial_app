/**
 * R5: convert parked/hidden hash-jump <a.btn href="#MAIN-…"> → <button type="button">
 * (sang màn = menu trái; markup không còn smell).
 */
const fs = require("fs");
const path = require("path");
const root = path.join(__dirname, "..", "_src", "screens");

fs.readdirSync(root).forEach((id) => {
  const p = path.join(root, id, "section.html");
  if (!fs.existsSync(p)) return;
  let h = fs.readFileSync(p, "utf8");
  const before = h;
  h = h.replace(
    /<a(\s+class="([^"]*\bbtn\b[^"]*)")(\s+href="#(MAIN-[^"]+|UI-[^"]+)")([^>]*)>([\s\S]*?)<\/a>/gi,
    (full, cls, classVal, hrefPart, target, rest, text, offset) => {
      const ctx = h.slice(Math.max(0, offset - 350), offset);
      if (!/\bhidden\b|aria-hidden\s*=\s*["']true["']|data-fd-park/.test(ctx)) return full;
      return `<button type="button"${cls} data-fd-nav-hint="#${target}"${rest}>${text}</button>`;
    }
  );
  if (h !== before) {
    fs.writeFileSync(p, h);
    console.log("R5 neutralized", id);
  }
});
