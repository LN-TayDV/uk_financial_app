/** tgrid.ts dkn ? ntsControls option resolution */

import type {TGridNtsControl} from './types';

export function getOptionKeys(controlDef?: TGridNtsControl) {
    return {
        textKey: controlDef?.optionsText ?? 'name',
        valueKey: controlDef?.optionsValue ?? 'code',
    };
}

/** comboBox / stuffList ? list[rowId] ¨ pattern[listType] */
export function resolveComboOptions(
    controlDef: TGridNtsControl | undefined,
    row: Record<string, any>,
    rowId: any,
): Record<string, any>[] {
    if (!controlDef) return [];

    const {valueKey} = getOptionKeys(controlDef);
    const listMap = controlDef.list;
    const pattern = controlDef.pattern as Record<string, Record<string, any>[]> | undefined;

    if (listMap && !Array.isArray(listMap) && pattern && rowId != null) {
        const listType = (listMap as Record<string, any>)[String(rowId)];
        if (listType != null) {
            const bucket = pattern[String(listType)];
            if (Array.isArray(bucket)) return bucket;
        }
    }

    if (Array.isArray(controlDef.options)) return controlDef.options;
    if (Array.isArray(controlDef.list)) return controlDef.list as Record<string, any>[];
    if (Array.isArray(controlDef.pattern)) return controlDef.pattern as Record<string, any>[];
    return [];
}

export function comboDisplayLabel(
    controlDef: TGridNtsControl | undefined,
    val: any,
    options: Record<string, any>[],
): string {
    const {textKey, valueKey} = getOptionKeys(controlDef);
    const found = options.find((it) => it[valueKey] === val);
    return found ? String(found[textKey] ?? found[valueKey] ?? '') : String(val ?? '');
}

/** referButton ? pattern[list[rowId]] from display label */
export function referDisplayLabel(
    controlDef: TGridNtsControl | undefined,
    val: any,
    rowId: any,
): string {
    if (!controlDef?.pattern || !controlDef.list || rowId == null) {
        return val == null || val === '' ? '' : String(val);
    }
    const listMap = controlDef.list as Record<string, any>;
    const pattern = controlDef.pattern as Record<string, Record<string, any>[]>;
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
    value: any,
    row: Record<string, any>,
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
