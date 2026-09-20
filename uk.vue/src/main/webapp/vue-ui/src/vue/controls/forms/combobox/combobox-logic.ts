/**
 * Logic thuáº§n NtsComboBox â€” cá»™t, lá»c, kÃ­ch thÆ°á»›c dropdown (test Ä‘Æ°á»£c khÃ´ng cáº§n DOM)
 */
import {countHalf} from '@/text/count-half';

import type {ComboColumn, ComboOption, ComboScalar} from './combobox.types';

export const COMBO_CHAR_WIDTH = 9;
export const COMBO_MIN_WIDTH_TOKEN = 'auto';
export const COMBO_LIST_ROW_HEIGHT = 26;
export const DEFAULT_VISIBLE_ITEMS_COUNT = 10;
export const COMBO_DROPDOWN_BODY_Z_INDEX = 10000010;
export const COMBO_DROPDOWN_INLINE_Z_INDEX = 100000;

export function comboTextKey(optionsText?: string): string {
    return optionsText ?? 'name';
}

export function comboValueKey(optionsValue?: string): string {
    return optionsValue ?? 'code';
}

export function validComboOptions(options: ComboOption[]): ComboOption[] {
    return options.filter((row) => row && typeof row === 'object');
}

export function effectiveComboColumns(
    columns: ComboColumn[] | undefined,
    textKey: string,
): ComboColumn[] {
    if (columns?.length) {
        return columns;
    }
    return [{prop: textKey}];
}

export function computeComboColumnWidths(
    columns: ComboColumn[],
    options: ComboOption[],
    charWidth: number = COMBO_CHAR_WIDTH,
): Record<string, number> {
    const widths: Record<string, number> = {};
    for (const col of columns) {
        let max = col.width ?? 0;
        max = Math.max(max, col.prop.length);
        for (const row of options) {
            max = Math.max(max, countHalf(String(row[col.prop] ?? '').trim()));
        }
        widths[col.prop] = max * charWidth;
    }
    return widths;
}

export function filterComboOptions(
    options: ComboOption[],
    columns: ComboColumn[],
    filterText: string,
    editable: boolean,
): ComboOption[] {
    const query = filterText.trim().toLowerCase();
    if (!editable || !query) {
        return options;
    }
    return options.filter((row) => {
        const haystack = columns
            .map((col) => String(row[col.prop] ?? ''))
            .join(' ')
            .toLowerCase();
        return haystack.includes(query);
    });
}

export function findComboSelectedRow(
    options: ComboOption[],
    valueKey: string,
    modelValue: ComboScalar,
): ComboOption | undefined {
    return options.find((row) => row[valueKey] === modelValue);
}

export function comboHasRequiredError(
    required: boolean,
    enable: boolean,
    modelValue: ComboScalar,
): boolean {
    return required && enable && (modelValue === '' || modelValue == null);
}

export function resolveComboLayoutWidthPx(
    width: number | string | undefined,
    columnWidths: Record<string, number>,
): number {
    if (width != null && width !== COMBO_MIN_WIDTH_TOKEN && width !== 'auto') {
        const parsed = typeof width === 'number' ? width : parseInt(String(width), 10);
        if (Number.isFinite(parsed) && parsed > 0) {
            return parsed;
        }
    }
    return Object.values(columnWidths).reduce((sum, value) => sum + value, 0) + 60;
}

export function resolveEffectiveVisibleItemsCount(visibleItemsCount?: number): number {
    return visibleItemsCount ?? DEFAULT_VISIBLE_ITEMS_COUNT;
}

export function comboListNeedsScroll(rowCount: number, maxVisible: number): boolean {
    return rowCount > maxVisible;
}

export function comboListHolderStyle(
    rowCount: number,
    maxVisible: number,
    rowHeight: number = COMBO_LIST_ROW_HEIGHT,
): Record<string, string> {
    if (!comboListNeedsScroll(rowCount, maxVisible)) {
        return {overflowY: 'hidden'};
    }
    return {
        maxHeight: `${maxVisible * rowHeight}px`,
        overflowY: 'auto',
    };
}

export function resolveDefaultComboValue(
    options: ComboOption[],
    valueKey: string,
    modelValue: ComboScalar,
    selectFirstIfNull: boolean,
): ComboScalar | undefined {
    if (!selectFirstIfNull || !options.length) {
        return undefined;
    }
    const exists = options.some((row) => row[valueKey] === modelValue);
    if (exists) {
        return undefined;
    }
    return options[0]?.[valueKey] ?? null;
}
