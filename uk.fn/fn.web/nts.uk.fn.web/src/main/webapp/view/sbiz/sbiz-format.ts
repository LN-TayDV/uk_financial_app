/**
 * SBIZ — money/number display. Standalone (not cbm-format.ts): the Screen Mapping doc's own
 * guidance is to reuse *shapes* from CBM, not literal CBM-local files, for this new domain.
 */
export type FmtCell = {text: string; neg: boolean};

export function fmtMoney(v: unknown, digits = 0): FmtCell {
    const n = Number(v);
    if (!Number.isFinite(n)) return {text: '—', neg: false};
    const abs = Math.abs(n).toLocaleString('vi-VN', {maximumFractionDigits: digits});
    return n < 0 ? {text: `(${abs} ₫)`, neg: true} : {text: `${abs} ₫`, neg: false};
}

export function fmtUnits(v: unknown, digits = 2): FmtCell {
    const n = Number(v);
    if (!Number.isFinite(n)) return {text: '—', neg: false};
    return {text: n.toLocaleString('vi-VN', {maximumFractionDigits: digits}), neg: n < 0};
}

export function fmtPct(v: unknown, digits = 1): FmtCell {
    const n = Number(v);
    if (!Number.isFinite(n)) return {text: '—', neg: false};
    return {text: `${(n * 100).toLocaleString('vi-VN', {maximumFractionDigits: digits})}%`, neg: n < 0};
}
