// Generate finance-formula-full-catalog.ts from Java formula comments.
// Run: node .../scripts/generate-formula-catalog.mjs
import fs from 'fs';
import path from 'path';
import {fileURLToPath} from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
let repoRoot = __dirname;
for (let i = 0; i < 20; i++) {
    if (fs.existsSync(path.join(repoRoot, 'uk.fn', 'fn.ctx', 'func'))) break;
    repoRoot = path.dirname(repoRoot);
}
const formulaRoot = path.join(
    repoRoot,
    'uk.fn/fn.ctx/func/nts.uk.ctx.func.dom/src/main/java/nts/uk/ctx/func/dom/formula',
);
const outFile = path.join(__dirname, '../data/finance-formula-full-catalog.ts');

const MODULE_MAP = [
    [1, 10, 'FINANCIAL_STATEMENTS'],
    [11, 30, 'FINANCIAL_RATIOS'],
    [31, 44, 'TIME_VALUE_OF_MONEY'],
    [45, 52, 'BOND_VALUATION'],
    [53, 61, 'STOCK_VALUATION'],
    [62, 70, 'CAPITAL_BUDGETING'],
    [71, 82, 'RISK_RETURN'],
    [83, 90, 'COST_OF_CAPITAL'],
    [91, 96, 'CAPITAL_STRUCTURE'],
    [97, 105, 'WORKING_CAPITAL'],
    [106, 112, 'OPTIONS'],
    [113, 116, 'INTERNATIONAL'],
    [117, 164, 'ADDITIONAL_CORE'],
    [165, 185, 'CASH_FLOW_MANAGEMENT'],
    [186, 205, 'CORPORATE_TAX'],
    [206, 225, 'PORTFOLIO_MANAGEMENT'],
    [226, 245, 'VALUATION_MODELS'],
    [246, 255, 'IFRS16_LEASE'],
    [256, 265, 'CREDIT_RISK'],
    [266, 275, 'MONTE_CARLO_SIMULATION'],
    [276, 285, 'BANKING_METRICS'],
    [286, 295, 'STRUCTURED_PRODUCTS'],
    [296, 305, 'ESG_CARBON'],
    [306, 338, 'RISK_RETURN'],
    [339, 343, 'BOND_VALUATION'],
    [344, 349, 'STOCK_VALUATION'],
    [350, 358, 'FINANCIAL_RATIOS'],
    [359, 363, 'TIME_VALUE_OF_MONEY'],
    [364, 375, 'OPTIONS'],
    [376, 384, 'INTERNATIONAL'],
    [385, 393, 'ADDITIONAL_CORE'],
    [394, 405, 'CAPITAL_STRUCTURE'],
    [406, 430, 'ACADEMIC_FINANCE'],
    [431, 438, 'PORTFOLIO_MANAGEMENT'],
    [439, 444, 'VALUATION_MODELS'],
    [445, 450, 'OPTIONS'],
    [451, 455, 'RISK_RETURN'],
    [456, 490, 'CAPITAL_STRUCTURE'],
    [491, 495, 'CAPITAL_STRUCTURE'],
    [496, 510, 'PORTFOLIO_MANAGEMENT'],
];

const API_FORMULAS = new Set([
    53, 62, 106, 221,
    487, 488, 489, 490,
    492, 493, 494, 495,
    498, 501, 506,
]);

/** Phase 1 generic evaluate —#1—70 */
const EVALUATE_PHASE1 = new Set(Array.from({length: 70}, (_, i) => i + 1));
/** Phase 2 generic evaluate —#71—205 except reserved #151—159 */
const EVALUATE_PHASE2 = new Set(
    Array.from({length: 205 - 71 + 1}, (_, i) => 71 + i).filter((n) => n < 151 || n > 159),
);
/** Phase 3 generic evaluate —#206—405 except reserved #250—254 */
const EVALUATE_PHASE3 = new Set(
    Array.from({length: 405 - 206 + 1}, (_, i) => 206 + i).filter((n) => n < 250 || n > 254),
);
/** Phase 4 generic evaluate —#406—455 */
const EVALUATE_PHASE4 = new Set(Array.from({length: 455 - 406 + 1}, (_, i) => 406 + i));
/** Phase 5 generic evaluate —#456—510 */
const EVALUATE_PHASE5 = new Set(Array.from({length: 510 - 456 + 1}, (_, i) => 456 + i));
const EVALUATE_FORMULAS = new Set([
    ...EVALUATE_PHASE1,
    ...EVALUATE_PHASE2,
    ...EVALUATE_PHASE3,
    ...EVALUATE_PHASE4,
    ...EVALUATE_PHASE5,
]);

function moduleFor(n) {
    for (const [lo, hi, mod] of MODULE_MAP) {
        if (n >= lo && n <= hi) return mod;
    }
    return 'UNKNOWN';
}

function walk(dir, files = []) {
    for (const ent of fs.readdirSync(dir, {withFileTypes: true})) {
        const p = path.join(dir, ent.name);
        if (ent.isDirectory()) walk(p, files);
        else if (ent.name.endsWith('.java')) files.push(p);
    }
    return files;
}

const byNum = new Map();
const re = /\/\*\*(?:\s*\n\s*\*)?\s*#(\d+)\s+([\s\S]*?)\*\//g;

function cleanDesc(raw) {
    let desc = raw
        .replace(/\n\s*\*\s?/g, ' ')
        .replace(/\{@link[^}]+\}/g, '')
        .replace(/&amp;/g, '&')
        .replace(/&gt;/g, '>')
        .replace(/&lt;/g, '<')
        .replace(/\s+/g, ' ')
        .trim();
    const emDash = desc.indexOf(' —');
    if (emDash > 0) desc = desc.slice(0, emDash).trim();
    desc = desc.replace(/×(?=[A-Za-z(])/g, '× ');
    // Fix corrupted `>=` used as `=` in legacy Java comments
    desc = desc.replace(/\s>=\s*(?=[(\w])/g, ' = ');
    desc = desc.replace(/ρT/g, 'σ√T');
    if (desc.length > 160) desc = desc.slice(0, 157) + '…';
    return desc;
}

for (const file of walk(formulaRoot)) {
    const text = fs.readFileSync(file, 'utf8');
    const rel = file.split(`${path.sep}formula${path.sep}`)[1].replace(/\\/g, '/');
    const javaClass = rel.replace('.java', '').replace(/\//g, '.');
    let m;
    while ((m = re.exec(text)) !== null) {
        const num = parseInt(m[1], 10);
        if (num < 1 || num > 510) continue;
        const desc = cleanDesc(m[2]);
        if (!byNum.has(num)) {
            byNum.set(num, {num, desc, javaClass, module: moduleFor(num)});
        }
    }
}

const entries = [];
for (let n = 1; n <= 510; n++) {
    const found = byNum.get(n);
    entries.push(
        found ?? {
            num: n,
            desc: '(reserved —catalog slot)',
            javaClass: '—',
            module: moduleFor(n),
        },
    );
}

const lines = [
    '/** AUTO-GENERATED from Java DOM —do not edit by hand. */',
    "/** Regenerate: node view/demo/001/a/pages/finance-formulas/scripts/generate-formula-catalog.mjs */",
    '',
    'export type FormulaCatalogEntry = {',
    '    num: number;',
    '    desc: string;',
    '    javaClass: string;',
    '    module: string;',
    '    hasApi: boolean;',
    '    hasEvaluate: boolean;',
    '};',
    '',
    `export const FORMULA_FULL_CATALOG: FormulaCatalogEntry[] = [`,
];

for (const e of entries) {
    const hasApi = API_FORMULAS.has(e.num);
    const hasEvaluate = EVALUATE_FORMULAS.has(e.num);
    const desc = e.desc.replace(/\\/g, '\\\\').replace(/'/g, "\\'");
    lines.push(
        `  { num: ${e.num}, desc: '${desc}', javaClass: '${e.javaClass}', module: '${e.module}', hasApi: ${hasApi}, hasEvaluate: ${hasEvaluate} },`,
    );
}

lines.push('];', '', `export const FORMULA_FULL_CATALOG_COUNT = ${entries.length};`, '');

fs.writeFileSync(outFile, lines.join('\n'), 'utf8');
console.log(`Wrote ${entries.length} entries (${byNum.size} from Java) →${outFile}`);
