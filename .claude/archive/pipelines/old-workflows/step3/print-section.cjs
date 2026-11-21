// Utility: print a section from a SPEC.md
const fs = require('fs');
const base = 'C:/Users/PC/Documents/AI_project/uk_financial_app/.claude/screens/';
const [file, numStr, maxLen] = process.argv.slice(2);
const num = parseInt(numStr, 10);
const t = fs.readFileSync(base + file, 'utf8');
const lines = t.split('\n');
let start = -1, end = lines.length;
for (let i = 0; i < lines.length; i++) {
  if (new RegExp('^##\\s*(?:§\\s*)?' + num + '\\b').test(lines[i])) { start = i; }
  else if (start >= 0 && /^##\s/.test(lines[i])) { end = i; break; }
}
if (start < 0) { console.log('SECTION ' + num + ' NOT FOUND in ' + file); process.exit(0); }
console.log(lines.slice(start, end).join('\n').substring(0, parseInt(maxLen || '4000', 10)));
