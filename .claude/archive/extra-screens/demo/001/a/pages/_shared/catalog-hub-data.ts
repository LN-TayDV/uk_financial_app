/** overview ページ用 — 別 pageId へのインデックス */

export type CatalogHubRow = { id: string; label: string; note: string };

export const formsHubItems: CatalogHubRow[] = [
    {id: 'text-editor', label: 'TextEditor', note: 'nts-text-editor'},
    {id: 'multiline-editor', label: 'MultilineEditor', note: 'nts-multiline-editor'},
    {id: 'number-editor', label: 'NumberEditor', note: 'nts-number-editor'},
    {id: 'combobox', label: 'ComboBox', note: 'nts-combo-box'},
    {id: 'datepicker', label: 'DatePicker', note: 'nts-date-picker'},
    {id: 'daterange', label: 'Date Range', note: 'nts-date-range-picker'},
    {id: 'datetime-editor', label: 'DateTime Editor', note: 'nts-datetime-pair-*'},
    {id: 'timewithday', label: 'TimeWithDay', note: 'nts-time-with-day-editor'},
    {id: 'time-editor', label: 'TimeEditor', note: 'nts-time-editor'},
    {id: 'monthdays', label: 'Month Days', note: 'nts-month-days'},
    {id: 'custom-datepicker', label: 'Custom Datepicker', note: 'nts-custom-datepicker'},
    {id: 'colorpicker', label: 'Color Picker', note: 'nts-color-picker'},
    {id: 'checkbox', label: 'CheckBox', note: 'nts-checkbox'},
    {id: 'multicheckbox', label: 'MultiCheckBox', note: 'nts-multi-checkbox'},
    {id: 'radiobox', label: 'RadioBox', note: 'nts-radio-box'},
    {id: 'radioboxgroup', label: 'RadioBoxGroup', note: 'nts-radio-box-group'},
];

/** @deprecated Tree & Grid に統合 — treeHubItems を参照 */
export const listsHubItems: CatalogHubRow[] = [];

export const treeHubItems: CatalogHubRow[] = [
    {id: 'listbox', label: 'ListBox', note: 'nts-list-box'},
    {id: 'listbox-hiring', label: 'ListBox Hiring', note: 'nts-listbox-hiring'},
    {id: 'gridlist', label: 'GridList', note: 'nts-grid-list'},
    {id: 'swaplist', label: 'SwapList', note: 'nts-swap-list'},
    {id: 'fixed-table', label: 'Fixed Table', note: 'nts-fixed-table'},
    {id: 'tree-view', label: 'Tree View', note: 'nts-tree-view'},
    {id: 'treegrid', label: 'TreeGrid', note: 'nts-tree-grid-view'},
    {id: 'tree-dnd', label: 'Tree DnD', note: 'nts-tree-dnd'},
    {id: 'searchbox-tree', label: 'SearchBox (Tree)', note: 'nts-search-box mode=igTree'},
    {id: 'searchbox-gridlist', label: 'SearchBox (GridList)', note: 'nts-search-box + grid-list'},
    {id: 'nts-grid', label: 'NtsGrid', note: 'nts-grid'},
    {id: 'tgrid', label: 'TGrid', note: 'nts-tgrid'},
    {id: 'searchbox-iggrid', label: 'SearchBox (igGrid)', note: 'nts-search-box mode=igGrid'},
];

export const layoutCtrlHubItems: CatalogHubRow[] = [
    {id: 'panel', label: 'Panel', note: 'nts-panel'},
    {id: 'tabpanel', label: 'TabPanel', note: 'nts-tab-panel'},
    {id: 'tab-rounded', label: 'Tab Rounded', note: 'tab-rounded'},
    {id: 'wizard', label: 'Wizard', note: 'nts-wizard'},
    {id: 'accordion', label: 'Accordion', note: 'nts-accordion'},
    {id: 'functionpanel', label: 'Function Panel', note: 'nts-function-panel'},
    {id: 'widget', label: 'Widget', note: 'nts-widget'},
    {id: 'expand-table', label: 'Expand Table', note: 'row expandTable'},
];

export const buttonsHubItems: CatalogHubRow[] = [
    {id: 'functional-buttons', label: 'Functional / Schedule', note: 'btn-functional / btn-schedule'},
    {id: 'linkbutton', label: 'LinkButton', note: 'nts-link-button'},
    {id: 'legendbutton', label: 'Legend Button', note: 'nts-legend-button'},
    {id: 'helpbutton', label: 'Help Button', note: 'nts-help-button'},
    {id: 'switch', label: 'Switch', note: 'nts-switch-button'},
    {id: 'updown', label: 'UpDown', note: 'nts-up-down'},
    {id: 'css-button', label: 'Button CSS', note: 'Common CSS Button'},
];

export const miscHubItems: CatalogHubRow[] = [
    {id: 'prettify', label: 'Prettify', note: 'nts-prettify'},
    {id: 'notification', label: 'Notification', note: 'ui-notification'},
    {id: 'helpbutton', label: 'Help Button', note: 'nts-help-button'},
    {id: 'imageeditor', label: 'Image Editor', note: 'nts-image-editor'},
    {id: 'functionpanel', label: 'Function Panel', note: 'nts-function-panel'},
    {id: 'charset-setting', label: 'Charset Setting', note: 'nts-charset-setting'},
    {id: 'numbered-icon', label: 'Numbered Icon', note: 'nts-icon'},
    {id: 'util-fileupload', label: 'File Upload', note: 'nts-file-upload / multi'},
];

export const feedbackHubItems: CatalogHubRow[] = [
    {id: 'notification', label: 'Notification', note: 'ui-notification'},
    {id: 'errors', label: 'Errors', note: 'c-error / errors API'},
    {id: 'popup', label: 'Popup', note: 'openPopup / initPopup'},
    {id: 'dialog', label: 'Dialog', note: 'nts-dialog / nts-error-dialog'},
    {id: 'numbered-icon', label: 'Numbered Icon', note: 'nts-icon / svg-icon'},
];

export const jqueryExtHubItems: CatalogHubRow[] = [
    {id: 'sidebar', label: 'Sidebar', note: 'nts-sidebar'},
    {id: 'util-fileupload', label: 'File Upload', note: 'nts-file-upload'},
    {id: 'searchbox-iggrid', label: 'SearchBox igGrid', note: 'highlight / filter pipeline'},
    {id: 'searchbox-tree', label: 'SearchBox igTree', note: 'tree highlight'},
    {id: 'tgrid', label: 'TGrid / MGrid', note: 'nts-tgrid'},
    {id: 'ig-nts', label: 'Nts on igGrid', note: 'passthrough grid (below Demo)'},
];
