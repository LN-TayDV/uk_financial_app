/** tgrid.ts ti.isZero / hideZero for display */
import type {TGridColumn} from './types';

export function isZeroValue(value: any, columnKey: string, dataType?: string): boolean {
    if (value == null || value === '') return false;
    const dt = dataType?.toLowerCase();
    if (dt === 'number' || dt === 'integer' || dt === 'decimal') {
        const n = Number(value);
        return !Number.isNaN(n) && n === 0;
    }
    if (dt === 'time') {
        const s = String(value).trim();
        return s === '0:00' || s === '00:00' || s === '0' || s === '00:00:00';
    }
    const n = Number(value);
    if (!Number.isNaN(n) && n === 0) return true;
    return String(value).trim() === '0';
}

export function formatDisplayValue(
    value: any,
    col: TGridColumn,
    hideZero: boolean,
    formatter?: (v: any, row: Record<string, any>) => string,
    row?: Record<string, any>,
): string {
    if (hideZero && isZeroValue(value, col.key, col.dataType)) return '';
    if (formatter && row) return formatter(value, row);
    if (col.formatter && row) return col.formatter(value, row);
    if (value == null) return '';
    return String(value);
}

/** Global export surface */
export const common_ui_tgrid_tgrid_display_utils = {
    formatDisplayValue,
    isZeroValue,
} as const;
