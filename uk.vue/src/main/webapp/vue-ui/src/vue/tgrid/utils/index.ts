/**
 * TGrid Utils - Utility functions barrel exports
 *
 * Usage:
 *   import { domRef, BODY_ROW_HEIGHT } from './utils';
 */

/** DOM utilities */
export { domRef, eventTargetEl, eventDomElement } from './dom-ref';
export type { TGridDomRef } from './dom-ref';

/** Constants */
export {
    MGRID,
    FIXED,
    FREE,
    HEADER,
    BODY,
    DEFAULT_COLUMN_WIDTH,
    GRID_DISTANCE,
    BODY_ROW_HEIGHT,
    HEADER_HEIGHT,
    SUM_HEIGHT,
    PAGE_HEIGHT,
    SHEET_HEIGHT,
    CELL_CLS,
    LABEL_CLS,
    CONTROL_CLS,
    EDITOR_CLS,
    CELL_SELECTED_CLS,
    FILTER_CLS,
} from './constants';
export { defaultColumnWidth } from './constants';

/** Row ID utilities */
export {
    shouldUseNumericRowId,
    normalizeUpdatedRowId,
} from './row-id-utils';

/** Sheet utilities */
export {
    type SheetDefinition,
    normalizeSheetList,
    hasValidSheetFeature,
    getSheetLabel,
} from './sheet-utils';

/** Error context cache */
export {
    errorContextKey,
    mergeAllPageErrors,
} from './error-context-cache';

/** Grid cell focus */
export {
    TGRID_FOCUS_CELL_EVENT,
    type TGridFocusCellDetail,
    findGridCellElement,
    clearGridCellBlink,
    blinkGridCell,
    requestGridCellFocus,
} from './grid-cell-focus';

/** Width memory */
export {
    type WidthStoreData,
    getWidthStorageKey,
    readWidthStore,
    writeWidthStore,
    replenLargeur,
    turfSurf,
} from './width-memory';
