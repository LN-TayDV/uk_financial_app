#!/usr/bin/env node
/**
 * Đồng bộ số liệu trong §36B của `domain/design.md` (TSX) sau khi thêm
 * Metric Detail Workspace: đếm lại số BR và số screen item từ chính file.
 *
 * Usage: node scripts/sync-tsx-domain-counts.cjs [--check]
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..', '..', '..', '..');
const TSX_DIR = path.join(ROOT, '.claude', 'screens', 'TSX');
const CHECK_ONLY = process.argv.includes('--check');

const dirs = [];
for (const mod of fs.readdirSync(TSX_DIR, { withFileTypes: true })) {
  if (!mod.isDirectory() || mod.name.startsWith('_') || mod.name === 'prototype') continue;
  const modDir = path.join(TSX_DIR, mod.name);
  for (const num of fs.readdirSync(modDir, { withFileTypes: true })) {
    if (!num.isDirectory()) continue;
    if (/^[a-z]$/.test(num.name)) {
      dirs.push(path.join(modDir, num.name)); // TSX/001/a
    } else {
      // TSX/001 → TSX/001/a, TSX/001/b …
      const numDir = path.join(modDir, num.name);
      for (const letter of fs.readdirSync(numDir, { withFileTypes: true })) {
        if (letter.isDirectory() && /^[a-z]$/.test(letter.name)) {
          dirs.push(path.join(numDir, letter.name));
        }
      }
    }
  }
}

let changed = 0;
for (const dir of dirs) {
  const file = path.join(dir, 'domain', 'design.md');
  if (!fs.existsSync(file)) continue;
  let text = fs.readFileSync(file, 'utf8');
  const original = text;

  // số BR trong bảng §6
  const sec6 = text.indexOf('## 6. Business Rules');
  const sec7 = text.indexOf('## 7. Domain State');
  const brBlock = sec6 === -1 ? '' : text.slice(sec6, sec7 === -1 ? undefined : sec7);
  const brCount = (brBlock.match(/^\| BR-TSX-\d+/gm) || []).length;

  // số screen item từ dòng Total
  const totalMatch = text.match(/\*\*Total: (\d+) screen items\./);
  const itemCount = totalMatch ? Number(totalMatch[1]) : 0;

  text = text.replace(
    /^(\| 6 \| §6 Business Rules with severity \(min 3 rules\) \| PASS \| )\d+( rules với severity.*)$/m,
    `$1${brCount}$2`);
  text = text.replace(
    /^(\| 11 \| §6\.1 Screen Item Traceability present with min items \| PASS \| )\d+( items trong §6\.1.*)$/m,
    `$1${itemCount}$2`);

  if (text !== original) {
    changed++;
    const rel = path.relative(ROOT, file);
    if (!CHECK_ONLY) fs.writeFileSync(file, text, 'utf8');
    console.log(`SYNC  ${rel} — BR ${brCount} · items ${itemCount}${CHECK_ONLY ? ' (chưa ghi)' : ''}`);
  }
}
console.log(CHECK_ONLY ? `\n--check: KHÔNG ghi file (${changed} file cần đồng bộ)` : `\nĐã đồng bộ ${changed} file.`);
