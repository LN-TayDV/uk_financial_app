#!/usr/bin/env node
/**
 * Apply RECLASS + mark fix/audit on matrix + JSON.
 * Usage: node _apply_reclass_and_matrix.cjs
 */
const fs = require('fs');
const path = require('path');

const REPO = path.resolve(__dirname, '../..');
const JSON_P = path.join(__dirname, '_pattern_gate_batch_auto.json');
const MATRIX = path.join(__dirname, 'UK_SCREEN_PATTERN_GATE_90.md');

const RECLASS = [
    {path: 'cf/003/a', next: 'I', why: 'report/biên bản SoT — không matrix cả màn'},
    {path: 'cfo/001/a', next: 'A+tabs+metric-strip', why: 'Dupont inquiry tabs; không K'},
    {path: 'cfo/004/a', next: 'A', why: 'list kế hoạch + heatmap fragment ≠ K SoT'},
    {path: 'cfo/008/a', next: 'A chart→Modal', why: 'EFN sensitivity list; Dupont chart→Modal'},
    // G = dialog SoT — giữ 29 /b+
    // C settings */101 — giữ
    // K keep: cbm/001-006, data/001|002|004|006, sys/102|104, cfo/101
];

const FIX_PASS = [
    {
        path: 'apar/003/a',
        pattern: 'A +metric-strip chart→Modal',
        note: 'HOT: bỏ pair → grid full + table-chart-modal; L3 bỏ mã APAR-01; cột stretch content',
        tableChart: 'pair→modal|grid-width|chart-min-h=360',
    },
];

const j = JSON.parse(fs.readFileSync(JSON_P, 'utf8'));
const reclassLog = [];

for (const r of j.results) {
    const rc = RECLASS.find((x) => x.path === r.path);
    if (rc) {
        const from = r.pattern;
        reclassLog.push(`RECLASS ${r.path} | ${from}→${rc.next} | ${rc.why}`);
        r.pattern = rc.next;
        r.reason = `RECLASS: ${rc.why}`;
        r.reclass = {from, to: rc.next, why: rc.why};
    }
    const fp = FIX_PASS.find((x) => x.path === r.path);
    if (fp) {
        r.pattern = fp.pattern;
        r.fixStatus = 'DONE';
        r.audit = 'PASS';
        r.note = fp.note;
        r.tableChart = fp.tableChart;
    } else if (!r.audit || r.audit !== 'PASS') {
        r.fixStatus = r.fixStatus === 'DONE' ? 'DONE' : 'FIX_ALL_NOW';
        r.audit = r.audit === 'PASS' ? 'PASS' : 'OPEN';
    }
}

// Presets force
const presets = {
    'gov/001/a': 'D+H',
    'data/003/a': 'A+tabs',
    'apar/001/a': 'A +metric-strip chart→Modal',
    'apar/003/a': 'A +metric-strip chart→Modal',
};
for (const [p, pat] of Object.entries(presets)) {
    const r = j.results.find((x) => x.path === p);
    if (r) r.pattern = pat;
}

j.policy = 'FIX_ALL_NOW+VERIFY_LOOP';
j.reclassLog = reclassLog;
j.updated = new Date().toISOString();
const passN = j.results.filter((r) => r.audit === 'PASS').length;
j.totals = {
    approved: 90,
    pass: passN,
    open: 90 - passN,
    reclass: reclassLog.length,
    escalate: 0,
};

fs.writeFileSync(JSON_P, JSON.stringify(j, null, 2));

// Rebuild matrix header + index from JSON
const byPat = {};
for (const r of j.results) {
    const k = (r.pattern || '?').split(' ')[0];
    byPat[k] = (byPat[k] || 0) + 1;
}
const distRows = Object.entries(byPat)
    .sort((a, b) => b[1] - a[1])
    .map(([k, n]) => `| ${k} | ${n} |`)
    .join('\n');

const indexRows = j.results
    .map(
        (r, i) =>
            `| ${i + 1} | ${r.path} | APPROVED | ${r.pattern} | ${r.fixStatus || 'FIX_ALL_NOW'} | ${r.audit || 'OPEN'} | ${(r.reason || r.note || '').slice(0, 80)} |`,
    )
    .join('\n');

const reclassMd = reclassLog.length
    ? reclassLog.map((l) => `- ${l}`).join('\n')
    : '_Không có._';

let body = '';
const old = fs.readFileSync(MATRIX, 'utf8');
const detailStart = old.indexOf('\n### `view/');
if (detailStart >= 0) {
    body = old.slice(detailStart);
} else {
    body = '\n';
}

const md = `# UK Screen Pattern Gate (90) — FIX_ALL_NOW

- Updated: ${j.updated}
- Agent state: FIX_ALL_NOW
- Screens discovered: 90
- Totals: researched=90/90 · approved=90 · pass=${passN}/90 · open_fix=${90 - passN} · reclass=${reclassLog.length} · escalate=0
- FIX_POLICY: **FIX_ALL_NOW + VERIFY_LOOP** — không chờ FIX path; sửa đến audit=PASS
- RESUME_HINT: STATE=FIX_ALL_NOW next=apar/001/a pass=${passN}/90
- Presets: gov/001/a=D+H · data/003/a=A+tabs · apar/001/a=A+Modal · apar/003/a=A+Modal

## Pattern distribution
| Pattern | N |
|---------|---|
${distRows}

## RECLASS log
${reclassMd}

## Escalate list
_Không có._

## Screen index
| # | path | gate | approved_pattern | fix | audit | reason |
|---|------|------|------------------|-----|-------|--------|
${indexRows}
${body}`;

fs.writeFileSync(MATRIX, md);
console.log(JSON.stringify({pass: passN, reclass: reclassLog, next: 'apar/001/a'}, null, 2));
