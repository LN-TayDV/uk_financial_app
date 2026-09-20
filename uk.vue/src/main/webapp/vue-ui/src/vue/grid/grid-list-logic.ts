/**
 * Logic thuáº§n NtsGridList â€” cá»™t, scroll, chá»n hÃ ng (test Ä‘Æ°á»£c khÃ´ng cáº§n DOM)
 */
import {
    columnWidthFromLength,
    GRID_HEADER_HEIGHT,
    GRID_MAX_WIDTH_CHAR,
    resolveGridScrollGutterPx,
} from './grid-constants';
import type {GridColumn, GridListModelValue, GridRowRecord, GridSelectionId} from './grid-types';

export const GRID_LIST_CHECKBOX_WIDTH = 40;

/** Cá»™t khÃ´ng thÃªm class text-limited (selector, icon, checkbox) */
export function skipTextLimitedColumn(css: string): boolean {
    return /ui-iggrid-rowselector|nts-listbox-hiring-col-icon|tree-checkbox-col/i.test(css);
}

export function withTextLimitedClass(css?: string): string {
    const base = (css ?? 'nts-column').trim();
    if (!base || skipTextLimitedColumn(base)) {
        return base;
    }
    return base.includes('text-limited') ? base : `${base} text-limited`.trim();
}

export function normalizeGridListColumns(
    columns: GridColumn[] | undefined,
    rows: GridRowRecord[],
): GridColumn[] {
    if (columns?.length) {
        return columns.map((col) => ({
            ...col,
            key: col.key ?? col.prop ?? '',
            columnCssClass: withTextLimitedClass(col.columnCssClass),
        }));
    }
    const [first] = rows;
    if (!first) {
        return [];
    }
    return Object.keys(first).map((key) => ({
        key,
        headerText: key,
        columnCssClass: withTextLimitedClass('nts-column'),
    }));
}

export function visibleGridColumns(columns: GridColumn[]): GridColumn[] {
    return columns.filter((col) => !col.hidden);
}

export function naturalColWidthPx(
    col: GridColumn,
    colIndex: number,
    visibleCols: GridColumn[],
    shellWidthPx: number | undefined,
): number {
    if (col.width != null) {
        return col.width;
    }
    const len = col.length ?? GRID_MAX_WIDTH_CHAR;
    const isLast = colIndex === visibleCols.length - 1;
    const addScroll = isLast && shellWidthPx == null;
    return columnWidthFromLength(len, addScroll);
}

export function baseColWidthPx(col: GridColumn): number {
    if (col.width != null) {
        return col.width;
    }
    const len = col.length ?? GRID_MAX_WIDTH_CHAR;
    return columnWidthFromLength(len, false);
}

export function columnsContentWidthPx(
    visibleCols: GridColumn[],
    multiple: boolean,
    shellWidthPx: number | undefined,
): number {
    let width = multiple ? GRID_LIST_CHECKBOX_WIDTH : 0;
    visibleCols.forEach((col, index) => {
        width += naturalColWidthPx(col, index, visibleCols, shellWidthPx);
    });
    return width;
}

export function needsHorizontalScroll(
    shellWidthPx: number | undefined,
    contentWidthPx: number,
): boolean {
    if (shellWidthPx == null) {
        return false;
    }
    return contentWidthPx > shellWidthPx;
}

export function fillsShellWidth(
    shellWidthPx: number | undefined,
    needsScroll: boolean,
): boolean {
    return shellWidthPx != null && !needsScroll;
}

export function resolveColWidthPx(
    col: GridColumn,
    colIndex: number,
    visibleCols: GridColumn[],
    options: {
        multiple: boolean;
        shellWidthPx: number | undefined;
        fillsShell: boolean;
        hasFixedHeight: boolean;
    },
): string {
    const isLast = colIndex === visibleCols.length - 1;
    const shellPx = options.shellWidthPx;

    if (isLast && shellPx != null && options.fillsShell) {
        let leading = options.multiple ? GRID_LIST_CHECKBOX_WIDTH : 0;
        for (let i = 0; i < visibleCols.length - 1; i++) {
            leading += baseColWidthPx(visibleCols[i]);
        }
        if (options.hasFixedHeight) {
            leading += resolveGridScrollGutterPx();
        }
        const width = Math.max(shellPx - leading, 40);
        return `${width}px`;
    }

    return `${naturalColWidthPx(col, colIndex, visibleCols, shellPx)}px`;
}

export function resolveGridListScrollStyle(options: {
    totalHeight: number | undefined;
    showHeader: boolean;
    needsHorizontalScroll: boolean;
}): Record<string, string> {
    const style: Record<string, string> = {
        overflowX: options.needsHorizontalScroll ? 'auto' : 'hidden',
        overflowY: options.totalHeight != null ? 'scroll' : 'auto',
    };
    const total = options.totalHeight;
    if (total != null) {
        if (options.showHeader) {
            style.height = `${Math.max(0, total - GRID_HEADER_HEIGHT)}px`;
        } else {
            style.height = `${total}px`;
        }
    } else if (!options.showHeader) {
        style.height = '100%';
    } else {
        style.flex = '1 1 auto';
        style.minHeight = '0';
    }
    return style;
}

export function gridListPrimaryKey(
    primaryKey: string | undefined,
    optionsValue: string | undefined,
): string {
    return primaryKey ?? optionsValue ?? 'code';
}

export function rowSelectionId(row: GridRowRecord, key: string): GridSelectionId {
    return row[key] as GridSelectionId;
}

export function isRowDisabled(
    row: GridRowRecord,
    key: string,
    selectionDisables: unknown[] | undefined,
): boolean {
    const id = rowSelectionId(row, key);
    return selectionDisables?.some((item) => String(item) === String(id)) ?? false;
}

export function isRowSelected(
    row: GridRowRecord,
    key: string,
    multiple: boolean,
    modelValue: GridListModelValue | undefined,
): boolean {
    const id = rowSelectionId(row, key);
    if (multiple) {
        const list = Array.isArray(modelValue) ? modelValue : [];
        return list.some((value) => String(value) === String(id));
    }
    return String(modelValue) === String(id);
}

export function allRowsSelected(
    rows: GridRowRecord[],
    key: string,
    multiple: boolean,
    modelValue: GridListModelValue | undefined,
    selectionDisables: unknown[] | undefined,
): boolean {
    if (!multiple) {
        return false;
    }
    const selectable = rows.filter((row) => !isRowDisabled(row, key, selectionDisables));
    if (!selectable.length) {
        return false;
    }
    const list = Array.isArray(modelValue) ? modelValue : [];
    return selectable.every((row) =>
        list.some((value) => String(value) === String(rowSelectionId(row, key))),
    );
}

export function toggleRowSelection(
    row: GridRowRecord,
    key: string,
    multiple: boolean,
    modelValue: GridListModelValue | undefined,
): GridListModelValue {
    const id = rowSelectionId(row, key);
    if (multiple) {
        const list = Array.isArray(modelValue) ? [...modelValue] : [];
        const index = list.findIndex((value) => String(value) === String(id));
        if (index >= 0) {
            list.splice(index, 1);
        } else {
            list.push(id);
        }
        return list;
    }
    return id;
}

export function selectAllRowIds(
    rows: GridRowRecord[],
    key: string,
    selectionDisables: unknown[] | undefined,
): GridSelectionId[] {
    return rows
        .filter((row) => !isRowDisabled(row, key, selectionDisables))
        .map((row) => rowSelectionId(row, key));
}

export function formatGridCellText(
    row: GridRowRecord,
    col: GridColumn,
): string {
    const value = row[col.key];
    if (col.formatter) {
        return col.formatter(value, row);
    }
    return value == null ? '' : String(value);
}
