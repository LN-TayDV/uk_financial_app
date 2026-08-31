/**
 * Danh mục component/binding — nguồn: webapp/lib/nittsu
 * Cập nhật khi port từ base.web; không dùng knockout/jquery trong vue.web.
 */
export type ComponentKind = 'vue' | 'ts' | 'pending';
export type SourceLayer = 'ko-ext' | 'v-ui' | 'jquery-ext' | 'core' | 'grid';

export interface ComponentManifestEntry {
    /** Tên dùng trong markup cũ (data-bind / component name) */
    binding: string;
    /** File nguồn dưới lib/nittsu */
    source: string;
    layer: SourceLayer;
    kind: ComponentKind;
    /** Vue component / export trong vue.web (nếu có) */
    vueTarget?: string;
}

/** Bindings đăng ký qua @handler (viewmodel.ts) */
const KO_HANDLER_BINDINGS: Omit<ComponentManifestEntry, 'kind' | 'vueTarget'>[] = [
    {binding: 'ntsCheckBox', source: 'ui/ko-ext/checkbox-ko-ext.ts', layer: 'ko-ext'},
    {binding: 'ntsMultiCheckBox', source: 'ui/ko-ext/checkbox-ko-ext.ts', layer: 'ko-ext'},
    {binding: 'ntsFormLabel', source: 'ui/ko-ext/formlabel-ko-ext.ts', layer: 'ko-ext'},
    {binding: 'ntsIcon', source: 'ui/ko-ext/icon-ko-ext.ts', layer: 'ko-ext'},
    {binding: 'icon', source: 'ui/ko-ext/icon-ko-ext.ts', layer: 'ko-ext'},
    {binding: 'ntsRadioButton', source: 'ui/ko-ext/radiobox-ko-ext.ts', layer: 'ko-ext'},
    {binding: 'ntsRadioBoxGroup', source: 'ui/ko-ext/radiobox-ko-ext.ts', layer: 'ko-ext'},
    {binding: 'ntsDialog', source: 'ui/ko-ext/dialog-ko-ext.ts', layer: 'ko-ext'},
    {binding: 'ntsErrorDialog', source: 'ui/ko-ext/dialog-ko-ext.ts', layer: 'ko-ext'},
    {binding: 'ntsTabPanel', source: 'ui/ko-ext/tabpanel-ko-ext.ts', layer: 'ko-ext'},
    {binding: 'ntsSwitchButton', source: 'ui/ko-ext/switch-button-ko-ext.ts', layer: 'ko-ext'},
    {binding: 'ntsPanel', source: 'ui/ko-ext/panel-ko-ext.ts', layer: 'ko-ext'},
    {binding: 'ntsListBox', source: 'ui/ko-ext/listbox-ko-ext.ts', layer: 'ko-ext'},
    {binding: 'ntsListboxHiring', source: 'ui/ko-ext/listbox-hiring-ko-ext.ts', layer: 'ko-ext'},
    {binding: 'ntsWizard', source: 'ui/ko-ext/wizard-ko-ext.ts', layer: 'ko-ext'},
    {binding: 'widget', source: 'ui/ko-ext/wiget-ko-ext.ts', layer: 'ko-ext'},
    {binding: 'widget-content', source: 'ui/ko-ext/wiget-ko-ext.ts', layer: 'ko-ext'},
    {binding: 'tab-rounded', source: 'ui/ko-ext/tabrounded-ko-ext.ts', layer: 'ko-ext'},
    {binding: 'i18n', source: 'ui/ko-ext/i18n-ko-ext.ts', layer: 'ko-ext'},
    {binding: 'let', source: 'ui/ko-ext/let-ko-ext.ts', layer: 'ko-ext'},
    {binding: 'draggable', source: 'ui/ko-ext/draggable-ko-ext.ts', layer: 'ko-ext'},
    {binding: 'date', source: 'ui/ko-ext/date-time-ko-ext.ts', layer: 'ko-ext'},
    {binding: 'time', source: 'ui/ko-ext/date-time-ko-ext.ts', layer: 'ko-ext'},
    {binding: 'click', source: 'ui/ko-ext/click-ko-ext.ts', layer: 'ko-ext'},
    {binding: 'mutable', source: 'ui/ko-ext/mutable-ko-ext.ts', layer: 'ko-ext'},
    {binding: 'prettify', source: 'ui/ko-ext/prettify.ts', layer: 'ko-ext'},
    {binding: 'markdown', source: 'ui/ko-ext/prettify.ts', layer: 'ko-ext'},
    {binding: 'btn-link', source: 'ui/v-ui/v-button.ts', layer: 'v-ui'},
    {binding: 'btn-schedule', source: 'ui/v-ui/v-button.ts', layer: 'v-ui'},
    {binding: 'btn-functional', source: 'ui/v-ui/v-button.ts', layer: 'v-ui'},
    {binding: 'dropdown-content', source: 'ui/v-ui/v-button.ts', layer: 'v-ui'},
    {binding: 'svg-icon', source: 'ui/v-ui/v-icon.ts', layer: 'v-ui'},
    {binding: 'ui-header', source: 'ui/v-ui/c-header.ts', layer: 'v-ui'},
    {binding: 'nts-form-label', source: 'ui/v-ui/c-form-label.ts', layer: 'v-ui'},
    {binding: 'label-constraint', source: 'ui/v-ui/c-form-label.ts', layer: 'v-ui'},
    {binding: 'c-error', source: 'ui/v-ui/c-error.ts', layer: 'v-ui'},
    {binding: 'ui-notification', source: 'ui/v-ui/c-notification.ts', layer: 'v-ui'},
    {binding: 'vm', source: 'ui/v-ui/v-layout.ts', layer: 'v-ui'},
    {binding: 'kb', source: 'ui/v-ui/v-layout.ts', layer: 'v-ui'},
    {binding: 'ui-master-notification', source: 'ui/v-ui/v-layout.ts', layer: 'v-ui'},
    {binding: 'ui-master-header', source: 'ui/v-ui/v-layout.ts', layer: 'v-ui'},
    {binding: 'ui-master-content', source: 'ui/v-ui/v-layout.ts', layer: 'v-ui'},
    {binding: 'ui-function-bar', source: 'ui/v-ui/v-layout.ts', layer: 'v-ui'},
    {binding: 'ui-contents', source: 'ui/v-ui/v-layout.ts', layer: 'v-ui'},
    {binding: 'floating', source: 'ui/v-ui/v-layout.ts', layer: 'v-ui'},
    {binding: 'pg-name', source: 'ui/v-ui/v-layout.ts', layer: 'v-ui'},
    {binding: 'ui-screen-error-popup', source: 'ui/v-ui/v-layout.ts', layer: 'v-ui'},
];
/** Bindings đăng ký trực tiếp: ko.bindingHandlers['…'] */
const KO_DIRECT_BINDINGS: Omit<ComponentManifestEntry, 'kind' | 'vueTarget'>[] = [
    {binding: 'ntsComboBox', source: 'ui/ko-ext/combobox-ko-ext.ts', layer: 'ko-ext'},
    {binding: 'ntsDatePicker', source: 'ui/ko-ext/datepicker-ko-ext.ts', layer: 'ko-ext'},
    {binding: 'ntsDateRangePicker', source: 'ui/ko-ext/daterangepicker-ko.ext.ts', layer: 'ko-ext'},
    {binding: 'ntsDateTimePairEditor', source: 'ui/ko-ext/datetimeeditor-ko.ext.ts', layer: 'ko-ext'},
    {binding: 'ntsDateTimePairRangeEditor', source: 'ui/ko-ext/datetimerangeeditor-ko.ext.ts', layer: 'ko-ext'},
    {binding: 'ntsTextEditor', source: 'ui/ko-ext/editor-ko-ext.ts', layer: 'ko-ext'},
    {binding: 'ntsNumberEditor', source: 'ui/ko-ext/editor-ko-ext.ts', layer: 'ko-ext'},
    {binding: 'ntsTimeEditor', source: 'ui/ko-ext/editor-ko-ext.ts', layer: 'ko-ext'},
    {binding: 'ntsMultilineEditor', source: 'ui/ko-ext/editor-ko-ext.ts', layer: 'ko-ext'},
    {binding: 'ntsTimeWithDayEditor', source: 'ui/ko-ext/editor-ko-ext.ts', layer: 'ko-ext'},
    {binding: 'ntsSearchBox', source: 'ui/ko-ext/searchbox-ko-ext.ts', layer: 'ko-ext'},
    {binding: 'ntsLinkButton', source: 'ui/ko-ext/linkbutton-ko-ext.ts', layer: 'ko-ext'},
    {binding: 'ntsGridList', source: 'ui/ko-ext/gridlist-ko-ext.ts', layer: 'ko-ext'},
    {binding: 'ntsTreeGridView', source: 'ui/ko-ext/treegrid-ko-ext.ts', layer: 'ko-ext'},
    {binding: 'ntsTreeDragAndDrop', source: 'ui/ko-ext/tree-ko-ext.ts', layer: 'ko-ext'},
    {binding: 'ntsSwapList', source: 'ui/ko-ext/swaplist-ko-ext.ts', layer: 'ko-ext'},
    {binding: 'ntsImageEditor', source: 'ui/ko-ext/imageeditor-ko.ext.ts', layer: 'ko-ext'},
    {binding: 'ntsHelpButton', source: 'ui/ko-ext/helpbutton-ko-ext.ts', layer: 'ko-ext'},
    {binding: 'ntsUpDown', source: 'ui/ko-ext/updown-button-ko-ext.ts', layer: 'ko-ext'},
    {binding: 'ntsSortable', source: 'ui/ko-ext/sortable-ko-ext.ts', layer: 'ko-ext'},
    {binding: 'ntsMonthDays', source: 'ui/ko-ext/monthdays-ko.ext.ts', layer: 'ko-ext'},
    {binding: 'ntsLegendButton', source: 'ui/ko-ext/legendbutton-ko-ext.ts', layer: 'ko-ext'},
    {binding: 'ntsFunctionPanel', source: 'ui/ko-ext/functionpanel-ko-ext.ts', layer: 'ko-ext'},
    {binding: 'ntsFileUpload', source: 'ui/ko-ext/fileupload-ko.ext.ts', layer: 'ko-ext'},
    {binding: 'ntsColorPicker', source: 'ui/ko-ext/colorpicker-ko.ext.ts', layer: 'ko-ext'},
    {binding: 'ntsCharsetSetting', source: 'ui/ko-ext/charset-setting-ko-ext.ts', layer: 'ko-ext'},
    {binding: 'ntsTableButton', source: 'ui/ko-ext/buttontable-ko-ext.ts', layer: 'ko-ext'},
    {binding: 'ntsAccordion', source: 'ui/ko-ext/accordion-ko-ext.ts', layer: 'ko-ext'},
];
/** jQuery plugins — đã thay bằng Vue component (tham chiếu base.web ui/jquery-ext) */
export const JQUERY_EXT_MANIFEST: {
    plugin: string;
    source: string;
    vueTarget?: string;
}[] = [
    {plugin: 'ntsGrid', source: 'ui/jquery-ext/ntsgrid-jquery-ext.ts', vueTarget: 'grid/NtsGrid.vue'},
    {plugin: 'ntsGridList', source: 'ui/jquery-ext/gridlist-jquery-ext.ts', vueTarget: 'grid/NtsGridList.vue'},
    {plugin: 'ntsTreeView', source: 'ui/jquery-ext/treeview-jquery-ext.ts', vueTarget: 'controls/tree/NtsTreeView.vue'},
    {
        plugin: 'ntsTreeDrag',
        source: 'ui/jquery-ext/treeview-jquery-ext.ts',
        vueTarget: 'controls/tree/NtsTreeDragDrop.vue'
    },
    {
        plugin: 'ntsTreeGrid',
        source: 'ui/jquery-ext/treegrid-jquery-ext.ts',
        vueTarget: 'controls/tree/NtsTreeGridView.vue'
    },
    {
        plugin: 'ntsSearchBox',
        source: 'ui/jquery-ext/searchbox-jquery-ext.ts',
        vueTarget: 'controls/search/NtsSearchBox.vue'
    },
    {
        plugin: 'ntsDatepicker',
        source: 'ui/jquery-ext/datepicker-jquery-ext.ts',
        vueTarget: 'controls/forms/NtsDatePicker.vue'
    },
    {plugin: 'ntsWizard', source: 'ui/jquery-ext/wizard-jquery-ext.ts', vueTarget: 'controls/layout/NtsWizard.vue'},
    {plugin: 'ntsPopup', source: 'ui/jquery-ext/popup-jquery-ext.ts', vueTarget: 'dialog/popup-service.ts'},
    {plugin: 'ntsDialogEx', source: 'ui/jquery-ext/dialog-jquery-ext.ts', vueTarget: 'dialog/NtsDialog.vue'},
    {
        plugin: 'ntsFileUpload',
        source: 'ui/jquery-ext/fileupload-jquery-ext.ts',
        vueTarget: 'controls/misc/NtsFileUpload.vue'
    },
    {
        plugin: 'ntsMultiFileUpload',
        source: 'ui/jquery-ext/fileupload-multi-jquery-ext.ts',
        vueTarget: 'controls/misc/NtsMultiFileUpload.vue'
    },
    {
        plugin: 'ntsImageEditor',
        source: 'ui/jquery-ext/imageeditor-jquery-ext.ts',
        vueTarget: 'controls/misc/NtsImageEditor.vue'
    },
    {plugin: 'ntsListBox', source: 'ui/jquery-ext/listbox-jquery-ext.ts', vueTarget: 'controls/lists/NtsListBox.vue'},
    {
        plugin: 'ntsListboxHiring',
        source: 'ui/jquery-ext/listbox-hiring-jquery-ext.ts',
        vueTarget: 'controls/lists/NtsListboxHiring.vue'
    },
    {plugin: 'ntsEditor', source: 'ui/jquery-ext/editor-jquery-ext.ts', vueTarget: 'controls/forms/NtsTextEditor.vue'},
    {plugin: 'ntsError', source: 'ui/jquery-ext/error-jquery-ext.ts', vueTarget: 'errors/useNtsControlError.ts'},
    {
        plugin: 'ntsFixedTable',
        source: 'ui/jquery-ext/fixed-table-jquery-ext.ts',
        vueTarget: 'controls/layout/NtsFixedTable.vue'
    },
    {plugin: 'ntsSideBar', source: 'ui/jquery-ext/sidebar-jquery-ext.ts', vueTarget: 'controls/layout/NtsSidebar.vue'},
    {
        plugin: 'ntsUserGuide',
        source: 'ui/jquery-ext/userguide-jquery-ext.ts',
        vueTarget: 'controls/misc/NtsUserGuide.vue'
    },
    {
        plugin: 'ntsButtonTable',
        source: 'ui/jquery-ext/buttontable-jquery-ext.ts',
        vueTarget: 'controls/buttons/NtsTableButton.vue'
    },
    {
        plugin: 'ntsPdfPreview',
        source: 'ui/jquery-ext/pdf-preview-jquery-ext.ts',
        vueTarget: 'controls/misc/NtsPdfPreview.vue'
    },
    {
        plugin: 'ntsAccordion',
        source: 'ui/jquery-ext/accordion-jquery-ext.ts',
        vueTarget: 'controls/layout/NtsAccordion.vue'
    },
];
const PORTED: Record<string, {
    kind: ComponentKind;
    vueTarget: string;
}> = {
    ntsCheckBox: {kind: 'vue', vueTarget: 'controls/forms/NtsCheckbox.vue'},
    ntsMultiCheckBox: {kind: 'vue', vueTarget: 'controls/forms/NtsMultiCheckbox.vue'},
    ntsFormLabel: {kind: 'vue', vueTarget: 'controls/forms/NtsFormLabel.vue'},
    'nts-form-label': {kind: 'vue', vueTarget: 'controls/forms/NtsFormLabel.vue'},
    ntsIcon: {kind: 'vue', vueTarget: 'feedback/NtsIcon.vue'},
    icon: {kind: 'vue', vueTarget: 'feedback/NtsIcon.vue'},
    ntsRadioButton: {kind: 'vue', vueTarget: 'controls/forms/NtsRadioBox.vue'},
    ntsRadioBoxGroup: {kind: 'vue', vueTarget: 'controls/forms/NtsRadioBoxGroup.vue'},
    ntsDialog: {kind: 'vue', vueTarget: 'dialog/NtsDialog.vue'},
    ntsModal: {kind: 'vue', vueTarget: 'dialog/NtsModal.vue'},
    ntsErrorDialog: {kind: 'vue', vueTarget: 'dialog/NtsErrorDialog.vue'},
    ntsTabPanel: {kind: 'vue', vueTarget: 'controls/layout/NtsTabPanel.vue'},
    ntsSwitchButton: {kind: 'vue', vueTarget: 'controls/buttons/NtsSwitchButton.vue'},
    ntsPanel: {kind: 'vue', vueTarget: 'controls/layout/NtsPanel.vue'},
    ntsListBox: {kind: 'vue', vueTarget: 'controls/lists/NtsListBox.vue'},
    ntsListboxHiring: {kind: 'vue', vueTarget: 'controls/lists/NtsListboxHiring.vue'},
    ntsWizard: {kind: 'vue', vueTarget: 'controls/layout/NtsWizard.vue'},
    widget: {kind: 'vue', vueTarget: 'controls/layout/NtsWidget.vue'},
    'widget-content': {kind: 'vue', vueTarget: 'controls/layout/NtsWidgetContent.vue'},
    'tab-rounded': {kind: 'vue', vueTarget: 'controls/layout/NtsTabRounded.vue'},
    i18n: {kind: 'ts', vueTarget: 'directives/vI18n.ts'},
    let: {kind: 'vue', vueTarget: 'controls/layout/NtsLet.vue'},
    date: {kind: 'ts', vueTarget: 'directives/vDate.ts'},
    time: {kind: 'ts', vueTarget: 'directives/vTime.ts'},
    mutable: {kind: 'ts', vueTarget: 'directives/vMutable.ts'},
    draggable: {kind: 'ts', vueTarget: 'directives/vDraggable.ts'},
    click: {kind: 'ts', vueTarget: 'directives/vClick.ts'},
    prettify: {kind: 'vue', vueTarget: 'controls/misc/NtsPrettify.vue'},
    markdown: {kind: 'vue', vueTarget: 'controls/misc/NtsPrettify.vue'},
    'btn-link': {kind: 'vue', vueTarget: 'controls/buttons/NtsButtonLink.vue'},
    'nts-button-link': {kind: 'vue', vueTarget: 'controls/buttons/NtsButtonLink.vue'},
    'btn-schedule': {kind: 'vue', vueTarget: 'controls/buttons/NtsButtonSchedule.vue'},
    'btn-functional': {kind: 'vue', vueTarget: 'controls/buttons/NtsButtonFunctional.vue'},
    'nts-button-functional': {kind: 'vue', vueTarget: 'controls/buttons/NtsButtonFunctional.vue'},
    'dropdown-content': {kind: 'vue', vueTarget: 'controls/buttons/NtsDropdownContent.vue'},
    'label-constraint': {kind: 'ts', vueTarget: 'directives/vLabelConstraint.ts'},
    'svg-icon': {kind: 'vue', vueTarget: 'feedback/NtsSvgIcon.vue'},
    'ui-header': {kind: 'vue', vueTarget: 'layout/UiHeader.vue'},
    'c-error': {kind: 'vue', vueTarget: 'feedback/NtsErrorButton.vue'},
    'ui-notification': {kind: 'vue', vueTarget: 'feedback/NtsNotification.vue'},
    'ui-master-notification': {kind: 'vue', vueTarget: 'layout/UiMasterNotification.vue'},
    vm: {kind: 'vue', vueTarget: 'layout/UiMasterLayout.vue'},
    kb: {kind: 'vue', vueTarget: 'layout/UiKibanLayout.vue'},
    'ui-master-header': {kind: 'vue', vueTarget: 'layout/UiHeader.vue'},
    'ui-master-content': {kind: 'vue', vueTarget: 'layout/UiContents.vue'},
    'ui-function-bar': {kind: 'vue', vueTarget: 'layout/UiFunctionBar.vue'},
    'ui-screen-error-popup': {kind: 'vue', vueTarget: 'layout/UiScreenErrorPopup.vue'},
    'ui-contents': {kind: 'vue', vueTarget: 'layout/UiContents.vue'},
    floating: {kind: 'vue', vueTarget: 'layout/UiFloating.vue'},
    'pg-name': {kind: 'vue', vueTarget: 'layout/UiPgName.vue'},
    ntsComboBox: {kind: 'vue', vueTarget: 'controls/forms/NtsComboBox.vue'},
    ntsDatePicker: {kind: 'vue', vueTarget: 'controls/forms/NtsDatePicker.vue'},
    ntsDateRangePicker: {kind: 'vue', vueTarget: 'controls/forms/NtsDateRangePicker.vue'},
    ntsDateTimePairEditor: {kind: 'vue', vueTarget: 'controls/forms/NtsDateTimePairEditor.vue'},
    ntsDateTimePairRangeEditor: {kind: 'vue', vueTarget: 'controls/forms/NtsDateTimePairRangeEditor.vue'},
    ntsTextEditor: {kind: 'vue', vueTarget: 'controls/forms/NtsTextEditor.vue'},
    ntsNumberEditor: {kind: 'vue', vueTarget: 'controls/forms/NtsNumberEditor.vue'},
    ntsTimeEditor: {kind: 'vue', vueTarget: 'controls/forms/NtsTimeEditor.vue'},
    ntsMultilineEditor: {kind: 'vue', vueTarget: 'controls/forms/NtsMultilineEditor.vue'},
    ntsTimeWithDayEditor: {kind: 'vue', vueTarget: 'controls/forms/NtsTimeWithDayEditor.vue'},
    ntsSearchBox: {kind: 'vue', vueTarget: 'controls/search/NtsSearchBox.vue'},
    ntsLinkButton: {kind: 'vue', vueTarget: 'controls/buttons/NtsLinkButton.vue'},
    ntsGridList: {kind: 'vue', vueTarget: 'grid/NtsGridList.vue'},
    ntsTreeGridView: {kind: 'vue', vueTarget: 'controls/tree/NtsTreeGridView.vue'},
    ntsTreeDragAndDrop: {kind: 'vue', vueTarget: 'controls/tree/NtsTreeDragDrop.vue'},
    ntsSwapList: {kind: 'vue', vueTarget: 'controls/lists/NtsSwapList.vue'},
    ntsImageEditor: {kind: 'vue', vueTarget: 'controls/misc/NtsImageEditor.vue'},
    ntsHelpButton: {kind: 'vue', vueTarget: 'controls/misc/NtsHelpButton.vue'},
    ntsUpDown: {kind: 'vue', vueTarget: 'controls/buttons/NtsUpDown.vue'},
    ntsSortable: {kind: 'vue', vueTarget: 'controls/layout/NtsSortable.vue'},
    ntsMonthDays: {kind: 'vue', vueTarget: 'controls/forms/NtsMonthDays.vue'},
    ntsLegendButton: {kind: 'vue', vueTarget: 'controls/buttons/NtsLegendButton.vue'},
    ntsFunctionPanel: {kind: 'vue', vueTarget: 'controls/misc/NtsFunctionPanel.vue'},
    ntsFileUpload: {kind: 'vue', vueTarget: 'controls/misc/NtsFileUpload.vue'},
    ntsColorPicker: {kind: 'vue', vueTarget: 'controls/forms/NtsColorPicker.vue'},
    ntsCharsetSetting: {kind: 'vue', vueTarget: 'controls/misc/NtsCharsetSetting.vue'},
    ntsTableButton: {kind: 'vue', vueTarget: 'controls/buttons/NtsTableButton.vue'},
    ntsAccordion: {kind: 'vue', vueTarget: 'controls/layout/NtsAccordion.vue'},
    'nts-t-grid': {kind: 'vue', vueTarget: 'tgrid/NtsTGrid.vue'},
    ntsTGrid: {kind: 'vue', vueTarget: 'tgrid/NtsTGrid.vue'},
    ntsGrid: {kind: 'vue', vueTarget: 'grid/NtsGrid.vue'},
    'nts-grid': {kind: 'vue', vueTarget: 'grid/NtsGrid.vue'},
    ntsMultiFileUpload: {kind: 'vue', vueTarget: 'controls/misc/NtsMultiFileUpload.vue'},
    'nts-multi-file-upload': {kind: 'vue', vueTarget: 'controls/misc/NtsMultiFileUpload.vue'},
    ntsPdfPreview: {kind: 'vue', vueTarget: 'controls/misc/NtsPdfPreview.vue'},
    'nts-pdf-preview': {kind: 'vue', vueTarget: 'controls/misc/NtsPdfPreview.vue'},
    ntsSideBar: {kind: 'vue', vueTarget: 'controls/layout/NtsSidebar.vue'},
    'nts-sidebar': {kind: 'vue', vueTarget: 'controls/layout/NtsSidebar.vue'},
    ntsFixedTable: {kind: 'vue', vueTarget: 'controls/layout/NtsFixedTable.vue'},
    'nts-fixed-table': {kind: 'vue', vueTarget: 'controls/layout/NtsFixedTable.vue'},
    ntsUserGuide: {kind: 'vue', vueTarget: 'controls/misc/NtsUserGuide.vue'},
    'nts-user-guide': {kind: 'vue', vueTarget: 'controls/misc/NtsUserGuide.vue'},
};

/** Danh sách TS core xem core-manifest.ts */
function enrich(rows: Omit<ComponentManifestEntry, 'kind' | 'vueTarget'>[]): ComponentManifestEntry[] {
    return rows.map((r) => {
        const p = PORTED[r.binding];
        return {
            ...r,
            kind: p?.kind ?? 'pending',
            vueTarget: p?.vueTarget,
        };
    });
}

export const COMPONENT_MANIFEST: ComponentManifestEntry[] = [
    ...enrich(KO_HANDLER_BINDINGS),
    ...enrich(KO_DIRECT_BINDINGS),
];

export function manifestBySource(sourceSuffix: string): ComponentManifestEntry[] {
    return COMPONENT_MANIFEST.filter((e) => e.source.includes(sourceSuffix));
}

/** Bề mặt global công khai (window.nts.uk — được registerNtsUkGlobals tham chiếu. Không được xóa) */
export const common_manifest = {
    JQUERY_EXT_MANIFEST,
    COMPONENT_MANIFEST,
    manifestBySource,
} as const;
