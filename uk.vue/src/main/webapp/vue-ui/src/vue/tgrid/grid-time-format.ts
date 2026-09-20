/** TGrid time cell â€EparseTime / display (StandardTimeWithDay, Clock) */
import * as text from '../../text/string-ops';
import {parseTime} from '../../time/parse-time';

/** Stored / displayed HH:mm (pad hours â€Ecatalog 09:30) */
export function normalizeGridTimeStore(v: any): string {
    const s = String(v ?? '').trim();
    if (!s) return '';
    const r = parseTime(s);
    if (!r.success) return s;
    const hours = text.padLeft(String(Math.abs(r.hours)), '0', 2);
    const minutes = text.padLeft(String(r.minutes), '0', 2);
    return `${r.minus ? '-' : ''}${hours}:${minutes}`;
}

/** Display â€Enormalize when parseable, else raw (invalid demo values) */
export function formatGridTimeDisplay(v: any): string {
    const s = String(v ?? '').trim();
    if (!s) return '';
    const r = parseTime(s);
    if (r.success) return normalizeGridTimeStore(s);
    return s;
}

export const common_ui_tgrid_grid_time_format = {
    formatGridTimeDisplay,
    normalizeGridTimeStore,
} as const;
