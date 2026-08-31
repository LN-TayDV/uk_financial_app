#!/usr/bin/env node
/** Sync matrix MD from JSON audit fields only (no force-PASS). */
const fs = require('fs');
const path = require('path');
const JSON_P = path.join(__dirname, '_pattern_gate_batch_auto.json');
const MATRIX = path.join(__dirname, 'UK_SCREEN_PATTERN_GATE_90.md');
const j = JSON.parse(fs.readFileSync(JSON_P, 'utf8'));
const passN = j.results.filter((r) => r.audit === 'PASS').length;
const openN = 90 - passN;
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
            `| ${i + 1} | ${r.path} | APPROVED | ${r.pattern} | ${r.fixStatus || '—'} | ${r.audit || 'OPEN'} | ${(r.reason || r.note || '').slice(0, 70)} |`,
    )
    .join('\n');
const reclassMd = (j.reclassLog || []).map((l) => `- ${l}`).join('\n') || '_Không có._';
const old = fs.readFileSync(MATRIX, 'utf8');
const detailStart = old.indexOf('\n### `view/');
const body = detailStart >= 0 ? old.slice(detailStart) : '\n';
const done = passN === 90;
j.state = done ? 'FLEET_DONE' : 'FIX_ALL_NOW';
j.updated = new Date().toISOString();
j.totals = {approved: 90, pass: passN, open: openN, reclass: (j.reclassLog || []).length, escalate: 0};
fs.writeFileSync(JSON_P, JSON.stringify(j, null, 2));

const md = `# UK Screen Pattern Gate (90) — ${done ? 'FLEET_DONE' : 'FIX_ALL_NOW'}

- Updated: ${j.updated}
- Agent state: ${j.state}
- Screens discovered: 90
- Totals: researched=90/90 · approved=90 · pass=${passN}/90 · open_fix=${openN} · reclass=${(j.reclassLog || []).length} · escalate=0
- FIX_POLICY: FIX_ALL_NOW + VERIFY_LOOP${done ? ' — complete' : ''}
- RESUME_HINT: ${done ? 'FLEET_DONE pass=90/90' : 'FIX_ALL_NOW continue open'}
- Presets: gov/001=D+H · data/003=A+tabs · apar/001=A+Modal · apar/003=A+Modal
- Shared: app-pair-layout→0 · chart height 100%→0 · L3 sweep · strip letterbox max-width legacy

## Pattern distribution
| Pattern | N |
|---------|---|
${distRows}

## RECLASS log
${reclassMd}

## Escalate / known stubs
- cfo/003 Monte Carlo = hard-code BA (không RNG thật)
- cfo/003 saveProject = in-memory mock

## Screen index
| # | path | gate | approved_pattern | fix | audit | reason |
|---|------|------|------------------|-----|-------|--------|
${indexRows}
${body}`;
fs.writeFileSync(MATRIX, md);
console.log(JSON.stringify({state: j.state, pass: passN, open: openN}));
