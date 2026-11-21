import type {TGridColumn, TGridOptions, TGridRowId} from '../types';

/** tgrid.ts updatedCells — pk/pkType number use parseFloat when */
export function shouldUseNumericRowId(options: TGridOptions): boolean {
    const pk = options.primaryKey;
    const pkType = options.primaryKeyDataType?.toLowerCase();
    if (pkType === 'number') return true;

    const findPkColumn = (cols: TGridColumn[]): TGridColumn | undefined => {
        for (const c of cols) {
            if (c.key === pk) return c;
            if (c.group?.length) {
                const nested = findPkColumn(c.group);
                if (nested) return nested;
            }
        }
        return undefined;
    };

    const pkCol = findPkColumn(options.columns);
    return pkCol?.dataType?.toLowerCase() === 'number';
}

/** Normalize row ID — convert string to number if pkType is number */
export function normalizeUpdatedRowId(idKey: string, options: TGridOptions): TGridRowId {
    if (!shouldUseNumericRowId(options)) return idKey;
    const n = parseFloat(idKey);
    return Number.isNaN(n) ? idKey : n;
}

export const common_ui_tgrid_composables_row_id_utils = {
    normalizeUpdatedRowId,
    shouldUseNumericRowId,
} as const;
