/** tgrid.ts constants ? MGrid DOM / layout */

export const MGRID = 'mgrid';
export const FIXED = 'mgrid-fixed';
export const FREE = 'mgrid-free';
export const HEADER = 'mgrid-header';
export const BODY = 'mgrid-body';

/**
 * Default column width theo dataType khi column khÃ´ng set `width` â€” thay fallback cá»©ng 80px
 * cÅ© (tháº¥p hÆ¡n má»i default phá»• biáº¿n AG Grid 200px/MUI 100px/TanStack 150px), xem
 * `.claude/fn-sceen/vue-ui-components/03-grid-tree-list.md` má»¥c "Pixel-precise column/row rules".
 */
export const DEFAULT_COLUMN_WIDTH = {
    checkbox: 48,
    number: 110,
    date: 120,
    time: 90,
    text: 100,
} as const;

export function defaultColumnWidth(col: { checkbox?: boolean; dataType?: string }): number {
    if (col.checkbox) return DEFAULT_COLUMN_WIDTH.checkbox;
    if (col.dataType === 'number') return DEFAULT_COLUMN_WIDTH.number;
    if (col.dataType === 'date') return DEFAULT_COLUMN_WIDTH.date;
    if (col.dataType === 'time') return DEFAULT_COLUMN_WIDTH.time;
    return DEFAULT_COLUMN_WIDTH.text;
}

export const GRID_DISTANCE = 1;
export const BODY_ROW_HEIGHT = 30;
/** tgrid.ts ? header row heightUK standard 40px */
export const HEADER_HEIGHT = 40;
export const SUM_HEIGHT = 27;
export const PAGE_HEIGHT = 44;
export const SHEET_HEIGHT = 45;

/** v.CELL_CLS */
export const CELL_CLS = 'mcell';
export const LABEL_CLS = 'mlabel';
export const CONTROL_CLS = 'nts-control';
export const EDITOR_CLS = 'medit';

/** lch */
export const CELL_SELECTED_CLS = 'cell-selected';

/** flt */
export const FILTER_CLS = 'mfilter';

/** Global export surfacewindow.nts.uk ? registerNtsUkGlobals used bydo not remove */
export const common_ui_tgrid_constants = {
    BODY,
    BODY_ROW_HEIGHT,
    CELL_CLS,
    CELL_SELECTED_CLS,
    CONTROL_CLS,
    EDITOR_CLS,
    FILTER_CLS,
    FIXED,
    FREE,
    GRID_DISTANCE,
    HEADER,
    HEADER_HEIGHT,
    LABEL_CLS,
    MGRID,
    PAGE_HEIGHT,
    SHEET_HEIGHT,
    SUM_HEIGHT,
} as const;
