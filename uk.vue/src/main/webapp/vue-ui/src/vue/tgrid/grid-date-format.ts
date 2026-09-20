/** TGrid date cell â€” ti.dateFormat / ramass equivalent */
import {VI_DATE_DISPLAY_FORMAT} from '../datepicker/datepicker-config';

export type DateFormatKind = 'ymd' | 'ym' | 'y' | string;

function normalizeFormatKind(format?: string): DateFormatKind {
    const f = (format ?? 'ymd').toLowerCase();
    if (f === 'y' || f === 'ym' || f === 'ymd') return f;
    if (f.includes('dd/mm') || f.includes('ddmm')) return 'ymd';
    if (f.includes('yyyy/mm/dd') || f.includes('yyyymmdd')) return 'ymd';
    if (f.includes('yyyy/mm') || f.includes('yyyymm')) return 'ym';
    if (f.includes('yyyy')) return 'y';
    return 'ymd';
}

/** display format â€” legacy moment.format(formats[0]) */
export function formatGridDateDisplay(v: any, format?: string): string {
    const s = String(v ?? '').trim();
    if (!s) return '';
    const kind = normalizeFormatKind(format);

    if (kind === 'ymd') {
        if (/^\d{8}$/.test(s)) {
            return `${s.slice(6, 8)}/${s.slice(4, 6)}/${s.slice(0, 4)}`;
        }
        if (/^\d{4}\/\d{1,2}\/\d{1,2}$/.test(s)) {
            const [y, m, d] = s.split('/');
            return `${d.padStart(2, '0')}/${m.padStart(2, '0')}/${y}`;
        }
        return s;
    }
    if (kind === 'ym') {
        if (/^\d{6}$/.test(s)) return `${s.slice(0, 4)}/${s.slice(4, 6)}`;
        return s;
    }
    if (kind === 'y') {
        if (/^\d{4}$/.test(s)) return s;
        return s;
    }
    return s;
}

/** normalize stored value */
export function normalizeGridDateStore(v: any, format?: string): any {
    const s = String(v ?? '').trim();
    if (!s) return '';
    const kind = normalizeFormatKind(format);

    if (kind === 'ymd') {
        if (/^\d{1,2}\/\d{1,2}\/\d{4}$/.test(s)) {
            const [d, m, y] = s.split('/');
            return `${y}${m.padStart(2, '0')}${d.padStart(2, '0')}`;
        }
        if (/^\d{4}\/\d{1,2}\/\d{1,2}$/.test(s)) {
            const [y, m, d] = s.split('/');
            return `${y}${m.padStart(2, '0')}${d.padStart(2, '0')}`;
        }
        return s;
    }
    if (kind === 'ym') {
        if (/^\d{4}\/\d{1,2}$/.test(s)) {
            const [y, m] = s.split('/');
            return `${y}${m.padStart(2, '0')}`;
        }
        return s.replace(/\//g, '');
    }
    return s.replace(/\//g, '');
}

/** datepicker UI â€” dd/MM/yyyy (dayjs: MM = month) */
export function datePickerUiFormat(format?: string): string {
    const kind = normalizeFormatKind(format);
    if (kind === 'y') return 'YYYY';
    if (kind === 'ym') return 'YYYY/MM';
    return VI_DATE_DISPLAY_FORMAT;
}

/** Global export surface window.nts.uk â€” registerNtsUkGlobals used by do not remove */
export const common_ui_tgrid_grid_date_format = {
    datePickerUiFormat,
    formatGridDateDisplay,
    normalizeGridDateStore,
} as const;
