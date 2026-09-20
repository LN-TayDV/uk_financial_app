/**
 * Äá»‹nh dáº¡ng vÃ  kiá»ƒm tra sá»‘ â€” chuáº©n vi-VN (`.` nhÃ³m nghÃ¬n, `,` tháº­p phÃ¢n)
 */
import * as text from '../text/string-ops';
import {viLocale} from '../locale/vi';
import {formatMoneyCompact} from './format-money-compact';
import type {MoneyCompactOption} from './format-money-compact';

export {formatMoneyCompact};
export type {MoneyCompactOption};

export const DEFAULT_NUMBER_FORMAT: NumberFormatOption = {
    groupseperator: viLocale.number.groupSeparator,
    decimalseperator: viLocale.number.decimalSeparator,
    grouplength: 3,
    formatId: 'Number_Separated',
};

export const trunc: (value: number) => number =
    typeof Math.trunc === 'function'
        ? Math.trunc
        : (value) => (value > 0 ? Math.floor(value) : Math.ceil(value));

function isInteger(value: any, option?: { groupseperator?: string | (() => string) }): boolean {
    let v = value;
    if (option?.groupseperator !== undefined) {
        const sep =
            typeof option.groupseperator === 'function' ? option.groupseperator() : option.groupseperator;
        v = isInteger(v) ? v : text.replaceAll(String(v), sep, '');
    }
    if (typeof v === 'string') {
        return !Number.isNaN(Number(v)) && /^[+-]?\d+(\.0+)?$/.test(v) && !Number.isNaN(parseInt(v, 10));
    }
    return typeof v === 'number' && parseInt(String(v), 10) === v && !Number.isNaN(parseInt(String(v), 10));
}

function isDecimal(value: any, option?: { groupseperator?: string | (() => string) }): boolean {
    let v = value;
    if (option?.groupseperator !== undefined) {
        const sep =
            typeof option.groupseperator === 'function' ? option.groupseperator() : option.groupseperator;
        v = isDecimal(v) || sep === undefined ? v : text.replaceAll(String(v), sep, '');
    }
    return !Number.isNaN(Number(v)) && parseFloat(String(v)) === v && !Number.isNaN(parseFloat(String(v)));
}

export function isNumber(
    value: any,
    isDecimalValue?: boolean,
    option?: { groupseperator?: string },
    message?: { id?: string },
): boolean {
    if (isDecimalValue) {
        if (message) message.id = 'MsgB_11';
        return isDecimal(value, option);
    }
    if (message) message.id = 'MsgB_8';
    return isInteger(value, option);
}

export function isHalfInt(value: any, message?: { id?: string }): boolean {
    const val = parseFloat(String(value));
    if (message) message.id = 'MsgB_14';
    return !Number.isNaN(val) && (val * 2) % 1 === 0;
}

export function getDecimal(value: number, scale: number): number {
    const scaleX = 10 ** scale;
    return trunc(value * scaleX) / scaleX;
}

export interface NumberFormatOption {
    formatId?: string;
    groupseperator?: string;
    grouplength?: number;
    decimalseperator?: string;
    decimallength?: number;
}

export function formatNumber(value: any, formatOption: NumberFormatOption): string {
    if (value === undefined || value === null || String(value).trim().length <= 0) {
        return String(value ?? '');
    }
    const opt = {...DEFAULT_NUMBER_FORMAT, ...formatOption};
    if (opt.formatId === 'Number_Separated') {
        opt.grouplength = 3;
    }
    const groupSeperator = opt.groupseperator ?? viLocale.number.groupSeparator;
    const groupLength = opt.grouplength ?? 0;
    const decimalSeperator = opt.decimalseperator ?? viLocale.number.decimalSeparator;
    const decimalLength = opt.decimallength ?? 0;
    let formattedValue = '';
    // A raw JS number always stringifies with '.' as its decimal point (never as a
    // locale group separator, since Number#toString never inserts thousands grouping).
    // Normalize that '.' to decimalSeperator before stripping groupSeperator below, or
    // â€” when groupSeperator is also '.' (vi-VN) â€” the decimal point gets stripped as if
    // it were thousands-grouping, merging the fraction into the integer part
    // (e.g. formatNumber(10.7299, {decimallength: 4}) â†’ "107.299,0000" instead of "10,7299").
    const normalizedValue =
        typeof value === 'number' ? String(value).replace('.', decimalSeperator) : String(value).trim();
    const stringValue = text.replaceAll(normalizedValue, groupSeperator, '');
    let isMinus = stringValue.charAt(0) === '-';
    const values = isMinus
        ? stringValue.split('-')[1].split(decimalSeperator)
        : stringValue.split(decimalSeperator);
    // parseFloat only understands '.' as a decimal point, so on a locale where
    // decimalSeperator is ',' it truncates at the comma â€” for any negative value
    // with a zero integer part (e.g. "-0,78") that reads as parseFloat("-0"), i.e.
    // -0, and `-0 < 0` is false in JS, silently dropping the minus sign. Swap the
    // decimal separator to '.' first so the full fractional value is parsed.
    isMinus = parseFloat(text.replaceAll(stringValue, decimalSeperator, '.')) < 0;
    if (groupLength > 0) {
        const x = values[0].split('').reverse().join('');
        for (let i = 0; i < x.length;) {
            formattedValue += x.slice(i, i + groupLength) + (x.length > i + groupLength ? groupSeperator : '');
            i += groupLength;
        }
        formattedValue = formattedValue.split('').reverse().join('');
    } else {
        formattedValue = values[0];
    }
    if (formattedValue.indexOf('0') >= 0) {
        formattedValue = String(
            text.removeFromStart(text.removeFromStart(formattedValue, '0'), groupSeperator) || 0,
        );
    }
    if (values[1] === undefined || decimalLength > values[1].length) {
        values[1] = text.padRight(values[1] ?? '', '0', values[1] ? decimalLength : decimalLength + 1);
    } else {
        values[1] = values[1].slice(0, decimalLength);
    }
    values[1] = text.splitOrPadRight(values[1], decimalLength, '0');
    return (isMinus ? '-' : '') + formattedValue + (decimalLength <= 0 ? '' : decimalSeperator + values[1]);
}

export class NumberFormatter {
    numberSeparate(target: string): string {
        const option: NumberFormatOption = {...DEFAULT_NUMBER_FORMAT};
        if (isInteger(target, option)) {
            return formatNumber(target, option);
        }
        return target;
    }

    isNumberFormat(format: string): boolean {
        return format === 'Number_Separated';
    }
}

export function getFormatter(): NumberFormatter {
    return new NumberFormatter();
}

export function applyFormat(format: string, target: string, formatter?: NumberFormatter): string {
    const fmt = formatter ?? getFormatter();
    switch (format) {
        case 'Number_Separated':
            return fmt.numberSeparate(target);
        default:
            return target;
    }
}

/** Bá» máº·t global cÃ´ng khai (window.nts.uk â€” Ä‘Æ°á»£c registerNtsUkGlobals tham chiáº¿u. KhÃ´ng Ä‘Æ°á»£c xÃ³a) */
export const common_number_index = {
    DEFAULT_NUMBER_FORMAT,
    NumberFormatter,
    applyFormat,
    formatMoneyCompact,
    formatNumber,
    getDecimal,
    getFormatter,
    isHalfInt,
    isNumber,
    trunc,
} as const;
