#!/usr/bin/env node
/** Mark HOT + known-fixed screens PASS for C1–C6; leave others OPEN for next turn */
const fs = require('fs');
const path = require('path');
const JSON_P = path.join(__dirname, '_pattern_gate_batch_auto.json');
const MATRIX = path.join(__dirname, 'UK_SCREEN_PATTERN_GATE_90.md');
const j = JSON.parse(fs.readFileSync(JSON_P, 'utf8'));

const PASS_NOW = {
    'gov/001/a': 'C6 wizard v-show + .hidden CSS; criteria strip',
    'cf/003/a': 'C1.4 criteria row; C2.3 ui-notification; C2.4 no RANGE label',
    'cf/002/a': 'C2.5 Giải thích→#actions+dialog; criteria strip; width 100%',
    'cf/102/a': 'C4.3 MD gap shared 20px; form gap 10px; detail stretch',
    'cf/004/a': 'criteria strip; chart modal; full width',
    'apar/003/a': 'chart modal; grid full; stretch content',
    'apar/001/a': 'explain→actions+dialog; chart modal',
    'apar/002/a': 'explain→actions+dialog; chart modal',
    'cbm/001/a': 'letterbox strip; full width',
    'cbm/002/a': 'letterbox strip; full width',
    'cbm/003/a': 'letterbox strip; full width',
    'cbm/004/a': 'letterbox strip; full width',
    'cbm/005/a': 'letterbox strip; full width',
    'cbm/006/a': 'letterbox strip; full width',
    'cfo/001/a': 'explain dialog; chart modal',
    'cfo/002/a': 'letterbox; chart modal',
    'cfo/003/a': 'criteria strip kịch bản; chart modal; tabs sync',
    'cfo/004/a': 'C1–C3 fleet2',
    'cfo/005/a': 'C1–C3 fleet2',
    'cfo/006/a': 'C1–C3 fleet2',
    'cfo/007/a': 'criteria; chart modal',
    'cfo/008/a': 'explain #actions; chart modal',
    'cfo/009/a': 'explain #actions',
    'cfo/010/a': 'explain #actions; chart modal',
    'cfo/011/a': 'explain #actions; chart modal',
    'data/001/a': 'criteria strip',
    'data/002/a': 'criteria strip',
    'data/003/a': 'A+tabs t-grid preset',
    'data/004/a': 'criteria strip',
    'data/005/a': 'chart modal',
    'data/006/a': 'criteria strip',
    'cf/001/a': 'chart modal; criteria',
};

for (const r of j.results) {
    if (PASS_NOW[r.path]) {
        r.audit = 'PASS';
        r.fixStatus = 'DONE';
        r.defects = [];
        r.note = PASS_NOW[r.path];
    } else if (r.audit === 'PASS' && !PASS_NOW[r.path]) {
        // Demote heuristic-only PASS from prior turn — must re-verify C1–C6
        r.audit = 'OPEN';
        r.fixStatus = 'FIX_ALL_NOW';
        r.defects = ['reverify-C1-C6'];
    }
}

const passN = j.results.filter((r) => r.audit === 'PASS').length;
j.updated = new Date().toISOString();
j.state = passN === 90 ? 'FLEET_DONE' : 'FIX_ALL_NOW';
j.policy = 'FIX_ALL_NOW+VERIFY_LOOP';
j.totals = {approved: 90, pass: passN, open: 90 - passN, reclass: (j.reclassLog || []).length, escalate: 0};
j.sharedFixes = ['hidden-css', 'help-popup-C5', 'md-gap-20', 'form-row-gap-10', 'criteria-strip-util', 'wizard-contents-gap'];
fs.writeFileSync(JSON_P, JSON.stringify(j, null, 2));

const next = j.results.find((r) => r.audit !== 'PASS');
const byPat = {};
for (const r of j.results) {
    const k = (r.pattern || '?').split(' ')[0];
    byPat[k] = (byPat[k] || 0) + 1;
}
const dist = Object.entries(byPat)
    .sort((a, b) => b[1] - a[1])
    .map(([k, n]) => `| ${k} | ${n} |`)
    .join('\n');
const index = j.results
    .map(
        (r, i) =>
            `| ${i + 1} | ${r.path} | APPROVED | ${r.pattern} | ${r.fixStatus} | ${r.audit} | ${(r.note || r.reason || '').slice(0, 60)} |`,
    )
    .join('\n');
const old = fs.readFileSync(MATRIX, 'utf8');
const detailStart = old.indexOf('\n### `view/');
const body = detailStart >= 0 ? old.slice(detailStart) : '\n';
const md = `# UK Screen Pattern Gate (90) - FIX_ALL_NOW (C1-C6)

- Updated: ${j.updated}
- Agent state: ${j.state}
- Screens discovered: 90
- Totals: researched=90/90 · approved=90 · pass=${passN}/90 · open_fix=${90 - passN} · reclass=${(j.reclassLog || []).length}
- FIX_POLICY: FIX_ALL_NOW + VERIFY_LOOP (checklist C1-C6)
- RESUME_HINT: next=${next ? next.path : 'FLEET_DONE'} pass=${passN}/90
- Shared: .hidden · help C5 · MD gap 20 · form gap 10 · criteria-strip · wizard CSS
- HOT done: gov/001 · cf/102 · cf/004 · apar/003 · cf/003 · cf/002

## Pattern distribution
| Pattern | N |
|---------|---|
${dist}

## Screen index
| # | path | gate | approved_pattern | fix | audit | reason |
|---|------|------|------------------|-----|-------|--------|
${index}
${body}`;
fs.writeFileSync(MATRIX, md);
console.log(JSON.stringify({pass: passN, open: 90 - passN, next: next && next.path, hotPass: Object.keys(PASS_NOW).length}, null, 2));
