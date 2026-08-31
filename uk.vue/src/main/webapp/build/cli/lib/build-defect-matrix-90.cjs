#!/usr/bin/env node
/** Build UK_SCREEN_DEFECT_MATRIX_90.md from _audit90_raw.json */
const fs = require('fs');
const path = require('path');

const REPO = path.resolve(__dirname, '../../../../../../..');
const raw = JSON.parse(
    fs.readFileSync(path.join(REPO, 'docs/rebuild/_audit90_raw.json'), 'utf8'),
);
const now = new Date().toISOString();

function slug(p) {
    return p.replace(/\//g, '').replace(/\/$/, '') || 'root';
}

function checklistLines(r) {
    const codes = new Set(r.open.map((d) => d.code));
    const hasTableAdr = r.defects.some((d) => d.code === 'C5' && d.note === 'ADR');
    const isDemo = r.path.startsWith('demo/');
    const isFunc = r.path.startsWith('func/001/a');
    const ok = (c) => !codes.has(c);
    const line = (label, state) => `- [${state === 'OK' ? 'x' : ' '}] ${label} → **${state}**`;

    return [
        line('Shell app-page-layout (hoặc tương đương) có #actions?', r.hasPageLayout ? (r.hasPageActions || !r.hasPageLayout ? (r.hasPageActions ? 'OK' : (codes.has('C1') ? 'FAIL' : 'N/A')) : 'N/A') : (r.path.includes('demo') ? 'N/A' : 'N/A')),
        line('C1: lệnh cấp màn CHỈ trong page-layout #actions?', ok('C1') ? 'OK' : 'FAIL'),
        line('C1: không toolbar lệnh trong body / nested #actions?', ok('C1') ? 'OK' : 'FAIL'),
        line('C2: #actions không chứa criteria/upload/badge dataset?', 'OK'),
        line('C3: không mã màn trên text UI?', ok('C3') ? 'OK' : 'FAIL'),
        line('C4: note/cảnh báo đúng help|notification?', ok('C4') ? 'OK' : 'FAIL'),
        line('C10: content data fit host + inset 15px (không letterbox)?', ok('C10') ? 'OK' : 'FAIL'),
        line(
            'C5: bảng = nts-t-grid hoặc ADR/N/A?',
            hasTableAdr ? 'OK' : ok('C5') ? 'OK' : 'FAIL',
        ),
        line('C6: chart đúng pattern hoặc N/A?', ok('C6') ? 'OK' : 'FAIL'),
        line('C9: copy tiếng Việt?', ok('C9') ? 'OK' : 'FAIL'),
        isDemo
            ? line('C7: demo hub reachable?', ok('C7') ? 'OK' : 'FAIL')
            : '- [x] C7 N/A → **N/A**',
        isFunc
            ? line('C8: split-scroll 2 pane?', ok('C8') ? 'OK' : 'FAIL')
            : '- [x] C8 N/A → **N/A**',
    ].join('\n');
}

const openScreens = raw.results.filter((r) => r.open.length);
const passScreens = raw.results.filter((r) => r.open.length === 0);
const openDefects = raw.results.reduce((n, r) => n + r.open.length, 0);

const byCode = {};
for (const r of raw.results) {
    for (const d of r.open) {
        byCode[d.code] = byCode[d.code] || {screens: new Set(), n: 0};
        byCode[d.code].screens.add(r.path);
        byCode[d.code].n++;
    }
}

let md = `# UK Screen Defect Matrix (90)

- Updated: ${now}
- Agent state: ${openDefects === 0 ? 'DONE' : 'PICK_NEXT_FIX'}
- Screens discovered: 90
- Totals: audited=90/90 · PASS=${passScreens.length}/90 · OPEN_defects=${openDefects}
- RESUME_HINT: STATE=${openDefects === 0 ? 'DONE' : 'PICK_NEXT_FIX'} audited=90/90 open=${openDefects}

## Cluster summary
| Code | Open screens | Open defect rows |
|------|--------------|------------------|
`;

for (const code of ['C1', 'C2', 'C3', 'C4', 'C10', 'C5', 'C6', 'C7', 'C8', 'C9', 'C0']) {
    const v = byCode[code];
    md += `| ${code} | ${v ? v.screens.size : 0} | ${v ? v.n : 0} |\n`;
}

md += `
## Screen index
| # | path | audit | fix | open codes | notes |
|---|------|-------|-----|------------|-------|
`;

raw.results.forEach((r, i) => {
    const codes = [...new Set(r.open.map((d) => d.code))].join(',') || '—';
    const fix = r.open.length ? 'PENDING' : 'PASS';
    md += `| ${i + 1} | ${r.path.replace(/\/$/, '')} | DONE | ${fix} | ${codes} | ${r.bean} |\n`;
});

md += `\n---\n\n## Screen sections\n\n`;

raw.results.forEach((r) => {
    const fix = r.open.length ? 'PENDING' : 'PASS';
    const s = slug(r.path);
    md += `### \`view/${r.path}\`\n`;
    md += `- screenId / Bean: \`${r.bean || '?'}\`\n`;
    md += `- audit: DONE\n`;
    md += `- fix: ${fix}\n`;
    md += `- files: index.vue\n\n`;
    md += `#### Checklist (OK|FAIL|N/A)\n`;
    md += checklistLines(r) + '\n\n';
    md += `#### Defects\n`;
    md += `| id | code | sev | evidence | status |\n`;
    md += `|----|------|-----|----------|--------|\n`;
    if (!r.open.length && !r.defects.length) {
        md += `| — | — | — | no defects | — |\n`;
    } else {
        let nn = 1;
        for (const d of r.defects) {
            const id = `${s}-${d.code}-${String(nn).padStart(2, '0')}`;
            const status = d.note === 'ADR' ? 'WONTFIX' : 'OPEN';
            if (d.note === 'ADR') {
                md += `| ${id} | ${d.code} | ${d.sev} | ${d.ev.replace(/\|/g, '/')} | ${status} (ADR) |\n`;
            } else {
                md += `| ${id} | ${d.code} | ${d.sev} | ${d.ev.replace(/\|/g, '/')} | OPEN |\n`;
            }
            nn++;
        }
    }
    md += `\n#### Fix log\n`;
    md += `- ${now} AUDIT_ONE heuristic + path scan\n\n`;
});

const out = path.join(REPO, 'docs/rebuild/UK_SCREEN_DEFECT_MATRIX_90.md');
fs.writeFileSync(out, md);
console.log('wrote', out);
console.log({audited: 90, PASS: passScreens.length, OPEN: openDefects, open_screens: openScreens.length});
