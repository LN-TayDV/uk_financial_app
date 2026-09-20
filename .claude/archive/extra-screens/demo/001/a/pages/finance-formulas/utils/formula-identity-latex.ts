import {equationToLatex} from '@view/demo/001/a/pages/finance-formulas/utils/formula-equation-latex';

/** LaTeX middle dot — `{}` tránh `\cdotp`, `\cdotE`, … */
const LATEX_CDOT = '\\cdot{}';

/** LaTeX thin space between `\text{}` fragments */
const LATEX_THIN_SPACE = '\\ ';

const MATH_TOKEN =
    /^(?:Δ[A-Z][A-Za-z]*|[A-Z]{2,}|[A-Z][a-z]?|[PRCDTEKW][0-9]+|β|σ|α|γ|ρ|μ|π|%\s*Δ|\d+(?:\.\d+)?)$/;

const HAS_MATH =
    /Δ[A-Z]|β|σ|α|γ|ρ|μ|π|[A-Z]\d+|\d+\s*\/\s*\d+|×|√|Σ|_\{|\\|[+\-*/^=]|%\s*Δ/;

const MATH_PHRASE =
    /^(?:E\([^)]+\)|Var\([^)]+\)|Cov\([^)]+\)|[A-ZΔ][A-Za-z0-9Δ/+\-*'βσαγρμπ()]+)$/;

/** Hậu tố catalog/param: "… (CR)", "… (CA)" */
const TRAILING_ABBREV = /^(.+?)\s*\(([A-Z][A-Za-z0-9]{0,8})\)\s*$/;

function escapeLatexText(text: string): string {
    return text
        .replace(/\\/g, '\\textbackslash{}')
        .replace(/([{}#%&_$])/g, '\\$1')
        .replace(/~/g, '\\textasciicircum{}')
        .replace(/\^/g, '\\textasciicircum{}');
}

function hasNonAscii(text: string): boolean {
    return /[^\x00-\x7F]/.test(text);
}

function joinLatexParts(parts: string[]): string {
    return parts
        .filter(Boolean)
        .join(LATEX_THIN_SPACE)
        .replace(/\s+/g, ' ')
        .trim();
}

function tokenToLatex(token: string): string {
    const t = token.trim();
    if (!t) return '';
    if (t === '·' || t === '·') return LATEX_CDOT;

    if (hasNonAscii(t)) {
        return `\\text{${escapeLatexText(t)}}`;
    }

    if (MATH_PHRASE.test(t)) {
        const converted = equationToLatex(t);
        if (converted && converted !== t) return converted;
    }

    if (MATH_TOKEN.test(t) || HAS_MATH.test(t)) {
        const converted = equationToLatex(t);
        if (converted && converted !== t) return converted;
        if (/^[A-ZΔ][A-Z0-9Δ/+\-*'βσαγρμπ]{0,11}$/i.test(t)) {
            return `\\mathrm{${t}}`;
        }
    }

    return `\\text{${escapeLatexText(t)}}`;
}

function tokenToLatexMathPhrase(phrase: string): string {
    const t = phrase.trim();
    if (!t) return '';
    if (hasNonAscii(t)) {
        return `\\text{${escapeLatexText(t)}}`;
    }
    const converted = equationToLatex(t);
    if (converted && converted !== t) return converted;
    if (MATH_TOKEN.test(t)) return tokenToLatex(t);
    return `\\mathrm{${t.replace(/ /g, '\\ ')}}`;
}

function splitTrailingAbbrev(text: string): { body: string; abbrev: string | null } {
    const m = text.trim().match(TRAILING_ABBREV);
    if (!m) return {body: text.trim(), abbrev: null};
    return {body: m[1].trim(), abbrev: m[2]};
}

/** Một khối \\text{…} — giữ khoảng trắng tiếng Việt / tiếng Anh mô tả */
function convertPlainTextBlock(text: string): string {
    return `\\text{${escapeLatexText(text.trim())}}`;
}

/** Vi + hậu tố (CR) — prose một khối, khoảng cách trước (ABBREV) */
function convertViWithTrailingAbbrev(body: string, abbrev: string): string {
    return joinLatexParts([
        convertPlainTextBlock(body),
        `\\text{(}${tokenToLatexMathPhrase(abbrev)}\\text{)}`,
    ]);
}

function needsTokenizedProse(text: string): boolean {
    const {body, abbrev} = splitTrailingAbbrev(text);
    const core = abbrev ? body : text.trim();

    if (HAS_MATH.test(core)) return true;
    if (/\b[A-Z]{2,}\b/.test(core)) return true;
    if (/[A-Z][a-z]?/.test(core) && /\b[A-Z][a-z]+\b/.test(core)) return true;
    return false;
}

function convertTokenizedProse(text: string): string {
    const parts = text.trim().split(/(\s+|(?=[,;()])|(?<=[,;()]))/);
    const out: string[] = [];
    for (const part of parts) {
        if (!part || /^\s+$/.test(part)) continue;
        if (/^[,;()]$/.test(part)) {
            out.push(`\\text{${part}}`);
            continue;
        }
        out.push(tokenToLatex(part));
    }
    return joinLatexParts(out);
}

/**
 * Prose identity (Vi / mô tả) — ưu tiên một khối \\text{} để không dính chữ.
 */
function convertProse(text: string): string {
    const trimmed = text.trim();
    if (!trimmed) return '';

    const {body, abbrev} = splitTrailingAbbrev(trimmed);
    if (abbrev && hasNonAscii(body)) {
        return convertViWithTrailingAbbrev(body, abbrev);
    }

    if (!needsTokenizedProse(trimmed)) {
        return convertPlainTextBlock(trimmed);
    }

    if (abbrev) {
        return joinLatexParts([
            convertTokenizedProse(body),
            `\\text{(}${tokenToLatexMathPhrase(abbrev)}\\text{)}`,
        ]);
    }

    return convertTokenizedProse(trimmed);
}

/** `Wi (trọng số)` · `E(Rp) (lợi suất kỳ vọng)` */
function convertGlossarySegment(segment: string): string {
    const t = segment.trim();
    if (!t) return '';

    const glossOpen = t.lastIndexOf(' (');
    if (glossOpen > 0 && t.endsWith(')')) {
        const abbrev = t.slice(0, glossOpen).trim();
        const gloss = t.slice(glossOpen + 2, -1).trim();
        const glossLatex = hasNonAscii(gloss)
            ? convertPlainTextBlock(gloss)
            : convertProse(gloss);
        return `${tokenToLatexMathPhrase(abbrev)}\\text{ (}${glossLatex}\\text{)}`;
    }

    return convertProse(t);
}

function convertDotSeparated(line: string): string {
    return line
        .split(/\s·\s/)
        .map(convertGlossarySegment)
        .filter(Boolean)
        .join(` ${LATEX_CDOT} `);
}

/**
 * Chuyển dòng identity (headline / vi / chip) → LaTeX inline.
 */
export function identityLineToLatex(line: string): string {
    const trimmed = line?.trim();
    if (!trimmed) return '';

    const dotNumMatch = trimmed.match(/^(\d+)\s·\s(.+)$/);
    if (dotNumMatch) {
        return joinLatexParts([
            tokenToLatex(dotNumMatch[1]),
            LATEX_CDOT,
            identityLineToLatex(dotNumMatch[2]),
        ]);
    }

    const colonIdx = trimmed.indexOf(' : ');
    if (colonIdx > 0) {
        const left = trimmed.slice(0, colonIdx).trim();
        const right = trimmed.slice(colonIdx + 3).trim();
        return joinLatexParts([
            tokenToLatexMathPhrase(left),
            '\\text{:}',
            convertProse(right),
        ]);
    }

    if (trimmed.includes(' · ')) {
        return convertDotSeparated(trimmed);
    }

    return convertProse(trimmed);
}

/** Dòng phụ tiếng Việt — cùng pipeline với headline (hỗ trợ ` · `, gloss ngoặc). */
export function identityViToLatex(vi: string, wrappedInParens = false): string {
    const core = vi.trim().replace(/^\((.*)\)$/s, '$1').trim();
    const latex = identityLineToLatex(core);
    return wrappedInParens ? `\\text{(}${latex}\\text{)}` : latex;
}
