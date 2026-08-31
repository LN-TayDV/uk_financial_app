/**
 * Audit độ chuẩn học thuật — 20 group, đối chiếu canonical vs textbook (Ross/BKM/BMA/RWJ/Hull).
 *
 * Usage:
 *   node audit-formula-academic-accuracy.mjs
 *   node audit-formula-academic-accuracy.mjs --group 17
 *   node audit-formula-academic-accuracy.mjs --json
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

function buildGroups() {
    const base = Math.floor(REVIEW_TOTAL / GROUP_COUNT);
    const remainder = REVIEW_TOTAL % GROUP_COUNT;
    const groups = [];
    let start = 1;
    for (let id = 1; id <= GROUP_COUNT; id++) {
        const count = base + (id <= remainder ? 1 : 0);
        groups.push({id, start, end: start + count - 1});
        start += count;
    }
    return groups;
}

const GROUPS = buildGroups();
const CANONICAL = loadMergedCanonical();

/** Reference SSOT — equation chuẩn sách (regex hoặc chuỗi chính xác). */
const TEXTBOOK_REFERENCES = {
    // G1 Ross Ch.2
    1: /^NWC = CA - CL$/,
    4: /^OCF = EBIT\(1-T\) \+ Depreciation$/,
    9: /^Tax Shield = Depreciation × T$/,

    // G3 Gordon / NPV
    53: /^P_0 = D_1\/\(k-g\)$/,
    62: /NPV = Σ CF_t\/\(1\+r\)\^t \+ CF_0/,
    63: /^NPV = 0$/,

    // G4 BKM Ch.5-7
    76: /Cov = Σ P_i \(R_i - E\(R_i\)\)\(R_m - E\(R_m\)\)/,
    77: /^ρ = Cov\/\(σ_i σ_m\)$/,
    80: /^β = Cov\(R_i,R_m\)\/Var\(R_m\)$/,
    81: /^E\(R\) = R_f \+ β\(R_m - R_f\)$/,
    82: /^Sharpe = \(R_p - R_f\)\/σ_p$/,
    87: /^R_e = R_f \+ β\(R_m - R_f\)$/,
    209: /^E\(R\) = R_f \+ \[\(R_m-R_f\)\/σ_m\] × σ_p$/,
    210: /^E\(R\) = R_f \+ β\(R_m-R_f\)$/,
    323: /^Treynor = \(R_p-R_f\)\/β$/,
    451: /^E\(R\) = R_f \+ β_m\(R_m-R_f\) \+ β_s\(SMB\) \+ β_h\(HML\) \+ β_r\(RMW\) \+ β_c\(CMA\)$/,

    // G14 BKM duration
    339: /ΔP\/P ≈ -ModDur × Δy \+ ½C × \(Δy\)²/,

    // G15 macro
    378: /^m = 1 \/ RRR$/,
    379: /π = \(CPI_1 - CPI_0\) \/ CPI_0/,

    // G16 Fisher
    408: /\(1\+r_\{real\}\) = \(1\+r_\{nom\}\)\/\(1\+π\)/,
    409: /^r_\{nom\} ≈ r_\{real\} \+ π$/,

    // G17 Academic
    410: /^V_L = V_U$/,
    411: /^R_e = R_0 \+ \(R_0 - R_d\)\(D\/E\)$/,
    412: /E\(R\) = R_f \+ b_m\(R_m-R_f\) \+ b_s × SMB \+ b_v × HML/,
    419: /^SR_\{ann\} = SR_\{period\} × √\(N\)$/,
    420: /^Cov = ρ × σ_1 × σ_2$/,
    422: /^R_e = R_f \+ β\(R_m-R_f\)$/,
    426: /^Sharpe = \(R_p-R_f\)\/σ_p$/,
    431: /w = Σ\^\{-1\}1 \/ \(1\^T Σ\^\{-1\}1\)/,
    434: /^σ_p\^2 = w\^T Σ w$/,
    435: /^σ_p = √\(w\^T Σ w\)$/,

    // G18-G19 MM with tax
    460: /R_e = R_u \+ \(D\/E\)\(R_u - R_d\)\(1-T\)/,
    461: /^WACC = W_d × K_d\(1-T\) \+ W_e × K_e$/,
    462: /^WACC\(D\) = W_d × K_d\(1-T\) \+ W_e × \[R_f \+ β_L\(R_m-R_f\)\]$/,
    463: /^NI = \(EBIT - I\)\(1-T\) - D_p$/,
    464: /^EPS = \[\(EBIT-I\)\(1-T\) - D_p\]\/S$/,
    465: /^\(EBIT-I_a\)\(1-T\)\/S_a = \(EBIT-I_b\)\(1-T\)\/S_b$/,
    466: /^I = K_d × D$/,
    477: /^V_L = V_U \+ T_c × D$/,

    // G13 — BKM statistics & regression
    315: /^SE = s \/ √n$/,
    316: /β̂ = Cov\(X,Y\) \/ Var\(X\)/,
    317: /α̂ = Ȳ - β̂ X̄/,
    318: /^R\^2 = 1 - SS_\{res\} \/ SS_\{tot\}$/,
    319: /^TE = σ\(R_p - R_b\)$/,
};

/** Pattern cấm — sai so với sách. */
const FORBIDDEN_PATTERNS = [
    {re: /σ\s*\*\s*σ\s*\*\s*σ|σ×σ×σ/i, code: 'COV_RHO_MISSING', msg: 'Covariance phải có ρ, không phải σ×σ×σ (BKM)'},
    {re: /multiply by sqrt|reserverequirementratio/i, code: 'PROSE_NOT_MATH', msg: 'Prose thay vì ký hiệu toán'},
    {re: /BKM|BMA|RWJ|Ch\.\d+|Damodaran|Hull/i, code: 'BOOK_REF_IN_EQ', msg: 'Tham chiếu sách trong equation hiển thị'},
    {re: /σ_i\s*σ_j\s*σ_k/i, code: 'TRIPLE_SIGMA', msg: 'Triple σ — kiểm tra ρ'},
    {
        re: /^(Snapshot|Scenario|Optimal|Compare|Metrics|Frontier|Stress|Integrated|Combined stress)\s=/i,
        code: 'PROSE_LHS',
        msg: 'LHS prose — dùng ký hiệu toán (D/E, σ_p, APV, …)'
    },
    {re: /^1 \/ RRR$/i, code: 'MISSING_LHS', msg: 'Money multiplier cần m = 1/RRR (Fed/BKM)'},
    {re: /Sharpe_ann|Sharpe_period/i, code: 'LEGACY_SHARPE', msg: 'Dùng SR_{ann}, SR_{period} (BKM)'},
    {re: /Rf\b|Rm\b|Rd\b(?!_)/, code: 'SUBSCRIPT_STYLE', msg: 'Dùng R_f, R_m, R_d thay vì Rf/Rm/Rd'},
    {re: /VL = VU[^+]|VL=VU(?! \+|\+)/, code: 'MM_NOTATION', msg: 'MM: dùng V_L, V_U (subscript)'},
];

/** Cảnh báo — chấp nhận được nhưng cần biết là xấp xỉ. */
const APPROXIMATION_OK = new Set([
    409, 63, 418, 267, 268, 271, 273, 489, 493, 484, 485, 506, 507,
]);

function auditFormula(num, eq) {
    const issues = [];
    if (RESERVED.has(num)) return issues;

    if (!eq) {
        issues.push({code: 'NO_CANONICAL', severity: 'error', msg: 'Thiếu canonical — không hiển thị equation chuẩn'});
        return issues;
    }

    for (const {re, code, msg} of FORBIDDEN_PATTERNS) {
        if (re.test(eq)) issues.push({code, severity: 'error', msg});
    }

    const ref = TEXTBOOK_REFERENCES[num];
    if (ref && !ref.test(eq)) {
        issues.push({
            code: 'TEXTBOOK_MISMATCH',
            severity: 'error',
            msg: `Không khớp reference sách: expected pattern ${ref}`,
            expected: String(ref),
            actual: eq,
        });
    }

    // Structural checks
    if (/ = /.test(eq) && eq.split(' = ').length > 2 && !eq.includes('⇔')) {
        issues.push({code: 'MULTI_EQUALS', severity: 'warn', msg: 'Nhiều dấu = — kiểm tra parse'});
    }
    if (/\bidentity\b|\bproxy\b|\bdelegates\b/i.test(eq)) {
        issues.push({code: 'PROSE_DESCRIPTOR', severity: 'warn', msg: 'Equation chứa mô tả thay vì công thức'});
    }
    if (/argmin|argmax|percentile|f\(/i.test(eq) && !APPROXIMATION_OK.has(num)) {
        issues.push({
            code: 'IMPLICIT_DEF',
            severity: 'info',
            msg: 'Định nghĩa ngầm / scenario — OK nếu có chú thích UI'
        });
    }

    return issues;
}

const catText = fs.readFileSync(path.join(dataDir, 'finance-formula-full-catalog.ts'), 'utf8');
const entries = [...catText.matchAll(/num:\s*(\d+),\s*desc:\s*'([^']*)'/g)].map((m) => ({
    num: +m[1],
    desc: m[2],
    module: catText.slice(m.index).match(/module:\s*'([^']*)'/)?.[1] ?? '',
}));

const rows = entries.map((e) => {
    const eq = CANONICAL[e.num] ?? null;
    const issues = auditFormula(e.num, eq);
    const group = GROUPS.find((g) => e.num >= g.start && e.num <= g.end);
    return {...e, eq, group: group?.id, issues};
});

const groupArg = process.argv.includes('--group') ? +process.argv[process.argv.indexOf('--group') + 1] : null;
const jsonOut = process.argv.includes('--json');
const errorsOnly = process.argv.includes('--errors');

const filtered = rows.filter((r) => {
    if (groupArg && r.group !== groupArg) return false;
    const relevant = errorsOnly
        ? r.issues.filter((i) => i.severity === 'error')
        : r.issues.filter((i) => i.severity !== 'info');
    return relevant.length > 0;
});

if (jsonOut) {
    console.log(JSON.stringify(filtered, null, 2));
    process.exit(filtered.some((r) => r.issues.some((i) => i.severity === 'error')) ? 2 : 0);
}

console.log('Academic accuracy audit — 20 groups (Ross/BKM/BMA/RWJ/Hull)\n');
console.log('| Group | Range | Canonical | Errors | Warns | Ref checked |');
console.log('|-------|-------|-----------|--------|-------|-------------|');
for (const g of GROUPS) {
    const slice = rows.filter((r) => r.num >= g.start && r.num <= g.end && !RESERVED.has(r.num));
    const withEq = slice.filter((r) => r.eq).length;
    const errors = slice.filter((r) => r.issues.some((i) => i.severity === 'error')).length;
    const warns = slice.filter((r) => r.issues.some((i) => i.severity === 'warn')).length;
    const refChecked = slice.filter((r) => TEXTBOOK_REFERENCES[r.num]).length;
    console.log(`| G${g.id} | #${g.start}–${g.end} | ${withEq}/${slice.length} | ${errors} | ${warns} | ${refChecked} |`);
}

const totalErrors = rows.filter((r) => r.issues.some((i) => i.severity === 'error'));
const totalWarns = rows.filter((r) => r.issues.some((i) => i.severity === 'warn') && !r.issues.some((i) => i.severity === 'error'));

console.log(`\nTổng errors: ${totalErrors.length}, warns: ${totalWarns.length}`);
totalErrors.slice(0, 40).forEach((r) => {
    r.issues.filter((i) => i.severity === 'error').forEach((i) => {
        console.log(`#${r.num} [${i.code}]: ${i.msg}`);
        if (i.actual) console.log(`   actual: ${i.actual.slice(0, 90)}`);
    });
});

process.exit(totalErrors.length ? 2 : 0);
