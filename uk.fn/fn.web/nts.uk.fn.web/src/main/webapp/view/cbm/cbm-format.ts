/**
 * CBM money / % display — right-align in CSS; negatives = red + (abs).
 */

export type FmtCell = { text: string; neg: boolean };

const PCT_IDS = new Set([
    'gross_margin_pct',
    'pnl_m_gm_pct',
    'rev_gm_pct',
    'val_cap_rate_r1',
    'val_ownership_r1',
    'ratio_profit_margin',
    'ratio_roe',
]);

export function isPctMetric(metricId: unknown): boolean {
    const id = String(metricId ?? '');
    return PCT_IDS.has(id) || id.includes('gm_pct') || id.includes('_pct');
}

export function fmtPct(v: unknown, digits = 2): FmtCell {
    const n = Number(v);
    if (!Number.isFinite(n)) return {text: '—', neg: false};
    return {
        text: `${(n * 100).toLocaleString('vi-VN', {maximumFractionDigits: digits})}%`,
        neg: n < 0,
    };
}

export function fmtMoney(v: unknown, digits = 2): FmtCell {
    const n = Number(v);
    if (!Number.isFinite(n)) return {text: '—', neg: false};
    const abs = Math.abs(n).toLocaleString('vi-VN', {maximumFractionDigits: digits});
    if (n < 0) return {text: `(${abs})`, neg: true};
    return {text: abs, neg: false};
}

/** Metric-aware formatter for live engine / catalog tables. */
export function fmtMetric(metricId: unknown, v: unknown): FmtCell {
    if (isPctMetric(metricId)) return fmtPct(v);
    const n = Number(v);
    if (Number.isFinite(n) && Math.abs(n) > 0 && Math.abs(n) < 1 && !String(metricId).includes('fte')) {
        // unit fractions already handled via isPctMetric; keep raw small amounts as money
    }
    return fmtMoney(v);
}

export function fmtCatalogValue(v: number | null | undefined): string {
    return fmtCatalogCell(v).text;
}

export function fmtCatalogCell(v: number | null | undefined): FmtCell {
    if (v == null || !Number.isFinite(v)) return {text: '—', neg: false};
    const abs = Math.abs(v);
    if (abs > 0 && abs < 1) return fmtPct(v);
    return fmtMoney(v);
}
