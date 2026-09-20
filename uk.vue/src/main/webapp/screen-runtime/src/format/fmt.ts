/**
 * Format helpers FN (SoT R-fmt-01…03) — wrap vue-ui `formatNumber` (vi-VN).
 * Format tại VM trước bind grid; table* không có formatter SoT.
 */
import {formatNumber} from '../../../vue-ui/src/number';

function emptyDash(value: unknown): string | null {
    if (value === null || value === undefined || value === '') {
        return '—';
    }
    return null;
}

/** Số thường — `decimals` chữ số thập phân */
export function fmtNum(value: unknown, decimals = 0): string {
    const empty = emptyDash(value);
    if (empty) return empty;
    const n = typeof value === 'number' ? value : Number(value);
    if (!Number.isFinite(n)) return '—';
    const rounded = Number(n.toFixed(decimals));
    return formatNumber(rounded, {decimallength: decimals});
}

/** Tiền / số lớn — mặc định 0 lẻ (VND) */
export function fmtMoney(value: unknown, decimals = 0): string {
    return fmtNum(value, decimals);
}

/** Phần trăm đã là % (vd 12.5 → "12,5%") — không ×100 */
export function fmtPct(value: unknown, decimals = 1): string {
    const empty = emptyDash(value);
    if (empty) return empty;
    const n = typeof value === 'number' ? value : Number(value);
    if (!Number.isFinite(n)) return '—';
    const rounded = Number(n.toFixed(decimals));
    return `${formatNumber(rounded, {decimallength: decimals})}%`;
}

/** Tỷ lệ (ROE, Current…) — mặc định 2 lẻ */
export function fmtRatio(value: unknown, decimals = 2): string {
    return fmtNum(value, decimals);
}

/**
 * CAGR năm từ chuỗi tháng (DSO/DPO…): (end/start)^(12/(n−1)) − 1.
 * Trả % đã scale (vd 14.7); null nếu không hợp lệ / |CAGR| > 500 (chống số khổng lồ).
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

/** Hiển thị CAGR: `+14,7%/năm` — không số khổng lồ */
export function fmtCagr(value: unknown, decimals = 1): string {
    if (value === null || value === undefined || typeof value !== 'number' || !Number.isFinite(value)) {
        return '—';
    }
    if (Math.abs(value) > 500) return '—';
    const sign = value > 0 ? '+' : '';
    return `${sign}${fmtNum(value, decimals)}%/năm`;
}

export type GridColumnLike = {
    key?: string;
    field?: string;
    format?: string | null;
};

/**
 * Bắt cột grid có `format` (PROMPT 3) — gọi khi đăng ký columns.
 * @throws nếu thiếu format
 */
export function ensureGridColumnFormats(columns: ReadonlyArray<GridColumnLike>): void {
    const missing = columns.filter((c) => !c.format);
    if (missing.length === 0) return;
    const keys = missing.map((c) => c.key ?? c.field ?? '?').join(', ');
    throw new Error(`[fn-screen-shell] Grid columns missing format: ${keys}`);
}
