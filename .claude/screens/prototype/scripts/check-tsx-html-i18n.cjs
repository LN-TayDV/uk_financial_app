#!/usr/bin/env node
/**
 * Kiểm tra key i18n dùng trong HTML mock TSX có tồn tại trong bundle (màn + bundle chung),
 * và kiểm tra cân bằng thẻ HTML.
 *
 * Usage: node scripts/check-tsx-html-i18n.cjs
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..', '..', '..', '..');
const TSX_DIR = path.join(ROOT, '.claude', 'screens', 'TSX');
const SHARED = path.join(TSX_DIR, '_shared', 'i18n', 'vi.json');
const SHARED_EN = path.join(TSX_DIR, '_shared', 'i18n', 'en.json');

function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out);
    else if (e.name.endsWith('.html')) out.push(p);
  }
  return out;
}

const sharedKeys = new Set(Object.keys(JSON.parse(fs.readFileSync(SHARED, 'utf8'))));
const sharedKeysEn = new Set(Object.keys(JSON.parse(fs.readFileSync(SHARED_EN, 'utf8'))));

let errors = 0;
for (const file of walk(TSX_DIR)) {
  const html = fs.readFileSync(file, 'utf8');
  const rel = path.relative(ROOT, file);

  // 1) key i18n trong mock
  const used = new Set([...html.matchAll(/data-i18n="([^"]+)"/g)].map((m) => m[1]));
  const screenVi = path.join(path.dirname(file), 'i18n', 'vi.json');
  const screenEn = path.join(path.dirname(file), 'i18n', 'en.json');
  const screenKeys = new Set(fs.existsSync(screenVi) ? Object.keys(JSON.parse(fs.readFileSync(screenVi, 'utf8'))) : []);
  const screenKeysEn = new Set(fs.existsSync(screenEn) ? Object.keys(JSON.parse(fs.readFileSync(screenEn, 'utf8'))) : []);

  const missing = [];
  for (const k of used) {
    const inScreen = screenKeys.has(k);
    const inShared = sharedKeys.has(k);
    if (!inScreen && !inShared) missing.push(`${k} (không có ở bundle màn lẫn bundle chung)`);
    else if (inScreen && !screenKeysEn.has(k)) missing.push(`${k} (thiếu ở en.json của màn)`);
    else if (inShared && !sharedKeysEn.has(k)) missing.push(`${k} (thiếu ở en.json chung)`);
  }
  if (missing.length) {
    errors++;
    console.log(`FAIL ${rel}`);
    missing.forEach((m) => console.log(`   - ${m}`));
  } else {
    console.log(`OK   ${rel} — ${used.size} key i18n dùng trong mock (đều có trong bundle)`);
  }

  // 2) cân bằng thẻ
  const tags = ['div', 'section', 'table', 'tbody', 'thead', 'tr', 'td', 'th', 'ul', 'li', 'span', 'button', 'p', 'h1', 'h2', 'h3', 'dl', 'dt', 'dd'];
  const unbalanced = [];
  for (const t of tags) {
    const open = (html.match(new RegExp(`<${t}(\\s|>)`, 'g')) || []).length;
    const close = (html.match(new RegExp(`</${t}>`, 'g')) || []).length;
    const selfClosed = (html.match(new RegExp(`<${t}[^>]*/>`, 'g')) || []).length;
    if (open - selfClosed !== close) unbalanced.push(`${t}: mở ${open - selfClosed} vs đóng ${close}`);
  }
  if (unbalanced.length) {
    errors++;
    console.log(`FAIL ${rel} — thẻ không cân: ${unbalanced.join('; ')}`);
  }
}

console.log(errors ? `\n${errors} lỗi.` : '\nTất cả HTML mock TSX: i18n hợp lệ + thẻ cân bằng.');
process.exit(errors ? 1 : 0);
