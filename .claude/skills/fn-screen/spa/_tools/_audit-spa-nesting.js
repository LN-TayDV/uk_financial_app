/** Parse spa.html for section boundary / tag stack breaks */
const fs = require("fs");
const path = require("path");
const spa = fs.readFileSync(path.join(__dirname, "..", "spa.html"), "utf8");

const tagRe = /<\/?([a-zA-Z0-9-]+)(\s[^>]*)?>/g;
const voidTags = {
  area: 1, base: 1, br: 1, col: 1, embed: 1, hr: 1, img: 1, input: 1,
  link: 1, meta: 1, param: 1, source: 1, track: 1, wbr: 1,
};
const stack = [];
const issues = [];
let m;
let inSection = null;

while ((m = tagRe.exec(spa))) {
  const full = m[0];
  const name = m[1].toLowerCase();
  if (full.startsWith("</")) {
    if (voidTags[name]) continue;
    const top = stack[stack.length - 1];
    if (!top || top !== name) {
      if (inSection && (name === "section" || name === "main" || name === "div")) {
        issues.push({
          at: m.index,
          expect: top,
          got: "/" + name,
          section: inSection,
          snippet: spa.slice(Math.max(0, m.index - 40), m.index + 40).replace(/\s+/g, " "),
        });
      }
    }
    /* pop until match */
    for (let i = stack.length - 1; i >= 0; i--) {
      if (stack[i] === name) {
        stack.length = i;
        break;
      }
    }
    if (name === "section") inSection = null;
  } else {
    if (full.endsWith("/>") || voidTags[name]) continue;
    if (name === "section") {
      const idM = full.match(/\bid="([^"]+)"/);
      inSection = idM ? idM[1] : "?";
    }
    stack.push(name);
  }
}

console.log(
  JSON.stringify(
    {
      stackDepth: stack.length,
      stackTail: stack.slice(-15),
      issueCount: issues.length,
      issues: issues.slice(0, 25),
    },
    null,
    2
  )
);
