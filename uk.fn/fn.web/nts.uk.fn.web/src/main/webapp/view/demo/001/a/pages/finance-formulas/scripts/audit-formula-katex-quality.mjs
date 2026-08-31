/**
 * Audit KaTeX equation quality theo 20 group review.
 * Usage:
 *   node audit-formula-katex-quality.mjs
 *   node audit-formula-katex-quality.mjs --group 17
 */
import fs from 'fs';
import path from 'path';
import {fileURLToPath} from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dataDir = path.join(__dirname, '../data');

const GROUP_COUNT = 20;
const REVIEW_TOTAL = 510;

function buildGroups() {
    const base = Math.floor(REVIEW_TOTAL / GROUP_COUNT);
    const remainder = REVIEW_TOTAL % GROUP_COUNT;
    const groups = [];
    let start = 1;
    for (let id = 1; id <= GROUP_COUNT; id++) {
        const count = base + (id <= remainder ? 1 : 0);
        const end = start + count - 1;
        groups.push({id, start, end, count});
        start = end + 1;
    }
    return groups;
}

const GROUPS = buildGroups();

// Load canonical overrides from TS (simple parse)
const canonicalText = fs.readFileSync(path.join(dataDir, 'formula-equation-canonical.ts'), 'utf8');
const CANONICAL = Object.fromEntries(
    [...canonicalText.matchAll(/^\s*(\d+):\s*'([^']*)',/gm)].map((m) => [+m[1], m[2]]),
);

function openParens(s) {
    return (s.match(/\(/g) ?? []).length - (s.match(/\)/g) ?? []).length;
}

function splitTitleEquation(main) {
    const eqIdx = main.indexOf(' = ');
    if (eqIdx >= 0) {
        return {equation: main.slice(eqIdx + 3).trim()};
    }
    for (let i = 0; i < main.length - 1; i++) {
        if (main.slice(i, i + 2) !== ': ') continue;
        const title = main.slice(0, i).trim();
        if (openParens(title) > 0) continue;
        const rhs = main.slice(i + 2).trim().replace(/\.\s*$/, '');
        if (/^(multiply|typically|delegates|call on)/i.test(rhs)) continue;
        if (/[+\-×]|^[\d(A-Z]|\bEBIT\b|\bNPV\b/i.test(rhs)) return {equation: rhs};
    }
    return {equation: null};
}

function sanitize(eq) {
    return eq
        .replace(/\s*[-–—]\s*(?:BKM|BMA|RWJ|Hull|Damodaran)[\s\S]*$/i, '')
        .replace(/\s*\([^)]*(?:Ch\.\d+|preferred|legacy|simplified)[^)]*\)\s*\.?\s*$/i, '')
        .trim();
}

function resolveEquation(num, desc) {
    if (CANONICAL[num]) return CANONICAL[num];
    if (desc.startsWith('(reserved')) return null;
    const main = desc.split(/[;@]/)[0]?.trim() ?? desc;
    const {equation} = splitTitleEquation(main);
    return equation ? sanitize(equation) : null;
}

function auditLatex(eq) {
    const issues = [];
    if (!eq) return issues;
    if (/\bmultiply\b|\bper year\b/i.test(eq)) {
        issues.push({code: 'PROSE_EQUATION', msg: 'Equation chứa mô tả prose, không phải công thức'});
    }
    if (/σ\s*\*\s*σ\s*\*\s*σ|σ\*σ/i.test(eq) && !/ρ/.test(eq)) {
        issues.push({code: 'RHO_CORRUPT', msg: 'Thiếu ρ — có thể bị normalize ρ→σ'});
    }
    if (/BKM|BMA|RWJ|Ch\.\d+/i.test(eq)) {
        issues.push({code: 'BOOK_IN_EQ', msg: 'Tham chiếu sách còn trong equation'});
    }
    if (/×[A-Za-z(]|[A-Za-z]×/.test(eq) && !/ × /.test(eq)) {
        issues.push({code: 'TIMES_SPACING', msg: 'Thiếu space quanh ×'});
    }
    if (/sqrt\([a-z ]+\)/i.test(eq)) {
        issues.push({code: 'SQRT_PROSE', msg: 'sqrt(prose) — nên dùng ký hiệu toán'});
    }
    return issues;
}

const catText = fs.readFileSync(path.join(dataDir, 'finance-formula-full-catalog.ts'), 'utf8');
const entries = [...catText.matchAll(/num:\s*(\d+),\s*desc:\s*'([^']*)'/g)].map((m) => ({
    num: +m[1],
    desc: m[2],
}));

const rows = entries.map((e) => {
    const eq = resolveEquation(e.num, e.desc);
    const issues = auditLatex(eq);
    const group = GROUPS.find((g) => e.num >= g.start && e.num <= g.end);
    return {num: e.num, group: group?.id, equation: eq, issues};
});

const groupArg = process.argv.includes('--group') ? +process.argv[process.argv.indexOf('--group') + 1] : null;

if (groupArg) {
    const slice = rows.filter((r) => r.group === groupArg && r.issues.length);
    console.log(JSON.stringify(slice, null, 2));
    process.exit(slice.length ? 2 : 0);
}

console.log('KaTeX equation audit — 20 groups\n');
console.log('| Group | Range | With eq | Issues |');
console.log('|-------|-------|---------|--------|');
for (const g of GROUPS) {
    const slice = rows.filter((r) => r.num >= g.start && r.num <= g.end);
    const withEq = slice.filter((r) => r.equation).length;
    const issues = slice.filter((r) => r.issues.length).length;
    console.log(`| G${g.id} | #${g.start}–${g.end} | ${withEq} | ${issues} |`);
}
const totalIssues = rows.filter((r) => r.issues.length);
console.log(`\nTổng issues: ${totalIssues.length}`);
if (totalIssues.length) {
    totalIssues.slice(0, 30).forEach((r) => {
        console.log(`#${r.num}: ${r.issues.map((i) => i.code).join(', ')} — ${r.equation?.slice(0, 60)}`);
    });
}
process.exit(totalIssues.length ? 2 : 0);
