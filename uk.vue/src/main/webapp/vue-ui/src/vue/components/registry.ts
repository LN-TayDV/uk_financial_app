/**
 * ??ng ky Vue component UK ? ngu?n duy nh?t (tag / alias / export / global surface)
 */
import type {App, Component} from 'vue';

import NtsButton from '../controls/buttons/NtsButton.vue';
import NtsButtonFunctional from '../controls/buttons/NtsButtonFunctional.vue';
import NtsButtonLink from '../controls/buttons/NtsButtonLink.vue';
import NtsButtonSchedule from '../controls/buttons/NtsButtonSchedule.vue';
import NtsDropdownContent from '../controls/buttons/NtsDropdownContent.vue';
import NtsLegendButton from '../controls/buttons/NtsLegendButton.vue';
import NtsLinkButton from '../controls/buttons/NtsLinkButton.vue';
import NtsSwitchButton from '../controls/buttons/NtsSwitchButton.vue';
import NtsTableButton from '../controls/buttons/NtsTableButton.vue';
import NtsUpDown from '../controls/buttons/NtsUpDown.vue';
import NtsCheckbox from '../controls/forms/NtsCheckbox.vue';
import NtsColorPicker from '../controls/forms/NtsColorPicker.vue';
import NtsComboBox from '../controls/forms/NtsComboBox.vue';
import NtsDatePicker from '../controls/forms/NtsDatePicker.vue';
import NtsDateRangePicker from '../controls/forms/NtsDateRangePicker.vue';
import NtsDateTimePairEditor from '../controls/forms/NtsDateTimePairEditor.vue';
import NtsDateTimePairRangeEditor from '../controls/forms/NtsDateTimePairRangeEditor.vue';
import NtsFormLabel from '../controls/forms/NtsFormLabel.vue';
import NtsMonthDays from '../controls/forms/NtsMonthDays.vue';
import NtsMultiCheckbox from '../controls/forms/NtsMultiCheckbox.vue';
import NtsMultilineEditor from '../controls/forms/NtsMultilineEditor.vue';
import NtsNumberEditor from '../controls/forms/NtsNumberEditor.vue';
import NtsRadioBox from '../controls/forms/NtsRadioBox.vue';
import NtsRadioBoxGroup from '../controls/forms/NtsRadioBoxGroup.vue';
import NtsSlider from '../controls/forms/NtsSlider.vue';
import NtsTextEditor from '../controls/forms/NtsTextEditor.vue';
import NtsTimeEditor from '../controls/forms/NtsTimeEditor.vue';
import NtsTimeWithDayEditor from '../controls/forms/NtsTimeWithDayEditor.vue';
import NtsAccordion from '../controls/layout/NtsAccordion.vue';
import NtsAccordionItem from '../controls/layout/NtsAccordionItem.vue';
import NtsFixedTable from '../controls/layout/NtsFixedTable.vue';
import NtsLet from '../controls/layout/NtsLet.vue';
import NtsPanel from '../controls/layout/NtsPanel.vue';
import NtsSidebar from '../controls/layout/NtsSidebar.vue';
import NtsSortable from '../controls/layout/NtsSortable.vue';
import NtsTabPanel from '../controls/layout/NtsTabPanel.vue';
import NtsTabRounded from '../controls/layout/NtsTabRounded.vue';
import NtsWidget from '../controls/layout/NtsWidget.vue';
import NtsWidgetContent from '../controls/layout/NtsWidgetContent.vue';
import NtsWidgetTitle from '../controls/layout/NtsWidgetTitle.vue';
import NtsWizard from '../controls/layout/NtsWizard.vue';
import NtsListBox from '../controls/lists/NtsListBox.vue';
import NtsListboxHiring from '../controls/lists/NtsListboxHiring.vue';
import NtsSwapList from '../controls/lists/NtsSwapList.vue';
import NtsCharsetSetting from '../controls/misc/NtsCharsetSetting.vue';
import NtsFileUpload from '../controls/misc/NtsFileUpload.vue';
import NtsFunctionPanel from '../controls/misc/NtsFunctionPanel.vue';
import NtsHelpButton from '../controls/misc/NtsHelpButton.vue';
import NtsImageEditor from '../controls/misc/NtsImageEditor.vue';
import NtsMultiFileUpload from '../controls/misc/NtsMultiFileUpload.vue';
import NtsPdfPreview from '../controls/misc/NtsPdfPreview.vue';
import NtsPrettify from '../controls/misc/NtsPrettify.vue';
import NtsUserGuide from '../controls/misc/NtsUserGuide.vue';
import NtsSearchBox from '../controls/search/NtsSearchBox.vue';
import NtsTreeDragDrop from '../controls/tree/NtsTreeDragDrop.vue';
import NtsTreeGridView from '../controls/tree/NtsTreeGridView.vue';
import NtsTreeView from '../controls/tree/NtsTreeView.vue';
import NtsDialog from '../dialog/NtsDialog.vue';
import NtsModal from '../dialog/NtsModal.vue';
import NtsErrorDialog from '../dialog/NtsErrorDialog.vue';
import NtsErrorButton from '../feedback/NtsErrorButton.vue';
import NtsIcon from '../feedback/NtsIcon.vue';
import NtsNotification from '../feedback/NtsNotification.vue';
import NtsSvgIcon from '../feedback/NtsSvgIcon.vue';
import NtsChart from '../charts/NtsChart.vue';
import NtsGrid from '../grid/NtsGrid.vue';
import NtsGridList from '../grid/NtsGridList.vue';
import NtsScreenHeader from '../layout/NtsScreenHeader.vue';
import UiContents from '../layout/UiContents.vue';
import UiFloating from '../layout/UiFloating.vue';
import UiFunctionBar from '../layout/UiFunctionBar.vue';
import UiHeader from '../layout/UiHeader.vue';
import UiHeaderMegaMenu from '../layout/UiHeaderMegaMenu.vue';
import UiKibanLayout from '../layout/UiKibanLayout.vue';
import UiMasterLayout from '../layout/UiMasterLayout.vue';
import UiMasterNotification from '../layout/UiMasterNotification.vue';
import UiPgName from '../layout/UiPgName.vue';
import UiScreenErrorPopup from '../layout/UiScreenErrorPopup.vue';
import NtsTGrid from '../tgrid/NtsTGrid.vue';

export interface ComponentRegistryItem {
    /** Global tag ? ph?n t? ??u=chinh, cac ph?n sau la alias KO */
    tags: string[];
    component: Component;
    exportName: string;
    /** Khi false lo?i kh?i named export (dropdown-content v.v.) */
    namedExport?: boolean;
}

/** Ten KO component/binding ï¿½ï¿½ Vue (theo base.web lib/nittsu/ui) */
export const componentRegistry: ComponentRegistryItem[] = [
    {tags: ['nts-icon'], component: NtsIcon, exportName: 'NtsIcon'},
    {tags: ['svg-icon'], component: NtsSvgIcon, exportName: 'NtsSvgIcon'},
    {tags: ['nts-form-label'], component: NtsFormLabel, exportName: 'NtsFormLabel'},
    {tags: ['nts-checkbox'], component: NtsCheckbox, exportName: 'NtsCheckbox'},
    {tags: ['nts-multi-checkbox'], component: NtsMultiCheckbox, exportName: 'NtsMultiCheckbox'},
    {tags: ['nts-radio-box'], component: NtsRadioBox, exportName: 'NtsRadioBox'},
    {tags: ['nts-radio-box-group'], component: NtsRadioBoxGroup, exportName: 'NtsRadioBoxGroup'},
    {tags: ['nts-slider'], component: NtsSlider, exportName: 'NtsSlider'},
    {tags: ['nts-combo-box'], component: NtsComboBox, exportName: 'NtsComboBox'},
    {tags: ['nts-date-picker'], component: NtsDatePicker, exportName: 'NtsDatePicker'},
    {tags: ['nts-text-editor'], component: NtsTextEditor, exportName: 'NtsTextEditor'},
    {tags: ['nts-number-editor'], component: NtsNumberEditor, exportName: 'NtsNumberEditor'},
    {tags: ['nts-date-range-picker'], component: NtsDateRangePicker, exportName: 'NtsDateRangePicker'},
    {tags: ['nts-time-editor'], component: NtsTimeEditor, exportName: 'NtsTimeEditor'},
    {tags: ['nts-multiline-editor'], component: NtsMultilineEditor, exportName: 'NtsMultilineEditor'},
    {tags: ['nts-time-with-day-editor'], component: NtsTimeWithDayEditor, exportName: 'NtsTimeWithDayEditor'},
    {tags: ['nts-datetime-pair-editor'], component: NtsDateTimePairEditor, exportName: 'NtsDateTimePairEditor'},
    {
        tags: ['nts-datetime-pair-range-editor'],
        component: NtsDateTimePairRangeEditor,
        exportName: 'NtsDateTimePairRangeEditor'
    },
    {tags: ['nts-color-picker'], component: NtsColorPicker, exportName: 'NtsColorPicker'},
    {tags: ['nts-month-days'], component: NtsMonthDays, exportName: 'NtsMonthDays'},
    {tags: ['nts-button'], component: NtsButton, exportName: 'NtsButton'},
    {tags: ['btn-link', 'nts-button-link'], component: NtsButtonLink, exportName: 'NtsButtonLink'},
    {
        tags: ['btn-functional', 'nts-button-functional'],
        component: NtsButtonFunctional,
        exportName: 'NtsButtonFunctional'
    },
    {tags: ['dropdown-content'], component: NtsDropdownContent, exportName: 'NtsDropdownContent', namedExport: false},
    {tags: ['btn-schedule'], component: NtsButtonSchedule, exportName: 'NtsButtonSchedule'},
    {tags: ['nts-link-button'], component: NtsLinkButton, exportName: 'NtsLinkButton'},
    {tags: ['nts-switch-button'], component: NtsSwitchButton, exportName: 'NtsSwitchButton'},
    {tags: ['nts-legend-button'], component: NtsLegendButton, exportName: 'NtsLegendButton'},
    {tags: ['nts-table-button'], component: NtsTableButton, exportName: 'NtsTableButton'},
    {tags: ['nts-up-down'], component: NtsUpDown, exportName: 'NtsUpDown'},
    {tags: ['nts-tab-panel'], component: NtsTabPanel, exportName: 'NtsTabPanel'},
    {tags: ['nts-accordion'], component: NtsAccordion, exportName: 'NtsAccordion'},
    {tags: ['nts-accordion-item'], component: NtsAccordionItem, exportName: 'NtsAccordionItem'},
    {tags: ['nts-wizard'], component: NtsWizard, exportName: 'NtsWizard'},
    {tags: ['nts-panel'], component: NtsPanel, exportName: 'NtsPanel'},
    {tags: ['widget'], component: NtsWidget, exportName: 'NtsWidget'},
    {tags: ['widget-content'], component: NtsWidgetContent, exportName: 'NtsWidgetContent'},
    {tags: [], component: NtsWidgetTitle, exportName: 'NtsWidgetTitle'},
    {tags: ['tab-rounded'], component: NtsTabRounded, exportName: 'NtsTabRounded'},
    {tags: ['nts-sortable'], component: NtsSortable, exportName: 'NtsSortable'},
    {tags: ['nts-let'], component: NtsLet, exportName: 'NtsLet'},
    {tags: ['nts-sidebar'], component: NtsSidebar, exportName: 'NtsSidebar'},
    {tags: ['nts-fixed-table'], component: NtsFixedTable, exportName: 'NtsFixedTable'},
    {tags: ['nts-search-box'], component: NtsSearchBox, exportName: 'NtsSearchBox'},
    {tags: ['nts-list-box'], component: NtsListBox, exportName: 'NtsListBox'},
    {tags: ['nts-listbox-hiring'], component: NtsListboxHiring, exportName: 'NtsListboxHiring'},
    {tags: ['nts-swap-list'], component: NtsSwapList, exportName: 'NtsSwapList'},
    {tags: ['nts-tree-view'], component: NtsTreeView, exportName: 'NtsTreeView'},
    {tags: ['nts-tree-drag-drop'], component: NtsTreeDragDrop, exportName: 'NtsTreeDragDrop'},
    {tags: ['nts-tree-grid-view'], component: NtsTreeGridView, exportName: 'NtsTreeGridView'},
    {tags: ['nts-help-button'], component: NtsHelpButton, exportName: 'NtsHelpButton'},
    {tags: ['nts-user-guide'], component: NtsUserGuide, exportName: 'NtsUserGuide'},
    {tags: ['nts-file-upload'], component: NtsFileUpload, exportName: 'NtsFileUpload'},
    {tags: ['nts-multi-file-upload'], component: NtsMultiFileUpload, exportName: 'NtsMultiFileUpload'},
    {tags: ['nts-pdf-preview'], component: NtsPdfPreview, exportName: 'NtsPdfPreview'},
    {tags: ['nts-image-editor'], component: NtsImageEditor, exportName: 'NtsImageEditor'},
    {tags: ['nts-function-panel'], component: NtsFunctionPanel, exportName: 'NtsFunctionPanel'},
    {tags: ['nts-charset-setting'], component: NtsCharsetSetting, exportName: 'NtsCharsetSetting'},
    {tags: ['nts-prettify'], component: NtsPrettify, exportName: 'NtsPrettify'},
    {tags: ['c-error'], component: NtsErrorButton, exportName: 'NtsErrorButton'},
    {tags: ['ui-notification'], component: NtsNotification, exportName: 'NtsNotification'},
    {tags: ['ui-master-notification'], component: UiMasterNotification, exportName: 'UiMasterNotification'},
    {tags: ['nts-dialog'], component: NtsDialog, exportName: 'NtsDialog'},
    {tags: ['nts-modal'], component: NtsModal, exportName: 'NtsModal'},
    {tags: ['nts-error-dialog'], component: NtsErrorDialog, exportName: 'NtsErrorDialog'},
    {tags: ['nts-grid-list'], component: NtsGridList, exportName: 'NtsGridList'},
    {tags: ['nts-grid'], component: NtsGrid, exportName: 'NtsGrid'},
    {tags: ['nts-chart'], component: NtsChart, exportName: 'NtsChart'},
    {tags: ['nts-t-grid', 'nts-tgrid'], component: NtsTGrid, exportName: 'NtsTGrid'},
    {tags: ['ui-master-layout', 'vm'], component: UiMasterLayout, exportName: 'UiMasterLayout'},
    {tags: ['ui-kiban-layout', 'kb'], component: UiKibanLayout, exportName: 'UiKibanLayout'},
    {tags: ['ui-header', 'ui-master-header'], component: UiHeader, exportName: 'UiHeader'},
    {tags: ['nts-screen-header'], component: NtsScreenHeader, exportName: 'NtsScreenHeader'},
    {tags: ['ui-header-mega-menu'], component: UiHeaderMegaMenu, exportName: 'UiHeaderMegaMenu'},
    {tags: ['ui-function-bar'], component: UiFunctionBar, exportName: 'UiFunctionBar'},
    {tags: ['ui-contents', 'ui-master-content'], component: UiContents, exportName: 'UiContents'},
    {tags: ['pg-name'], component: UiPgName, exportName: 'UiPgName'},
    {tags: ['ui-floating', 'floating'], component: UiFloating, exportName: 'UiFloating'},
    {tags: ['ui-screen-error-popup'], component: UiScreenErrorPopup, exportName: 'UiScreenErrorPopup'},
];

function buildVueComponents(): Record<string, Component> {
    const map: Record<string, Component> = {};
    for (const item of componentRegistry) {
        for (const tag of item.tags) {
            map[tag] = item.component;
        }
    }
    return map;
}

export const vueComponents = buildVueComponents();

export function registerComponents(app: App): void {
    for (const item of componentRegistry) {
        for (const tag of item.tags) {
            if (!tag || app.component(tag)) {
                continue;
            }
            app.component(tag, item.component);
        }
        // PascalCase ? template <NtsButtonLink> / IDE globalComponents
        const pascal = item.exportName;
        if (pascal && !app.component(pascal)) {
            app.component(pascal, item.component);
        }
    }
}

/** B? m?t global cong khai (window.nts.uk ? ???c registerNtsUkGlobals tham chi?u. Khong ???c xoa) */
export const common_ui_components = {
    registerComponents,
    vueComponents,
    ...Object.fromEntries(componentRegistry.map((item) => [item.exportName, item.component])),
} as const;

export {
    NtsAccordion,
    NtsAccordionItem,
    NtsButton,
    NtsButtonFunctional,
    NtsButtonLink,
    NtsButtonSchedule,
    NtsCharsetSetting,
    NtsChart,
    NtsCheckbox,
    NtsColorPicker,
    NtsComboBox,
    NtsDatePicker,
    NtsDateRangePicker,
    NtsDateTimePairEditor,
    NtsDateTimePairRangeEditor,
    NtsDialog,
    NtsModal,
    NtsErrorButton,
    NtsErrorDialog,
    NtsFileUpload,
    NtsFixedTable,
    NtsFormLabel,
    NtsFunctionPanel,
    NtsGrid,
    NtsGridList,
    NtsHelpButton,
    NtsIcon,
    NtsImageEditor,
    NtsLegendButton,
    NtsLet,
    NtsLinkButton,
    NtsListBox,
    NtsListboxHiring,
    NtsMonthDays,
    NtsMultiCheckbox,
    NtsMultilineEditor,
    NtsMultiFileUpload,
    NtsNotification,
    NtsNumberEditor,
    NtsPanel,
    NtsPdfPreview,
    NtsPrettify,
    NtsRadioBox,
    NtsRadioBoxGroup,
    NtsScreenHeader,
    NtsSearchBox,
    NtsSidebar,
    NtsSlider,
    NtsSortable,
    NtsSvgIcon,
    NtsSwapList,
    NtsSwitchButton,
    NtsTGrid,
    NtsTabPanel,
    NtsTabRounded,
    NtsTableButton,
    NtsTextEditor,
    NtsTimeEditor,
    NtsTimeWithDayEditor,
    NtsTreeDragDrop,
    NtsTreeGridView,
    NtsTreeView,
    NtsUpDown,
    NtsUserGuide,
    NtsWidget,
    NtsWidgetContent,
    NtsWidgetTitle,
    NtsWizard,
    UiContents,
    UiFloating,
    UiFunctionBar,
    UiHeader,
    UiHeaderMegaMenu,
    UiKibanLayout,
    UiMasterLayout,
    UiMasterNotification,
    UiPgName,
    UiScreenErrorPopup,
};
