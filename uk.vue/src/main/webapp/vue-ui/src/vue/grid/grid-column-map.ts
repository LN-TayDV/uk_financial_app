/**
 * ??nh ngh?a c?t igGrid ¨ c?t NtsGridList (cho passthrough)
 */
import type {GridColumn, GridRowRecord} from './grid-types';
import type {NtsGridColumn} from '../tgrid/adapter/types';

/** igGrid columns ¨ grid-list columns */
export function mapColumnsToGridList(columns: NtsGridColumn[] = []): GridColumn[] {
    return columns.map((c) => ({
        key: c.key,
        header: String(c.headerText ?? (c as { header?: string }).header ?? c.key),
        width: typeof c.width === 'number' ? c.width : undefined,
        hidden: c.hidden,
        columnCssClass: (c as { columnCssClass?: string }).columnCssClass,
        formatter: c.formatter
            ? (val: unknown, row: GridRowRecord) => {
                const out = c.formatter!(val, row);
                return out == null ? '' : String(out);
            }
            : undefined,
    }));
}

/** ??c Selection.multipleSelection t? features */
export function isSelectionMultiple(features: unknown[] | undefined): boolean {
    for (const f of features ?? []) {
        if (f && typeof f === 'object' && (f as { name?: string }).name === 'Selection') {
            return Boolean((f as { multipleSelection?: boolean }).multipleSelection);
        }
    }
    return false;
}

/** B? m?t global cong khai (window.nts.uk ? ???c registerNtsUkGlobals tham chi?u. Khong ???c xoa) */
export const common_ui_grid_gridColumnMap = {
    mapColumnsToGridList,
    isSelectionMultiple,
} as const;
