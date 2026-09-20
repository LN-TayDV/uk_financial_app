/**
 * Format helpers FN (SoT R-fmt-01â€¦03) â€” wrap vue-ui `formatNumber` (vi-VN).
 * Format táº¡i VM trÆ°á»›c bind grid; table* khÃ´ng cÃ³ formatter SoT.
 */
import {formatNumber} from '../../../vue-ui/src/number';

function emptyDash(value: unknown): string | null {
    if (value === null || value === undefined || value === '') {
        return 'â€”';
    }
    return null;
}

/** Sá»‘ thÆ°á»ng â€” `decimals` chá»¯ sá»‘ tháº­p phÃ¢n */
export function fmtNum(value: unknown, decimals = 0): string {
    const empty = emptyDash(value);
    if (empty) return empty;
    const n = typeof value === 'number' ? value : Number(value);
    if (!Number.isFinite(n)) return 'â€”';
    const rounded = Number(n.toFixed(decimals));
    return formatNumber(rounded, {decimallength: decimals});
}

/** Tiá»n / sá»‘ lá»›n â€” máº·c Ä‘á»‹nh 0 láº» (VND) */
export function fmtMoney(value: unknown, decimals = 0): string {
    return fmtNum(value, decimals);
}

/** Pháº§n trÄƒm Ä‘Ã£ lÃ  % (vd 12.5 â†’ "12,5%") â€” khÃ´ng Ã—100 */
export function fmtPct(value: unknown, decimals = 1): string {
    const empty = emptyDash(value);
    if (empty) return empty;
    const n = typeof value === 'number' ? value : Number(value);
    if (!Number.isFinite(n)) return 'â€”';
    const rounded = Number(n.toFixed(decimals));
    return `${formatNumber(rounded, {decimallength: decimals})}%`;
}

/** Tá»· lá»‡ (ROE, Currentâ€¦) â€” máº·c Ä‘á»‹nh 2 láº» */
export function fmtRatio(value: unknown, decimals = 2): string {
    return fmtNum(value, decimals);
}

/**
 * CAGR nÄƒm tá»« chuá»—i thÃ¡ng (DSO/DPOâ€¦): (end/start)^(12/(nâˆ’1)) âˆ’ 1.
 * Tráº£ % Ä‘Ã£ scale (vd 14.7); null náº¿u khÃ´ng há»£p lá»‡ / |CAGR| > 500 (chá»‘ng sá»‘ khá»•ng lá»“).
 */
export function cagrAnnualPercent(series: ReadonlyArray<number>): number | null {
    if (series.length < 2) return null;
    const first = series[0]!;
    const last = series[series.length - 1]!;
    if (!(first > 0) || !(last > 0) || !Number.isFinite(first) || !Number.isFinite(last)) {
        return null;
    }
    const months = series.length - 1;
    const years = months / 12;
    if (!(years > 0)) return null;
    const cagr = (Math.pow(last / first, 1 / years) - 1) * 100;
    if (!Number.isFinite(cagr) || Math.abs(cagr) > 500) return null;
    return cagr;
}

/** Hiá»ƒn thá»‹ CAGR: `+14,7%/nÄƒm` â€” khÃ´ng sá»‘ khá»•ng lá»“ */
export function fmtCagr(value: unknown, decimals = 1): string {
    if (value === null || value === undefined || typeof value !== 'number' || !Number.isFinite(value)) {
        return 'â€”';
    }
    if (Math.abs(value) > 500) return 'â€”';
    const sign = value > 0 ? '+' : '';
    return `${sign}${fmtNum(value, decimals)}%/nÄƒm`;
}

export type GridColumnLike = {
    key?: string;
    field?: string;
    format?: string | null;
};

/**
 * Báº¯t cá»™t grid cÃ³ `format` (PROMPT 3) â€” gá»i khi Ä‘Äƒng kÃ½ columns.
 * @throws náº¿u thiáº¿u format
 */
export function ensureGridColumnFormats(columns: ReadonlyArray<GridColumnLike>): void {
    const missing = columns.filter((c) => !c.format);
    if (missing.length === 0) return;
    const keys = missing.map((c) => c.key ?? c.field ?? '?').join(', ');
    throw new Error(`[fn-screen-shell] Grid columns missing format: ${keys}`);
}
