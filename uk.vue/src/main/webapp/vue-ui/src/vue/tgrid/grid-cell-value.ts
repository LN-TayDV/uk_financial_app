/** Normalize cell values before persisting to dataSource */
import {CONTROL_TYPE} from './control-types';
import {normalizeGridDateStore} from './grid-date-format';
import {normalizeGridTimeStore} from './grid-time-format';
import type {TGridColumn, TGridNtsControl} from './types';

function dateFromNative(d: Date, format?: string): string {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    const kind = (format ?? 'ymd').toLowerCase();
    if (kind === 'y') return String(y);
    if (kind === 'ym') return `${y}${m}`;
    return `${y}${m}${day}`;
}

export function normalizeCellStoreValue(
    col: TGridColumn | undefined,
    controlType: string,
    controlDef: TGridNtsControl | undefined,
    value: any,
): any {
    if (value == null) return value;

    const dateLike =
        controlType === CONTROL_TYPE.DATE_PICKER || col?.dataType === 'date';
    if (dateLike) {
        if (value instanceof Date && !Number.isNaN(value.getTime())) {
            return dateFromNative(value, controlDef?.format ?? 'ymd');
        }
        return normalizeGridDateStore(value, controlDef?.format ?? 'ymd');
    }

    if (col?.dataType === 'time') {
        return normalizeGridTimeStore(value);
    }

    return value;
}

export const common_ui_tgrid_grid_cell_value = {
    normalizeCellStoreValue,
} as const;
