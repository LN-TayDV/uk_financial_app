/**
 * Rà soát EN / LaTeX theo **20 group** review (G1–G10 = 26, G11–G20 = 25).
 *
 * Usage:
 *   node audit-formula-phase-review.mjs            # tóm tắt 20 group
 *   node audit-formula-phase-review.mjs --group 3  # chi tiết group 3
 *   node audit-formula-phase-review.mjs --phase 3  # alias --group
 *   node audit-formula-phase-review.mjs --all      # JSON tóm tắt
 */
import fs from 'fs';
import path from 'path';
import {fileURLToPath} from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dataDir = path.join(__dirname, '../data');

const REVIEW_TOTAL = 510;
const GROUP_COUNT = 20;

function buildReviewGroups() {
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

const REVIEW_GROUPS = buildReviewGroups();

function openParens(s) {
    return (s.match(/\(/g) ?? []).length - (s.match(/\)/g) ?? []).length;
}

function splitTitleEquation(main) {
    const eqIdx = main.indexOf(' = ');
    if (eqIdx >= 0) {
        return {
            title: main.slice(0, eqIdx).trim(),
            equation: main.slice(eqIdx + 3).trim(),
        };
    }
    for (let i = 0; i < main.length - 1; i++) {
        if (main.slice(i, i + 2) !== ': ') continue;
        const title = main.slice(0, i).trim();
        if (openParens(title) > 0) continue;
        const rhs = main.slice(i + 2).trim().replace(/\.\s*$/, '');
        if (/[+\-×]|^[\d(A-Z]|\bEBIT\b|\bNPV\b/i.test(rhs)) {
            return {title, equation: rhs};
        }
    }
    return {title: main, equation: null};
}

function parseDesc(desc) {
    if (desc.startsWith('(reserved')) {
        return {title: desc, equation: null, reserved: true};
    }
    const main = desc.split(/[;@]/)[0]?.trim() ?? desc;
    const {title, equation} = splitTitleEquation(main);
    return {title, equation, reserved: false};
}

const catText = fs.readFileSync(path.join(dataDir, 'finance-formula-full-catalog.ts'), 'utf8');
const viText = fs.readFileSync(path.join(dataDir, 'formula-vi-titles.ts'), 'utf8');

const entries = [...catText.matchAll(/num:\s*(\d+),\s*desc:\s*'([^']*)'/g)].map((m) => {
    const num = +m[1];
    const desc = m[2];
    return {num, desc, ...parseDesc(desc)};
});

const viByNum = Object.fromEntries(
    [...viText.matchAll(/^\s*(\d+):\s*"([^"]*)"/gm)].map((m) => [+m[1], m[2]]),
);

const titleEnVi = Object.fromEntries(
    [...viText.matchAll(/^\s*"([^"]+)":\s*"([^"]*)"/gm)].map((m) => [m[1], m[2]]),
);

const GLUED_VI = [
    /CềE/i,
    /TSCĐr/i,
    /giá trị[a-zàáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i,
    /lỗ[a-zàá]/i,
    /mởr/i,
    /khe hở[a-zàá]/i,
    /\(tham số\s*$/i,
    /\(xấp xỉ\s*$/i,
    /\(sai số\s*$/i,
    /\(5 yếu tố$/i,
    /—[a-zàá]/i,
];

/** Suffix lặp do fix-formula-vi-spelling chạy nhiều lần */
const VI_SUFFIX_CORRUPT = [
    {re: /hóa\)hóa/, code: 'VI_SUFFIX_REPEAT', msg: 'Vi: suffix (tham số hóa) bị lặp'},
    {re: /≈ 0\)≈/, code: 'VI_SUFFIX_REPEAT', msg: 'Vi: suffix (sai số ≈ 0) bị lặp'},
    {re: /\(5 yếu tố\)\){2,}/, code: 'VI_SUFFIX_REPEAT', msg: 'Vi: ngoặc (5 yếu tố) bị lặp'},
];

/** Calque / lẫn EN — đọc tiếng Việt vô nghĩa */
const VI_SEMANTIC_BAD = [
    {re: /Miền dịch/, code: 'VI_SEMANTIC', msg: 'Vi: "Miền dịch" — nên dùng "Miễn nhiễm" (immunization)'},
    {re: /\bmarkup\b/i, code: 'VI_SEMANTIC', msg: 'Vi: từ "markup" thuần — nên dịch "tỷ suất cộng thêm"'},
    {re: /^Payoff /, code: 'VI_SEMANTIC', msg: 'Vi: "Payoff" — nên "Giá trị thanh toán"'},
    {re: /yếu tố[a-zàáạảã]/i, code: 'VI_GLUE', msg: 'Vi: dính chữ sau "yếu tố"'},
    {re: /ρcho/, code: 'VI_GLUE', msg: 'Vi: dính chữ sau ký hiệu ρ'},
    {
        re: /Spread tín dụng|Spread kinh tế|Spread hiệu dụng/,
        code: 'VI_SEMANTIC',
        msg: 'Vi: "Spread" — nên "Chênh lệch"'
    },
    {re: /haircut stress|Haircut /i, code: 'VI_SEMANTIC', msg: 'Vi: "haircut" thuần — nên "cắt giảm giá trị"'},
    {re: /\bproxy\b/i, code: 'VI_SEMANTIC', msg: 'Vi: "proxy" thuần — nên "ước lượng"'},
    {re: /\blegacy\b/i, code: 'VI_SEMANTIC', msg: 'Vi: "legacy" thuần — nên "phương pháp cũ"'},
    {re: /annualized/i, code: 'VI_SEMANTIC', msg: 'Vi: "annualized" thuần — nên "annual hóa"'},
    {re: /roll hàng/i, code: 'VI_SEMANTIC', msg: 'Vi: "roll" thuần — nên "trượt giá"'},
    {re: /^Alpha Jensen$|^Beta danh mục$/, code: 'VI_SEMANTIC', msg: 'Vi: thiếu "Hệ số" trước alpha/beta'},
];

const EN_ISSUES = [
    {re: /×[A-Za-z(]/, code: 'EN_EQ_TIMES_GLUE', msg: 'Thiếu space sau × trong catalog desc'},
];

const MATH_FN_PREFIX = /^(Cov|Var|Corr|Std|ModDur|Macaulay|Modified)/i;

function hasEqWordGlue(equation) {
    if (!equation) return false;
    return equation.split(/\s+/).some((tok) => {
        if (/[()]/.test(tok)) return false;
        if (tok.includes('_')) return false;
        const t = tok.replace(/[^A-Za-z]/g, '');
        if (!t || t.length <= 3) return false;
        if (/^(Cov|Var|Corr|StdDev|Std|E|ModDur|Nominal|Inflation|Beginning|Ending)$/i.test(t)) {
            return false;
        }
        if (MATH_FN_PREFIX.test(t)) return false;
        if (/^targetWd$/i.test(t)) return false;
        return /[a-z]{2,}[A-Z][a-z]/.test(t);
    });
}

function hasKatexIssues(equation) {
    if (!equation) return [];
    const issues = [];
    if (/×[A-Za-z(]/.test(equation)) {
        issues.push({code: 'LATEX_TIMES_GLUE', severity: 'error', msg: 'LaTeX: thiếu space sau ×'});
    }
    if (/[A-Za-z]×/.test(equation) && !/[ \t]×/.test(equation)) {
        issues.push({code: 'LATEX_TIMES_GLUE', severity: 'error', msg: 'LaTeX: thiếu space trước ×'});
    }
    if (/ρET|Ã—|â€"/.test(equation)) {
        issues.push({code: 'LATEX_ENCODING', severity: 'error', msg: 'LaTeX: ký tự encoding lỗi'});
    }
    return issues;
}

function hasEnMojibake(desc) {
    if (desc.includes('\uFFFD')) return true;
    return /ρET|Ã—|â€"|CềE|TSCĐr/i.test(desc);
}

function acronymFromTitle(title) {
    const words = title.split(/\s+/).filter((w) => w.length > 1 && /^[A-Za-z]/.test(w));
    if (words.length < 2) return null;
    const ac = words.map((w) => w[0].toUpperCase()).join('');
    return ac.length > 6 ? ac.slice(0, 6) : ac;
}

function auditEntry(e) {
    const issues = [];
    if (e.reserved) {
        issues.push({code: 'RESERVED', severity: 'info', msg: 'Slot reserved — bỏ qua nội dung'});
        return issues;
    }

    const vi = viByNum[e.num] ?? titleEnVi[e.title] ?? null;

    if (!vi?.trim()) {
        issues.push({code: 'VI_MISSING', severity: 'error', msg: 'Thiếu FORMULA_TITLE_VI / TITLE_EN_VI'});
    } else {
        if (/slot dự phòng|^\(reserved/i.test(vi)) {
            issues.push({code: 'VI_PLACEHOLDER', severity: 'warn', msg: 'Vi placeholder'});
        }
        for (const re of GLUED_VI) {
            if (re.test(vi)) {
                issues.push({code: 'VI_GLUE', severity: 'error', msg: `Vi dính chữ / cắt cụt: ${vi.slice(0, 48)}…`});
                break;
            }
        }
        for (const rule of VI_SUFFIX_CORRUPT) {
            if (rule.re.test(vi)) {
                issues.push({code: rule.code, severity: 'error', msg: rule.msg});
                break;
            }
        }
        for (const rule of VI_SEMANTIC_BAD) {
            if (rule.re.test(vi)) {
                issues.push({code: rule.code, severity: 'error', msg: rule.msg});
                break;
            }
        }
        if (vi.trim() === e.title.trim()) {
            issues.push({code: 'VI_UNTRANSLATED', severity: 'warn', msg: 'Vi trùng nguyên EN title'});
        }
    }

    if (!e.equation && /\s=\s/.test((e.desc.split(/[;@]/)[0] ?? e.desc))) {
        issues.push({
            code: 'EQ_PARSE_FAIL',
            severity: 'error',
            msg: 'Có dấu = nhưng không parse được equation — title/LaTeX lệch'
        });
    }
    if (e.equation) {
        if (/×[A-Za-z(]/.test(e.equation)) {
            issues.push({code: 'EQ_TIMES_GLUE', severity: 'error', msg: 'Equation: thiếu space sau ×'});
        }
        if (hasEqWordGlue(e.equation)) {
            issues.push({code: 'EQ_WORD_GLUE', severity: 'warn', msg: 'Equation: token dính chữ (camelCase)'});
        }
        issues.push(...hasKatexIssues(e.equation));
    }

    for (const rule of EN_ISSUES) {
        if (rule.re.test(e.desc)) {
            issues.push({code: rule.code, severity: 'error', msg: rule.msg});
        }
    }
    if (hasEnMojibake(e.desc)) {
        issues.push({code: 'EN_MOJIBAKE', severity: 'error', msg: 'Ký tự lỗi encoding trong desc EN'});
    }

    const ab = acronymFromTitle(e.title);
    if (ab && ab.length >= 6 && e.title.length > 40) {
        issues.push({
            code: 'ABBREV_LONG',
            severity: 'info',
            msg: `Viết tắt auto dài (${ab}) — nên thêm EN_TITLE_ABBREV`
        });
    }

    return issues;
}

function groupForNum(num) {
    return REVIEW_GROUPS.find((g) => num >= g.start && num <= g.end);
}

const numsInCatalog = new Set(entries.map((e) => e.num));
for (let n = 1; n <= REVIEW_TOTAL; n++) {
    if (!numsInCatalog.has(n)) {
        console.error(`FATAL: catalog thiếu #${n}`);
        process.exit(1);
    }
}

const byGroup = REVIEW_GROUPS.map((group) => {
    const slice = entries.filter((e) => e.num >= group.start && e.num <= group.end);
    const rows = slice.map((e) => ({
        num: e.num,
        title: e.title.slice(0, 55),
        issues: auditEntry(e),
    }));
    const errors = rows.filter((r) => r.issues.some((i) => i.severity === 'error')).length;
    const warns = rows.filter((r) => r.issues.some((i) => i.severity === 'warn')).length;
    const reserved = rows.filter((r) => r.issues.some((i) => i.code === 'RESERVED')).length;
    const clean = rows.filter((r) => r.issues.every((i) => i.severity === 'info' || i.code === 'RESERVED')).length;
    return {...group, rows, stats: {total: slice.length, errors, warns, reserved, clean}};
});

const args = process.argv.slice(2);
const groupArg =
    args.find((a) => a.startsWith('--group='))?.split('=')[1]
    ?? (args.includes('--group') ? args[args.indexOf('--group') + 1] : null)
    ?? (args.includes('--phase') ? args[args.indexOf('--phase') + 1] : null);
const all = args.includes('--all');

if (groupArg) {
    const g = byGroup.find((x) => x.id === +groupArg);
    if (!g) {
        console.error(`Group 1–${GROUP_COUNT}`);
        process.exit(1);
    }
    console.log(JSON.stringify(g, null, 2));
    process.exit(g.stats.errors > 0 || g.stats.warns > 0 ? 2 : 0);
}

if (all) {
    console.log(JSON.stringify(byGroup.map(({rows, ...rest}) => rest), null, 2));
    process.exit(byGroup.some((g) => g.stats.errors > 0 || g.stats.warns > 0) ? 2 : 0);
}

console.log(`Formula i18n review — ${GROUP_COUNT} group (G1–G10 = 26, G11–G20 = 25), total ${REVIEW_TOTAL}\n`);
console.log('| Group | Range | Count | Errors | Warns | Reserved | Clean |');
console.log('|-------|-------|-------|--------|-------|----------|-------|');
for (const g of byGroup) {
    console.log(
        `| G${g.id} | #${g.start}–${g.end} | ${g.stats.total} | ${g.stats.errors} | ${g.stats.warns} | ${g.stats.reserved} | ${g.stats.clean} |`,
    );
}
const tot = byGroup.reduce(
    (a, g) => ({
        errors: a.errors + g.stats.errors,
        warns: a.warns + g.stats.warns,
        reserved: a.reserved + g.stats.reserved,
    }),
    {errors: 0, warns: 0, reserved: 0},
);
console.log(`\nTổng: errors=${tot.errors} warns=${tot.warns} reserved=${tot.reserved}`);
console.log('Chi tiết: node audit-formula-phase-review.mjs --group N');
process.exit(tot.errors > 0 || tot.warns > 0 ? 2 : 0);
