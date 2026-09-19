/** Quick C1–C6 heuristic audit for OPEN paths */
const fs = require('fs');
const path = require('path');
const root = 'uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view';
const j = require('./_pattern_gate_batch_auto.json');
const open = j.results.filter((r) => r.audit !== 'PASS');

function readCss(base) {
  let css = '';
  try {
    css += fs.readFileSync(path.join(base, 'index.css'), 'utf8');
  } catch (_) {}
  try {
    for (const f of fs.readdirSync(base)) {
      if (f.endsWith('.css')) css += '\n' + fs.readFileSync(path.join(base, f), 'utf8');
    }
  } catch (_) {}
  return css;
}

function orphanExplain(vue) {
  const re = /text\s*=\s*["'][^"']*Giải thích[^"']*["']/g;
  const defects = [];
  let m;
  while ((m = re.exec(vue))) {
    const chunk = vue.slice(0, m.index);
    const lastAct = chunk.lastIndexOf('#actions');
    const lastClose = chunk.lastIndexOf('</template>');
    if (lastAct < 0 || lastClose > lastAct) defects.push('orphan-Giai-thich');
  }
  return defects;
}

function screenCodes(vue) {
  const codes = new Set();
  const re =
    /\b(RANGE\s*\d*[A-Z]?|CERT|DATA-\d+|APAR-\d+|CF-\d+|MAIN-[A-Z0-9-]+|VB-\d+|SET-[A-Z0-9-]+|fn-[a-z0-9-]+)\b/g;
  let m;
  while ((m = re.exec(vue))) {
    // skip pure comments lines roughly
    const lineStart = vue.lastIndexOf('\n', m.index) + 1;
    const line = vue.slice(lineStart, vue.indexOf('\n', m.index));
    if (/^\s*\/\*|\*|\/\//.test(line.trim()) || line.includes('<!--')) continue;
    // skip script string keys that aren't UI
    if (line.includes('bean') || line.includes('programId')) continue;
    codes.add(m[0]);
  }
  return [...codes].slice(0, 8);
}

function audit(p) {
  const base = path.join(root, ...p.split('/'));
  const vue = fs.readFileSync(path.join(base, 'index.vue'), 'utf8');
  const css = readCss(base);
  const d = [];
  d.push(...orphanExplain(vue));
  if (/height\s*=\s*["']100%["']/.test(vue)) d.push('chart-height-100');
  if (/app-pair-layout/.test(vue) && /nts-chart|ui-chart|<chart/.test(vue)) d.push('pair-chart');
  const mwVue = /:max-width\s*=\s*["']?(1[2-9]\d{2}|[2-9]\d{3})/.test(vue);
  const mwCss = /max-width:\s*(1[2-9]\d{2}|[2-9]\d{3})px/.test(css);
  if ((mwVue || mwCss) && !p.startsWith('demo/001') && !['form/101/a', 'sys/104/a'].includes(p)) {
    d.push('letterbox-max-width');
  }
  const codes = screenCodes(vue);
  if (codes.length) d.push('screen-codes:' + codes.join(','));
  if (!/#actions/.test(vue) && !p.startsWith('demo/001')) d.push('no-#actions');
  // body primary buttons outside #actions (Xuất / Lưu / Tính) — soft signal
  if (
    /<(?:ui-|nts-)?button[^>]*(?:Xuất|Lưu|Tính toán|Tính|Chạy|Export)[^>]*>/.test(vue) ||
    /text\s*=\s*["'](?:Xuất|Lưu|Tính toán|Tính|Chạy|Export)/.test(vue)
  ) {
    const re = /text\s*=\s*["'](?:Xuất[^"']*|Lưu[^"']*|Tính[^"']*|Chạy[^"']*|Export[^"']*)["']/g;
    let m;
    while ((m = re.exec(vue))) {
      const chunk = vue.slice(0, m.index);
      const lastAct = chunk.lastIndexOf('#actions');
      const lastClose = chunk.lastIndexOf('</template>');
      if (lastAct < 0 || lastClose > lastAct) d.push('action-outside-#actions:' + m[0].slice(0, 40));
    }
  }
  if (/gap:\s*var\(--uk-app-gap\)/.test(css)) d.push('form-gap-var');
  const hasCriteria = /uk-app-criteria-strip/.test(vue);
  const hasFormRow = /uk-app-form-row/.test(vue);
  const pattern = (j.results.find((r) => r.path === p) || {}).pattern || '';
  return {
    path: p,
    pattern,
    hasCriteria,
    hasFormRow,
    hasActions: /#actions/.test(vue),
    defects: [...new Set(d)],
  };
}

const rows = open.map((r) => audit(r.path));
for (const r of rows) {
  console.log(
    r.path.padEnd(14),
    (r.defects.length ? 'FAIL' : 'OK?').padEnd(5),
    'crit=' + (r.hasCriteria ? 'Y' : 'N'),
    'form=' + (r.hasFormRow ? 'Y' : 'N'),
    'act=' + (r.hasActions ? 'Y' : 'N'),
    r.defects.join(' | ') || '(none)'
  );
}
console.log('\nOPEN', rows.length, 'heuristic-clean', rows.filter((r) => !r.defects.length).length);
