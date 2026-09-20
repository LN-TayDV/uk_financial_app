/**
 * datepicker-ko-ext DatePickerNormalizer â€Ekiá»ƒu/háº±ng
 */

/** cssRanger â€Echá»EÄ‘á»‹nh class CSS cho Ã´ nÄƒm/thÃ¡ng/ngÃ y (tÆ°Æ¡ng Ä‘Æ°Æ¡ng KO cssRanger) */
export type CssRanger = Record<string, any> | any[];

/** Káº¿t quáº£ parse chuá»—i ngÃ y */
export interface ParsedDate {
    year: number;
    month: number;
    date?: number;
}

/** Options ná»™i bá»EUK datepicker */
export interface DatepickerOptions {
    format?: string;
    mutedClass?: string;
    pickedClass?: string;
    disabledClass?: string;
    monthsShort?: string[];
}

/** Callback khi Ä‘á»•i tooltip nÄƒm (tÆ°Æ¡ng thÃ­ch jQuery Deferred .done) */
export interface FuncChangeYearOnTooltip {
    (year: number): { done: (cb: () => void) => void };
}

/** TÃ´ mÃ u cssRanger â€Evá»EtrÃ­ view prev/current/next */
export enum ViewLocation {
    PREV,
    CURRENT,
    NEXT,
}

/** Thao tÃ¡c DOM ná»™i bá»EUK datepicker â€EdÃ¹ng $() sau ensureDatepicker() */
export function jq(selector: any): JQuery {
    return $(selector as string | Element | Document | Window);
}

/** Háº±ng format ngÃ y (tÆ°Æ¡ng Ä‘Æ°Æ¡ng KO DatePickerNormalizer) */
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
    YEAR_TEXT: ' nÄƒm',
    MONTH_TEXT: '',
    PERIOD_TEXT: ' tÃ i chÃ­nh',
    Y: 'YYYY',
    YM: 'YYYY/MM',
    YMD: 'YYYY/MM/DD',
    SPLITTER: '/',
} as const;
