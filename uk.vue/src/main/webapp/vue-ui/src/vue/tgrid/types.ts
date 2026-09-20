/** tgrid / MGrid option typesnts.uk.ui.tgrid.MGrid equivalent */

export const FEATURE = {
    COLUMN_FIX: 'ColumnFixing',
    SUMMARIES: 'Summaries',
    PAGING: 'Paging',
    SHEET: 'Sheet',
    SORTING: 'Sorting',
    RESIZING: 'Resizing',
    COPY: 'Copy',
    WIDTH_SAVE: 'WidthSaving',
    HEADER_STYLE: 'HeaderStyles',
    MOVING: 'ColumnMoving',
    INFOBULLE: 'Tooltip',
    CELL_STYLE: 'CellStyles',
    CELL_MERGING: 'CellMerging',
    FILTERING: 'Filtering',
} as const;

/** legacy tgrid compatibility ? rowId / cell / row where row/cell types are loose */
export type TGridRowId = string | number;
export type TGridCellValue = unknown;
export type TGridRow = Record<string, unknown>;
export type TGridRowList = TGridRow[];
/** Vue template ref / DOM ? IntelliJ compatibility */
export type TGridDomEl = HTMLElement;

export interface TGridColumnConstraint {
    /** nts-text-editor / nts-number-editor ?? constraint ????? primitive ?? */
    primitiveValue?: string;
    required?: boolean;
    /** nts-text-editor checkInputAny */
    checkInputAny?: boolean;
    /** nts-number-editor min / max */
    min?: number;
    max?: number;
    decimallength?: number;
}

export interface TGridColumn {
    key: string;
    headerText?: string;
    width?: number | string;
    dataType?: string;
    constraint?: TGridColumnConstraint;
    ntsControl?: string;
    ntsControls?: string[];
    control?: (row: TGridRow, key: string) => string;
    /** CheckBox column ? header select all */
    checkbox?: boolean;
    group?: TGridColumn[];
    hidden?: boolean;
    colspan?: number;
    rowspan?: number;
    formatter?: (value: TGridCellValue, row: TGridRow) => string;
    inputProcess?: (value: TGridCellValue, row: TGridRow) => TGridCellValue;
    /** ntsgrid specialColumn ? code / comboCode */
    ntsType?: 'code' | 'comboCode' | string;
    onChange?: (
        columnKey: string,
        rowId: TGridRowId,
        value: TGridCellValue,
        prevData: TGridRow,
    ) => Promise<TGridCellValue | void>;
}

export interface TGridNtsControl {
    name: string;
    controlType: string;
    /** ComboBox static list */
    options?: TGridRow[];
    /** ComboBox / ReferButton ? list[rowId] ?? pattern key */
    list?: TGridRow | TGridRow[];
    pattern?: Record<string, TGridRow[]> | TGridRow[];
    optionsText?: string;
    optionsValue?: string;
    displayMode?: string;
    width?: number | string;
    /** DatePicker ? ymd / ym / y or yyyy/mm/dd */
    format?: string;
    inputProcess?: (value: TGridCellValue, row: TGridRow) => TGridCellValue;
    text?: string;
    click?: (...args: unknown[]) => void;
    deleteRow?: (row: TGridRow, rowId: TGridRowId, columnKey: string) => void;
    source?: string;
    labelPosition?: 'before' | 'after';
    notFound?: string;
    /** CheckBox labelcontrolDef.options[optionsText] */
    optionsMap?: Record<string, TGridRow>;
    /** SwitchButtons ? rowId shown per option value list */
    distinction?: Record<string, TGridRow[]>;
}

export interface TGridFeatureColumnFix {
    name: typeof FEATURE.COLUMN_FIX;
    columnSettings: { columnKey: string; isFixed: boolean }[];
}

export interface TGridFeaturePaging {
    name: typeof FEATURE.PAGING;
    pageSize: number;
    currentPageIndex?: number;
    loadConfiguration?: unknown;
    beforeLoading?: () => void;
    loaded?: () => void;
}

export interface TGridFeatureSheet {
    name: typeof FEATURE.SHEET;
    initialDisplay?: string;
    sheets: { name: string; text?: string; columns: string[] }[];
}

export interface TGridFeatureSummaries {
    name: typeof FEATURE.SUMMARIES;
    columnSettings: {
        columnKey: string;
        summaryCalculator: 'Number' | 'Time' | string;
        formatter?: string;
        type?: string;
    }[];
}

export interface TGridFeatureSorting {
    name: typeof FEATURE.SORTING;
    columnSettings?: { columnKey: string }[];
}

export interface TGridFeatureFiltering {
    name: typeof FEATURE.FILTERING;
    columnSettings?: {
        columnKey?: string;
        key?: string;
        allowFiltering?: boolean;
        dataType?: string;
    }[];
}

export interface TGridFeatureWidthSave {
    name: typeof FEATURE.WIDTH_SAVE | 'WidthMemory';
    reset?: boolean;
}

export interface TGridFeatureCellStyles {
    name: typeof FEATURE.CELL_STYLE;
    states?: { rowId: TGridRowId; columnKey: string; state: string[] }[];
}

export interface TGridFeatureTooltip {
    name: typeof FEATURE.INFOBULLE | 'CellTooltips';
    error?: boolean;
}

export type TGridFeature =
    | TGridFeatureColumnFix
    | TGridFeaturePaging
    | TGridFeatureSheet
    | TGridFeatureSummaries
    | TGridFeatureSorting
    | TGridFeatureFiltering
    | TGridFeatureWidthSave
    | TGridFeatureCellStyles
    | TGridFeatureTooltip
    | { name: string; [k: string]: any };

export interface TGridOptions {
    primaryKey: string;
    /** WidthSaving ? localStorage key fordefaults to DOM id when omitted */
    gridId?: string;
    primaryKeyDataType?: string;
    columns: TGridColumn[];
    dataSource: TGridRowList;
    features?: TGridFeature[];
    ntsControls?: TGridNtsControl[];
    width?: number | string;
    height?: number | string;
    headerHeight?: string | number;
    minRows?: number;
    maxRows?: number;
    autoFitWindow?: boolean;
    subWidth?: number | string;
    subHeight?: number | string;
    rowHeight?: number;
    hideZero?: boolean;
    errorColumns?: string[];
    errorsOnPage?: boolean;
    enter?: string;
    notice?: (cleared: boolean, id: TGridRowId, key: string, row: TGridRow) => void;
    errorOccurred?: () => void;
    errorResolved?: () => void;
    /** Factory-only ? stripped by createTGridOptions ? COLUMN_FIX */
    fixIdentityKeys?: string[];
    stretch?: 'content' | 'fill' | string;
    fillParent?: boolean;
    selectionMode?: string;
    selectedRowId?: string | number | null;
    onRowClick?: (rowId: TGridRowId) => void;
}

export interface TGridCellError {
    id: TGridRowId;
    columnKey: string;
    message: string;
    messageId?: string;
}

export interface TGridUpdatedCell {
    rowId: TGridRowId;
    columnKey: string;
    value: TGridCellValue;
}

/** Global export surfacewindow.nts.uk ? registerNtsUkGlobals used bydo not remove */
export const common_ui_tgrid_types = {
    FEATURE,
} as const;
