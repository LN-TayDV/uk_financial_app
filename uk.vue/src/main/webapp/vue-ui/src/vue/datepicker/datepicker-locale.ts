/**
 * UK datepicker â€” locale vi-VN (bootstrap-datepicker + DatePickerNormalizer)
 */
import {viLocale} from '@/locale/vi';

/** MÃ£ locale bootstrap-datepicker */
export const DATEPICKER_LANGUAGE = 'vi-VN' as const;

/** Stock datepicker gáº¯n yearSuffix sau sá»EnÄƒm â€EÄ‘á»Etrá»‘ng, nhÃ£n do datepicker-vi-labels.ts */
export const DATEPICKER_YEAR_SUFFIX = '';

/** Háº­u tá»EnÄƒm tÃ i chÃ­nh (khi fiscalMonth !== 1) â€EdÃ¹ng trong yearText() */
export const DATEPICKER_FISCAL_SUFFIX = ` ${viLocale.datepicker.fiscalYearSuffix}`;

/**
 * Háº­u tá»EthÃ¡ng khi so khá»›p Ã´ thÃ¡ng â€Epháº£i khá»›p monthsShort trong datepicker.vi-VN.js
 * (monthsShort dÃ¹ng sá»Ethuáº§n: '1'..'12')
 */
export const DATEPICKER_MONTH_SUFFIX = '';

export const common_ui_datepicker_datepicker_locale = {
    DATEPICKER_FISCAL_SUFFIX,
    DATEPICKER_LANGUAGE,
    DATEPICKER_MONTH_SUFFIX,
    DATEPICKER_YEAR_SUFFIX,
} as const;
