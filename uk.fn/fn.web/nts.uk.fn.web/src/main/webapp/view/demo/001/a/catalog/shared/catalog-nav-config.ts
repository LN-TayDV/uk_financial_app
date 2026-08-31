/**
 * UK Vue shared component catalog — vue-ui usage guide
 * Shared Vue components and APIs only (business screens and unmigrated legacy are out of scope)
 */
import {catalogGroupItems, type CatalogNavGroup, type CatalogNavItem, type CatalogPageMeta,} from './catalog-types';
import {
    catalogNavGroupTitleVi,
    catalogNavLabelVi,
    catalogNavSubGroupTitleVi,
    catalogPageSubtitleVi
} from '@view/demo/001/a/catalog/i18n/catalog-i18n-vi';
import {catalogLinkedScreen} from './catalog-routing';

export type {CatalogNavItem} from './catalog-types';

function item(
    id: string,
    label: string,
    pageId: string,
    opts: Partial<Pick<CatalogNavItem, 'anchorId' | 'badge' | 'ukPath' | 'linkedScreenId'>> = {},
): CatalogNavItem {
    return {id, label: catalogNavLabelVi(id, label), pageId, ...opts};
}

function groupTitle(id: string, en: string): string {
    return catalogNavGroupTitleVi(id, en);
}

function subGroupTitle(id: string, en: string): string {
    return catalogNavSubGroupTitleVi(id, en);
}

function pageMeta(pageId: string, title: string, extra: Partial<CatalogPageMeta> = {}): CatalogPageMeta {
    const subtitleVi = catalogPageSubtitleVi(pageId);
    return {title, titleEn: title, ...(subtitleVi ? {subtitleVi} : {}), ...extra};
}

/** Vue component / API demo menu */
export const catalogNavGroups: CatalogNavGroup[] = [
    {
        id: 'get-start',
        title: groupTitle('get-start', 'Get Start'),
        items: [
            item('catalog', 'Catalog Overview', 'overview', {
                ukPath: 'sample/catalog.xhtml',
            }),
            item('required-files', 'Create required files', 'required-files', {
                ukPath: 'sample/catalog/required-files.xhtml',
            }),
            item('screen-bean', 'Screen Bean (@Bean)', 'screen-bean'),
            item('mvvm-dev-guide', 'MVVM Dev Guide', 'mvvm-dev-guide'),
            item('primitive-constraint', 'BE Primitive Constraint', 'primitive-constraint', {
                ...catalogLinkedScreen('FFR001_A'),
            }),
            item('style-stack', 'Style Stack', 'style-stack'),
            item('control-list', 'Control List', 'control-list', {
                ukPath: 'sample/ovdtocode/controls.xhtml',
            }),
            item('layout', 'Master Layout', 'layout', {
                ukPath: 'sample/layout/simple/index.xhtml',
            }),
        ],
    },
    {
        id: 'financial-layouts',
        title: groupTitle('financial-layouts', 'Financial Layouts'),
        subGroups: [
            {
                id: 'fin-shell',
                title: subGroupTitle('fin-shell', 'Screen Shell'),
                items: [
                    item('fin-screen-layout', 'Screen Shell', 'screen-layout', catalogLinkedScreen('DEMO001_B')),
                    item('fin-app-page-layout', 'App Page Layout', 'app-page-layout', catalogLinkedScreen('DEMO001_C')),
                    item('fin-app-workspace-layout', 'App Workspace', 'app-workspace-layout', catalogLinkedScreen('DEMO001_D')),
                ],
            },
            {
                id: 'fin-patterns',
                title: subGroupTitle('fin-patterns', 'Layout Patterns'),
                items: [
                    item('fin-layout-guide', 'Layout Guide', 'layout-patterns', catalogLinkedScreen('DEMO001_E')),
                    item('fin-inquiry-layout', 'Inquiry Layout', 'layout-patterns', catalogLinkedScreen('DEMO001_F')),
                    item('fin-list-detail', 'List + Detail', 'layout-patterns', catalogLinkedScreen('DEMO001_G')),
                    item('fin-tabbed-detail', 'Tabbed Detail', 'layout-patterns', catalogLinkedScreen('DEMO001_H')),
                    item('fin-summary-board', 'Summary Board', 'layout-patterns', catalogLinkedScreen('DEMO001_I')),
                    item('fin-report-viewer', 'Report Viewer', 'layout-patterns', catalogLinkedScreen('DEMO001_J')),
                    item('fin-master-entry', 'Master Entry', 'layout-patterns', catalogLinkedScreen('DEMO001_K')),
                    item('fin-work-page', 'Work Page', 'layout-patterns', catalogLinkedScreen('DEMO001_L')),
                    item('fin-approval', 'Approval Layout', 'layout-patterns', catalogLinkedScreen('DEMO001_M')),
                    item('fin-compare', 'Compare Layout', 'layout-patterns', catalogLinkedScreen('DEMO001_N')),
                    item('fin-metric-strip', 'Metric Strip', 'layout-patterns', catalogLinkedScreen('DEMO001_O')),
                ],
            },
        ],
    },
    {
        id: 'finance-formulas',
        title: groupTitle('finance-formulas', 'Finance Formulas'),
        items: [
            item('fin-formula-calculator', 'Máy tính công thức tài chính', 'fin-formula-calculator', {
                badge: 'new',
            }),
        ],
    },
    {
        id: 'layout-components',
        title: groupTitle('layout-components', 'Layout Components'),
        items: [
            item('panel', 'Panel', 'panel', {ukPath: 'sample/component/panel/panel.xhtml'}),
            item('accordion', 'Accordion', 'accordion', {
                ukPath: 'sample/component/accordion/accordion.xhtml',
            }),
            item('tabpanel', 'TabPanel', 'tabpanel', {ukPath: 'sample/component/tabpanel/tabpanel.xhtml'}),
            item('tab-rounded', 'Tab Rounded', 'tab-rounded', {
                ukPath: 'sample/component/tabpanel/tabpanel.xhtml',
            }),
            item('wizard', 'Wizard', 'wizard', {ukPath: 'sample/component/wizard/wizard.xhtml'}),
            item('functionpanel', 'Function Panel', 'functionpanel', {
                ukPath: 'sample/component/functionpanel/functionpanel.xhtml',
            }),
            item('widget', 'Widget', 'widget', {ukPath: 'sample/component/widget/index.xhtml'}),
            item('form-label', 'FormLabel', 'form-label', {
                ukPath: 'sample/component/label/form-label.xhtml',
            }),
            item('sortable', 'Sortable', 'sortable', {ukPath: 'sample/component/sortable/index.xhtml'}),
        ],
    },
    {
        id: 'form-selection',
        title: groupTitle('form-selection', 'Form & Selection'),
        items: [
            item('checkbox', 'CheckBox', 'checkbox', {ukPath: 'sample/component/checkbox/checkbox.xhtml'}),
            item('multicheckbox', 'MultiCheckBox', 'multicheckbox', {
                ukPath: 'sample/component/multicheckbox/multi-checkbox.xhtml',
            }),
            item('radiobox', 'RadioBox', 'radiobox', {ukPath: 'sample/component/radiobox/radiobox.xhtml'}),
            item('radioboxgroup', 'RadioBoxGroup', 'radioboxgroup', {
                ukPath: 'sample/component/radioboxgroup/radioboxgroup.xhtml',
            }),
            item('combobox', 'ComboBox', 'combobox', {ukPath: 'sample/component/combobox/combobox.xhtml'}),
            item('switch', 'Switch', 'switch', {ukPath: 'sample/component/switch/switch.xhtml'}),
            item('updown', 'UpDownButtons', 'updown', {ukPath: 'sample/component/updown/updown.xhtml'}),
            item('colorpicker', 'Color Picker', 'colorpicker', {
                ukPath: 'sample/component/colorpicker/colorpicker.xhtml',
            }),
        ],
    },
    {
        id: 'editors',
        title: groupTitle('editors', 'Editors'),
        items: [
            item('text-editor', 'TextEditor', 'text-editor', {
                ukPath: 'sample/component/editor/text-editor.xhtml',
            }),
            item('multiline-editor', 'MultilineEditor', 'multiline-editor', {
                ukPath: 'sample/component/editor/multiline-editor.xhtml',
            }),
            item('number-editor', 'NumberEditor', 'number-editor', {
                ukPath: 'sample/component/editor/number-editor.xhtml',
            }),
            item('datepicker', 'DatePicker', 'datepicker', {
                ukPath: 'sample/component/datepicker/datepicker.xhtml',
            }),
            item('daterange', 'Date Range', 'daterange', {
                ukPath: 'sample/component/daterange/daterange.xhtml',
            }),
            item('custom-datepicker', 'Custom Datepicker', 'custom-datepicker', {
                ukPath: 'sample/component/customdatepicker/customdatepicker.xhtml',
            }),
            item('datetime-editor', 'DateTime Editor', 'datetime-editor', {
                ukPath: 'sample/component/datetime/datetime.xhtml',
            }),
            item('timewithday', 'TimeWithDay', 'timewithday', {
                ukPath: 'sample/component/editor/timewithday-editor.xhtml',
            }),
            item('time-editor', 'TimeEditor', 'time-editor', {
                ukPath: 'sample/component/editor/time-editor.xhtml',
            }),
            item('monthdays', 'Month Days', 'monthdays', {
                ukPath: 'sample/component/monthdays/monthdays.xhtml',
            }),
        ],
    },
    {
        id: 'tree-grid',
        title: groupTitle('tree-grid', 'Tree & Grid'),
        items: [
            item('listbox', 'ListBox', 'listbox', {ukPath: 'sample/component/listbox/listbox.xhtml'}),
            item('listbox-hiring', 'ListBox Hiring', 'listbox-hiring', {
                ukPath: 'sample/component/listbox-hiring/listbox-hiring.xhtml',
            }),
            item('gridlist', 'GridList', 'gridlist', {ukPath: 'sample/component/gridlist/gridlist.xhtml'}),
            item('swaplist', 'SwapList', 'swaplist', {ukPath: 'sample/component/swaplist/swaplist.xhtml'}),
            item('fixed-table', 'Fixed Table', 'fixed-table', {
                ukPath: 'sample/component/fixedtable/fixed-table.xhtml',
            }),
            item('tree-view', 'Tree View', 'tree-view', {
                ukPath: 'sample/component/treegrid/treegrid.xhtml',
            }),
            item('treegrid', 'TreeGrid', 'treegrid', {ukPath: 'sample/component/treegrid/treegrid.xhtml'}),
            item('tree-dnd', 'Tree DnD', 'tree-dnd', {
                ukPath: 'sample/component/treedraganddrop/tree.xhtml',
            }),
            item('searchbox-tree', 'SearchBox (Tree)', 'searchbox-tree', {
                ukPath: 'sample/component/searchbox/searchbox.xhtml',
            }),
            item('searchbox-gridlist', 'SearchBox (GridList)', 'searchbox-gridlist', {
                ukPath: 'sample/component/searchbox/searchbox-gridlist.xhtml',
            }),
            item('nts-grid', 'NtsGrid', 'nts-grid', {ukPath: 'sample/iggridlab/mgrid/sample.xhtml'}),
            item('tgrid', 'TGrid', 'tgrid', {ukPath: 'sample/iggridlab/mgrid/sample.xhtml'}),
        ],
    },
    {
        id: 'charts',
        title: groupTitle('charts', 'Charts'),
        items: [
            item('chart', 'Biểu đồ (nts-chart)', 'chart'),
        ],
    },
    {
        id: 'buttons',
        title: groupTitle('buttons', 'Buttons & Icons'),
        items: [
            item('functional-buttons', 'Functional Buttons', 'functional-buttons', {
                ukPath: 'sample/component/linkbutton/linkbutton.xhtml',
            }),
            item('linkbutton', 'LinkButton', 'linkbutton', {
                ukPath: 'sample/component/linkbutton/linkbutton.xhtml',
            }),
            item('legendbutton', 'Legend Button', 'legendbutton', {
                ukPath: 'sample/component/legendbutton/legendbutton.xhtml',
            }),
            item('helpbutton', 'Help Button', 'helpbutton', {
                ukPath: 'sample/component/helpbutton/help-button.xhtml',
            }),
            item('numbered-icon', 'Numbered Icon', 'numbered-icon', {
                ukPath: 'sample/component/numberedicon/numbered-icon.xhtml',
            }),
            item('svg-icon', 'SVG Icon', 'svg-icon'),
            item('click-binding', 'Click binding', 'click-binding', {
                ukPath: 'sample/component/click/index.xhtml',
            }),
            item('button-table', 'Button Table', 'button-table', {
                ukPath: 'sample/functionwrap/buttontable/buttontable.xhtml',
            }),
        ],
    },
    {
        id: 'feedback-dialog',
        title: groupTitle('feedback-dialog', 'Feedback & Dialog'),
        items: [
            item('notification', 'Notification', 'notification', {
                ukPath: 'sample/component/notification/notification.xhtml',
            }),
            item('prettify', 'Prettify', 'prettify', {
                ukPath: 'sample/component/prettify/prettify.xhtml',
            }),
            item('errors', 'Errors', 'errors', {
                ukPath: 'sample/functionwrap/error/error.xhtml',
            }),
            item('dialog', 'Dialog', 'dialog', {ukPath: 'sample/functionwrap/dialog/dialog.xhtml'}),
            item('popup', 'Popup', 'popup', {ukPath: 'sample/functionwrap/popup/popup.xhtml'}),
            item('sidebar', 'Sidebar', 'sidebar', {ukPath: 'sample/functionwrap/sidebar/sidebar.xhtml'}),
            item('context-menu', 'Context Menu', 'context-menu', {
                ukPath: 'sample/functionwrap/contextmenu/context-menu.xhtml',
            }),
            item('userguide', 'User Guide', 'userguide', {
                ukPath: 'sample/functionwrap/userguide/user-guide.xhtml',
            }),
        ],
    },
    {
        id: 'screen-utils',
        title: groupTitle('screen-utils', 'Screen Utilities'),
        items: [
            item('block-ui', 'Block UI', 'block-ui', {ukPath: 'sample/functionwrap/block/index.xhtml'}),
            item('window', 'Window', 'window', {ukPath: 'sample/functionwrap/window/window.xhtml'}),
            item('subwindow', 'SubWindow', 'subwindow', {
                ukPath: 'sample/functionwrap/subwindow/subwindow.xhtml',
            }),
            item('dirty-checker', 'DirtyChecker', 'dirty-checker', {
                ukPath: 'sample/functionwrap/dirtychecker/dirty-checker.xhtml',
            }),
            item('bundled-error', 'Bundled BusinessException', 'bundled-error', {
                ukPath: 'sample/functionwrap/bundledbusinesserror/bundledbusinesserror.xhtml',
            }),
        ],
    },
    {
        id: 'misc',
        title: groupTitle('misc', 'Misc'),
        items: [
            item('imageeditor', 'Image Editor', 'imageeditor', {
                ukPath: 'sample/component/imageeditor/imageeditor.xhtml',
            }),
            item('charset-setting', 'Charset Setting', 'charset-setting', {
                ukPath: 'sample/component/charsetsetting/charset-setting.xhtml',
            }),
            item('util-fileupload', 'File Upload', 'util-fileupload', {
                ukPath: 'sample/utilities/fileupload/index.xhtml',
            }),
        ],
    },
    {
        id: 'vue-api',
        title: groupTitle('vue-api', 'Vue API'),
        items: [
            item('directives', 'Directives', 'directives', {
                ukPath: 'sample/component/datepicker/datepicker.xhtml',
            }),
            item('ts-api', 'Validation & Errors', 'ts-api', {
                anchorId: 'util-common',
                ukPath: 'sample/utilities/commonulitily/common.xhtml',
            }),
            item('let', 'Let', 'let', {ukPath: 'sample/component/let/index.xhtml'}),
            item('util-i18n', 'i18n', 'util-i18n', {ukPath: 'sample/utilities/i18n/index.xhtml'}),
            item('util-request', 'Request', 'util-request', {
                ukPath: 'sample/utilities/requestulitility/request.xhtml',
            }),
            item('util-text', 'Text Utility', 'util-text', {
                ukPath: 'sample/utilities/textulitily/text.xhtml',
            }),
            item('util-number', 'Number Utility', 'util-number', {
                ukPath: 'sample/utilities/numberulitily/number.xhtml',
            }),
            item('util-viewcontext', 'View Context', 'util-viewcontext', {
                ukPath: 'sample/utilities/viewcontext/viewcontext.xhtml',
            }),
        ],
    },
];

export const catalogNavDefaultExpanded: string[] = [
    'get-start',
    'financial-layouts',
    'finance-formulas',
    'layout-components',
    'form-selection',
    'editors',
    'tree-grid',
    'buttons',
    'feedback-dialog',
    'screen-utils',
    'vue-api',
];

export const catalogPageMeta: Record<string, CatalogPageMeta> = {
    overview: {title: 'Catalog Overview', titleJa: 'Catalog overview', titleEn: 'Catalog Overview'},
    'control-list': {title: 'Control List', titleJa: 'Control list', titleEn: 'Control List'},
    'required-files': {
        title: 'Create required files',
        titleEn: 'Create required files',
    },
    'screen-bean': {
        title: 'Screen Bean',
        titleEn: 'Screen Bean (@Bean)',
    },
    'mvvm-dev-guide': {
        title: 'MVVM Dev Guide',
        titleEn: 'MVVM Dev Guide — usage & API reference',
    },
    'primitive-constraint': {
        title: 'BE Primitive Constraint',
        titleEn: 'BE Primitive Constraint (defineConstraints)',
    },
    'screen-layout': {
        title: 'Screen Layout',
        titleEn: 'Screen Layout',
    },
    'app-page-layout': {
        title: 'App Page Layout',
        titleEn: 'App Page Layout',
    },
    'app-workspace-layout': {
        title: 'App Workspace',
        titleEn: 'App Workspace Layout',
    },
    'layout-patterns': {
        title: 'Content Layouts',
        titleEn: 'Content Layouts (Financial)',
    },
    'fin-formula-calculator': {
        title: 'Máy tính công thức',
        titleEn: 'Finance Formula Calculator',
    },
    'style-stack': {
        title: 'Style Stack',
        titleEn: 'Style Stack',
    },
    layout: {title: 'Master Layout', titleJa: 'Master layout', titleEn: 'Master Layout'},
    panel: {title: 'Panel', titleJa: 'Panel', titleEn: 'Panel'},
    accordion: {title: 'Accordion', titleJa: 'Accordion', titleEn: 'Accordion'},
    tabpanel: {title: 'TabPanel', titleJa: 'Tab panel', titleEn: 'TabPanel'},
    'tab-rounded': {title: 'Tab Rounded', titleJa: 'Rounded tabs', titleEn: 'Tab Rounded'},
    wizard: {title: 'Wizard', titleJa: 'Wizard', titleEn: 'Wizard'},
    functionpanel: {title: 'Function Panel', titleJa: 'Function panel', titleEn: 'Function Panel'},
    widget: {title: 'Widget', titleJa: 'Widget', titleEn: 'Widget'},
    'fixed-table': {title: 'Fixed Table', titleJa: 'Fixed table', titleEn: 'Fixed Table'},
    'form-label': {title: 'FormLabel', titleJa: 'Form label', titleEn: 'FormLabel'},
    sortable: {title: 'Sortable', titleJa: 'Sortable list', titleEn: 'Sortable'},
    checkbox: {title: 'CheckBox', titleJa: 'CheckBox', titleEn: 'CheckBox'},
    multicheckbox: {title: 'MultiCheckBox', titleJa: 'Multi CheckBox', titleEn: 'MultiCheckBox'},
    radiobox: {title: 'RadioBox', titleJa: 'Radio button', titleEn: 'RadioBox'},
    radioboxgroup: {title: 'RadioBoxGroup', titleJa: 'Radio button group', titleEn: 'RadioBoxGroup'},
    combobox: {title: 'ComboBox', titleJa: 'ComboBox', titleEn: 'ComboBox'},
    switch: {title: 'Switch', titleJa: 'Switch', titleEn: 'Switch'},
    listbox: {title: 'ListBox', titleJa: 'ListBox', titleEn: 'ListBox'},
    'listbox-hiring': {title: 'ListBox Hiring', titleJa: 'Hiring ListBox', titleEn: 'ListBox Hiring'},
    gridlist: {title: 'GridList', titleJa: 'GridList', titleEn: 'GridList'},
    swaplist: {title: 'SwapList', titleJa: 'SwapList', titleEn: 'SwapList'},
    updown: {title: 'UpDown', titleJa: 'Up/Down buttons', titleEn: 'UpDownButtons'},
    colorpicker: {title: 'Color Picker', titleJa: 'Color picker', titleEn: 'Color Picker'},
    'text-editor': {title: 'TextEditor', titleJa: 'Text editor', titleEn: 'TextEditor'},
    'multiline-editor': {title: 'MultilineEditor', titleJa: 'Multiline editor', titleEn: 'MultilineEditor'},
    'number-editor': {title: 'NumberEditor', titleJa: 'Number editor', titleEn: 'NumberEditor'},
    datepicker: {title: 'DatePicker', titleJa: 'Date', titleEn: 'DatePicker'},
    daterange: {title: 'Date Range', titleJa: 'Date range input', titleEn: 'Date Range'},
    'custom-datepicker': {title: 'Custom Datepicker', titleJa: 'Custom date', titleEn: 'Custom Datepicker'},
    'datetime-editor': {title: 'DateTime Editor', titleJa: 'DateTime editor', titleEn: 'DateTime Editor'},
    timewithday: {title: 'TimeWithDay', titleJa: 'Time with day type', titleEn: 'TimeWithDay'},
    'time-editor': {title: 'TimeEditor', titleJa: 'Time', titleEn: 'TimeEditor'},
    monthdays: {title: 'Month Days', titleJa: 'Month days input', titleEn: 'Month Days'},
    'tree-view': {title: 'Tree View', titleJa: 'Tree view', titleEn: 'Tree View'},
    treegrid: {title: 'TreeGrid', titleJa: 'Tree grid', titleEn: 'TreeGrid'},
    'tree-dnd': {title: 'Tree DnD', titleJa: 'Tree DnD', titleEn: 'Tree DnD'},
    'searchbox-tree': {title: 'SearchBox Tree', titleJa: 'Search (tree)', titleEn: 'SearchBox (Tree)'},
    'searchbox-gridlist': {title: 'SearchBox GridList', titleJa: 'Search (grid list)', titleEn: 'SearchBox (GridList)'},
    'nts-grid': {title: 'NtsGrid', titleJa: 'NtsGrid', titleEn: 'NtsGrid'},
    tgrid: {title: 'TGrid', titleJa: 'TGrid', titleEn: 'TGrid'},
    'svg-icon': {title: 'SVG Icon', titleJa: 'SVG icon', titleEn: 'SVG Icon'},
    'functional-buttons': {title: 'Functional Buttons', titleJa: 'Functional buttons', titleEn: 'Functional Buttons'},
    linkbutton: {title: 'LinkButton', titleJa: 'Link label', titleEn: 'LinkButton'},
    legendbutton: {title: 'Legend Button', titleJa: 'Legend button', titleEn: 'Legend Button'},
    helpbutton: {title: 'Help Button', titleJa: 'Help button', titleEn: 'Help Button'},
    'numbered-icon': {title: 'Numbered Icon', titleJa: 'Numbered icon', titleEn: 'Numbered Icon'},
    'click-binding': {title: 'Click binding', titleJa: 'Click binding', titleEn: 'Click binding'},
    'button-table': {title: 'Button Table', titleJa: 'Button table', titleEn: 'Button Table'},
    notification: {title: 'Notification', titleJa: 'Notification', titleEn: 'Notification'},
    prettify: {title: 'Prettify', titleJa: 'Prettify display', titleEn: 'Prettify'},
    errors: {title: 'Errors', titleJa: 'Error', titleEn: 'Errors'},
    dialog: {title: 'Dialog', titleJa: 'Dialog', titleEn: 'Dialog'},
    popup: {title: 'Popup', titleJa: 'Popup', titleEn: 'Popup'},
    sidebar: {title: 'Sidebar', titleJa: 'Sidebar', titleEn: 'Sidebar'},
    'context-menu': {title: 'Context Menu', titleJa: 'Contextmenu', titleEn: 'Context Menu'},
    userguide: {title: 'User Guide', titleJa: 'User guide', titleEn: 'User Guide'},
    'block-ui': {title: 'Block UI', titleJa: 'Block UI', titleEn: 'Block UI'},
    window: {title: 'Window', titleJa: 'Window', titleEn: 'Window'},
    subwindow: {title: 'SubWindow', titleJa: 'SubWindow', titleEn: 'SubWindow'},
    'dirty-checker': {title: 'DirtyChecker', titleJa: 'Dirty detection', titleEn: 'DirtyChecker'},
    'bundled-error': {
        title: 'Bundled BusinessException',
        titleEn: 'Bundled BusinessException',
    },
    imageeditor: {title: 'Image Editor', titleJa: 'Image editor', titleEn: 'Image Editor'},
    'charset-setting': {title: 'Charset Setting', titleJa: 'Charset setting', titleEn: 'Charset Setting'},
    'util-fileupload': {title: 'File Upload', titleJa: 'File upload', titleEn: 'File Upload'},
    directives: {title: 'Directives', titleJa: 'Directives', titleEn: 'Directives'},
    'ts-api': {title: 'Validation & Errors', titleJa: 'validation', titleEn: 'TS API'},
    let: {title: 'Let', titleJa: 'Let', titleEn: 'Let'},
    'util-i18n': {title: 'i18n', titleJa: 'Internationalization', titleEn: 'Internationalization'},
    'util-request': {title: 'Request', titleJa: 'Request', titleEn: 'Request Utility'},
    'util-text': {title: 'Text Utility', titleJa: 'Text', titleEn: 'Text Utility'},
    'util-number': {title: 'Number Utility', titleJa: 'Number', titleEn: 'Number Utility'},
    'util-viewcontext': {title: 'View Context', titleJa: 'View Context', titleEn: 'View Context'},
};

export function flattenCatalogNavItems(groups = catalogNavGroups) {
    return groups.flatMap(catalogGroupItems);
}

export function findCatalogNavItemById(itemId: string, groups = catalogNavGroups) {
    for (const group of groups) {
        const found = catalogGroupItems(group).find((item) => item.id === itemId);
        if (found) return found;
    }
    return undefined;
}

export function findCatalogNavGroupByItemId(itemId: string, groups = catalogNavGroups) {
    return groups.find((group) => catalogGroupItems(group).some((item) => item.id === itemId));
}

export function findAdjacentCatalogNavItem(
    itemId: string,
    direction: 'prev' | 'next',
): CatalogNavItem | undefined {
    const flat = flattenCatalogNavItems();
    const idx = flat.findIndex((item) => item.id === itemId);
    if (idx < 0) return undefined;
    const nextIdx = direction === 'prev' ? idx - 1 : idx + 1;
    return flat[nextIdx];
}
