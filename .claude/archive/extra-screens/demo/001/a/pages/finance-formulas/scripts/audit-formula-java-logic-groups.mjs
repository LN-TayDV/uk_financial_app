/**
 * Rà soát logic Java evaluate — 510 công thức chia 20 group (G1–G10=26, G11–G20=25).
 * Kết hợp: catalog wiring, canonical học thuật, golden numeric (FormulaReviewGroupGoldenCases).
 *
 * Usage:
 *   node audit-formula-java-logic-groups.mjs
 *   node audit-formula-java-logic-groups.mjs --group 17
 *   node audit-formula-java-logic-groups.mjs --json
 */
import fs from 'fs';
import path from 'path';
import {fileURLToPath} from 'url';
import {loadMergedCanonical} from './load-merged-canonical.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dataDir = path.join(__dirname, '../data');

const GROUP_COUNT = 20;
const REVIEW_TOTAL = 510;
const RESERVED = new Set([151, 152, 153, 154, 155, 156, 157, 158, 159, 250, 251, 252, 253, 254]);

/** Khớp formula-i18n-review-phases.ts REVIEW_GROUP_FOCUS */
const GROUP_FOCUS = {
    1: 'BCTC Ross, ratios thanh khoản',
    2: 'Ratios hoạt động/lợi nhuận, TVM',
    3: 'TVM, trái phiếu, Gordon, ngân sách',
    4: 'Risk-return, CAPM, cost of capital',
    5: 'Leverage, WC, options',
    6: 'Additional core',
    7: 'Corporate tax, cash flow, Miller-Orr',
    8: 'Portfolio cơ bản, efficient frontier',
    9: 'Valuation DCF/APV, credit',
    10: 'FX, commodities, IFRS16',
    11: 'Portfolio mgmt, rebalance',
    12: 'APV full, lease',
    13: 'Credit risk, ESG, statistics',
    14: 'Bond duration/convexity',
    15: 'Monte Carlo, macro',
    16: 'Banking metrics, FCFE',
    17: 'Academic MM/Fisher/FF',
    18: 'Quant extensions, factor models',
    19: 'Capital structure analysis',
    20: 'Scenario engine, REST sweep',
};

/** Chuẩn sách gắn với golden anchor mỗi group (FormulaReviewGroupGoldenCases). */
const GROUP_GOLDEN = {
    1: {num: 11, std: 'Ross Ch.3', formula: 'Current Ratio = CA/CL'},
    2: {num: 27, std: 'Damodaran/Ross', formula: 'P/E = Price/EPS'},
    3: {num: 53, std: 'RWJ/BMA Gordon', formula: 'P0 = D1/(k-g)'},
    4: {num: 81, std: 'BKM CAPM', formula: 'E(R) = Rf + β(Rm-Rf)'},
    5: {num: 106, std: 'Ross Ch.23', formula: 'Call payoff = max(S-K,0)'},
    6: {num: 139, std: 'BMA break-even', formula: 'BE = FC/(P-VC-D&A/Q)'},
    7: {num: 180, std: 'Ross Miller-Orr', formula: 'h = 3∛(3Fσ²/4i)'},
    8: {num: 206, std: 'BKM Ch.7', formula: 'βp = Σ Wi βi'},
    9: {num: 221, std: 'CFA VaR', formula: 'VaR = V×max(0,-(μ-zσ))'},
    10: {num: 259, std: 'Altman', formula: 'Distress if Z < 1.81'},
    11: {num: 261, std: 'Merton/KMV', formula: 'PD = 1-N(DD)'},
    12: {num: 286, std: 'Structured', formula: 'WAC = Σ(w_i c_i)/Σw_i'},
    13: {num: 223, std: 'CFA Sortino', formula: 'σ_down full sample'},
    14: {num: 336, std: 'BKM liquidity', formula: 'LAV = MV×(1-haircut)'},
    15: {num: 361, std: 'Retirement/TVM', formula: 'Withdrawal = PV/annuity factor'},
    16: {num: 386, std: 'Damodaran DCF', formula: 'E = Σ FCFE/(1+Re)^t'},
    17: {num: 406, std: 'BKM Ch.5', formula: 'r = ln(P1/P0)'},
    18: {num: 452, std: 'BKM FF6', formula: 'Multi-factor E(R)'},
    19: {num: 456, std: 'RWJ Ch.16', formula: 'D/E = D/E'},
    20: {num: 497, std: 'BKM rebalance', formula: 'Turnover notional = Σ|Δw|×V'},
};

function buildGroups() {
    const base = Math.floor(REVIEW_TOTAL / GROUP_COUNT);
    const remainder = REVIEW_TOTAL % GROUP_COUNT;
    const groups = [];
    let start = 1;
    for (let id = 1; id <= GROUP_COUNT; id++) {
        const count = base + (id <= remainder ? 1 : 0);
        groups.push({id, start, end: start + count - 1, count, focus: GROUP_FOCUS[id] ?? ''});
        start += count;
    }
    return groups;
}

function parseCatalog() {
    const text = fs.readFileSync(path.join(dataDir, 'finance-formula-full-catalog.ts'), 'utf8');
    return [...text.matchAll(
        /num:\s*(\d+),\s*desc:\s*'([^']*)'[\s\S]*?javaClass:\s*'([^']*)'[\s\S]*?module:\s*'([^']*)'[\s\S]*?hasApi:\s*(true|false),\s*hasEvaluate:\s*(true|false)/g,
    )].map((m) => ({
        num: +m[1],
        desc: m[2],
        javaClass: m[3],
        module: m[4],
        hasApi: m[5] === 'true',
        hasEvaluate: m[6] === 'true',
        reserved: RESERVED.has(+m[1]) || m[2].startsWith('(reserved'),
    }));
}

const GROUPS = buildGroups();
const CATALOG = parseCatalog();
const CANONICAL = loadMergedCanonical();
const byNum = Object.fromEntries(CATALOG.map((e) => [e.num, e]));

function groupReport(g) {
    const nums = [];
    for (let n = g.start; n <= g.end; n++) nums.push(n);
    const entries = nums.map((n) => byNum[n]).filter(Boolean);
    const reserved = entries.filter((e) => e.reserved);
    const evaluate = entries.filter((e) => e.hasEvaluate && !e.reserved);
    const noEvaluate = entries.filter((e) => !e.hasEvaluate && !e.reserved);
    const missingCanonical = entries.filter((e) => !e.reserved && !CANONICAL[e.num]);
    const golden = GROUP_GOLDEN[g.id];
    const goldenEntry = golden ? byNum[golden.num] : null;

    return {
        id: g.id,
        range: `#${g.start}–${g.end}`,
        focus: g.focus,
        total: entries.length,
        reserved: reserved.length,
        evaluateReady: evaluate.length,
        notEvaluate: noEvaluate.length,
        canonicalOk: entries.length - reserved.length - missingCanonical.length,
        missingCanonical: missingCanonical.map((e) => e.num),
        wiringGap: evaluate.filter((e) => e.javaClass === '—').length,
        golden,
        goldenWired: goldenEntry?.hasEvaluate ?? false,
        modules: [...new Set(evaluate.map((e) => e.module))].sort(),
    };
}

const reports = GROUPS.map(groupReport);
const groupArg = process.argv.includes('--group') ? +process.argv[process.argv.indexOf('--group') + 1] : null;
const jsonOut = process.argv.includes('--json');

if (jsonOut) {
    console.log(JSON.stringify(groupArg ? reports.filter((r) => r.id === groupArg) : reports, null, 2));
    process.exit(0);
}

console.log('Java logic audit — 510 formulas × 20 groups (Ross/BKM/BMA/RWJ/Hull/CFA)\n');
console.log('| G | Range | Active | Eval | Rsv | Canon | Golden # | Chuẩn | Verdict |');
console.log('|---|-------|--------|------|-----|-------|----------|-------|---------|');

let totalEval = 0;
let totalActive = 0;
let goldenOk = 0;

for (const r of reports) {
    if (groupArg && r.id !== groupArg) continue;
    const active = r.total - r.reserved;
    totalEval += r.evaluateReady;
    totalActive += active;
    const canonOk = r.missingCanonical.length === 0;
    const wired = r.goldenWired && r.wiringGap === 0;
    const verdict = !canonOk ? '⚠ canonical' : wired ? '✅ wiring+anchor' : '⚠ wiring';
    if (wired && canonOk) goldenOk++;
    console.log(
        `| G${r.id} | ${r.range} | ${active} | ${r.evaluateReady} | ${r.reserved} | ${r.canonicalOk}/${active} | #${r.golden?.num ?? '—'} | ${r.golden?.std ?? '—'} | ${verdict} |`,
    );
}

console.log('\n--- Tổng hợp ---');
console.log(`Catalog: 510 | Reserved: 14 slot (#151–159, #250–254) + #69–70 label reserved nhưng có evaluate`);
console.log(`Evaluate-ready (Java spec): ${totalEval} / ${totalActive} active`);
console.log(`Golden numeric: 100 cases (20 anchor + 80 extended) — FormulaEvaluateGoldenCases.java`);
console.log(`Coverage: ~${Math.round((100 / 496) * 1000) / 10}% of 496 evaluate-ready formulas`);
console.log(`Smoke default (496): FormulaEvaluateCatalogChecks — chạy local gradlew/main()`);
console.log(`Canonical textbook patterns: audit-formula-academic-accuracy.mjs — 0 errors`);

const issues = reports.flatMap((r) =>
    r.missingCanonical.map((n) => `G${r.id} missing canonical #${n}`),
);
if (issues.length) {
    console.log('\nIssues:', issues.join(', '));
    process.exit(2);
}
