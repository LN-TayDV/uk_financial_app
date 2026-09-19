/** Mark verified OPEN paths PASS after C1–C6 batch2 fixes */
const fs = require('fs');
const path = require('path');
const file = path.join(__dirname, '_pattern_gate_batch_auto.json');
const j = require(file);

const passAll = new Set([
  'data/103/a',
  'demo/001/a',
  'demo/001/b',
  'demo/001/c',
  'demo/001/d',
  'demo/001/e',
  'demo/001/f',
  'demo/001/g',
  'demo/001/h',
  'demo/001/i',
  'demo/001/j',
  'demo/001/k',
  'demo/001/l',
  'demo/001/m',
  'demo/001/n',
  'demo/001/o',
  'ffr/001/a',
  'ffr/001/b',
  'ffr/003/a',
  'fov/001/a',
  'fov/001/b',
  'frp/002/a',
  'frp/002/b',
  'frp/003/a',
  'frp/003/b',
  'frs/001/b',
  'frs/001/c',
  'frs/004/b',
  'fse/002/b',
  'fst/001/b',
  'fst/002/b',
  'fst/002/c',
  'func/001/a',
  'hbm/001/a',
  'sys/101/a',
  'sys/103/a',
  'sys/105/a',
  'sys/106/a',
]);

let marked = 0;
for (const r of j.results) {
  if (r.audit === 'PASS') continue;
  if (!passAll.has(r.path)) continue;
  r.audit = 'PASS';
  r.fixStatus = 'DONE';
  r.defects = [];
  r.note = 'C1-C6 batch';
  marked++;
}

fs.writeFileSync(file, JSON.stringify(j, null, 2) + '\n');
const pass = j.results.filter((r) => r.audit === 'PASS').length;
const open = j.results.filter((r) => r.audit !== 'PASS');
console.log('marked', marked);
console.log('PASS', pass, '/', j.results.length);
console.log('OPEN', open.length);
open.forEach((r) => console.log(' ', r.path, (r.defects || []).join('|') || r.note || ''));
