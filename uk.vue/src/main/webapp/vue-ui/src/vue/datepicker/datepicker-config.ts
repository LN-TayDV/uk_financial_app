/**
 * datepicker-ko-ext init â€” giáº£i dateFormat / type / ISOFormat
 */
import {getISOFormat} from '@/time/format-basic';
import {viLocale} from '@/locale/vi';

/** Hiá»ƒn thá»‹ ngÆ°á»i Viá»‡t â€” input / calendar */
export const VI_DATE_DISPLAY_FORMAT = viLocale.time.displayDate;
/** LÆ°u model / API â€” tÆ°Æ¡ng thÃ­ch legacy */
export const VI_DATE_VALUE_FORMAT = viLocale.time.valueDate;
export const VI_YEAR_MONTH_DISPLAY_FORMAT = viLocale.time.displayYearMonth;
export const VI_YEAR_MONTH_VALUE_FORMAT = viLocale.time.valueYearMonth;
export const VI_DATETIME_DISPLAY_FORMAT = `${viLocale.time.displayDate} H:mm:ss`;
export const VI_DATETIME_VALUE_FORMAT = `${viLocale.time.valueDate} H:mm:ss`;

export interface DatePickerFormatConfig {
    dateFormat: string;
    valueFormat: string;
    isoFormat: string;
    hasDayOfWeek: boolean;
    dayOfWeekFormat: string;
    dayOfWeekInputClass: '' | 'short-day' | 'long-day';
    fiscalYear: boolean;
    yearMonthPicker: boolean;
    /** Ch? YYYY ? hi?n th? suffix n?m/n?m tai chinh */
    yearOnlyPicker: boolean;
}

export interface ResolveDatePickerFormatsOptions {
    type?: string;
    dateFormat?: string;
    valueFormat?: string;
    fiscalYear?: boolean;
}

/** KO init ? ghi ?e dateFormat / valueFormat theo type */
export function resolveDatePickerFormats(options: ResolveDatePickerFormatsOptions): DatePickerFormatConfig {
    let dateFormat: string = options.dateFormat ?? VI_DATE_DISPLAY_FORMAT;
    let valueFormat: string = options.valueFormat ?? VI_DATE_VALUE_FORMAT;
    let fiscalYear: boolean = options.fiscalYear ?? false;
    const type: string = options.type ?? '';

    if (type === 'yearmonth') {
        dateFormat = 'yearmonth';
        valueFormat = 'YYYYMM';
    } else if (type === 'year') {
        dateFormat = 'YYYY';
        valueFormat = 'YYYY';
    } else if (type === 'fiscalYear') {
        dateFormat = 'YYYY';
        valueFormat = 'YYYY';
        fiscalYear = true;
    } else if (type === 'dateWeek') {
        dateFormat = `${VI_DATE_DISPLAY_FORMAT} ddd`;
        valueFormat = VI_DATE_VALUE_FORMAT;
    } else if (type === 'dateWeekFull') {
        dateFormat = `${VI_DATE_DISPLAY_FORMAT} dddd`;
        valueFormat = VI_DATE_VALUE_FORMAT;
    }

    let isoFormat: string = getISOFormat(dateFormat);
    const hasDayOfWeek: boolean = isoFormat.includes('ddd');
    const dayOfWeekFormat: string = isoFormat.replace(/[^d]/g, '');
    // KO: ch? b? ch? d th??ng ? ph?n th? (gi? DD)
    isoFormat = isoFormat.replace(/d/g, '').trim();

    const dayOfWeekInputClass: '' | 'short-day' | 'long-day' = hasDayOfWeek
        ? dayOfWeekFormat.length > 3
            ? 'long-day'
            : 'short-day'
        : '';

    return {
        dateFormat,
        valueFormat,
        isoFormat,
        hasDayOfWeek,
        dayOfWeekFormat,
        dayOfWeekInputClass,
        fiscalYear,
        yearMonthPicker: type === 'yearmonth',
        yearOnlyPicker: isoFormat === 'YYYY',
    };
}

export type DatePickerValueType = 'string' | 'number' | 'date' | 'moment';

export function inferDatePickerValueType(
    value: string | Date | null | undefined,
    explicit?: string,
): DatePickerValueType {
    if (explicit === 'string' || explicit === 'number' || explicit === 'date' || explicit === 'moment') {
        return explicit;
    }
    if (value instanceof Date) {
        return 'date';
    }
    if (typeof value === 'number') {
        return 'number';
    }
    return 'string';
}

export function normalizeDatePickerStringValue(value: string | Date | null): string | null {
    if (value == null) {
        return null;
    }
    if (value instanceof Date) {
        const y: number = value.getFullYear();
        const m: string = String(value.getMonth() + 1).padStart(2, '0');
        const d: string = String(value.getDate()).padStart(2, '0');
        return `${y}/${m}/${d}`;
    }
    return value;
}

export const common_ui_datepicker_datepicker_config = {
    inferDatePickerValueType,
    normalizeDatePickerStringValue,
    resolveDatePickerFormats,
} as const;
