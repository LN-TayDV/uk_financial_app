/**
 * Validate khoáº£ng ngÃ y-giá» â€” port datetimerangeeditor-ko.ext
 */
import dayjs from 'dayjs';
import customParseFormat from 'dayjs/plugin/customParseFormat';
import {viLocale} from '@/locale/vi';
import {VI_DATETIME_DISPLAY_FORMAT, VI_DATETIME_VALUE_FORMAT,} from './datepicker-config';

dayjs.extend(customParseFormat);

const DATETIME_RANGE_FORMATS = [
    VI_DATETIME_VALUE_FORMAT,
    VI_DATETIME_DISPLAY_FORMAT,
];

export interface DateTimeRangeValidationResult {
    ok: boolean;
    messageId?: string;
    messageParams?: unknown[];
    customMessage?: string;
}

function parseDateTimeRange(value: string | null | undefined): dayjs.Dayjs {
    const raw = value ?? '';
    for (const format of DATETIME_RANGE_FORMATS) {
        const parsed = dayjs(raw, format, true);
        if (parsed.isValid()) {
            return parsed;
        }
    }
    return dayjs(raw, VI_DATETIME_VALUE_FORMAT);
}

function rangeUnitLabel(unit: string): string {
    return viLocale.rangeUnits[unit] ?? unit;
}

export function validateDateTimeRange(
    start: string | null | undefined,
    end: string | null | undefined,
    name: string,
    maxRange: number = 0,
    rangeUnit: string = 'years',
): DateTimeRangeValidationResult {
    const mStart = parseDateTimeRange(start);
    const mEnd = parseDateTimeRange(end);

    if (!mEnd.isValid() || !mStart.isValid()) {
        return {ok: false};
    }
    if (mEnd.isBefore(mStart)) {
        return {ok: false, messageId: 'MsgB_21', messageParams: [name]};
    }
    if (maxRange > 0) {
        const maxEnd = mStart.add(maxRange, rangeUnit as dayjs.ManipulateType);
        if (maxEnd.isBefore(mEnd)) {
            return {
                ok: false,
                customMessage: viLocale.dateRange.maxRangeExceeded(maxRange, rangeUnitLabel(rangeUnit)),
            };
        }
    }
    return {ok: true};
}

export const common_ui_datepicker_datetime_pair_range_validation = {
    validateDateTimeRange,
} as const;
