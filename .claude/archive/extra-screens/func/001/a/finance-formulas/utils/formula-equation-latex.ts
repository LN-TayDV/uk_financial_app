/**
 * Convert catalog plain-text equations → LaTeX (rendered via KaTeX in FormulaMath).
 */

const GREEK: Record<string, string> = {
    'σ': '\\sigma',
    'β': '\\beta',
    'Δ': '\\Delta',
    'α': '\\alpha',
    'γ': '\\gamma',
    'ρ': '\\rho',
    'μ': '\\mu',
    'π': '\\pi',
    'δ': '\\delta',
    'Π': '\\Pi',
    'λ': '\\lambda',
};

const SUBSCRIPT_TOKENS: Record<string, string> = {
    Pi: 'P_i',
    Ri: 'R_i',
    Wi: 'W_i',
    Wd: 'W_d',
    We: 'W_e',
    Wp: 'W_p',
    Kd: 'K_d',
    Ke: 'K_e',
    Kp: 'K_p',
    Covij: 'Cov_{ij}',
    CFt: 'CF_t',
    CPI0: 'CPI_0',
    CPI1: 'CPI_1',
    RRR: 'RRR',
    βU: 'β_U',
    βL: 'β_L',
    βl: 'β_L',
    Pref: 'D_p',
};

const MATH_FUNCTIONS = ['ln', 'log', 'exp', 'max', 'min'];

/** Từ khóa hàm toán — không bọc \\mathrm{…} */
const MATH_WORDS = new Set([
    'sum', 'min', 'max', 'exp', 'log', 'ln', 'sin', 'cos', 'tan', 'det', 'dim', 'arg', 'deg', 'mod', 'inf', 'lim',
]);

function toMathrmPhrase(phrase: string): string {
    if (phrase.includes('\\mathrm')) return phrase;
    return `\\mathrm{${phrase.replace(/ /g, '\\ ')}}`;
}

/** "Capital structure", "EBIT sweep" — math mode cần \\mathrm{…\\ …}. */
function wrapProsePhrases(s: string): string {
    let out = s;
    const wrap = (re: RegExp) => {
        out = out.replace(re, (match, phrase, offset) => {
            if (typeof offset === 'number' && offset > 0 && out[offset - 1] === '\\') return match;
            return toMathrmPhrase(phrase);
        });
    };
    wrap(/\b([A-Z]{2,}(?: [a-z]+)+)\b/g);
    wrap(/\b([A-Z][a-z]+(?: [a-z]+)+)\b/g);
    return out;
}

function convertLowercasePhrases(s: string): string {
    return s.replace(/\b([a-z]+(?: [a-z]+){1,6})\b/g, (phrase) => {
        if (/^(mod|exp|ln|log|max|min|beg|end)$/.test(phrase)) return phrase;
        const parts = phrase.split(' ');
        if (parts.some((p) => MATH_WORDS.has(p))) return phrase;
        return `\\mathrm{${phrase.replace(/ /g, '\\ ')}}`;
    });
}

/** Wrap Title Case phrases inside \\dfrac{…}{…} braces (balanced `{}`). */
function wrapInsideFractions(s: string): string {
    let out = '';
    let i = 0;
    while (i < s.length) {
        const marker = s.indexOf('\\dfrac{', i);
        if (marker < 0) {
            out += s.slice(i);
            break;
        }
        out += s.slice(i, marker);
        const numStart = marker + 7;
        const numEnd = readBalanced(s, numStart);
        if (numEnd < 0) {
            out += s.slice(marker);
            break;
        }
        const denMarker = numEnd + 1;
        if (s[denMarker] !== '{') {
            out += s.slice(marker);
            break;
        }
        const denStart = denMarker + 1;
        const denEnd = readBalanced(s, denStart);
        if (denEnd < 0) {
            out += s.slice(marker);
            break;
        }
        const num = s.slice(numStart, numEnd);
        const den = s.slice(denStart, denEnd);
        const wrap = (part: string) => {
            let p = part;
            p = p.replace(/\b([A-Z][A-Za-z]*(?: [A-Z][A-Za-z]*)+)\b/g, (phrase) => {
                if (/^(NPV|IRR|WACC|ROE|ROA|EPS|DSO|DPO|OCF|EBIT|FCFF|CAPM|APR|EAR|CPI|RRR|SMM|CPR|VaR|IFRS|DuPont)\b/.test(phrase)) {
                    return phrase;
                }
                if (phrase.includes('\\mathrm')) return phrase;
                return `\\mathrm{${phrase.replace(/ /g, '\\ ')}}`;
            });
            return p;
        };
        out += `\\dfrac{${wrap(num)}}{${wrap(den)}}`;
        i = denEnd + 1;
    }
    return out;
}

function readBalanced(s: string, start: number): number {
    if (s[start] !== '{') return -1;
    let depth = 0;
    for (let i = start; i < s.length; i++) {
        if (s[i] === '{') depth++;
        else if (s[i] === '}') {
            depth--;
            if (depth === 0) return i;
        }
    }
    return -1;
}

/** `\Sigma`, `\min`, … + optional sub/sup scripts. */
function readLatexCommandForward(s: string, backslashIdx: number): string {
    let i = backslashIdx + 1;
    while (i < s.length && /[A-Za-z]/.test(s[i]!)) i++;
    if (i < s.length && s[i] === '{') {
        const end = readBalanced(s, i);
        if (end >= 0) i = end + 1;
    }
    while (i < s.length && (s[i] === '_' || s[i] === '^')) {
        i++;
        if (i < s.length && s[i] === '{') {
            const end = readBalanced(s, i);
            if (end < 0) break;
            i = end + 1;
        } else if (i < s.length && /[A-Za-z0-9]/.test(s[i]!)) {
            i++;
        } else {
            break;
        }
    }
    return s.slice(backslashIdx, i);
}

function consumeSubSupForward(s: string, i: number): number {
    while (i < s.length && (s[i] === '^' || s[i] === '_')) {
        i++;
        if (i < s.length && s[i] === '{') {
            const end = readBalanced(s, i);
            if (end < 0) break;
            i = end + 1;
        } else if (i < s.length && /[A-Za-z0-9]/.test(s[i]!)) {
            i++;
        } else {
            break;
        }
    }
    return i;
}

function scanFractionSide(s: string, slashIdx: number, side: 'left' | 'right'): string {
    if (side === 'right') {
        let i = slashIdx + 1;
        while (i < s.length && /\s/.test(s[i]!)) i++;
        if (i >= s.length) return '';
        const start = i;
        if (s[i] === '\\') {
            return readLatexCommandForward(s, i);
        }
        if (s[i] === '(' || s[i] === '[') {
            const open = s[i]!;
            const close = open === '(' ? ')' : ']';
            let depth = 1;
            i++;
            while (i < s.length && depth > 0) {
                if (s[i] === open) depth++;
                else if (s[i] === close) depth--;
                i++;
            }
            i = consumeSubSupForward(s, i);
            return s.slice(start, i);
        }
        while (i < s.length) {
            const ch = s[i]!;
            if (/[A-Za-z0-9.]/.test(ch)) {
                i++;
                continue;
            }
            if (ch === '{') {
                const end = readBalanced(s, i);
                if (end < 0) break;
                i = end + 1;
                continue;
            }
            if (ch === '_' || ch === '^') {
                i++;
                if (i < s.length && s[i] === '{') {
                    const end = readBalanced(s, i);
                    if (end < 0) break;
                    i = end + 1;
                }
                continue;
            }
            break;
        }
        let result = s.slice(start, i);
        while (i < s.length && s[i] === '(') {
            const open = i;
            let depth = 1;
            i++;
            while (i < s.length && depth > 0) {
                if (s[i] === '(') depth++;
                else if (s[i] === ')') depth--;
                i++;
            }
            result += s.slice(open, i);
        }
        i = consumeSubSupForward(s, i);
        return s.slice(start, i);
    }

    let endIdx = slashIdx;
    while (endIdx > 0 && /\s/.test(s[endIdx - 1]!)) endIdx--;
    if (endIdx <= 0) return '';
    let i = endIdx - 1;
    let leftStart = endIdx;
    const factors: string[] = [];
    while (i >= 0) {
        while (i >= 0 && /\s/.test(s[i]!)) i--;
        if (i < 0) break;
        const ch = s[i]!;
        if (ch === '+' || ch === '=') break;
        if (ch === '-' && (i === 0 || /[\s(+=]/.test(s[i - 1]!))) break;
        if (ch === '[' || ch === ']') break;
        if (ch === '(') {
            i--;
            continue;
        }

        if (ch === ')' || ch === ']') {
            const close = ch;
            const open = close === ')' ? '(' : ']';
            let depth = 1;
            const groupEnd = i + 1;
            i--;
            while (i >= 0 && depth > 0) {
                if (s[i] === close) depth++;
                else if (s[i] === open) depth--;
                i--;
            }
            leftStart = Math.min(leftStart, i + 1);
            factors.unshift(s.slice(i + 1, groupEnd));
            continue;
        }

        const tokenEnd = i + 1;
        while (i >= 0) {
            const c = s[i]!;
            if (/[A-Za-z0-9.]/.test(c)) {
                i--;
                continue;
            }
            if (c === '}') {
                const braceStart = readBalancedReverse(s, i);
                if (braceStart < 0) break;
                i = braceStart - 1;
                continue;
            }
            if (c === '_' || c === '^') {
                i--;
                continue;
            }
            break;
        }
        if (i >= 0 && s[i] === '\\') {
            i--;
        }
        leftStart = Math.min(leftStart, i + 1);
        const token = s.slice(i + 1, tokenEnd);
        if (!token) break;
        factors.unshift(token);
    }
    return s.slice(leftStart, endIdx);
}

function readBalancedReverse(s: string, closeIdx: number): number {
    if (s[closeIdx] !== '}') return -1;
    let depth = 0;
    for (let i = closeIdx; i >= 0; i--) {
        if (s[i] === '}') depth++;
        else if (s[i] === '{') {
            depth--;
            if (depth === 0) return i;
        }
    }
    return -1;
}

function shouldSkipFractionNumerator(num: string): boolean {
    const core = num.replace(/\([^()]*\)/g, '').replace(/\[[^\]]*\]/g, '');
    return /=/.test(core);
}

function hasBalancedParens(s: string): boolean {
    let depth = 0;
    for (const ch of s) {
        if (ch === '(') depth++;
        else if (ch === ')') depth--;
        if (depth < 0) return false;
    }
    return depth === 0;
}

function convertCoefficientRatios(s: string): string {
    return s.replace(
        /(\d+\.?\d*)\(([A-Za-z][A-Za-z0-9]*\/[A-Za-z][A-Za-z0-9]*)\)/g,
        (_m, coef, ratio) => {
            const slash = ratio.indexOf('/');
            return `${coef}\\,\\dfrac{${ratio.slice(0, slash)}}{${ratio.slice(slash + 1)}}`;
        },
    );
}

/** (WC/TA) không có hệ số — Altman, tỷ số tài chính. */
function convertParenRatios(s: string): string {
    return s.replace(/(?<![a-zA-Z0-9.])(\([A-Za-z][A-Za-z0-9]*\/[A-Za-z][A-Za-z0-9]*\))/g, (_m, wrapped) => {
        const ratio = wrapped.slice(1, -1);
        const slash = ratio.indexOf('/');
        return `\\dfrac{${ratio.slice(0, slash)}}{${ratio.slice(slash + 1)}}`;
    });
}

function convertSummationDiscountFractions(s: string): string {
    let out = s;
    out = out.replace(
        /\\sum\s+([A-Za-z][A-Za-z0-9_{}]*)\/\(([^()]+)\)\^([A-Za-z0-9]+)/g,
        (_m, num, den, exp) => `\\sum \\dfrac{${num}}{(${den})^{${exp}}}`,
    );
    out = out.replace(
        /\\sum\s+\(([^()]+)\)\^(\{[^}]+\}|[A-Za-z0-9]+)\s*\/\s*\(([^()]+)\)/g,
        (_m, inner, exp, den) => `\\sum \\dfrac{(${inner})^{${exp}}}{(${den})}`,
    );
    return out;
}

function convertSlashFractions(s: string, depth = 0): string {
    if (depth > 32) return s;
    let out = s;
    let changed = true;
    let passes = 0;
    while (changed && passes < 64) {
        passes++;
        changed = false;
        for (let i = 0; i < out.length; i++) {
            if (out[i] !== '/') continue;
            const num = scanFractionSide(out, i, 'left');
            const den = scanFractionSide(out, i, 'right');
            if (!num || !den) continue;
            if (shouldSkipFractionNumerator(num)) continue;
            if (!hasBalancedParens(num) || !hasBalancedParens(den)) continue;
            const sumPrefix = num.match(/^\\sum\s+/)?.[0] ?? '';
            const coreNum = sumPrefix ? num.slice(sumPrefix.length).trim() : num.trim();
            const coreDen = den.trim();
            if (!coreNum) continue;
            let leftEnd = i;
            while (leftEnd > 0 && /\s/.test(out[leftEnd - 1]!)) leftEnd--;
            let start = leftEnd - num.length;
            if (out.slice(start, leftEnd) !== num) {
                start = out.lastIndexOf(num, leftEnd);
            }
            if (start < 0 || out.slice(start, leftEnd) !== num) continue;
            let denStart = i + 1;
            while (denStart < out.length && /\s/.test(out[denStart]!)) denStart++;
            const end = denStart + den.length;
            if (out.slice(denStart, end) !== den) continue;
            const next = `${out.slice(0, start)}${sumPrefix}\\dfrac{${convertSlashFractions(coreNum, depth + 1)}}{${convertSlashFractions(coreDen, depth + 1)}}${out.slice(end)}`;
            if (next === out) continue;
            out = next;
            changed = true;
            break;
        }
    }
    return out;
}

/** β̂, x̄, Ȳ — ký hiệu thống kê (BKM) trước khi expand Greek. */
function convertStatisticalNotation(s: string): string {
    return s
        .replace(/β̂/g, '\\hat{\\beta}')
        .replace(/α̂/g, '\\hat{\\alpha}')
        .replace(/x̄/g, '\\bar{x}')
        .replace(/X̄/g, '\\bar{X}')
        .replace(/Ȳ/g, '\\bar{Y}')
        .replace(/R̄/g, '\\bar{R}');
}

function convertParenSlashExpr(s: string): string {
    return s.replace(/\(([^()]+)\)\/([A-Za-z0-9_{}^*σβρμλΣ]+)/g, (_m, num, den) => `\\dfrac{(${num})}{${den}}`);
}

/** `(R_0-R_d)(D/E)` → `(R_0-R_d) \\times \\dfrac{D}{E}`. */
function convertImplicitMultiply(s: string): string {
    return s
        .replace(/\)\s*\\dfrac/g, ') \\times \\dfrac')
        .replace(/\)\s*\(/g, ') \\times (');
}

function convertFractions(s: string): string {
    const convertExpr = (expr: string) =>
        convertSlashFractions(
            convertImplicitMultiply(
                convertSummationDiscountFractions(
                    convertParenSlashExpr(convertParenRatios(convertCoefficientRatios(expr))),
                ),
            ),
        );
    const eqIdx = s.indexOf(' = ');
    if (eqIdx >= 0) {
        const lhs = s.slice(0, eqIdx);
        const rhs = s.slice(eqIdx + 3);
        return `${convertExpr(lhs)} = ${convertExpr(rhs)}`;
    }
    return convertExpr(s);
}

function convertPercentDelta(s: string): string {
    return s.replace(/%Δ([A-Za-z]+)/g, (_, word) => `\\%\\Delta\\mathrm{${word}}`);
}

/** `%ΔEBIT / %ΔSales`, `E_y = %ΔQ/%ΔY` — tránh `\dfrac{…}{\\}`. */
function convertPercentDeltaRatios(s: string): string {
    return s.replace(
        /%Δ([A-Za-z]+)\s*\/\s*%Δ([A-Za-z]+)/g,
        (_, num, den) => `\\dfrac{\\%\\Delta\\mathrm{${num}}}{\\%\\Delta\\mathrm{${den}}}`,
    );
}

function convertDeltaPrefix(s: string): string {
    return s
        .replace(/Δ([A-Z])_\{/g, '\\Delta $1_{')
        .replace(/Δ([ty])(?![a-zA-Z_{])/g, '\\Delta $1')
        .replace(/Δ([A-Z][A-Za-z]+)/g, (_, word) => `\\Delta\\mathrm{${word}}`)
        .replace(/Δ([A-Z])(?![a-zA-Z_{])/g, (_, letter) => `\\Delta ${letter}`);
}

/** `|PV(CF^-)|`, `|CF_0|` — trước convertBrackets. */
function convertAbsoluteValue(s: string): string {
    let out = '';
    let i = 0;
    while (i < s.length) {
        if (s[i] !== '|') {
            out += s[i];
            i++;
            continue;
        }
        let j = i + 1;
        let depth = 0;
        while (j < s.length) {
            const ch = s[j]!;
            if (ch === '(') depth++;
            else if (ch === ')') depth--;
            else if (ch === '|' && depth === 0) break;
            j++;
        }
        if (j >= s.length) {
            out += s[i];
            i++;
            continue;
        }
        out += `\\left| ${s.slice(i + 1, j)} \\right|`;
        i = j + 1;
    }
    return out;
}

/** `min{t : Σ … ≥ 0}` — ký hiệu tập hợp Payback / DPP. */
function convertMinSetNotation(s: string): string {
    let result = '';
    let i = 0;
    while (i < s.length) {
        const idx = s.indexOf('min{', i);
        if (idx < 0) {
            result += s.slice(i);
            break;
        }
        result += s.slice(i, idx);
        const openBrace = idx + 3;
        const closeBrace = readBalanced(s, openBrace);
        if (closeBrace < 0) {
            result += s.slice(idx);
            break;
        }
        const inner = s.slice(openBrace + 1, closeBrace);
        const colonIdx = inner.indexOf(':');
        if (colonIdx < 0) {
            result += s.slice(idx, closeBrace + 1);
            i = closeBrace + 1;
            continue;
        }
        const varName = inner.slice(0, colonIdx).trim();
        const condition = inner.slice(colonIdx + 1).trim();
        result += `\\min_{${varName}} \\{${condition}\\}`;
        i = closeBrace + 1;
    }
    return result;
}

/** βU, σp, μ —Greek + letter subscript before generic Greek expansion. */
function convertGreekLetterSubscripts(s: string): string {
    let out = s
        .replace(/σ²/g, 'σ^{2}')
        .replace(/β²/g, 'β^{2}')
        .replace(/σ_(\d+)/g, 'σ_$1')
        .replace(/ρ/g, 'ρ');
    for (const ch of Object.keys(GREEK)) {
        if (ch === 'ρ') continue;
        out = out.replace(new RegExp(`${ch}([A-Za-z])`, 'g'), `${ch}_$1`);
    }
    return out;
}

/**
 * Σ = tổng (\\sum) hoặc ma trận hiệp phương sai (\\Sigma) — BKM portfolio notation.
 */
function convertSigmaAndSummation(s: string): string {
    let out = s;
    out = out.replace(/Σ_\{([^}]*=[^}]+)\}/g, '\\sum_{$1}');
    out = out.replace(/Σ_\{([^}]+)\}/g, '\\Sigma_{$1}');
    out = out.replace(/(\w+\^T\s*)Σ(\s*\w)/g, '$1\\Sigma$2');
    out = out.replace(/Σ\s*\^{-1}/g, '\\Sigma^{-1}');
    out = out.replace(/([δΔ])\s*×\s*Σ(\s*×\s*w\b)/g, '$1 \\times \\Sigma$2');
    out = out.replace(/([δΔ])\s*×\s*Σ(\s*w\b)/g, '$1 \\times \\Sigma$2');
    out = out.replace(/([δΔ]\s*)Σ(\s*×\s*w\b)/g, '$1\\Sigma$2');
    out = out.replace(/([δΔ]\s*)Σ(\s*w\b)/g, '$1\\Sigma$2');
    // Ma trận hiệp phương sai được scale: λ^2 Σ, μ^2 Σ, …
    out = out.replace(/\^(\{?\d+\}?)\s*Σ(\s*$)/g, '^$1 \\Sigma$2');
    out = out.replace(/Σ/g, '\\sum ');
    return out;
}

function normalizeWeightStarSubscripts(s: string): string {
    return s.replace(/([A-Za-z0-9])\^\*_\{/g, '$1^{*}_{');
}

function convertArgMinMax(s: string): string {
    return s.replace(/\bargmin\b/g, '\\arg\\min').replace(/\bargmax\b/g, '\\arg\\max');
}

function convertRoots(s: string): string {
    return s
        .replace(/\bsqrt\s*\(([^)]+)\)/gi, (_, inner) => `√(${inner})`)
        .replace(/√\[([^\]]+)\]/g, '\\sqrt{$1}')
        .replace(/∛\(([^)]+)\)/g, '\\sqrt[3]{$1}')
        .replace(/√\(([^)]+)\)/g, '\\sqrt{$1}')
        .replace(/√([A-Za-z0-9_]+)/g, '\\sqrt{$1}');
}

function convertGreek(s: string): string {
    let out = s;
    for (const [ch, tex] of Object.entries(GREEK)) {
        out = out.split(ch).join(tex);
    }
    return out;
}

/** After \\beta expansion: \\beta_U from β_U placeholder —fix doubled underscores. */
function normalizeGreekLatexSubscripts(s: string): string {
    return s.replace(/\\(sigma|beta|alpha|gamma|Delta|mu|pi)_([A-Za-z0-9]+)/g, '\\$1_{$2}');
}

function convertSuperscripts(s: string): string {
    let out = s
        .replace(/Wi²/g, 'W_i^{2}')
        .replace(/²/g, '^{2}')
        .replace(/³/g, '^{3}');
    out = out.replace(/\^\(([^)]+)\)/g, '^{$1}');
    out = out.replace(/\^([+\-])(?![0-9{])/g, '^{$1}');
    out = out.replace(/\^(-?\d+)/g, '^{$1}');
    out = out.replace(/\^([a-zA-Z]+)/g, '^{$1}');
    return out;
}

function convertOperators(s: string): string {
    return s
        .replace(/>=/g, ' \\geq ')
        .replace(/<=/g, ' \\leq ')
        .replace(/≥/g, ' \\geq ')
        .replace(/≤/g, ' \\leq ')
        .replace(/(?<=[A-Za-z0-9_)\]])\*(?=[A-Za-z0-9_(])/g, ' \\times ')
        .replace(/×/g, ' \\times ')
        .replace(/∈/g, ' \\in ')
        .replace(/≈/g, ' \\approx ')
        .replace(/(?<!\\)%/g, '\\%');
}

function convertNamedSubscripts(s: string): string {
    let out = s;
    for (const [token, latex] of Object.entries(SUBSCRIPT_TOKENS)) {
        out = out.replace(new RegExp(`\\b${token}\\b`, 'g'), latex);
    }
    return out;
}

/** Không đụng ký hiệu sau `\\` — tránh \\Pi → \\P_i. */
function replaceUnlessLatexCmd(s: string, re: RegExp, build: (match: string, ...groups: string[]) => string): string {
    return s.replace(re, (match, ...args) => {
        const offset = args[args.length - 2] as number;
        if (typeof offset === 'number' && offset > 0 && s[offset - 1] === '\\') return match;
        const groups = args.slice(0, -2) as string[];
        return build(match, ...groups);
    });
}

/** P1, D0 —uppercase + digit. */
function convertNumericSubscripts(s: string): string {
    return replaceUnlessLatexCmd(s, /\b([A-Z])(\d+)\b/g, (_m, letter, digit) => `${letter}_{${digit}}`);
}

/** Rf, Rm, Ru, Dp, Pp, Tc, Td, Tcg —letter + lowercase suffix. */
function convertLetterSubscripts(s: string): string {
    let out = s;
    out = replaceUnlessLatexCmd(out, /\bR([a-z])\b/g, (_m, g1) => `R_${g1}`);
    out = replaceUnlessLatexCmd(out, /\bW([a-z])\b/g, (_m, g1) => `W_${g1}`);
    out = replaceUnlessLatexCmd(out, /\bD([a-z])\b/g, (_m, g1) => `D_${g1}`);
    out = replaceUnlessLatexCmd(out, /\bP([a-z])\b/g, (_m, g1) => `P_${g1}`);
    out = replaceUnlessLatexCmd(out, /\bT([a-z]{1,3})\b/g, (_m, g1) => `T_${g1}`);
    out = replaceUnlessLatexCmd(out, /\bK([a-z])\b/g, (_m, g1) => `K_${g1}`);
    return out;
}

function convertMathFunctions(s: string): string {
    let out = s;
    for (const fn of MATH_FUNCTIONS) {
        out = out.replace(new RegExp(`\\b${fn}\\(`, 'g'), `\\${fn}(`);
    }
    out = out.replace(/\be\^\{/g, '\\mathrm{e}^{');
    return out;
}

function convertFunctions(s: string): string {
    const sub = (inner: string) =>
        convertLetterSubscripts(convertNumericSubscripts(convertNamedSubscripts(inner)));
    return s
        .replace(/\bVar\(([^)]+)\)/g, (_, inner) => `\\operatorname{Var}(${sub(inner)})`)
        .replace(/\bCov\(([^)]+)\)/g, (_, inner) => `\\operatorname{Cov}(${sub(inner)})`)
        .replace(/\bE\(([^)]+)\)/g, (_, inner) => `\\mathrm{E}(${sub(inner)})`);
}

/** "Levered Beta", "Tax Rate" →\\mathrm{Levered\\ Beta}. */
function wrapMultiWordIdentifiers(s: string): string {
    return s.replace(/\b([A-Z][A-Za-z]*(?: [A-Z][A-Za-z]*)+)\b/g, (match, phrase, offset) => {
        if (typeof offset === 'number' && offset > 0 && s[offset - 1] === '\\') return match;
        if (/^(Ross|CFA|BMA|RWJ|BKM|Hull|DuPont|CAPM|APR|EAR|NPV|IRR|MIRR|PI|DSO|DPO|ROE|ROA|EPS|WACC|APV|UFCF|OCF|CFFA|NWC|NCS|EBIT|FCFF|NOPAT|PV|FV|PMT|YTM|CPR|SMM|GBM|VaR|EL|LGD|EAD|PD|CPR|IFRS)\b/.test(phrase)) {
            return phrase;
        }
        return `\\mathrm{${phrase.replace(/ /g, '\\ ')}}`;
    });
}

const TEXT_TOKENS = [
    'Variance', 'Debt', 'Sales', 'Interest', 'Shares', 'Inventory', 'Price',
    'Contribution', 'Beginning', 'Ending', 'Coupon', 'Face', 'Value', 'Capital',
    'Income', 'Equity', 'Preferred', 'Dividends', 'Depreciation', 'Taxes',
    'Salvage', 'Book', 'Cost', 'Demand', 'Lead', 'Time', 'Target', 'Current',
    'Portfolio', 'Asset', 'Turnover', 'Margin', 'Profit', 'Perpetuity', 'Annuity',
    'Due', 'Growing', 'Continuous', 'Compounding', 'Duration', 'Modified', 'ModDur', 'Convexity', 'Sharpe',
    'Yield', 'Return', 'Growth', 'Retention', 'Payout', 'Sustainable', 'Payback',
    'Discounted', 'Incremental', 'Operating', 'Leverage', 'Unlevered', 'Levered',
    'Beta', 'Shield', 'Period', 'Receivable', 'Payable', 'Reorder', 'Point',
    'Outflows', 'Inflows', 'Spread', 'Stress', 'Scenario', 'Expected', 'Credit',
    'Prepayment', 'Rate', 'Weighted', 'Average', 'Maturity', 'Coupon',
    'Liabilities', 'Capex', 'Nominal', 'Inflation', 'Taxable', 'Paid',
    'Cumulative', 'Distributions', 'Inflows', 'Investment', 'Requirement',
];

function wrapTextTokens(s: string): string {
    let out = s;
    for (const token of TEXT_TOKENS) {
        if (out.includes(`\\mathrm{${token}`)) continue;
        out = out.replace(new RegExp(`\\b${token}\\b`, 'g'), `\\mathrm{${token}}`);
    }
    return out;
}

function convertBrackets(s: string): string {
    const mark = '__SQRTIDX__';
    let out = s.replace(/\\sqrt\[(\d+)\]/g, `${mark}$1__END__`);
    out = out.replace(/\[/g, '\\left[').replace(/\]/g, '\\right]');
    return out.replace(new RegExp(`${mark}(\\d+)__END__`, 'g'), '\\sqrt[$1]');
}

const VIETNAMESE_RE =
    /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i;

/** Biểu thức toán không có dấu `=` (vd. `(P1-P0+D)/P0`, `√Variance`) — vẫn render KaTeX. */
function looksLikeMathExpression(s: string): boolean {
    if (/=/.test(s)) return true;
    if (/[σβΔαγρμπλΣ√∑^_]/.test(s)) return true;
    if (/\\[a-zA-Z{([]/.test(s)) return true;
    if (/√|Σ|∑|×|≥|≤|≈|∈/.test(s)) return true;
    if (/[<>=≤≥]\s*[\d.]+/.test(s)) return true;
    if (/[+\-×*/^()]/.test(s) && /[A-Za-z0-9σβΔα_{}]/.test(s)) return true;
    if (
        /\b(Cov|Var|ln|exp|sqrt|max|min|argmin|argmax|NPV|IRR|MIRR|WACC|EBIT|ROE|ROA|EPS|HPR|EAR|APR|YTM|FCF|FCFF|OCF|NWC|NOPAT|EVA|DSO|DPO|PI|PMT|FV|PV)\b/i.test(
            s,
        )
    ) {
        return true;
    }
    if (/^\([^)]+\)\s*[\/×*]/.test(s)) return true;
    return false;
}

/** Bỏ nhãn "IRR: …" khi vế phải là biểu thức toán hợp lệ. */
export function extractRenderableEquation(raw: string): string {
    const s = raw.trim();
    if (!s) return '';

    const colon = s.match(/^([^:=]+):\s+(.+)$/s);
    if (!colon) return s;

    const lhs = colon[1]!.trim();
    const rhs = colon[2]!.trim();

    if (/^Compare\b/i.test(lhs)) return s;
    if (/\bvs\b/i.test(rhs)) return s;
    if (/=/.test(rhs) || /[σβΔαΣ\\^_]/.test(rhs)) {
        if (lhs.split(/\s+/).length <= 4 && !/→/.test(lhs)) return rhs;
    }
    return s;
}

/** Chuỗi mô tả nghiệp vụ — không đưa qua KaTeX (tránh render lỗi / italic lạ). */
export function isProseEquation(raw: string): boolean {
    const s = extractRenderableEquation(raw);
    if (!s) return true;

    if (VIETNAMESE_RE.test(s)) return true;
    if (/→|…|\.\.\./.test(s)) return true;
    if (/\bvs\.?\b/i.test(s)) return true;
    if (/#\d+/.test(s)) return true;
    if (/\bfrom\b/i.test(s)) return true;
    if (/^Compare\b/i.test(s)) return true;
    if (/@/.test(s)) return true;
    if (/IntegratedAnalysis|ScenarioEngine\b/i.test(s)) return true;

    if (!looksLikeMathExpression(s)) return true;

    if (/=\s*f\([^)]*\)/i.test(s) && /shields|distress|UFCF|level/i.test(s)) return true;

    return false;
}

export function equationToLatex(raw: string): string {
    if (!raw?.trim()) return '';
    if (isProseEquation(raw)) return '';
    let s = extractRenderableEquation(raw.trim());

    s = s.replace(/&/g, '\\&');
    s = s.replace(/½/g, '\\frac{1}{2}');
    s = s.replace(/×(?=[A-Za-zα-ωΑ-ΩβσΔ])/g, '× ');
    s = convertPercentDeltaRatios(s);
    s = convertPercentDelta(s);
    s = convertDeltaPrefix(s);
    s = convertStatisticalNotation(s);
    s = convertGreekLetterSubscripts(s);
    s = convertArgMinMax(s);
    s = convertMinSetNotation(s);
    s = convertSigmaAndSummation(s);
    s = convertRoots(s);
    s = convertLowercasePhrases(s);
    s = convertFractions(s);
    s = convertAbsoluteValue(s);
    s = wrapInsideFractions(s);
    s = convertNamedSubscripts(s);
    s = convertFunctions(s);
    s = convertGreek(s);
    s = normalizeGreekLatexSubscripts(s);
    s = convertLetterSubscripts(s);
    s = convertNumericSubscripts(s);
    s = convertSuperscripts(s);
    s = normalizeWeightStarSubscripts(s);
    s = convertMathFunctions(s);
    s = convertOperators(s);
    s = wrapProsePhrases(s);
    s = wrapMultiWordIdentifiers(s);
    s = wrapTextTokens(s);
    s = convertBrackets(s);

    return s.replace(/\s{2,}/g, ' ').trim();
}
