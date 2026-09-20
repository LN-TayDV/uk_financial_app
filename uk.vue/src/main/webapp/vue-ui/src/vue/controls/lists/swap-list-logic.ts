/**
 * Logic thuáº§n NtsSwapList â€” tÃ¬m kiáº¿m, chuáº©n hÃ³a value, giá»›i háº¡n di chuyá»ƒn
 */
import type {GridColumn} from '../../grid/grid-types';
import {
    GTT_SWAPLIST_SEARCH_HEIGHT,
    resolveSwapListGridHeightPx,
    resolveSwapListGridRows,
    resolveSwapListShellHeightPx,
} from '../../grid/gtt-shell-size';

export const SWAP_LIST_CHECKBOX_WIDTH = 40;
export const SWAP_LIST_MOVE_AREA_WIDTH = 110;

export type SwapListRow = Record<string, string | number | boolean | null | undefined>;

export function resolveSwapPrimaryKey(
    primaryKey: string | undefined,
    optionsValue: string | undefined,
): string {
    return primaryKey ?? optionsValue ?? 'code';
}

export function sumColumnWidths(columns: GridColumn[], fallback = 100): number {
    return columns.reduce((sum, col) => sum + (Number(col.width) || fallback), 0);
}

export function resolveSwapPaneWidth(columnWidthSum: number): number {
    return columnWidthSum + SWAP_LIST_CHECKBOX_WIDTH;
}

export function resolveSwapTableWidth(leftPane: number, rightPane: number): number {
    return leftPane + SWAP_LIST_MOVE_AREA_WIDTH + rightPane;
}

export function showSwapSearchSide(
    showSearchBox: boolean | { showLeft?: boolean; showRight?: boolean } | undefined,
    side: 'left' | 'right',
): boolean {
    if (typeof showSearchBox === 'boolean') {
        return showSearchBox;
    }
    if (!showSearchBox) {
        return false;
    }
    return side === 'left'
        ? (showSearchBox.showLeft ?? false)
        : (showSearchBox.showRight ?? false);
}

/** Chuáº©n hÃ³a modelValue pháº£i thÃ nh máº£ng object Ä‘áº§y Ä‘á»§ */
export function normalizeSwapRightValue(
    value: unknown[] | undefined,
    dataSource: SwapListRow[],
    primaryKey: string,
): SwapListRow[] {
    if (!value?.length) {
        return [];
    }
    const first = value[0];
    if (typeof first === 'object' && first !== null && !Array.isArray(first)) {
        return value as SwapListRow[];
    }
    return (value as unknown[]).map((id) => {
        const found = dataSource.find((row) => String(row[primaryKey]) === String(id));
        return found ?? {[primaryKey]: id as string | number};
    });
}

export function computeLeftRows(
    dataSource: SwapListRow[],
    rightList: SwapListRow[],
    primaryKey: string,
): SwapListRow[] {
    const rightIds = new Set(rightList.map((row) => String(row[primaryKey])));
    return dataSource.filter((row) => !rightIds.has(String(row[primaryKey])));
}

export function filterSwapListBySearch(
    source: SwapListRow[],
    criterion: string[],
    text: string,
): SwapListRow[] {
    const query = text.trim();
    if (!query) {
        return source;
    }
    return source.filter((row) =>
        criterion.some((key) => String(row[key] ?? '').includes(query)),
    );
}

export function findSwapHighlightRow(
    source: SwapListRow[],
    criterion: string[],
    query: string,
): SwapListRow | undefined {
    const trimmed = query.trim();
    if (!trimmed) {
        return undefined;
    }
    return source.find((row) =>
        criterion.some((key) => String(row[key] ?? '').includes(trimmed)),
    );
}

export function checkSwapListLimit(
    forward: boolean,
    addCount: number,
    itemsLimit: { left?: number | null; right?: number | null } | undefined,
    leftCount: number,
    rightCount: number,
): boolean {
    const max = forward ? itemsLimit?.right : itemsLimit?.left;
    if (max == null) {
        return true;
    }
    const destLen = forward ? rightCount : leftCount;
    return addCount + destLen <= max;
}

export function resolveSwapListLayout(options: {
    height?: number;
    rows?: number;
    showLeftSearch: boolean;
    showRightSearch: boolean;
    leftCols: GridColumn[];
    rightCols: GridColumn[];
    fallbackHeight?: number;
}) {
    const hasSearch = options.showLeftSearch || options.showRightSearch;
    const shellHeight = resolveSwapListShellHeightPx({
        height: options.height,
        rows: options.rows,
    });
    const gridHeight = resolveSwapListGridHeightPx({
        height: options.height,
        rows: options.rows,
        hasSearch,
        fallback: options.fallbackHeight,
    });
    const gridRows = resolveSwapListGridRows({
        height: options.height,
        rows: options.rows,
        hasSearch,
    });
    const leftPaneWidth = resolveSwapPaneWidth(sumColumnWidths(options.leftCols));
    const rightPaneWidth = resolveSwapPaneWidth(sumColumnWidths(options.rightCols));
    const tableWidth = resolveSwapTableWidth(leftPaneWidth, rightPaneWidth);
    return {
        shellHeight,
        gridHeight,
        gridRows,
        leftPaneWidth,
        rightPaneWidth,
        tableWidth,
        searchAreaHeight: GTT_SWAPLIST_SEARCH_HEIGHT,
    };
}
