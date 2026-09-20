/**
 * GhÃ©p / tÃ¡ch ngÃ y-giá» trong editor cáº·p â€” port datetimeeditor-ko.ext
 */
import dayjs from 'dayjs';
import customParseFormat from 'dayjs/plugin/customParseFormat';
import {
    VI_DATE_DISPLAY_FORMAT,
    VI_DATE_VALUE_FORMAT,
    VI_DATETIME_DISPLAY_FORMAT,
    VI_DATETIME_VALUE_FORMAT,
} from './datepicker-config';

dayjs.extend(customParseFormat);

/** Äá»‹nh dáº¡ng chá»‰ giá» (khÃ´ng ngÃ y) */
const TIME_FORMAT: string = 'H:mm:ss';

const PARSE_DATE_FORMATS = [
    VI_DATETIME_VALUE_FORMAT,
    VI_DATETIME_DISPLAY_FORMAT,
    VI_DATE_VALUE_FORMAT,
    VI_DATE_DISPLAY_FORMAT,
];

function parseDateTimeValue(value: string): dayjs.Dayjs | null {
    for (const format of PARSE_DATE_FORMATS) {
        const parsed = dayjs(value, format, true);
        if (parsed.isValid()) {
            return parsed;
        }
    }
    return null;
}

/** Chuá»—i cÃ³ pháº§n ngÃ y (dáº¥u /) */
export function isExistDate(val: string): boolean {
    return val.indexOf('/') > 0;
}

/** Chuá»—i cÃ³ pháº§n giá» (dáº¥u :) */
export function isExistTime(val: string): boolean {
    return val.indexOf(':') > 0;
}

/** Suy Ä‘á»‹nh dáº¡ng dayjs tá»« chuá»—i ngÆ°á»i dÃ¹ng nháº­p */
export function getDateTimePairFormat(val: string): string {
    const parsed = parseDateTimeValue(val.trim());
    if (!parsed?.isValid()) {
        if (isExistTime(val) && !isExistDate(val)) {
            return TIME_FORMAT;
        }
        return '';
    }
    const hasTime = isExistTime(val);
    const hasDate = isExistDate(val);
    if (hasDate && hasTime) {
        const useDisplay = val.trim().match(/^\d{1,2}\/\d{1,2}\/\d{4}/);
        return useDisplay ? VI_DATETIME_DISPLAY_FORMAT : VI_DATETIME_VALUE_FORMAT;
    }
    if (hasDate) {
        const useDisplay = val.trim().match(/^\d{1,2}\/\d{1,2}\/\d{4}/);
        return useDisplay ? VI_DATE_DISPLAY_FORMAT : VI_DATE_VALUE_FORMAT;
    }
    if (hasTime) {
        return TIME_FORMAT;
    }
    return '';
}

export function parseDatePart(value: string | null | undefined): string {
    if (!value?.trim() || !isExistDate(value)) {
        return '';
    }
    const parsed = parseDateTimeValue(value.trim());
    return parsed?.isValid() ? parsed.format(VI_DATE_VALUE_FORMAT) : '';
}

export function parseTimePart(value: string | null | undefined): string {
    if (!value?.trim() || !isExistTime(value)) {
        return '';
    }
    const format = getDateTimePairFormat(value);
    if (!format) {
        return '';
    }
    if (format === TIME_FORMAT || (!format.includes('Y') && !format.includes('D'))) {
        const parts: string[] = value.trim().split(' ');
        const source = parts.length === 2 ? parts[1]! : parts[0]!;
        const parsed = dayjs(source, TIME_FORMAT, true);
        return parsed.isValid() ? parsed.format(TIME_FORMAT) : '';
    }
    const parsed = dayjs(value.trim(), format, true);
    return parsed.isValid() ? parsed.format(TIME_FORMAT) : '';
}

/** GhÃ©p pháº§n ngÃ y vÃ  giá» thÃ nh má»™t chuá»—i giÃ¡ trá»‹ */
export function combineDateTime(date: string, time: string): string {
    const d: string = date.trim().replace(/-/g, '/');
    const t: string = time.trim();
    if (!d && !t) {
        return '';
    }
    if (!d) {
        return t;
    }
    if (!t) {
        return d;
    }
    const parts: string[] = t.split(':');
    const normalizedTime: string =
        parts.length === 2 ? `${parts[0]}:${parts[1]}:00` : parts.length >= 3 ? t : t;
    return `${d} ${normalizedTime}`;
}

export const common_ui_datepicker_datetime_pair_utils = {
    combineDateTime,
    getDateTimePairFormat,
    isExistDate,
    isExistTime,
    parseDatePart,
    parseTimePart,
} as const;
