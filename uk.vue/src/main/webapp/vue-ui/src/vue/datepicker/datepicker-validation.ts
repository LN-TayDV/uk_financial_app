/**
 * datepicker-ko-ext â€ETimeValidator / min-max / label thá»©
 */
import dayjs from 'dayjs';
import customParseFormat from 'dayjs/plugin/customParseFormat';
import utc from 'dayjs/plugin/utc';
import {removeFromStart} from '@/text/string-ops';
import {isNullOrEmpty} from '@/util/object';
import {formatPattern} from '@/time/dayjs-parse';
import {formatWeekday} from '@/time/format-basic';
import {TimeValidator} from '@/vue/validation/validators-full';
import type {DatePickerFormatConfig, DatePickerValueType} from './datepicker-config';
import type {NtsDatepickerJQueryInstance} from './load-datepicker';

dayjs.extend(utc);
dayjs.extend(customParseFormat);

export interface DatepickerValidationContext {
    name: string;
    constraint?: string;
    required: boolean;
    formats: DatePickerFormatConfig;
    valueType: DatePickerValueType;
    acceptJapaneseCalendar: boolean;
    type?: string;
}

export type DatepickerErrorMessage =
    | string
    | { messageId: string; messageParams?: string[] };

/** Hiá»ƒn thá»‹ input â€” giá»¯ dd/MM/yyyy cÃ³ sá»‘ 0; KO removeFromStart chá»‰ há»£p format báº¯t Ä‘áº§u báº±ng nÄƒm */
export function formatDatepickerDisplayText(
    parsedValue: any,
    valueFormat: string,
    isoFormat: string,
): string {
    const displayVal: string = formatPattern(parsedValue, valueFormat, isoFormat);
    if (displayVal === 'Invalid date') {
        return displayVal;
    }
    return isoFormat.startsWith('YYYY') ? removeFromStart(displayVal, '0') : displayVal;
}

export function createDatepickerValidator(ctx: DatepickerValidationContext): TimeValidator {
    const outputFormat: string = ctx.formats.valueFormat || ctx.formats.isoFormat;
    return new TimeValidator(ctx.name, ctx.constraint ?? '', {
        required: ctx.required,
        outputFormat,
        valueType: ctx.valueType,
        acceptJapaneseCalendar: ctx.acceptJapaneseCalendar,
        inputFormat: ctx.formats.isoFormat,
    });
}

/** KO change/blur â€EformatPattern(newText, "", dayofWeekFormat) */
const DAY_PARSE_FORMATS: string[] = [
    'DD/MM/YYYY',
    'D/M/YYYY',
    'YYYY/MM/DD',
    'YYYY-MM-DD',
    'YYYY/M/D',
    'YYYY-M-D',
    'YYYYMMDD',
    'YYYY/M',
    'YYYY/MM',
    'YYYY-MM',
    'YYYY-M',
    'YYYYMM',
    'YYYYM',
    'YYYY',
];

function formatDayOfWeekPart(
    value: any,
    inputFormat: string | undefined,
    dayOfWeekFormat: string,
): string {
    const inf: string | string[] = inputFormat ? inputFormat : DAY_PARSE_FORMATS;
    const parsed = dayjs(value as string, inf);
    if (!parsed.isValid()) {
        return '';
    }
    const style: 'short' | 'full' = dayOfWeekFormat.length > 3 ? 'full' : 'short';
    return formatWeekday(parsed.toDate(), style);
}

export function formatDayOfWeekLabelFromText(
    inputText: string,
    formats: DatePickerFormatConfig,
): string {
    if (!formats.hasDayOfWeek || isNullOrEmpty(inputText)) {
        return '';
    }
    const dow: string = formatDayOfWeekPart(inputText, undefined, formats.dayOfWeekFormat);
    if (!dow) {
        return '';
    }
    return `(${dow})`;
}

/** KO update â€EformatPattern(value(), valueFormat, dayofWeekFormat) */
export function formatDayOfWeekLabelFromValue(
    value: any,
    valueFormat: string,
    formats: DatePickerFormatConfig,
): string {
    if (!formats.hasDayOfWeek || isNullOrEmpty(value)) {
        return '';
    }
    const vf: string = valueFormat || formats.isoFormat;
    const dow: string = formatDayOfWeekPart(value, vf, formats.dayOfWeekFormat);
    if (!dow) {
        return '';
    }
    return `(${dow})`;
}

export function validateMinMax(
    $input: NtsDatepickerJQueryInstance,
    parsedValue: any,
    ctx: DatepickerValidationContext,
    name: string,
    setError: (message: DatepickerErrorMessage, code: string) => void,
    clearDayOfWeek?: () => void,
): boolean {
    if (isNullOrEmpty(parsedValue)) {
        return true;
    }

    const otFormat: string = ctx.formats.valueFormat || ctx.formats.isoFormat;
    const minDate = !isNullOrEmpty($input.data('startDate'))
        ? dayjs.utc(String($input.data('startDate')), otFormat)
        : dayjs.utc('1900/01/01', otFormat);
    const maxDate = !isNullOrEmpty($input.data('endDate'))
        ? dayjs.utc(String($input.data('endDate')), otFormat)
        : dayjs.utc('9999/12/31', otFormat);
    const current = dayjs.utc(String(parsedValue), otFormat);

    if (!current.isBefore(minDate, 'day') && !current.isAfter(maxDate, 'day')) {
        return true;
    }

    const isHasYear: boolean = otFormat.includes('Y');
    const isHasMonth: boolean = otFormat.includes('M');
    const isHasDay: boolean = otFormat.includes('D');
    let mesId: string = 'MsgB_20';
    let fm: string = 'YYYY';

    if (isHasDay && isHasMonth && isHasYear) {
        mesId = 'MsgB_18';
        fm = 'DD/MM/YYYY';
    } else if (isHasMonth && isHasYear) {
        mesId = 'MsgB_19';
        fm = 'YYYY/MM';
    }

    setError(
        {messageId: mesId, messageParams: [name, minDate.format(fm), maxDate.format(fm)]},
        mesId,
    );
    clearDayOfWeek?.();
    return false;
}

export function parsedValueToDisplayDate(
    parsedValue: any,
    ctx: DatepickerValidationContext,
): Date | null {
    const vf: string = ctx.formats.valueFormat || ctx.formats.isoFormat;
    const dateFormatValue: string =
        parsedValue !== '' && parsedValue != null
            ? formatDatepickerDisplayText(parsedValue, vf, ctx.formats.isoFormat)
            : '';

    if (!dateFormatValue || dateFormatValue === 'Invalid date') {
        return null;
    }

    const parsed = dayjs(dateFormatValue, ctx.formats.isoFormat, true);
    if (parsed.isValid()) {
        return parsed.toDate();
    }

    let date: Date = new Date(dateFormatValue.replace(/-/g, '/'));
    if (Number.isNaN(date.getTime())) {
        if (vf === 'YYYY/MM' || vf === 'YYYYMM') {
            date = new Date(dateFormatValue.replace(/\//g, '-') + '-02');
        } else if (vf === 'YYYY') {
            date = new Date(parseInt(dateFormatValue, 10), 0, 1);
        } else {
            date = new Date(dateFormatValue.replace(/\//g, '-'));
        }
    }
    return date;
}

export const common_ui_datepicker_datepicker_validation = {
    createDatepickerValidator,
    formatDatepickerDisplayText,
    formatDayOfWeekLabelFromText,
    formatDayOfWeekLabelFromValue,
    parsedValueToDisplayDate,
    validateMinMax,
} as const;
