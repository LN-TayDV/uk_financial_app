/**
 * UK datepicker — locale vi-VN (bootstrap-datepicker + DatePickerNormalizer)
 */
import {viLocale} from '@/locale/vi';

/** Mã locale bootstrap-datepicker */
export const DATEPICKER_LANGUAGE = 'vi-VN' as const;

/** Stock datepicker gắn yearSuffix sau sềEnăm  EđềEtrống, nhãn do datepicker-vi-labels.ts */
export const DATEPICKER_YEAR_SUFFIX = '';

/** Hậu tềEnăm tài chính (khi fiscalMonth !== 1)  Edùng trọng yearText() */
export const DATEPICKER_FISCAL_SUFFIX = ` ${viLocale.datepicker.fiscalYearSuffix}`;

/**
 * Hậu tềEtháng khi so khớp ô tháng  Ephải khớp monthsShort trọng datepicker.vi-VN.js
 * (monthsShort dùng sềEthuần: '1'..'12')
 */
export const DATEPICKER_MONTH_SUFFIX = '';

export const common_ui_datepicker_datepicker_locale = {
    DATEPICKER_FISCAL_SUFFIX,
    DATEPICKER_LANGUAGE,
    DATEPICKER_MONTH_SUFFIX,
    DATEPICKER_YEAR_SUFFIX,
} as const;
