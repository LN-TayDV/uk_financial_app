/** paste values ? ComboBox / DatePicker normalize */
import type {TGridColumn, TGridNtsControl} from './types';
import {getOptionKeys, resolveComboOptions} from './control-options';
import {normalizeGridDateStore} from './grid-date-format';
import {normalizeGridTimeStore} from './grid-time-format';

export function normalizePasteValue(
    pasted: string,
    col: TGridColumn,
    row: Record<string, any>,
    rowId: any,
    controlType: string,
    controlDef?: TGridNtsControl,
): any {
    const val = pasted.trim();
    if (val === '') return '';

    if (controlType === 'ComboBox') {
        const options = resolveComboOptions(controlDef, row, rowId);
        const {textKey, valueKey} = getOptionKeys(controlDef);
        const hit = options.find(
            (o: Record<string, any>) =>
                String(o[textKey] ?? '') === val || String(o[valueKey] ?? '') === val,
        );
        return hit ? hit[valueKey] : val;
    }

    if (controlType === 'DatePicker' || col.dataType === 'date') {
        return normalizeGridDateStore(val, controlDef?.format);
    }

    if (col.dataType === 'time') {
        return normalizeGridTimeStore(val);
    }

    return val;
}

export const common_ui_tgrid_paste_normalize = {
    normalizePasteValue,
} as const;
