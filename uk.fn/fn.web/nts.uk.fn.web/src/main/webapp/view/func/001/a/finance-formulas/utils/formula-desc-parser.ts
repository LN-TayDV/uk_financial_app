/** Parse catalog `desc` into human-readable title + equation for UI. */
export type ParsedFormulaDesc = {
    title: string;
    equation: string | null;
    note: string | null;
    reserved: boolean;
};

const NOTE_SEP = /[;@]/;

function openParens(s: string): number {
    return (s.match(/\(/g) ?? []).length - (s.match(/\)/g) ?? []).length;
}

/** Split "Title = eq" or "Title: eq" (catalog legacy; bỏ qua `:` trong ngoặc). */
function splitTitleEquation(main: string): { title: string; equation: string | null } {
    const eqIdx = main.indexOf(' = ');
    if (eqIdx >= 0) {
        const title = main.slice(0, eqIdx).trim();
        if (openParens(title) <= 0) {
            return {
                title,
                equation: main.slice(eqIdx + 3).trim(),
            };
        }
    }
    for (let i = 0; i < main.length - 1; i++) {
        if (main.slice(i, i + 2) !== ': ') continue;
        const title = main.slice(0, i).trim();
        if (openParens(title) > 0) continue;
        const rhs = main.slice(i + 2).trim().replace(/\.\s*$/, '');
        if (/^(multiply|typically|delegates|call on|should be|higher EPS|apply return|scale covariance|Rebalance trade)/i.test(rhs)) {
            continue;
        }
        if (!/[=+\-×*/^()]|Σ|√|ln\b|exp\b|e\^|\bCov\b|\bVar\b|≈|>=|<=/i.test(rhs) && rhs.split(/\s+/).length > 5) {
            continue;
        }
        if (/[+\-×]|^[\d(A-Z]|\bEBIT\b|\bNPV\b/i.test(rhs)) {
            return {title, equation: rhs};
        }
    }
    return {title: main, equation: null};
}

export function parseFormulaDesc(desc: string): ParsedFormulaDesc {
    if (desc.startsWith('(reserved')) {
        return {title: desc, equation: null, note: null, reserved: true};
    }

    const notePart = desc.match(/;\s*(.+)/)?.[1]?.split('@param')[0]?.trim() ?? null;
    const main = desc.split(NOTE_SEP)[0]?.trim() ?? desc;
    const {title, equation} = splitTitleEquation(main);

    return {title, equation, note: notePart, reserved: false};
}

/** Search helper —matches #, title, equation, raw desc, class. */
export function formulaEntryMatchesQuery(
    entry: { num: number; desc: string; javaClass: string },
    query: string,
): boolean {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    const parsed = parseFormulaDesc(entry.desc);
    return (
        String(entry.num).includes(q)
        || entry.desc.toLowerCase().includes(q)
        || parsed.title.toLowerCase().includes(q)
        || (parsed.equation?.toLowerCase().includes(q) ?? false)
        || entry.javaClass.toLowerCase().includes(q)
    );
}
