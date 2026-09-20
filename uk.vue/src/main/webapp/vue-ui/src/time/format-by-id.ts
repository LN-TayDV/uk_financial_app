/**
 * Äá»‹nh dáº¡ng theo formatId â€” clock / duration
 */
import {minutesBased} from './minutesbased';

export type ClockFormatId = 'Clock_Short_HM' | 'ClockDay_Short_HM';
export type DurationFormatId = 'Time_Short_HM';
export type FormatId = ClockFormatId | DurationFormatId;

/** date-time-ko-ext / time binding tham chiáº¿u */
export function byId(formatId: FormatId, value: number): string {
    switch (formatId) {
        case 'Clock_Short_HM':
        case 'ClockDay_Short_HM':
            return minutesBased.clock.create(value).formatById(formatId);
        case 'Time_Short_HM':
            return minutesBased.duration.create(value).formatById(formatId);
        default:
            throw new Error(`Äá»‹nh dáº¡ng khÃ´ng há»— trá»£: ${formatId}`);
    }
}

export const format = {byId};

/** Bá» máº·t global cÃ´ng khai (window.nts.uk â€” Ä‘Æ°á»£c registerNtsUkGlobals tham chiáº¿u. KhÃ´ng Ä‘Æ°á»£c xÃ³a) */
export const common_time_format_by_id = {
    byId,
    format,
} as const;
