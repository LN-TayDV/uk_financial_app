/** tgrid.ts dkn ? ntsControls option resolution */

import type {TGridNtsControl, TGridRowId} from './types';

export function getOptionKeys(controlDef?: TGridNtsControl) {
    return {
        textKey: controlDef?.optionsText ?? 'name',
        valueKey: controlDef?.optionsValue ?? 'code',
    };
}

/** comboBox / stuffList ? list[rowId] �� pattern[listType] */
export function resolveComboOptions(
    controlDef: TGridNtsControl | undefined,
    row: Record<string, unknown>,
    rowId: TGridRowId,
): Record<string, unknown>[] {
    if (!controlDef) return [];

    const {valueKey} = getOptionKeys(controlDef);
    const listMap = controlDef.list;
    const pattern = controlDef.pattern as Record<string, Record<string, unknown>[]> | undefined;

    if (listMap && !Array.isArray(listMap) && pattern && rowId != null) {
        const listType = (listMap as Record<string, any>)[String(rowId)];
        if (listType != null) {
            const bucket = pattern[String(listType)];
            if (Array.isArray(bucket)) return bucket;
        }
    }

    if (Array.isArray(controlDef.options)) return controlDef.options;
    if (Array.isArray(controlDef.list)) return controlDef.list as Record<string, unknown>[];
    if (Array.isArray(controlDef.pattern)) return controlDef.pattern as Record<string, unknown>[];
    return [];
}

export function comboDisplayLabel(
    controlDef: TGridNtsControl | undefined,
    val: unknown,
    options: Record<string, unknown>[],
): string {
    const {textKey, valueKey} = getOptionKeys(controlDef);
    const found = options.find((it) => it[valueKey] === val);
    return found ? String(found[textKey] ?? found[valueKey] ?? '') : String(val ?? '');
}

/** referButton ? pattern[list[rowId]] from display label */
export function referDisplayLabel(
    controlDef: TGridNtsControl | undefined,
    val: unknown,
    rowId: TGridRowId,
): string {
    if (!controlDef?.pattern || !controlDef.list || rowId == null) {
        return val == null || val === '' ? '' : String(val);
    }
    const listMap = controlDef.list as Record<string, any>;
    const pattern = controlDef.pattern as Record<string, Record<string, unknown>[]>;
    const {textKey, valueKey} = getOptionKeys(controlDef);
    const itemList = pattern[String(listMap[String(rowId)])];
    if (!Array.isArray(itemList)) {
        return val == null ? (controlDef.notFound ?? '') : String(val);
    }
    const item = itemList.find((i) => i[valueKey] === val);
    if (item) return String(item[textKey] ?? '');
    if (val == null || val === '') return '';
    return controlDef.notFound != null ? String(controlDef.notFound) : String(val);
}

/** commit inputProcess on commitlegacy su.endEdit */
export function applyInputProcess(
    controlDef: TGridNtsControl | undefined,
    value: unknown,
    row: Record<string, unknown>,
): any {
    const fn = controlDef?.inputProcess;
    if (typeof fn === 'function') return fn(value, row);
    return value;
}

/** Global export surfacewindow.nts.uk ? registerNtsUkGlobals used bydo not remove */
export const common_ui_tgrid_control_options = {
    applyInputProcess,
    comboDisplayLabel,
    getOptionKeys,
    referDisplayLabel,
    resolveComboOptions,
} as const;
