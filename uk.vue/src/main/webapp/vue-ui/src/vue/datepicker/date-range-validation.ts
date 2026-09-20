/**
 * daterangepicker-ko.ext â€” DateRangeHelper
 */
import dayjs from 'dayjs';
import isSameOrAfter from 'dayjs/plugin/isSameOrAfter';
import {
    VI_DATE_DISPLAY_FORMAT,
    VI_DATE_VALUE_FORMAT,
    VI_YEAR_MONTH_DISPLAY_FORMAT,
    VI_YEAR_MONTH_VALUE_FORMAT,
} from './datepicker-config';

dayjs.extend(isSameOrAfter);

export type DateRangeMaxRange = 'oneMonth' | 'oneYear' | 'threeYear' | 'fiveYear';
export type DateRangeJumpUnit = 'month' | 'year';

export interface DateRangeValidationResult {
    ok: boolean;
    messageId?: string;
    messageParams?: any[];
}

export interface DateRangeJumpResult {
    startDate: string | null;
    endDate: string | null;
}

export interface DateRangeFormats {
    display: string;
    value: string;
}

export function resolveDateRangeFormats(type?: string): DateRangeFormats {
    if (type === 'year') {
        return {display: 'YYYY', value: 'YYYY'};
    }
    if (type === 'yearmonth') {
        return {display: VI_YEAR_MONTH_DISPLAY_FORMAT, value: VI_YEAR_MONTH_VALUE_FORMAT};
    }
    return {display: VI_DATE_DISPLAY_FORMAT, value: VI_DATE_VALUE_FORMAT};
}

/** GiÃ¡ trá»‹ model (YYYY/MM/DD) â€” dÃ¹ng validate / jump */
export function resolveDateRangeFormat(type?: string): string {
    return resolveDateRangeFormats(type).value;
}

function isFullDateFormat(dateFormat: string): boolean {
    return dateFormat === VI_DATE_VALUE_FORMAT || dateFormat === VI_DATE_DISPLAY_FORMAT;
}

function isYearMonthFormat(dateFormat: string): boolean {
    return dateFormat === VI_YEAR_MONTH_VALUE_FORMAT || dateFormat === 'YYYY/MM';
}

function validateYearRange(
    startDate: dayjs.Dayjs,
    endDate: dayjs.Dayjs,
    year: number,
    dateFormat: string,
): boolean {
    let maxDate: dayjs.Dayjs = startDate.clone();
    let unit: dayjs.OpUnitType = 'day';

    if (isFullDateFormat(dateFormat)) {
        const currentDate: number = startDate.date();
        const isEndMonth: boolean = currentDate === startDate.endOf('month').date();
        const isStartMonth: boolean = currentDate === 1;
        maxDate = maxDate.date(1).add(year, 'year');
        if (isStartMonth) {
            maxDate = maxDate.month(maxDate.month() - 1).endOf('month');
        } else if (isEndMonth) {
            maxDate = maxDate.endOf('month').add(-1, 'day');
        } else {
            maxDate = maxDate.date(currentDate - 1);
        }
    } else if (isYearMonthFormat(dateFormat)) {
        maxDate = maxDate.add(year, 'year').add(-1, 'month');
        unit = 'month';
    } else {
        maxDate = maxDate.add(year, 'year');
        unit = 'year';
    }

    return endDate.isAfter(maxDate, unit);
}

export function validateDateRange(
    start: string | null | undefined,
    end: string | null | undefined,
    dateFormat: string,
    rangeName: string,
    maxRange?: DateRangeMaxRange | string | null,
): DateRangeValidationResult {
    const startDate = dayjs(start ?? '', dateFormat);
    const endDate = dayjs(end ?? '', dateFormat);

    if (endDate.isBefore(startDate)) {
        return {ok: false, messageId: 'MsgB_21', messageParams: [rangeName]};
    }
    if (isFullDateFormat(dateFormat) && maxRange === 'oneMonth') {
        if (endDate.isSameOrAfter(startDate.add(31, 'day'))) {
            return {ok: false, messageId: 'MsgB_22', messageParams: [rangeName]};
        }
    } else if (maxRange === 'oneYear' && validateYearRange(startDate, endDate, 1, dateFormat)) {
        return {ok: false, messageId: 'MsgB_23', messageParams: [rangeName]};
    } else if (maxRange === 'threeYear' && validateYearRange(startDate, endDate, 3, dateFormat)) {
        return {ok: false, messageId: 'MsgB_58', messageParams: [rangeName, 3]};
    } else if (maxRange === 'fiveYear' && validateYearRange(startDate, endDate, 5, dateFormat)) {
        return {ok: false, messageId: 'MsgB_57', messageParams: [rangeName]};
    }

    return {ok: true};
}

export function jumpDateRange(
    start: string | null | undefined,
    end: string | null | undefined,
    dateFormat: string,
    isNext: boolean,
    jumpUnit: DateRangeJumpUnit,
): DateRangeJumpResult {
    const delta: number = isNext ? 1 : -1;

    const shift = (current: string): string | null => {
        if (!current?.trim()) {
            return null;
        }
        let d = dayjs(current, dateFormat);
        if (!d.isValid()) {
            return current;
        }
        if (jumpUnit === 'year') {
            d = d.year(d.year() + delta);
        } else {
            const isEndOfMonth: boolean = d.daysInMonth() === d.date();
            d = d.month(d.month() + delta);
            if (isEndOfMonth) {
                d = d.endOf('month');
            }
        }
        return d.format(dateFormat);
    };

    return {
        startDate: start ? shift(start) : null,
        endDate: end ? shift(end) : null,
    };
}

export function resolveEndInitDate(
    start: string | null | undefined,
    end: string | null | undefined,
    dateFormat: string,
): Date | null {
    const startDate = dayjs(start ?? '', dateFormat);
    const endDate = dayjs(end ?? '', dateFormat);

    if (!startDate.isValid()) {
        return null;
    }
    if (!endDate.isValid() || endDate.toDate().getTime() < startDate.toDate().getTime()) {
        return startDate.toDate();
    }
    return endDate.toDate();
}

export const common_ui_datepicker_date_range_validation = {
    jumpDateRange,
    resolveDateRangeFormat,
    resolveDateRangeFormats,
    resolveEndInitDate,
    validateDateRange,
} as const;
