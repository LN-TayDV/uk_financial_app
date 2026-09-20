"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : {"default": mod};
};
Object.defineProperty(exports, "__esModule", {value: true});
exports.implementedCatalogPageIds = exports.catalogPageComponents = void 0;
const AccordionCatalogPage_vue_1 = __importDefault(require("./layout-components/AccordionCatalogPage.vue"));
const AppPageLayoutCatalogPage_vue_1 = __importDefault(require("./financial-layouts/AppPageLayoutCatalogPage.vue"));
const AppWorkspaceLayoutCatalogPage_vue_1 = __importDefault(require("./financial-layouts/AppWorkspaceLayoutCatalogPage.vue"));
const BlockUiCatalogPage_vue_1 = __importDefault(require("./screen-utils/BlockUiCatalogPage.vue"));
const BundledErrorCatalogPage_vue_1 = __importDefault(require("./screen-utils/BundledErrorCatalogPage.vue"));
const ButtonTableCatalogPage_vue_1 = __importDefault(require("./buttons/ButtonTableCatalogPage.vue"));
const CharsetSettingCatalogPage_vue_1 = __importDefault(require("./misc/CharsetSettingCatalogPage.vue"));
const CheckboxCatalogPage_vue_1 = __importDefault(require("./form-selection/CheckboxCatalogPage.vue"));
const ClickBindingCatalogPage_vue_1 = __importDefault(require("./buttons/ClickBindingCatalogPage.vue"));
const ColorpickerCatalogPage_vue_1 = __importDefault(require("./form-selection/ColorpickerCatalogPage.vue"));
const ComboboxCatalogPage_vue_1 = __importDefault(require("./form-selection/ComboboxCatalogPage.vue"));
const ContextMenuCatalogPage_vue_1 = __importDefault(require("./feedback-dialog/ContextMenuCatalogPage.vue"));
const ControlListCatalogPage_vue_1 = __importDefault(require("./get-start/ControlListCatalogPage.vue"));
const CustomDatepickerCatalogPage_vue_1 = __importDefault(require("./editors/CustomDatepickerCatalogPage.vue"));
const DatepickerCatalogPage_vue_1 = __importDefault(require("./editors/DatepickerCatalogPage.vue"));
const DaterangeCatalogPage_vue_1 = __importDefault(require("./editors/DaterangeCatalogPage.vue"));
const DatetimeEditorCatalogPage_vue_1 = __importDefault(require("./editors/DatetimeEditorCatalogPage.vue"));
const DialogCatalogPage_vue_1 = __importDefault(require("./feedback-dialog/DialogCatalogPage.vue"));
const DirectivesCatalogPage_vue_1 = __importDefault(require("./vue-api/DirectivesCatalogPage.vue"));
const DirtyCheckerCatalogPage_vue_1 = __importDefault(require("./screen-utils/DirtyCheckerCatalogPage.vue"));
const ErrorsCatalogPage_vue_1 = __importDefault(require("./feedback-dialog/ErrorsCatalogPage.vue"));
const FixedTableCatalogPage_vue_1 = __importDefault(require("./tree-grid/FixedTableCatalogPage.vue"));
const FormLabelCatalogPage_vue_1 = __importDefault(require("./layout-components/FormLabelCatalogPage.vue"));
const FunctionalButtonsCatalogPage_vue_1 = __importDefault(require("./buttons/FunctionalButtonsCatalogPage.vue"));
const FunctionpanelCatalogPage_vue_1 = __importDefault(require("./layout-components/FunctionpanelCatalogPage.vue"));
const GridlistCatalogPage_vue_1 = __importDefault(require("./tree-grid/GridlistCatalogPage.vue"));
const HelpbuttonCatalogPage_vue_1 = __importDefault(require("./buttons/HelpbuttonCatalogPage.vue"));
const ImageeditorCatalogPage_vue_1 = __importDefault(require("./misc/ImageeditorCatalogPage.vue"));
const LayoutCatalogPage_vue_1 = __importDefault(require("./get-start/LayoutCatalogPage.vue"));
const LayoutPatternsCatalogPage_vue_1 = __importDefault(require("./financial-layouts/LayoutPatternsCatalogPage.vue"));
const LegendbuttonCatalogPage_vue_1 = __importDefault(require("./buttons/LegendbuttonCatalogPage.vue"));
const LetCatalogPage_vue_1 = __importDefault(require("./vue-api/LetCatalogPage.vue"));
const LinkbuttonCatalogPage_vue_1 = __importDefault(require("./buttons/LinkbuttonCatalogPage.vue"));
const ListboxCatalogPage_vue_1 = __importDefault(require("./tree-grid/ListboxCatalogPage.vue"));
const ListboxHiringCatalogPage_vue_1 = __importDefault(require("./tree-grid/ListboxHiringCatalogPage.vue"));
const MonthdaysCatalogPage_vue_1 = __importDefault(require("./editors/MonthdaysCatalogPage.vue"));
const MultiCheckboxCatalogPage_vue_1 = __importDefault(require("./form-selection/MultiCheckboxCatalogPage.vue"));
const MultilineEditorCatalogPage_vue_1 = __importDefault(require("./editors/MultilineEditorCatalogPage.vue"));
const NotificationCatalogPage_vue_1 = __importDefault(require("./feedback-dialog/NotificationCatalogPage.vue"));
const NumberEditorCatalogPage_vue_1 = __importDefault(require("./editors/NumberEditorCatalogPage.vue"));
const NumberedIconCatalogPage_vue_1 = __importDefault(require("./buttons/NumberedIconCatalogPage.vue"));
const NtsGridCatalogPage_vue_1 = __importDefault(require("./tree-grid/NtsGridCatalogPage.vue"));
const SvgIconCatalogPage_vue_1 = __importDefault(require("./buttons/SvgIconCatalogPage.vue"));
const OverviewCatalogPage_vue_1 = __importDefault(require("./get-start/OverviewCatalogPage.vue"));
const PanelCatalogPage_vue_1 = __importDefault(require("./layout-components/PanelCatalogPage.vue"));
const PopupCatalogPage_vue_1 = __importDefault(require("./feedback-dialog/PopupCatalogPage.vue"));
const PrettifyCatalogPage_vue_1 = __importDefault(require("./feedback-dialog/PrettifyCatalogPage.vue"));
const RadioboxCatalogPage_vue_1 = __importDefault(require("./form-selection/RadioboxCatalogPage.vue"));
const RadioBoxGroupCatalogPage_vue_1 = __importDefault(require("./form-selection/RadioBoxGroupCatalogPage.vue"));
const RequiredFilesCatalogPage_vue_1 = __importDefault(require("./get-start/RequiredFilesCatalogPage.vue"));
const ScreenBeanCatalogPage_vue_1 = __importDefault(require("./get-start/ScreenBeanCatalogPage.vue"));
const ScreenLayoutCatalogPage_vue_1 = __importDefault(require("./financial-layouts/ScreenLayoutCatalogPage.vue"));
const SearchboxGridlistCatalogPage_vue_1 = __importDefault(require("./tree-grid/SearchboxGridlistCatalogPage.vue"));
const SearchboxTreeCatalogPage_vue_1 = __importDefault(require("./tree-grid/SearchboxTreeCatalogPage.vue"));
const SidebarCatalogPage_vue_1 = __importDefault(require("./feedback-dialog/SidebarCatalogPage.vue"));
const SortableCatalogPage_vue_1 = __importDefault(require("./layout-components/SortableCatalogPage.vue"));
const StyleStackCatalogPage_vue_1 = __importDefault(require("./get-start/StyleStackCatalogPage.vue"));
const SubwindowCatalogPage_vue_1 = __importDefault(require("./screen-utils/SubwindowCatalogPage.vue"));
const SwaplistCatalogPage_vue_1 = __importDefault(require("./tree-grid/SwaplistCatalogPage.vue"));
const SwitchCatalogPage_vue_1 = __importDefault(require("./form-selection/SwitchCatalogPage.vue"));
const TabRoundedCatalogPage_vue_1 = __importDefault(require("./layout-components/TabRoundedCatalogPage.vue"));
const TabpanelCatalogPage_vue_1 = __importDefault(require("./layout-components/TabpanelCatalogPage.vue"));
const TextEditorCatalogPage_vue_1 = __importDefault(require("./editors/TextEditorCatalogPage.vue"));
const TgridCatalogPage_vue_1 = __importDefault(require("./tree-grid/TgridCatalogPage.vue"));
const TimeEditorCatalogPage_vue_1 = __importDefault(require("./editors/TimeEditorCatalogPage.vue"));
const TimewithdayCatalogPage_vue_1 = __importDefault(require("./editors/TimewithdayCatalogPage.vue"));
const TreeDndCatalogPage_vue_1 = __importDefault(require("./tree-grid/TreeDndCatalogPage.vue"));
const TreeViewCatalogPage_vue_1 = __importDefault(require("./tree-grid/TreeViewCatalogPage.vue"));
const TreegridCatalogPage_vue_1 = __importDefault(require("./tree-grid/TreegridCatalogPage.vue"));
const TsApiCatalogPage_vue_1 = __importDefault(require("./vue-api/TsApiCatalogPage.vue"));
const UpdownCatalogPage_vue_1 = __importDefault(require("./form-selection/UpdownCatalogPage.vue"));
const UserguideCatalogPage_vue_1 = __importDefault(require("./feedback-dialog/UserguideCatalogPage.vue"));
const UtilFileuploadCatalogPage_vue_1 = __importDefault(require("./misc/UtilFileuploadCatalogPage.vue"));
const UtilI18nCatalogPage_vue_1 = __importDefault(require("./vue-api/UtilI18nCatalogPage.vue"));
const UtilNumberCatalogPage_vue_1 = __importDefault(require("./vue-api/UtilNumberCatalogPage.vue"));
const UtilRequestCatalogPage_vue_1 = __importDefault(require("./vue-api/UtilRequestCatalogPage.vue"));
const UtilTextCatalogPage_vue_1 = __importDefault(require("./vue-api/UtilTextCatalogPage.vue"));
const UtilViewcontextCatalogPage_vue_1 = __importDefault(require("./vue-api/UtilViewcontextCatalogPage.vue"));
const WidgetCatalogPage_vue_1 = __importDefault(require("./layout-components/WidgetCatalogPage.vue"));
const WindowCatalogPage_vue_1 = __importDefault(require("./screen-utils/WindowCatalogPage.vue"));
const WizardCatalogPage_vue_1 = __importDefault(require("./layout-components/WizardCatalogPage.vue"));
exports.catalogPageComponents = {
    accordion: AccordionCatalogPage_vue_1.default,
    'app-page-layout': AppPageLayoutCatalogPage_vue_1.default,
    'app-workspace-layout': AppWorkspaceLayoutCatalogPage_vue_1.default,
    'block-ui': BlockUiCatalogPage_vue_1.default,
    'bundled-error': BundledErrorCatalogPage_vue_1.default,
    'button-table': ButtonTableCatalogPage_vue_1.default,
    'charset-setting': CharsetSettingCatalogPage_vue_1.default,
    checkbox: CheckboxCatalogPage_vue_1.default,
    'click-binding': ClickBindingCatalogPage_vue_1.default,
    colorpicker: ColorpickerCatalogPage_vue_1.default,
    combobox: ComboboxCatalogPage_vue_1.default,
    'context-menu': ContextMenuCatalogPage_vue_1.default,
    'control-list': ControlListCatalogPage_vue_1.default,
    'custom-datepicker': CustomDatepickerCatalogPage_vue_1.default,
    datepicker: DatepickerCatalogPage_vue_1.default,
    daterange: DaterangeCatalogPage_vue_1.default,
    'datetime-editor': DatetimeEditorCatalogPage_vue_1.default,
    dialog: DialogCatalogPage_vue_1.default,
    directives: DirectivesCatalogPage_vue_1.default,
    'dirty-checker': DirtyCheckerCatalogPage_vue_1.default,
    errors: ErrorsCatalogPage_vue_1.default,
    'fixed-table': FixedTableCatalogPage_vue_1.default,
    'form-label': FormLabelCatalogPage_vue_1.default,
    'functional-buttons': FunctionalButtonsCatalogPage_vue_1.default,
    functionpanel: FunctionpanelCatalogPage_vue_1.default,
    gridlist: GridlistCatalogPage_vue_1.default,
    helpbutton: HelpbuttonCatalogPage_vue_1.default,
    imageeditor: ImageeditorCatalogPage_vue_1.default,
    layout: LayoutCatalogPage_vue_1.default,
    'layout-patterns': LayoutPatternsCatalogPage_vue_1.default,
    legendbutton: LegendbuttonCatalogPage_vue_1.default,
    let: LetCatalogPage_vue_1.default,
    linkbutton: LinkbuttonCatalogPage_vue_1.default,
    listbox: ListboxCatalogPage_vue_1.default,
    'listbox-hiring': ListboxHiringCatalogPage_vue_1.default,
    monthdays: MonthdaysCatalogPage_vue_1.default,
    multicheckbox: MultiCheckboxCatalogPage_vue_1.default,
    'multiline-editor': MultilineEditorCatalogPage_vue_1.default,
    notification: NotificationCatalogPage_vue_1.default,
    'number-editor': NumberEditorCatalogPage_vue_1.default,
    'numbered-icon': NumberedIconCatalogPage_vue_1.default,
    'nts-grid': NtsGridCatalogPage_vue_1.default,
    'svg-icon': SvgIconCatalogPage_vue_1.default,
    overview: OverviewCatalogPage_vue_1.default,
    panel: PanelCatalogPage_vue_1.default,
    popup: PopupCatalogPage_vue_1.default,
    prettify: PrettifyCatalogPage_vue_1.default,
    radiobox: RadioboxCatalogPage_vue_1.default,
    radioboxgroup: RadioBoxGroupCatalogPage_vue_1.default,
    'required-files': RequiredFilesCatalogPage_vue_1.default,
    'screen-bean': ScreenBeanCatalogPage_vue_1.default,
    'screen-layout': ScreenLayoutCatalogPage_vue_1.default,
    'searchbox-gridlist': SearchboxGridlistCatalogPage_vue_1.default,
    'searchbox-tree': SearchboxTreeCatalogPage_vue_1.default,
    sidebar: SidebarCatalogPage_vue_1.default,
    sortable: SortableCatalogPage_vue_1.default,
    'style-stack': StyleStackCatalogPage_vue_1.default,
    subwindow: SubwindowCatalogPage_vue_1.default,
    swaplist: SwaplistCatalogPage_vue_1.default,
    switch: SwitchCatalogPage_vue_1.default,
    'tab-rounded': TabRoundedCatalogPage_vue_1.default,
    tabpanel: TabpanelCatalogPage_vue_1.default,
    'text-editor': TextEditorCatalogPage_vue_1.default,
    tgrid: TgridCatalogPage_vue_1.default,
    'time-editor': TimeEditorCatalogPage_vue_1.default,
    timewithday: TimewithdayCatalogPage_vue_1.default,
    'tree-dnd': TreeDndCatalogPage_vue_1.default,
    'tree-view': TreeViewCatalogPage_vue_1.default,
    treegrid: TreegridCatalogPage_vue_1.default,
    'ts-api': TsApiCatalogPage_vue_1.default,
    updown: UpdownCatalogPage_vue_1.default,
    userguide: UserguideCatalogPage_vue_1.default,
    'util-fileupload': UtilFileuploadCatalogPage_vue_1.default,
    'util-i18n': UtilI18nCatalogPage_vue_1.default,
    'util-number': UtilNumberCatalogPage_vue_1.default,
    'util-request': UtilRequestCatalogPage_vue_1.default,
    'util-text': UtilTextCatalogPage_vue_1.default,
    'util-viewcontext': UtilViewcontextCatalogPage_vue_1.default,
    widget: WidgetCatalogPage_vue_1.default,
    window: WindowCatalogPage_vue_1.default,
    wizard: WizardCatalogPage_vue_1.default,
};
exports.implementedCatalogPageIds = Object.keys(exports.catalogPageComponents);
