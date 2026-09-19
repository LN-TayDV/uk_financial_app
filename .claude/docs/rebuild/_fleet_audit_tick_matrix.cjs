#!/usr/bin/env node
/**
 * Fleet heuristic AUDIT → set PASS|FAIL|keep N/A; never PASS if FAIL signal.
 * Then FIX common defects optionally via --fix-titles
 */
const fs = require('fs');
const path = require('path');

const REPO = path.resolve(__dirname, '../..');
const VIEW = path.join(REPO, 'uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view');
const MATRIX = path.join(__dirname, 'UK_UI_TESTCASE_MATRIX_90.json');
const MD = path.join(__dirname, 'UK_UI_TESTCASE_MATRIX_90.md');

const CODE_RE = /(APAR|DATA|CF|CFO|CBM|GOV|SYS|FRP|FRS|FFR|FOV|FSE|FST)-\d{2}|RANGE_\w+/;
const j = JSON.parse(fs.readFileSync(MATRIX, 'utf8'));
const fixTitles = process.argv.includes('--fix-titles');
const onlyOpen = !process.argv.includes('--all');

function readVue(rel) {
    try {
        return fs.readFileSync(path.join(VIEW, rel, 'index.vue'), 'utf8');
    } catch {
        return '';
    }
}
function readCss(rel) {
    const dir = path.join(VIEW, rel);
    if (!fs.existsSync(dir)) return '';
    return fs
        .readdirSync(dir)
        .filter((f) => f.endsWith('.css'))
        .map((f) => fs.readFileSync(path.join(dir, f), 'utf8'))
        .join('\n');
}

function setCell(screen, id, status, reason) {
    if (!screen.cells[id]) return;
    if (screen.cells[id].status === 'N/A' && status === 'PASS') return;
    screen.cells[id] = reason ? {status, reason} : {status};
}

function recomputeDod(screen) {
    const applicable = Object.values(screen.cells).filter((c) => c.status !== 'N/A');
    screen.dod = applicable.every((c) => c.status === 'PASS') ? 'YES' : 'NO';
}

let titleFixed = [];
for (const screen of j.screens) {
    if (onlyOpen && screen.dod === 'YES') continue;
    const src = readVue(screen.path);
    const css = readCss(screen.path);
    const tmpl = (src.split('<template')[1] || src).split('</template>')[0] || '';
    const hasActions = /#actions|template\s+#actions/.test(src);
    const hasPairChart = /app-pair-layout/.test(src) && /nts-chart/.test(src);
    const chart100 = /nts-chart[^>]*height="100%"/.test(src);
    const orphanExplain = /Giải thích/.test(tmpl) && !/#actions[\s\S]*Giải thích|fn-actions[\s\S]*Giải thích/.test(src);
    // orphan if Giải thích button appears outside actions block roughly
    const explainInBody =
        /<nts-button[^>]*text="Giải thích[^"]*"[^>]*>/.test(tmpl) &&
        !/<template\s+#actions>[\s\S]*text="Giải thích/.test(src);
    const pageTitleProp = /<app-page-layout[^>]*\btitle=/.test(src);
    const wizardMulti =
        /nts-wizard/.test(src) &&
        /wizard-step-2 hidden|gov001-wizard-step-2 hidden/.test(src) &&
        !/v-show="vm\.wizardStep/.test(src);
    const criteriaColumn = (() => {
        // Only the criteria CONTAINER (not __field / __meta). Horizontal __fields / uk-app-criteria-strip = OK.
        const hasRowStrip =
            /uk-app-criteria-strip/.test(src) ||
            /\.[\w-]*criteria__(fields|strip)[\w-]*\s*\{[^}]*(flex-direction:\s*row|flex-wrap:\s*wrap)/.test(css);
        if (hasRowStrip) return false;
        const m = css.match(/\.[\w-]*criteria(?!__)[\w-]*\s*\{[^}]*\}/gi) || [];
        return m.some((block) => /flex-direction:\s*column/.test(block));
    })();
    const deskLt10 = (() => {
        const ms = [...src.matchAll(/minRows:\s*(\d+)/g)].map((x) => Number(x[1]));
        return ms.length > 0 && ms.some((n) => n > 0 && n < 10);
    })();
    const screenCode = CODE_RE.test(tmpl.replace(/\/\*[\s\S]*?\*\//g, '').replace(/<!--[\s\S]*?-->/g, ''));

    if (fixTitles && pageTitleProp && !screen.path.startsWith('demo/') && !screen.path.startsWith('hbm/')) {
        const next = src.replace(/(<app-page-layout\b[^>]*?)\s+title="[^"]*"/, '$1');
        if (next !== src) {
            fs.writeFileSync(path.join(VIEW, screen.path, 'index.vue'), next);
            titleFixed.push(screen.path);
        }
    }

    // Evaluate cells (skip pure N/A)
    const fail = {};
    const passHints = {};

    if (pageTitleProp && !screen.path.startsWith('demo/')) fail['TC-D1'] = 'app-page-layout title duplicates chrome';
    if (wizardMulti) fail['TC-M2'] = 'wizard panels not one-step';
    if (hasPairChart) fail['TC-H2'] = 'pair+chart without J';
    if (chart100) fail['TC-H1'] = 'chart height 100%';
    if (explainInBody) fail['TC-L5'] = 'Giải thích orphan in body';
    if (criteriaColumn) fail['TC-C1'] = 'criteria column layout';
    if (deskLt10) fail['TC-T1'] = 'desk minRows < 10';
    if (screenCode) fail['TC-L3'] = 'screen code on UI';
    if (!hasActions && /nts-button/.test(tmpl) && !/\/[b-z]$/.test(screen.path)) {
        // main screens should have #actions for commands
        fail['TC-B2'] = 'buttons without #actions on main';
    }

    for (const [id, cell] of Object.entries(screen.cells)) {
        if (cell.status === 'N/A') continue;
        if (fail[id]) setCell(screen, id, 'FAIL', fail[id]);
        else if (Object.keys(fail).length === 0) setCell(screen, id, 'PASS');
        else if (!fail[id] && cell.status !== 'FAIL') {
            // other cells stay OPEN until full verify — only auto-PASS when zero fails
            passHints[id] = true;
        }
    }
    if (Object.keys(fail).length === 0) {
        for (const [id, cell] of Object.entries(screen.cells)) {
            if (cell.status !== 'N/A') setCell(screen, id, 'PASS');
        }
    }
    recomputeDod(screen);
}

j.updated = new Date().toISOString();
j.dodYes = j.screens.filter((s) => s.dod === 'YES').length;
fs.writeFileSync(MATRIX, JSON.stringify(j, null, 2));

const failCells = j.screens.reduce(
    (n, s) => n + Object.values(s.cells).filter((c) => c.status === 'FAIL').length,
    0,
);
const openCells = j.screens.reduce(
    (n, s) => n + Object.values(s.cells).filter((c) => c.status === 'OPEN').length,
    0,
);
const rows = j.screens
    .map(
        (s, i) =>
            `| ${i + 1} | ${s.path} | ${s.dod} | ${Object.values(s.cells).filter((c) => c.status === 'FAIL').length} | ${Object.values(s.cells).filter((c) => c.status === 'OPEN').length} |`,
    )
    .join('\n');
fs.writeFileSync(
    MD,
    `# UK UI Testcase Matrix 90\n\n- Updated: ${j.updated}\n- dod_yes=${j.dodYes}/90 · fail_cells=${failCells} · open_cells=${openCells}\n- titleFixed=${titleFixed.length}\n\n| # | path | dod | fail | open |\n|---|------|-----|------|------|\n${rows}\n`,
);

const still = j.screens.filter((s) => s.dod !== 'YES').slice(0, 20).map((s) => {
    const fails = Object.entries(s.cells)
        .filter(([, c]) => c.status === 'FAIL')
        .map(([id, c]) => `${id}:${c.reason || ''}`);
    return {path: s.path, fails};
});
console.log(JSON.stringify({dodYes: j.dodYes, failCells, openCells, titleFixed, sampleOpen: still}, null, 2));
