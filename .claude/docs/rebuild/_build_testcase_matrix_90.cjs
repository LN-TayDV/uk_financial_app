#!/usr/bin/env node
/**
 * Build UK UI TC matrix for 90 FN screens.
 * Heuristic initial cells: OPEN, or N/A(+reason) when clearly inapplicable.
 *
 * Usage: node docs/rebuild/_build_testcase_matrix_90.cjs
 * Out:
 *   docs/rebuild/UK_UI_TESTCASE_MATRIX_90.json
 *   docs/rebuild/UK_UI_TESTCASE_MATRIX_90.md
 */
'use strict';

const fs = require('fs');
const path = require('path');

const REPO = path.resolve(__dirname, '../..');
const VIEW_ROOT = path.join(
  REPO,
  'uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view',
);
const OUT_JSON = path.join(__dirname, 'UK_UI_TESTCASE_MATRIX_90.json');
const OUT_MD = path.join(__dirname, 'UK_UI_TESTCASE_MATRIX_90.md');

/** @type {string[]} */
const TC_COLUMNS = [
  'TC-P1', 'TC-P2', 'TC-P3',
  'TC-L1', 'TC-L2', 'TC-L3', 'TC-L4', 'TC-L5', 'TC-L6',
  'TC-D1', 'TC-D2', 'TC-D3', 'TC-D4',
  'TC-B1', 'TC-B2', 'TC-B3', 'TC-B4', 'TC-B5',
  'TC-C1', 'TC-C2', 'TC-C3', 'TC-C4',
  'TC-T1', 'TC-T2', 'TC-T3', 'TC-T4', 'TC-T5', 'TC-T6',
  'TC-H1', 'TC-H2', 'TC-H3', 'TC-H4',
  'TC-M1', 'TC-M2', 'TC-M3', 'TC-M4',
  'TC-E1',
];

const PRESET_PATHS = new Set([
  'gov/001',
  'data/003',
  'apar/001',
  'apar/003',
  'cf/004',
  'cf/102',
]);

const RECLASS_PATHS = new Set([
  'cf/003',
  'cfo/001',
  'cfo/004',
  'cfo/008',
]);

function walkIndexVue(dir, acc = []) {
  if (!fs.existsSync(dir)) return acc;
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, ent.name);
    if (ent.isDirectory()) walkIndexVue(full, acc);
    else if (ent.isFile() && ent.name === 'index.vue') acc.push(full);
  }
  return acc;
}

function relScreenPath(absFile) {
  const rel = path.relative(VIEW_ROOT, path.dirname(absFile));
  return rel.split(path.sep).join('/');
}

function parentKey(screenPath) {
  // apar/001/a → apar/001
  const parts = screenPath.split('/');
  if (parts.length >= 2) return `${parts[0]}/${parts[1]}`;
  return screenPath;
}

function readSafe(p) {
  try {
    return fs.readFileSync(p, 'utf8');
  } catch {
    return '';
  }
}

function detectFeatures(src) {
  const s = src;
  const hasTable =
    /nts-t-grid|nts-grid|app-data-grid|<table[\s>]|class=["'][^"']*grid/i.test(s) ||
    /columns\s*:\s*\[/.test(s);
  const hasChart =
    /chart|echarts|Chart\.|nts-chart|biểu đồ|bieu do|table-chart-modal|app-pair-layout/i.test(s);
  const hasPair = /app-pair-layout|pair-layout|Pattern\s*J|\bpair\b/i.test(s);
  const hasMD =
    /app-master-detail|master-detail|MasterDetail|pattern\s*[BC]\b/i.test(s);
  const hasWizard =
    /wizardStep|wizard-step|Pattern\s*H\b|wizardStepIndex|v-show=["']vm\.wizard/i.test(s);
  const hasTabs =
    /nts-tab-panel|nts-tabs|tab-panel|v-model=["'][^"']*tab/i.test(s);
  const hasCriteria =
    /criteria|search-strip|filter-strip|nts-date-picker|asOf|kỳ|kyPeriod|searchText/i.test(s);
  const hasFormRow =
    /uk-app-form-row|nts-form-label|app-form|form-row/i.test(s);
  const hasNoteUnder =
    /criteria[\s\S]{0,200}(note|hint|ghi chú|ghi chu)/i.test(s) ||
    /class=["'][^"']*note[^"']*["']/.test(s);
  const hasHelp =
    /nts-help-button|ui-help|help-button|Giải thích|Giai thich/i.test(s);
  const hasHelpPopup = /nts-help-button|help-popup|helpContent|help-content/i.test(s);
  const patternAFamily =
    /\bPattern\s*A\b|pattern:\s*['"]A|A\+tabs|A\s*\+metric|chart→Modal|chart->Modal/i.test(s) ||
    (!hasMD && hasTable && !/ScreenDialog|registerOnly/i.test(s));

  return {
    hasTable,
    hasChart,
    hasPair,
    hasMD,
    hasWizard,
    hasTabs,
    hasCriteria,
    hasFormRow,
    hasNoteUnder,
    hasHelp,
    hasHelpPopup,
    patternAFamily,
  };
}

function cell(status, reason) {
  const o = { status };
  if (reason) o.reason = reason;
  return o;
}

function open() {
  return cell('OPEN');
}

function na(reason) {
  return cell('N/A', reason);
}

function buildCells(screenPath, features) {
  const pk = parentKey(screenPath);
  const f = features;
  /** @type {Record<string, {status:string, reason?:string}>} */
  const cells = {};

  // R-P
  cells['TC-P1'] = open();
  cells['TC-P2'] = RECLASS_PATHS.has(pk)
    ? open()
    : na('not in known RECLASS set (still audit if conflict)');
  // Keep P2 OPEN for reclass set; for others N/A is fine for initial heuristic —
  // but conflicts can appear anywhere. Spec: heuristic N/A when clearly inapplicable.
  // "clearly inapplicable" for P2 = not reclass path → N/A is OK.
  cells['TC-P3'] = PRESET_PATHS.has(pk)
    ? open()
    : na('not a preset path');

  // R-L — mostly always applicable
  cells['TC-L1'] = open();
  cells['TC-L2'] = open();
  cells['TC-L3'] = open();
  cells['TC-L4'] = open();
  cells['TC-L5'] = f.hasHelp ? open() : na('no Help / Giải thích affordance detected');
  cells['TC-L6'] = f.hasCriteria ? open() : na('no criteria/filter inputs detected');

  // R-D
  cells['TC-D1'] = open();
  cells['TC-D2'] = open();
  cells['TC-D3'] = open();
  cells['TC-D4'] = open();

  // R-B
  cells['TC-B1'] = open();
  cells['TC-B2'] = open();
  cells['TC-B3'] = open();
  cells['TC-B4'] = f.hasTabs ? open() : na('no tabs detected');
  cells['TC-B5'] = open();

  // R-C
  cells['TC-C1'] = f.hasCriteria ? open() : na('no criteria strip');
  cells['TC-C2'] = f.hasFormRow ? open() : na('no form-row stack');
  cells['TC-C3'] = f.hasFormRow || f.hasCriteria ? open() : na('no form/criteria fields');
  cells['TC-C4'] = f.hasNoteUnder ? open() : na('no note under criteria');

  // R-T
  if (!f.hasTable) {
    const r = 'no table/grid';
    for (const id of ['TC-T1', 'TC-T2', 'TC-T3', 'TC-T4', 'TC-T5', 'TC-T6']) {
      cells[id] = na(r);
    }
  } else {
    cells['TC-T1'] = open();
    cells['TC-T2'] = open();
    cells['TC-T3'] = open();
    cells['TC-T4'] = open();
    cells['TC-T5'] = open();
    cells['TC-T6'] = open();
  }

  // R-H
  if (!f.hasChart) {
    cells['TC-H1'] = na('no chart');
    cells['TC-H2'] = na('no chart');
    cells['TC-H3'] = na('no chart');
    cells['TC-H4'] = na('no chart / no pair');
  } else {
    cells['TC-H1'] = open();
    cells['TC-H2'] = f.patternAFamily ? open() : na('not Pattern A family');
    cells['TC-H3'] = open();
    cells['TC-H4'] = f.hasPair ? open() : na('no pair layout');
  }

  // R-M
  cells['TC-M1'] = f.hasMD ? open() : na('no master-detail');
  cells['TC-M2'] = f.hasWizard ? open() : na('no wizard');
  cells['TC-M3'] = f.hasWizard ? open() : na('no wizard');
  cells['TC-M4'] = f.hasTabs ? open() : na('no multi-job tabs detected');

  // R-E
  cells['TC-E1'] = f.hasHelpPopup ? open() : na('no help popup');

  // Ensure all columns present
  for (const id of TC_COLUMNS) {
    if (!cells[id]) cells[id] = open();
  }
  return cells;
}

function computeDod(cells) {
  for (const id of TC_COLUMNS) {
    const c = cells[id];
    if (!c) continue;
    if (c.status === 'N/A') continue;
    if (c.status === 'FAIL' || c.status === 'OPEN') return 'NO';
  }
  return 'YES';
}

function main() {
  const files = walkIndexVue(VIEW_ROOT).sort((a, b) =>
    relScreenPath(a).localeCompare(relScreenPath(b)),
  );
  if (files.length !== 90) {
    console.warn(`WARN: expected 90 index.vue, found ${files.length}`);
  }

  const screens = files.map((abs) => {
    const p = relScreenPath(abs);
    const src = readSafe(abs);
    // also peek sibling vm / design lightly
    const dir = path.dirname(abs);
    const extra = fs
      .readdirSync(dir)
      .filter((n) => /\.(vue|ts|md)$/i.test(n))
      .map((n) => readSafe(path.join(dir, n)))
      .join('\n');
    const features = detectFeatures(src + '\n' + extra);
    const cells = buildCells(p, features);
    const dod = computeDod(cells);
    return { path: p, cells, dod };
  });

  const dodYes = screens.filter((s) => s.dod === 'YES').length;
  const updated = new Date().toISOString();

  const json = {
    updated,
    tcColumns: TC_COLUMNS,
    tcCount: TC_COLUMNS.length,
    screenCount: screens.length,
    dodYes,
    screens,
  };
  fs.writeFileSync(OUT_JSON, JSON.stringify(json, null, 2) + '\n', 'utf8');

  const statusCounts = { OPEN: 0, 'N/A': 0, PASS: 0, FAIL: 0 };
  for (const s of screens) {
    for (const id of TC_COLUMNS) {
      const st = s.cells[id].status;
      statusCounts[st] = (statusCounts[st] || 0) + 1;
    }
  }

  const indexRows = screens
    .map((s, i) => {
      const openN = TC_COLUMNS.filter((id) => s.cells[id].status === 'OPEN').length;
      const naN = TC_COLUMNS.filter((id) => s.cells[id].status === 'N/A').length;
      const passN = TC_COLUMNS.filter((id) => s.cells[id].status === 'PASS').length;
      const failN = TC_COLUMNS.filter((id) => s.cells[id].status === 'FAIL').length;
      return `| ${i + 1} | ${s.path} | ${s.dod} | ${passN} | ${openN} | ${failN} | ${naN} |`;
    })
    .join('\n');

  const md = `# UK UI Test Case Matrix (90)

- Updated: ${updated}
- Screens: **${screens.length}**
- TC columns: **${TC_COLUMNS.length}** (\`${TC_COLUMNS[0]}\` … \`${TC_COLUMNS[TC_COLUMNS.length - 1]}\`)
- **dod=YES**: ${dodYes} / ${screens.length}
- Cell totals: OPEN=${statusCounts.OPEN} · N/A=${statusCounts['N/A']} · PASS=${statusCounts.PASS || 0} · FAIL=${statusCounts.FAIL || 0}
- Rules SoT: [UK_UI_DESIGN_RULES.md](./UK_UI_DESIGN_RULES.md) § Catalog R-*
- TC SoT: [UK_UI_RULE_TESTCASES.md](./UK_UI_RULE_TESTCASES.md)
- Machine: [UK_UI_TESTCASE_MATRIX_90.json](./UK_UI_TESTCASE_MATRIX_90.json)
- Builder: \`_build_testcase_matrix_90.cjs\`

## DoD rule

\`dod=YES\` iff no \`FAIL\`/\`OPEN\` among applicable (non-\`N/A\`) cells.

Initial run uses heuristics: applicable cells start **OPEN**; clearly inapplicable → **N/A** + reason
(e.g. TC-H* no chart, TC-M1 no MD, TC-M2/M3 no wizard, TC-T* no table/grid).

## Compact index

| # | path | dod | PASS | OPEN | FAIL | N/A |
|---|------|-----|-----:|-----:|-----:|----:|
${indexRows}

## TC columns

${TC_COLUMNS.map((id) => `- ${id}`).join('\n')}
`;

  fs.writeFileSync(OUT_MD, md, 'utf8');

  console.log(
    JSON.stringify(
      {
        outJson: path.relative(REPO, OUT_JSON).split(path.sep).join('/'),
        outMd: path.relative(REPO, OUT_MD).split(path.sep).join('/'),
        tcCount: TC_COLUMNS.length,
        screenCount: screens.length,
        dodYes,
        statusCounts,
      },
      null,
      2,
    ),
  );
}

main();
