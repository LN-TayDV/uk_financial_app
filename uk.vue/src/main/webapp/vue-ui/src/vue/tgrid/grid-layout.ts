import {HR_OVERFLOW_SCROLLBAR_MEASURE} from '../style/overflow-policy';
import type {TGridColumn} from './types';
import {GRID_DISTANCE, PAGE_HEIGHT, SHEET_HEIGHT} from './constants';
import {TG_PANE_BG, TG_SUMMARY_BG} from './theme-colors';

/** tgrid.ts DISTANCE / calcWidth equivalent */
/** column width total ? fixed/free pane width calculation */
export function calcPaneWidth(
    cols: TGridColumn[],
    grid: { columnResize: { getEffectiveWidth: (c: TGridColumn) => number } },
): number {
    return cols.reduce((sum, c) => sum + grid.columnResize.getEffectiveWidth(c), 0);
}

export {GRID_DISTANCE, PAGE_HEIGHT, SHEET_HEIGHT} from './constants';
/** ti.getScrollWidth() fallbackbefore mount */
export const SCROLLBAR_WIDTH = 17;

/** tgrid.ts ti.getScrollWidth ? measured scrollbar width */
export function measureScrollbarWidth(): number {
    if (typeof document === 'undefined') return SCROLLBAR_WIDTH;
    const outer = document.createElement('div');
    outer.style.cssText = `visibility:hidden;width:100px;overflow:${HR_OVERFLOW_SCROLLBAR_MEASURE};position:absolute;top:-9999px`;
    const inner = document.createElement('div');
    inner.style.width = '100%';
    outer.appendChild(inner);
    document.body.appendChild(outer);
    const w = 100 - inner.offsetWidth;
    document.body.removeChild(outer);
    return w > 0 ? w : SCROLLBAR_WIDTH;
}

/** tgrid.ts start() ? bodyHeight = height - headerHeightlegacy virtual scroll */
export function calcBodyHeight(gridHeightPx: number, headerHeightPx: number): number {
    return gridHeightPx - headerHeightPx;
}

/** Vue ? options.height fit body height inside options.height with summary/paging/sheet */
export function calcFittedBodyHeight(
    gridHeightPx: number,
    headerHeightPx: number,
    pagingPx: number,
    sheetPx: number,
    summaryPx: number,
): number {
    return gridHeightPx - headerHeightPx - GRID_DISTANCE - pagingPx - sheetPx - summaryPx;
}

/** tgrid.ts start() ? summary top = height + DISTANCE - scrollWidth - SUM_HEIGHT */
export function calcSummaryTop(
    gridHeightPx: number,
    scrollBarPx: number,
    summaryHeightPx: number,
): number {
    return gridHeightPx + GRID_DISTANCE - scrollBarPx - summaryHeightPx;
}

/** tgrid.ts gp.imiPages ? paging top = summaryTop + scrollWidth + SUM_HEIGHT = height + DISTANCE */
export function calcPagingTop(gridHeightPx: number): number {
    return gridHeightPx + GRID_DISTANCE;
}

/** tgrid.ts gp.imiSheets ? sheet toppaging when present top + PAGE_HEIGHT from imiSheets inside +scroll+SUM */
export function calcSheetTop(
    gridHeightPx: number,
    hasPaging: boolean,
    pageHeightPx: number,
): number {
    return hasPaging ? gridHeightPx + GRID_DISTANCE + pageHeightPx : gridHeightPx + GRID_DISTANCE;
}

/** tgrid.ts start() ? btmw = min(width, fixed+free+gap) + scrollWidth */
export function calcBottomBandWidth(
    gridWidthPx: number,
    fixedColsPx: number,
    freeColsPx: number,
    scrollBarPx: number,
    hasFixed = false,
): number {
    const gap = hasFixed && fixedColsPx > 0 ? GRID_DISTANCE : 0;
    const btmw = Math.min(gridWidthPx, fixedColsPx + freeColsPx + gap);
    return btmw + scrollBarPx;
}

export function parseColumnWidth(w: number | string | undefined): number {
    if (w == null) return 80;
    if (typeof w === 'number') return w;
    const n = parseFloat(String(w).replace(/px$/i, ''));
    return Number.isNaN(n) ? 80 : n;
}

export function calcColumnsWidth(columns: TGridColumn[]): number {
    let width = 0;
    for (const c of columns) {
        if (c.hidden) continue;
        if (c.group?.length) {
            width += calcColumnsWidth(c.group);
            continue;
        }
        width += parseColumnWidth(c.width);
    }
    return width;
}

export function parseSizePx(v: number | string | undefined, fallback: number): number {
    if (v == null) return fallback;
    if (typeof v === 'number') return v;
    const n = parseFloat(String(v).replace(/px$/i, ''));
    return Number.isNaN(n) ? fallback : n;
}

export function distributeStretchWidths(opts: {
    columns: TGridColumn[];
    baseWidthOf: (column: TGridColumn) => number;
    totalBaseWidthPx: number;
    availableWidthPx: number;
}): Record<string, number> {
    const extraWidthPx = opts.availableWidthPx - opts.totalBaseWidthPx;
    if (extraWidthPx <= 0 || opts.columns.length === 0 || opts.totalBaseWidthPx <= 0) {
        return {};
    }

    const weighted = opts.columns.map((column) => {
        const baseWidth = Math.max(0, opts.baseWidthOf(column));
        return {
            column,
            baseWidth,
            exactExtra: (baseWidth / opts.totalBaseWidthPx) * extraWidthPx,
        };
    });
    const result = Object.fromEntries(
        weighted.map(({column}) => [column.key, Math.floor(weighted.find((item) => item.column === column)!.exactExtra)]),
    );
    let remainder = extraWidthPx - Object.values(result).reduce((sum, width) => sum + width, 0);
    const order = [...weighted].sort(
        (a, b) =>
            b.exactExtra - Math.floor(b.exactExtra) - (a.exactExtra - Math.floor(a.exactExtra)) ||
            b.baseWidth - a.baseWidth ||
            a.column.key.localeCompare(b.column.key),
    );
    for (let i = 0; i < remainder; i += 1) {
        result[order[i % order.length].column.key] += 1;
    }
    return result;
}

export function wrapperPaneStyle(opts: {
    top: number;
    left: number;
    width: number;
    height: number;
    maxWidth?: number;
    overflow?: string;
    overflowX?: string;
    overflowY?: string;
    /** tgrid.ts createWrapper ? FREE/FIXED only padding-right:1px */
    padRight?: boolean;
    /** free ‰¡ƒXƒNƒ[ƒ‹ƒo[•ª ? fixed s‹«ŠE‚ð‘µ‚¦‚é */
    padBottom?: number;
    boxSizing?: 'border-box' | 'content-box';
    backgroundColor?: string;
}): Record<string, string> {
    const style: Record<string, string> = {
        position: 'absolute',
        top: `${opts.top}px`,
        left: `${opts.left}px`,
        width: `${opts.width}px`,
        height: `${opts.height}px`,
        border: 'none',
        backgroundColor: opts.backgroundColor ?? TG_PANE_BG,
    };
    if (opts.padRight === true) {
        style.paddingRight = '1px';
    }
    if (opts.padBottom != null && opts.padBottom > 0) {
        style.paddingBottom = `${opts.padBottom}px`;
    }
    if (opts.boxSizing) {
        style.boxSizing = opts.boxSizing;
    }
    if (opts.maxWidth != null) {
        style.maxWidth = `${opts.maxWidth}px`;
        if (opts.maxWidth < opts.width) style.width = `${opts.maxWidth}px`;
    }
    if (opts.overflow) style.overflow = opts.overflow;
    if (opts.overflowX) style.overflowX = opts.overflowX;
    if (opts.overflowY) style.overflowY = opts.overflowY;
    return style;
}

/** tgrid.ts createWrapper ? summariesno padding-right */
export function summaryPaneWrapperStyle(opts: {
    top: number;
    left: number;
    width: number;
    height: number;
    maxWidth?: number;
    overflowX?: string;
    backgroundColor?: string;
}): Record<string, string> {
    const style: Record<string, string> = {
        position: 'absolute',
        top: `${opts.top}px`,
        left: `${opts.left}px`,
        width: `${opts.width}px`,
        height: `${opts.height}px`,
        border: 'none',
        zIndex: '1',
        backgroundColor: opts.backgroundColor ?? TG_SUMMARY_BG,
        overflowX: opts.overflowX ?? 'hidden',
    };
    if (opts.maxWidth != null) {
        style.maxWidth = `${opts.maxWidth}px`;
        if (opts.maxWidth < opts.width) style.width = `${opts.maxWidth}px`;
    }
    return style;
}

/** Global export surfacewindow.nts.uk ? registerNtsUkGlobals used bydo not remove */
export const common_ui_tgrid_grid_layout = {
    SCROLLBAR_WIDTH,
    calcBodyHeight,
    calcBottomBandWidth,
    calcColumnsWidth,
    calcFittedBodyHeight,
    calcPagingTop,
    calcSheetTop,
    calcSummaryTop,
    measureScrollbarWidth,
    parseColumnWidth,
    parseSizePx,
    summaryPaneWrapperStyle,
    wrapperPaneStyle,
} as const;
