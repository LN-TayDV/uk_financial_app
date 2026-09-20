/**
 * Định dạng theo formatId — clock / duration
 */
import {minutesBased} from './minutesbased';

export type ClockFormatId = 'Clock_Short_HM' | 'ClockDay_Short_HM';
export type DurationFormatId = 'Time_Short_HM';
export type FormatId = ClockFormatId | DurationFormatId;

/** date-time-ko-ext / time binding tham chiếu */
export function byId(formatId: FormatId, value: number): string {
    switch (formatId) {
        case 'Clock_Short_HM':
        case 'ClockDay_Short_HM':
            return minutesBased.clock.create(value).formatById(formatId);
        case 'Time_Short_HM':
            return minutesBased.duration.create(value).formatById(formatId);
        default:
            throw new Error(`Định dạng không hỗ trợ: ${formatId}`);
    }
}

export const format = {byId};

/** Bề mặt global công khai (window.nts.uk — được registerNtsUkGlobals tham chiếu. Không được xóa) */
export const common_time_format_by_id = {
    byId,
    format,
} as const;
