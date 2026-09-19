#!/usr/bin/env node
/**
 * Tick matrix cells PASS/FAIL/N/A for given screens after verify.
 * Usage: node _tick_matrix_cells.cjs --path=gov/001/a --pass=TC-D1,TC-M2 --fail=TC-T1:reason
 */
const fs = require('fs');
const path = require('path');
const MATRIX = path.join(__dirname, 'UK_UI_TESTCASE_MATRIX_90.json');
const MD = path.join(__dirname, 'UK_UI_TESTCASE_MATRIX_90.md');

function parseArgs(argv) {
    const out = {path: null, pass: [], fail: [], na: [], allPassApplicable: false};
    for (const a of argv.slice(2)) {
        if (a.startsWith('--path=')) out.path = a.slice(7);
        else if (a.startsWith('--pass=')) out.pass = a.slice(7).split(',').filter(Boolean);
        else if (a.startsWith('--fail=')) {
            for (const part of a.slice(7).split(';').filter(Boolean)) {
                const [id, ...rest] = part.split(':');
                out.fail.push({id, reason: rest.join(':') || 'FAIL'});
            }
        } else if (a.startsWith('--na=')) {
            for (const part of a.slice(5).split(';').filter(Boolean)) {
                const [id, ...rest] = part.split(':');
                out.na.push({id, reason: rest.join(':') || 'N/A'});
            }
        } else if (a === '--all-pass-applicable') out.allPassApplicable = true;
    }
    return out;
}

function recomputeDod(screen) {
    const applicable = Object.values(screen.cells).filter((c) => c.status !== 'N/A');
    screen.dod = applicable.every((c) => c.status === 'PASS') ? 'YES' : 'NO';
}

function writeMd(j) {
    const yes = j.screens.filter((s) => s.dod === 'YES').length;
    const fail = j.screens.reduce(
        (n, s) => n + Object.values(s.cells).filter((c) => c.status === 'FAIL').length,
        0,
    );
    const open = j.screens.reduce(
        (n, s) => n + Object.values(s.cells).filter((c) => c.status === 'OPEN').length,
        0,
    );
    const rows = j.screens
        .map(
            (s, i) =>
                `| ${i + 1} | ${s.path} | ${s.dod} | ${Object.values(s.cells).filter((c) => c.status === 'FAIL').length} | ${Object.values(s.cells).filter((c) => c.status === 'OPEN').length} |`,
        )
        .join('\n');
    const md = `# UK UI Testcase Matrix 90

- Updated: ${j.updated}
- TC columns: ${j.tcCount}
- Screens: ${j.screenCount}
- dod_yes=${yes}/90 · fail_cells=${fail} · open_cells=${open}
- SoT: UK_UI_DESIGN_RULES.md · UK_UI_RULE_TESTCASES.md

| # | path | dod | fail | open |
|---|------|-----|------|------|
${rows}
`;
    fs.writeFileSync(MD, md);
    return {yes, fail, open};
}

const args = parseArgs(process.argv);
if (!args.path) {
    console.error('Need --path=');
    process.exit(1);
}
const j = JSON.parse(fs.readFileSync(MATRIX, 'utf8'));
const screen = j.screens.find((s) => s.path === args.path.replace(/\\/g, '/'));
if (!screen) {
    console.error('Unknown path', args.path);
    process.exit(1);
}
for (const id of args.pass) {
    if (!screen.cells[id]) continue;
    screen.cells[id] = {status: 'PASS'};
}
for (const f of args.fail) {
    if (!screen.cells[f.id]) continue;
    screen.cells[f.id] = {status: 'FAIL', reason: f.reason};
}
for (const n of args.na) {
    if (!screen.cells[n.id]) continue;
    screen.cells[n.id] = {status: 'N/A', reason: n.reason};
}
if (args.allPassApplicable) {
    for (const [id, cell] of Object.entries(screen.cells)) {
        if (cell.status !== 'N/A') screen.cells[id] = {status: 'PASS'};
    }
}
recomputeDod(screen);
j.updated = new Date().toISOString();
j.dodYes = j.screens.filter((s) => s.dod === 'YES').length;
fs.writeFileSync(MATRIX, JSON.stringify(j, null, 2));
const tot = writeMd(j);
console.log(JSON.stringify({path: args.path, dod: screen.dod, ...tot}, null, 2));
