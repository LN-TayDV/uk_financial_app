/**
 * datepicker-ko-ext update() ? model ?? input / picker
 */
import {isNullOrEmpty} from '@/util/object';
import dayjs from 'dayjs';
import customParseFormat from 'dayjs/plugin/customParseFormat';
import type {DatePickerFormatConfig} from './datepicker-config';
import {formatDatepickerDisplayText, formatDayOfWeekLabelFromValue} from './datepicker-validation';
import type {NtsDatepickerJQueryInstance} from './load-datepicker';

dayjs.extend(customParseFormat);

export interface SyncModelToPickerOptions {
    $input: NtsDatepickerJQueryInstance;
    modelValue: string | Date | null | undefined;
    formats: DatePickerFormatConfig;
    cssRanger?: Record<string, any> | any[];
    onDayOfWeek?: (label: string) => void;
    onValidate?: () => void;
}

/** KO update ? value() !== $input.val() */
export function syncModelToPicker(opts: SyncModelToPickerOptions): void {
    const {$input, modelValue, formats} = opts;
    const isoFormat: string = formats.isoFormat;
    const valueFormat: string = formats.valueFormat || isoFormat;
    const inputVal: string = String($input.val() ?? '');

    const dateFormatValue: string =
        !isNullOrEmpty(modelValue)
            ? formatDatepickerDisplayText(modelValue, valueFormat, isoFormat)
            : '';

    // KO: b? qua n?u chu?i hi?n th? kh?p (label th? c?p nh?t rieng)
    if (dateFormatValue !== '' && dateFormatValue !== 'Invalid date' && dateFormatValue === inputVal) {
        if (formats.hasDayOfWeek) {
            opts.onDayOfWeek?.(formatDayOfWeekLabelFromValue(modelValue, valueFormat, formats));
        }
        return;
    }

    if (dateFormatValue !== '' && dateFormatValue !== 'Invalid date') {
        const keysRanger: string[] =
            opts.cssRanger != null && !Array.isArray(opts.cssRanger)
                ? Object.keys(opts.cssRanger)
                : [];
        const date: Date | null = parsePickerDate(dateFormatValue, valueFormat, isoFormat);
        if (!date) {
            return;
        }

        const apply = (): void => {
            $input.data('change', true);
            $input.datepicker('setDate', date);
            // KO: sau setDate v?n hi?n th? chu?i isoFormat (YYYY / YYYY/MM / YYYY/MM/DD)
            $input.val(dateFormatValue);
            $input.data('change', false);
            if (formats.hasDayOfWeek) {
                opts.onDayOfWeek?.(formatDayOfWeekLabelFromValue(modelValue, valueFormat, formats));
            }
        };

        if (keysRanger.length > 0) {
            const cValue: string = dateFormatValue.split('/')[0] ?? '';
            if (keysRanger[0] === cValue) {
                apply();
            }
        } else {
            apply();
        }
        return;
    }

    if (dateFormatValue === 'Invalid date' && typeof modelValue === 'string') {
        $input.val(modelValue);
        opts.onDayOfWeek?.('');
        opts.onValidate?.();
        return;
    }

    $input.val('');
    opts.onDayOfWeek?.('');
    try {
        $input.datepicker('setDate', null);
    } catch {
        /* ignore */
    }
    const ns = $input.data('datepicker') as { viewDate?: Date } | undefined;
    if (ns) {
        ns.viewDate = new Date();
    }
}

function parsePickerDate(
    dateFormatValue: string,
    valueFormat: string,
    isoFormat: string,
): Date | null {
    if (isoFormat === 'YYYY') {
        const y: number = parseInt(dateFormatValue, 10);
        return Number.isNaN(y) ? null : new Date(y, 0, 1);
    }
    if (isoFormat === 'YYYY/MM' || valueFormat === 'YYYYMM') {
        const normalized: string = dateFormatValue.replace(/\//g, '-');
        const d: Date = new Date(`${normalized}-02`);
        return Number.isNaN(d.getTime()) ? null : d;
    }
    if (isoFormat === 'DD/MM/YYYY') {
        const parsed = dayjs(dateFormatValue, ['DD/MM/YYYY', 'D/M/YYYY'], true);
        return parsed.isValid() ? parsed.toDate() : null;
    }
    let date: Date = new Date(dateFormatValue.replace(/-/g, '/'));
    if (Number.isNaN(date.getTime())) {
        date = new Date(dateFormatValue.replace(/\//g, '-'));
    }
    return Number.isNaN(date.getTime()) ? null : date;
}

export const common_ui_datepicker_sync_model_to_picker = {
    syncModelToPicker,
} as const;
