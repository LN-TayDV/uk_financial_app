#!/usr/bin/env node
/** PHASE A — RECLASS G/K/C signals (write proposals to stdout JSON) */
const fs = require('fs');
const path = require('path');
const REPO = path.resolve(__dirname, '../..');
const VIEW = path.join(REPO, 'uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view');
const j = require('./_pattern_gate_batch_auto.json');

const PRESET = new Set(['gov/001/a', 'data/003/a', 'apar/001/a', 'apar/003/a']);

function read(p) {
    try {
        return fs.readFileSync(path.join(VIEW, p, 'index.vue'), 'utf8');
    } catch {
        return '';
    }
}

const reclass = [];
for (const r of j.results) {
    if (PRESET.has(r.path)) continue;
    const base = (r.pattern || '').split(/[ +]/)[0];
    if (!['G', 'K', 'C'].includes(base)) continue;
    const s = read(r.path);
    const isDialogLetter = /\/[b-z]$/.test(r.path) || /ScreenDialog|registerOnly|app-shell-dialog/.test(s) && /\/[b-z]$/.test(r.path);
    const hasMD = /app-master-detail|MasterDetail/.test(s);
    const hasList = /createTGridOptions|nts-t-grid|nts-grid-list/.test(s);
    const hasForm = /nts-form-label|app-form-row/.test(s);
    const matrixSoT =
        /permission.?matrix|ma trận quyền|readiness.?matrix|kỳ\s*[×x]\s*|period.?×|matrix.?central/i.test(s) ||
        (s.includes('<table') && /th.*th.*th/.test(s) && /sys\/10[24]/.test(r.path));
    // Heuristic: true 2-axis matrix screens (permission / tax year×rate / data source matrix)
    const trueK =
        /sys\/102|sys\/104|data\/001|data\/002|data\/004|data\/006|cbm\/00[1-6]/.test(r.path) &&
        (matrixSoT || /matrix|ma trận|readiness|nguồn.*kỳ|kỳ.*nguồn/i.test(s));

    let next = null;
    let why = '';

    if (base === 'G') {
        // SoT G = dialog — keep /b+ dialogs; only reclass if main /a mislabeled G
        if (!/\/[b-z]$/.test(r.path) && hasList && !/ScreenDialog/.test(s)) {
            next = 'A';
            why = 'main inquiry mislabeled G';
        }
        // else keep G
    } else if (base === 'K') {
        if (!trueK) {
            if (hasMD && hasList) {
                next = 'B';
                why = 'list+detail not full-screen matrix';
            } else if (hasList) {
                next = 'A';
                why = 'list/inquiry; matrix fragment≠SoT';
            } else if (hasForm) {
                next = 'D';
                why = 'context/form workbench not matrix SoT';
            } else {
                next = 'A';
                why = 'K overreach — default A';
            }
        }
    } else if (base === 'C') {
        // C = settings MD — keep */101–109 settings; else B or A
        const settingsPath = /\/10[1-9]\//.test(r.path) || r.path.startsWith('form/101');
        if (!settingsPath) {
            next = hasMD ? 'B' : hasList ? 'A' : 'D';
            why = 'C only for settings MD paths';
        } else if (hasList && !hasMD && !hasForm) {
            next = 'A';
            why = 'settings path but list-only → A';
        }
        // else keep C
    }

    if (next && next !== base) {
        reclass.push({ path: r.path, old: r.pattern, next, why });
    }
}

console.log(JSON.stringify({ keepG: j.results.filter((r) => (r.pattern || '').startsWith('G')).length, proposals: reclass }, null, 2));
fs.writeFileSync(path.join(__dirname, '_reclass_proposals.json'), JSON.stringify(reclass, null, 2));
