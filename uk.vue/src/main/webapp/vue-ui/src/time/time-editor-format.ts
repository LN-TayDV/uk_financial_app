/**
 * TimeEditor â€” tÃ¡ch hiá»ƒn thá»‹ vi-VN (dd/MM, MM/yyyy) vÃ  giÃ¡ trá»‹ model (YYYY/MM/DD).
 */
import {viLocale} from '../locale/vi';
import {parseMoment} from './dayjs-parse';

export type TimeEditorFormats = {
    displayFormat: string;
    valueFormat: string;
};

const PARSE_INPUTS = [
    viLocale.time.displayDate,
    'D/M/YYYY',
    viLocale.time.valueDate,
    viLocale.time.displayYearMonth,
    'M/YYYY',
    viLocale.time.valueYearMonth,
    'HH:mm',
    'H:mm',
    'H:mm:ss',
    'YYYY',
];

export function resolveTimeEditorFormats(
    inputFormat?: string,
    mode?: string,
): TimeEditorFormats {
    if (mode === 'year' || mode === 'fiscal') {
        return {displayFormat: 'YYYY', valueFormat: 'YYYY'};
    }
    const lower = (inputFormat ?? '').toLowerCase();
    if (lower === 'date') {
        return {
            displayFormat: viLocale.time.displayDate,
            valueFormat: viLocale.time.valueDate,
        };
    }
    if (lower === 'time') {
        return {displayFormat: 'HH:mm', valueFormat: 'HH:mm'};
    }
    if (lower === 'h:mm:ss') {
        return {displayFormat: 'H:mm:ss', valueFormat: 'H:mm:ss'};
    }
    return {
        displayFormat: viLocale.time.displayYearMonth,
        valueFormat: viLocale.time.valueYearMonth,
    };
}

export function toTimeEditorDisplay(
    value: string,
    formats: TimeEditorFormats,
): string {
    const text = value?.trim() ?? '';
    if (!text) {
        return '';
    }
    const result = parseMoment(text, formats.displayFormat, PARSE_INPUTS);
    return result.success ? result.format() : text;
}

export function toTimeEditorModelValue(
    input: string,
    formats: TimeEditorFormats,
): string {
    const text = input?.trim() ?? '';
    if (!text) {
        return '';
    }
    const result = parseMoment(text, formats.valueFormat, PARSE_INPUTS);
    return result.success ? result.format() : text;
}
