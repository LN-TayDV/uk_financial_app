/**
 * ntsgrid ? feature name constantsbase.web ntsgrid-jquery-ext feature module
 */

/** igGrid features[] */
export const IG_FEATURE = {
    UPDATING: 'Updating',
    SELECTION: 'Selection',
    RESIZING: 'Resizing',
    COLUMN_FIX: 'ColumnFixing',
    PAGING: 'Paging',
    HIDING: 'Hiding',
    SHEET: 'Sheet',
    TOOLTIPS: 'Tooltips',
    MERGE_CELL: 'CellMerging',
} as const;

/** ntsFeatures[] ? UK extensions */
export const NTS_FEATURE = {
    COPY_PASTE: 'CopyPaste',
    CELL_EDIT: 'CellEdit',
    CELL_COLOR: 'CellColor',
    CELL_STATE: 'CellState',
    ROW_STATE: 'RowState',
    TEXT_COLOR: 'TextColor',
    TEXT_STYLE: 'TextStyle',
    HEADER_STYLES: 'HeaderStyles',
    DEMAND_LOAD: 'LoadOnDemand',
    STORAGE: 'Storage',
} as const;

/** $.fn.ntsGrid('action') string column */
export const NTS_GRID_ACTION = {
    ERRORS: 'errors',
    UPDATE_ROW: 'updateRow',
    SET_STATE: 'setState',
    UPDATED_CELLS: 'updatedCells',
    ENABLE_CONTROL: 'enableNtsControlAt',
    ENABLE_ALL_CONTROLS: 'enableNtsControls',
    DISABLE_CONTROL: 'disableNtsControlAt',
    DISABLE_ALL_CONTROLS: 'disableNtsControls',
    DIRECT_ENTER: 'directEnter',
    CHECK_ALL: 'checkAll',
    UNCHECK_ALL: 'uncheckAll',
    HEADER_TEXT: 'headerText',
    SELECTED_SHEET: 'selectedSheet',
    CLEAR_ROW_STATES: 'clearRowStates',
    RESET_ORIG_DS: 'resetOrigDataSource',
    DESTROY: 'destroy',
} as const;

/** ntsControls type names */
export const NTS_CONTROL_TYPE = {
    LABEL: 'Label',
    LINK_LABEL: 'LinkLabel',
    CHECKBOX: 'CheckBox',
    SWITCH_BUTTONS: 'SwitchButtons',
    COMBOBOX: 'ComboBox',
    BUTTON: 'Button',
    DELETE_BUTTON: 'DeleteButton',
    TEXTBOX: 'TextBox',
    TEXT_EDITOR: 'TextEditor',
    FLEX_IMAGE: 'FlexImage',
    IMAGE: 'Image',
    DATE_PICKER: 'DatePicker',
} as const;

/** cell state CSSigGrid ? ntsgrid-* */
export const NTSGRID_CELL_CLASS = {
    DISABLE: 'ntsgrid-disable',
    CALC: 'ntsgrid-calc',
    REFLECT: 'ntsgrid-reflect',
    MANUAL_EDIT_OTHER: 'ntsgrid-manual-edit-other',
    MANUAL_EDIT_TARGET: 'ntsgrid-manual-edit-target',
    ALARM: 'ntsgrid-alarm',
    ERROR: 'ntsgrid-error',
} as const;

/** jQuery.data() keysinternal module */
export const NTSGRID_DATA_KEY = {
    CELL_FORMATTER: 'ntsCellFormatter',
    CONTROL_TYPES: 'ntsControlTypes',
    SPECIAL_COL_TYPES: 'ntsSpecialColTypes',
    CB_SELECTED: 'ntsCbSelected',
    ORIG_DS: 'ntsOrigDataSource',
    UPDATED_CELLS: 'ntsUpdatedCells',
    ERRORS: 'ntsGridErrors',
    ENTER_DIRECT: 'ntsEnterDirect',
} as const;

/** modulesplit map ? migration phasemanagement */
export const NTSGRID_MODULE_PHASE = {
    dist: {phase: 2, desc: 'column width Storage Local/Remote'},
    feature: {phase: 1, desc: 'feature merge/find'},
    updating: {phase: 1, desc: 'igGrid Updating'},
    selection: {phase: 1, desc: 'cell selection & keyboard'},
    columnSize: {phase: 1, desc: 'column width persist'},
    functions: {phase: 1, desc: 'ntsAction public API'},
    ntsControls: {phase: 1, desc: 'cell controls rendering'},
    specialColumn: {phase: 3, desc: 'code/comboCode bounce'},
    copyPaste: {phase: 2, desc: 'CopyPaste'},
    events: {phase: 2, desc: 'keys / click'},
    validation: {phase: 1, desc: 'constraint validation'},
    errors: {phase: 1, desc: 'cell errors'},
    color: {phase: 2, desc: 'CellFormatter color / style'},
    fixedColumns: {phase: 1, desc: 'fixed columns igGrid'},
    sheet: {phase: 1, desc: 'sheetswitch'},
    onDemand: {phase: 4, desc: 'LoadOnDemand'},
    settings: {phase: 2, desc: 'Descriptor/size'},
    internal: {phase: 1, desc: 'data keys/getCellById'},
    utils: {phase: 1, desc: 'sharedhelpers'},
    ico: {phase: 3, desc: 'header icons'},
} as const;

/** Global export surface */
export const common_ui_ntsgrid_constants = {
    IG_FEATURE,
    NTS_FEATURE,
    NTS_GRID_ACTION,
    NTS_CONTROL_TYPE,
} as const;
