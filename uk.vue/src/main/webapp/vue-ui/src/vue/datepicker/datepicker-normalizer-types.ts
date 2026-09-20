/**
 * datepicker-ko-ext DatePickerNormalizer  Ekiểu/hằng
 */

/** cssRanger  EchềEđịnh class CSS cho ô năm/tháng/ngày (tương đương KO cssRanger) */
export type CssRanger = Record<string, any> | any[];

/** Kết quả parse chuỗi ngày */
export interface ParsedDate {
    year: number;
    month: number;
    date?: number;
}

/** Options nội bềEUK datepicker */
export interface DatepickerOptions {
    format?: string;
    mutedClass?: string;
    pickedClass?: string;
    disabledClass?: string;
    monthsShort?: string[];
}

/** Callback khi đổi tooltip năm (tương thích jQuery Deferred .done) */
export interface FuncChangeYearOnTooltip {
    (year: number): { done: (cb: () => void) => void };
}

/** Tô màu cssRanger  EvềEtrí view prev/current/next */
export enum ViewLocation {
    PREV,
    CURRENT,
    NEXT,
}

/** Thao tác DOM nội bềEUK datepicker  Edùng $() sau ensureDatepicker() */
export function jq(selector: any): JQuery {
    return $(selector as string | Element | Document | Window);
}

/** Hằng format ngày (tương đương KO DatePickerNormalizer) */
export const DATEPICKER_FORMAT = {
    NAMESPACE: 'datepicker',
    YEARS: 'years',
    MONTHS: 'months',
    DAYS: 'days',
    WEEK: 'week',
    PICKER: ' picker',
    YEAR: 'year',
    MONTH: 'month',
    DAY: 'day',
    YEAR_TEXT: ' năm',
    MONTH_TEXT: '',
    PERIOD_TEXT: ' tài chính',
    Y: 'YYYY',
    YM: 'YYYY/MM',
    YMD: 'YYYY/MM/DD',
    SPLITTER: '/',
} as const;
