/**
 * Generate formula-equation-canonical.generated.ts from Java #N + catalog fallback.
 * Manual overrides live in formula-equation-canonical.ts (FORMULA_EQUATION_CANONICAL_OVERRIDES).
 *
 * Run: node generate-formula-equation-canonical.mjs
 */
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
const outFile = path.join(__dirname, '../data/formula-equation-canonical.generated.ts');
const catalogFile = path.join(__dirname, '../data/finance-formula-full-catalog.ts');

const PROSE_START = /^(multiply|typically|delegates|call on|should be|higher EPS|apply return|scale covariance|Rebalance trade|negative|operating leverage|distress probability|debt capital structure|ebit stress|debt level that|single scenario)/i;
const RESERVED = new Set([151, 152, 153, 154, 155, 156, 157, 158, 159, 250, 251, 252, 253, 254]);

function openParens(s) {
    return (s.match(/\(/g) ?? []).length - (s.match(/\)/g) ?? []).length;
}

function extractEquationFromDesc(desc) {
    if (!desc || desc.startsWith('(reserved')) return null;
    let main = desc.split(/[;@]/)[0]?.trim() ?? desc;
    main = main.replace(/^#\d+\s+/, '');

    const eqIdx = main.indexOf(' = ');
    if (eqIdx >= 0) {
        const eq = main.slice(eqIdx + 3).trim().replace(/\.\s*$/, '');
        if (PROSE_START.test(eq)) return null;
        if (/^[\w\s().+\-×*/^Σ√≈≥≤%|]+$/u.test(eq) || /[+\-×*/^()]|Σ|√|ln\b|≈/.test(eq)) {
            return normalizeEq(eq);
        }
        return null;
    }

    for (let i = 0; i < main.length - 1; i++) {
        if (main.slice(i, i + 2) !== ': ') continue;
        const title = main.slice(0, i).trim();
        if (openParens(title) > 0) continue;
        const rhs = main.slice(i + 2).trim().replace(/\.\s*$/, '');
        if (PROSE_START.test(rhs)) continue;
        if (!/[=+\-×*/^()]|Σ|√|ln\b|exp\b|e\^|\bCov\b|\bVar\b|≈|>=|<=/i.test(rhs) && rhs.split(/\s+/).length > 6) continue;
        if (/[+\-×]|^[\d(A-Z]|\bEBIT\b|\bNPV\b/i.test(rhs)) return normalizeEq(rhs);
    }
    return null;
}

function normalizeEq(eq) {
    let s = eq.trim();
    s = s.replace(/\s*[-–—]\s*(?:BKM|BMA|RWJ|Hull|Damodaran)[\s\S]*$/i, '').trim();
    s = s.replace(/\s*\([^)]*(?:Ch\.\d+|preferred|legacy|simplified)[^)]*\)\s*\.?\s*$/i, '').trim();
    s = s.replace(/×(?=[A-Za-z(])/g, '× ');
    s = s.replace(/([A-Za-z0-9_)\]])×([A-Za-z0-9_(])/g, '$1 × $2');
    s = s.replace(/([A-Za-z0-9_)\]])×([A-Za-z0-9_(])/g, '$1 × $2');
    s = s.replace(/\breserve requirement ratio\b/gi, 'RRR');
    s = s.replace(/\bBeginning NWC\b/g, 'NWC_{beg}');
    s = s.replace(/\bEnding NWC\b/g, 'NWC_{end}');
    s = s.replace(/\bBeginning NFA\b/g, 'NFA_{beg}');
    s = s.replace(/\bEnding NFA\b/g, 'NFA_{end}');
    s = s.replace(/\bInterest Paid\b/g, 'Interest');
    s = s.replace(/\bshould be ≈ 0\b/gi, '≈ 0');
    s = s.replace(/\b\(should be ≈ 0\)/gi, '≈ 0');
    s = s.replace(/\bCPI1\b/g, 'CPI_1');
    s = s.replace(/\bCPI0\b/g, 'CPI_0');
    s = s.replace(/\bNominal\b/g, 'r_{nom}');
    s = s.replace(/\bInflation\b/g, 'π');
    s = s.replace(/\breal\b/g, 'r_{real}');
    s = s.replace(/\binflation\b/g, 'π');
    s = s.replace(/\breturns nominal r\b/gi, '');
    s = s.replace(/\bpaid-in capital\b/gi, 'Paid-in capital');
    s = s.replace(/\bportfolio value\b/gi, 'V');
    s = s.replace(/\btarget Wd\b/gi, 'W_d');
    s = s.replace(/\btarget\b/gi, 'target');
    return s.replace(/\s{2,}/g, ' ').trim();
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

for (const file of walk(formulaRoot)) {
    const text = fs.readFileSync(file, 'utf8');
    let m;
    while ((m = re.exec(text)) !== null) {
        const num = parseInt(m[1], 10);
        if (num < 1 || num > 510) continue;
        const eq = extractEquationFromDesc(m[2]);
        if (eq && !byNum.has(num)) byNum.set(num, eq);
    }
}

// Catalog fallback for formulas Java didn't parse
const catText = fs.readFileSync(catalogFile, 'utf8');
const catalogEntries = [...catText.matchAll(/num:\s*(\d+),\s*desc:\s*'([^']*)'/g)];
let catalogAdded = 0;
for (const m of catalogEntries) {
    const num = +m[1];
    if (byNum.has(num) || RESERVED.has(num)) continue;
    const eq = extractEquationFromDesc(m[2]);
    if (eq) {
        byNum.set(num, eq);
        catalogAdded++;
    }
}

const nums = [...byNum.keys()].sort((a, b) => a - b);
const lines = [
    '/** AUTO-GENERATED from Java + catalog — do not edit by hand. */',
    '/** Regenerate: node scripts/generate-formula-equation-canonical.mjs */',
    '',
    'export const FORMULA_EQUATION_CANONICAL_GENERATED: Readonly<Partial<Record<number, string>>> = {',
];

for (const n of nums) {
    const eq = byNum.get(n).replace(/\\/g, '\\\\').replace(/'/g, "\\'");
    lines.push(`    ${n}: '${eq}',`);
}
lines.push('};', '');

fs.writeFileSync(outFile, lines.join('\n'), 'utf8');
console.log(`Wrote ${nums.length} equations (Java+catalog=${byNum.size}, catalogAdded=${catalogAdded}) → ${outFile}`);
