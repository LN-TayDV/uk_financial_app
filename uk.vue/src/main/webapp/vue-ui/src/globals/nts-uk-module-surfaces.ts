/** DÃ¹ng cho registerNtsUkGlobals â€” gom cÃ¡c common_* surface lÃªn window.nts.uk */
import {common_core_manifest as surface_0} from '../core-manifest';
import {common_manifest as surface_1} from '../manifest';
import {common_number_index as surface_2} from '../number/index';
import {common_request_ajax as surface_3} from '../request/ajax';
import {common_request_locator as surface_4} from '../request/locator';
import {common_request_query_string as surface_5} from '../request/query-string';
import {common_request_file_api as surface_5b} from '../request/file-api';
import {common_request_load_primitive_constraints as surface_5c} from '../request/load-primitive-constraints';
import {common_text_char_type as surface_6} from '../text/char-type';
import {common_text_char_validators as surface_7} from '../text/char-validators';
import {common_text_count_half as surface_8} from '../text/count-half';
import {common_text_kana as surface_9} from '../text/kana';
import {common_text_limit_text as surface_10} from '../text/limit-text';
import {common_text_string_ops as surface_11} from '../text/string-ops';
import {common_time_dayjs_parse as surface_12} from '../time/dayjs-parse';
import {common_time_duration as surface_13} from '../time/duration';
import {common_time_format_basic as surface_14} from '../time/format-basic';
import {common_time_format_by_id as surface_14b} from '../time/format-by-id';
import {common_time_japan_era as surface_15} from '../time/japan-era';
import {common_time_minutesbased_clock as surface_16} from '../time/minutesbased/clock';
import {common_time_minutesbased_dayattr as surface_17} from '../time/minutesbased/dayattr';
import {common_time_minutesbased_duration as surface_18} from '../time/minutesbased/duration';
import {common_time_minutesbased_index as surface_19} from '../time/minutesbased/index';
import {common_time_parse_time as surface_20} from '../time/parse-time';
import {common_time_secondsbased_duration as surface_21} from '../time/secondsbased/duration';
import {common_time_secondsbased_index as surface_22} from '../time/secondsbased/index';
import {
    common_ui_colorpicker_colorpicker_palette as surface_23
} from '../vue/controls/forms/colorpicker/colorpicker-palette';
import {
    common_ui_colorpicker_load_spectrum as surface_24
} from '../vue/controls/forms/colorpicker/load-spectrum';
import {
    common_ui_colorpicker_useNtsColorPicker as surface_25
} from '../vue/controls/forms/colorpicker/useNtsColorPicker';
import {common_ui_components as surface_26} from '../vue/components';
import {common_ui_composables_useClickOutside as surface_27} from '../vue/composables/useClickOutside';
import {common_ui_composables_useI18n as surface_28} from '../vue/composables/useI18n';
import {common_ui_composables_usePopper as surface_29} from '../vue/composables/usePopper';
import {common_ui_composables_useAjax as surface_30} from '../request/composables/useAjax';
import {
    common_ui_datepicker_datetime_pair_utils as surface_31
} from '../vue/datepicker/datetime-pair-utils';
import {
    common_ui_datepicker_datetime_pair_range_validation as surface_31b
} from '../vue/datepicker/datetime-pair-range-validation';
import {common_ui_controls_layout_accordion_dom as surface_32} from '../vue/controls/layout/accordion-dom';
import {
    common_ui_controls_layout_accordion_jquery_ext as surface_32a
} from '../vue/controls/layout/accordion-jquery-ext';
import {
    common_ui_controls_layout_load_accordion as surface_32b
} from '../vue/controls/layout/load-accordion';
import {
    common_ui_controls_layout_nts_accordion_ko_ext as surface_33
} from '../vue/controls/layout/nts-accordion-ko-ext';
import {
    common_ui_controls_layout_widget_storage as surface_34
} from '../vue/controls/layout/widget-storage';
import {
    common_ui_controls_lists_swapListTransport as surface_35
} from '../vue/controls/lists/swapListTransport';
import {common_ui_controls_tree_tree_constants as surface_36} from '../vue/controls/tree/tree-constants';
import {common_ui_core_types as surface_37} from '../vue/core/types';
import {common_ui_datepicker_datepicker_flip as surface_38} from '../vue/datepicker/datepicker-flip';
import {common_ui_datepicker_load_datepicker as surface_39} from '../vue/datepicker/load-datepicker';
import {common_ui_datepicker_useNtsDatepicker as surface_40} from '../vue/datepicker/useNtsDatepicker';
import {common_ui_datepicker_datepicker_config as surface_40b} from '../vue/datepicker/datepicker-config';
import {
    common_ui_datepicker_datepicker_validation as surface_40c
} from '../vue/datepicker/datepicker-validation';
import {
    common_ui_datepicker_datepicker_normalizer as surface_40d
} from '../vue/datepicker/datepicker-normalizer';
import {
    common_ui_datepicker_date_range_validation as surface_40e
} from '../vue/datepicker/date-range-validation';
import {
    common_ui_datepicker_sync_model_to_picker as surface_40f
} from '../vue/datepicker/sync-model-to-picker';
import {common_ui_datepicker_date_time_display as surface_40g} from '../vue/datepicker/date-time-display';
import {common_ui_dialog_dialog_service as surface_41} from '../vue/dialog/dialog-service';
import {common_ui_dialog_popup_engine as surface_42} from '../vue/dialog/popup-engine';
import {common_ui_dialog_popup_service as surface_43} from '../vue/dialog/popup-service';
import {common_ui_directives_index as surface_44} from '../vue/directives/index';
import {common_ui_directives_vClick as surface_45} from '../vue/directives/vClick';
import {common_ui_directives_vDraggable as surface_46} from '../vue/directives/vDraggable';
import {common_ui_directives_vFloating as surface_47} from '../vue/directives/vFloating';
import {common_ui_directives_vI18n as surface_48} from '../vue/directives/vI18n';
import {common_ui_directives_vSortable as surface_49} from '../vue/directives/vSortable';
import {common_ui_directives_vDate as surface_49b} from '../vue/directives/vDate';
import {common_ui_directives_vTime as surface_49c} from '../vue/directives/vTime';
import {common_ui_directives_vMutable as surface_49d} from '../vue/directives/vMutable';
import {common_ui_directives_vLabelConstraint as surface_49e} from '../vue/directives/vLabelConstraint';
import {common_ui_errors_bind_error_style as surface_50} from '../vue/errors/bind-error-style';
import {common_ui_errors_constants as surface_51} from '../vue/errors/constants';
import {common_ui_errors_error_service as surface_52} from '../vue/errors/error-service';
import {common_ui_errors_useErrors as surface_53} from '../vue/errors/useErrors';
import {common_ui_errors_useNtsControlError as surface_54} from '../vue/errors/useNtsControlError';
import {common_ui_feedback_svg_icons as surface_55} from '../vue/feedback/svg-icons';
import {
    common_ui_fileupload_open_pdf_preview_dialog as surface_56
} from '../vue/controls/misc/fileupload/open-pdf-preview-dialog';
import {
    common_ui_fileupload_useMultiFileUpload as surface_57
} from '../vue/controls/misc/fileupload/useMultiFileUpload';
import {common_ui_fixed_table_useFixedTable as surface_58} from '../vue/fixed-table/useFixedTable';
import {common_ui_grid_gridConstants as surface_59} from '../vue/grid/grid-constants';
import {common_ui_grid_gridScroll as surface_60} from '../vue/grid/grid-scroll';
import {
    common_ui_image_editor_image_editor_helper as surface_61
} from '../vue/image-editor/image-editor-helper';
import {common_ui_image_editor_load_cropper as surface_62} from '../vue/image-editor/load-cropper';
import {common_ui_image_editor_types as surface_63} from '../vue/image-editor/types';
import {common_ui_image_editor_useImageEditor as surface_64} from '../vue/image-editor/useImageEditor';
import {common_ui_layout_useContentsAreaHeight as surface_65} from '../vue/layout/useContentsAreaHeight';
import {common_jquery_shims_load_jquery_ui as surface_66} from '../jquery-shims/load-jquery-ui';
import {common_ui_load_script as surface_67} from '../vue/load-script';
import {common_ui_ntsgrid_actions as surface_68} from '../vue/tgrid/adapter/actions';
import {
    common_ui_ntsgrid_adapter_to_tgrid_options as surface_69
} from '../vue/tgrid/adapter/to-tgrid-options';
import {common_ui_ntsgrid_constants as surface_70} from '../vue/tgrid/adapter/constants';
import {common_ui_pdf_preview_pdf_preview_core as surface_71} from '../vue/pdf-preview/pdf-preview-core';
import {common_ui_plugin as surface_72} from '../vue/plugin';
import {common_ui_sidebar_useSidebarErrors as surface_73} from '../vue/sidebar/useSidebarErrors';
import {common_ui_sortable_load_sortable as surface_74} from '../vue/sortable/load-sortable';
import {common_ui_sortable_nts_sortable_engine as surface_75} from '../vue/sortable/nts-sortable-engine';
import {common_ui_sortable_nts_sortable_native as surface_76} from '../vue/sortable/nts-sortable-native';
import {common_ui_static_path as surface_77} from '../vue/static-path';
import {common_ui_style_load_base_styles as surface_78} from '../vue/style/load-base-styles';
import {common_ui_tgrid_cell_colors as surface_79} from '../vue/tgrid/cell-colors';
import {
    common_ui_tgrid_composables_useTGridCellState as surface_80
} from '../vue/tgrid/composables/useTGridCellState';
import {
    common_ui_tgrid_composables_useTGridColumnResize as surface_81
} from '../vue/tgrid/composables/useTGridColumnResize';
import {
    common_ui_tgrid_composables_useTGridColumns as surface_82
} from '../vue/tgrid/composables/useTGridColumns';
import {
    common_ui_tgrid_composables_useTGridControls as surface_83
} from '../vue/tgrid/composables/useTGridControls';
import {
    common_ui_tgrid_composables_useTGridCopyPaste as surface_84
} from '../vue/tgrid/composables/useTGridCopyPaste';
import {
    common_ui_tgrid_composables_useTGridCore as surface_85
} from '../vue/tgrid/composables/useTGridCore';
import {
    common_ui_tgrid_composables_useTGridDataSource as surface_86
} from '../vue/tgrid/composables/useTGridDataSource';
import {
    common_ui_tgrid_composables_useTGridEditing as surface_87
} from '../vue/tgrid/composables/useTGridEditing';
import {
    common_ui_tgrid_composables_useTGridFiltering as surface_88
} from '../vue/tgrid/composables/useTGridFiltering';
import {
    common_ui_tgrid_composables_useTGridHeaderCheckbox as surface_89
} from '../vue/tgrid/composables/useTGridHeaderCheckbox';
import {
    common_ui_tgrid_composables_useTGridLoadOnDemand as surface_90
} from '../vue/tgrid/composables/useTGridLoadOnDemand';
import {
    common_ui_tgrid_composables_useTGridPaging as surface_91
} from '../vue/tgrid/composables/useTGridPaging';
import {
    common_ui_tgrid_composables_useTGridSelection as surface_92
} from '../vue/tgrid/composables/useTGridSelection';
import {
    common_ui_tgrid_composables_useTGridSheet as surface_93
} from '../vue/tgrid/composables/useTGridSheet';
import {
    common_ui_tgrid_composables_useTGridSorting as surface_94
} from '../vue/tgrid/composables/useTGridSorting';
import {
    common_ui_tgrid_composables_useTGridSpecialColumn as surface_95
} from '../vue/tgrid/composables/useTGridSpecialColumn';
import {
    common_ui_tgrid_composables_useTGridSummaries as surface_96
} from '../vue/tgrid/composables/useTGridSummaries';
import {
    common_ui_tgrid_composables_useTGridUndo as surface_97
} from '../vue/tgrid/composables/useTGridUndo';
import {
    common_ui_tgrid_composables_useTGridValidation as surface_98
} from '../vue/tgrid/composables/useTGridValidation';
import {common_ui_tgrid_composables_utils as surface_99} from '../vue/tgrid/composables/utils';
import {common_ui_tgrid_constants as surface_100} from '../vue/tgrid/constants';
import {common_ui_tgrid_control_options as surface_101} from '../vue/tgrid/control-options';
import {common_ui_tgrid_control_types as surface_102} from '../vue/tgrid/control-types';
import {common_ui_tgrid_date_filter_tree as surface_103} from '../vue/tgrid/date-filter-tree';
import {common_ui_tgrid_filter_advanced as surface_104} from '../vue/tgrid/filter-advanced';
import {common_ui_tgrid_filter_detail_dom as surface_105} from '../vue/tgrid/filter-detail-dom';
import {common_ui_tgrid_filter_icons as surface_106} from '../vue/tgrid/filter-icons';
import {common_ui_tgrid_filter_options as surface_107} from '../vue/tgrid/filter-options';
import {common_ui_tgrid_grid_date_format as surface_108} from '../vue/tgrid/grid-date-format';
import {common_ui_tgrid_grid_layout as surface_109} from '../vue/tgrid/grid-layout';
import {common_ui_tgrid_synthesize_headers as surface_110} from '../vue/tgrid/synthesize-headers';
import {common_ui_tgrid_types as surface_111} from '../vue/tgrid/types';
import {common_ui_tgrid_useTGrid as surface_112} from '../vue/tgrid/useTGrid';
import {common_ui_tgrid_width_memory as surface_113} from '../vue/tgrid/width-memory';
import {
    common_ui_validation_editor_validator_factory as surface_114
} from '../vue/validation/editor-validator-factory';
import {common_ui_validation_helpers as surface_115} from '../vue/validation/helpers';
import {common_ui_validation_types as surface_116} from '../vue/validation/types';
import {common_ui_validation_validators as surface_117} from '../vue/validation/validators';
import {common_ui_validation_validators_full as surface_118} from '../vue/validation/validators-full';
import {common_util_array_search as surface_119} from '../util/array-search';
import {common_util_browser as surface_120} from '../util/browser';
import {common_util_key_codes as surface_121} from '../util/key-codes';
import {common_util_object as surface_122} from '../util/object';
import {common_util_storage as surface_123} from '../util/storage';
import {common_view_context as surface_124} from '../view-context';

/** Danh sÃ¡ch module surface cho registerNtsUkGlobals */
export const ntsUkModuleSurfaces = {
    'core-manifest': surface_0,
    'manifest': surface_1,
    'number/index': surface_2,
    'request/ajax': surface_3,
    'request/locator': surface_4,
    'request/query-string': surface_5,
    'request/file-api': surface_5b,
    'request/load-primitive-constraints': surface_5c,
    'text/char-type': surface_6,
    'text/char-validators': surface_7,
    'text/count-half': surface_8,
    'text/kana': surface_9,
    'text/limit-text': surface_10,
    'text/string-ops': surface_11,
    'time/dayjs-parse': surface_12,
    'time/duration': surface_13,
    'time/format-basic': surface_14,
    'time/format-by-id': surface_14b,
    'time/japan-era': surface_15,
    'time/minutesbased/clock': surface_16,
    'time/minutesbased/dayattr': surface_17,
    'time/minutesbased/duration': surface_18,
    'time/minutesbased/index': surface_19,
    'time/parse-time': surface_20,
    'time/secondsbased/duration': surface_21,
    'time/secondsbased/index': surface_22,
    'vue/controls/forms/colorpicker/colorpicker-palette': surface_23,
    'vue/controls/forms/colorpicker/load-spectrum': surface_24,
    'vue/controls/forms/colorpicker/useNtsColorPicker': surface_25,
    'vue/components': surface_26,
    'vue/composables/useClickOutside': surface_27,
    'vue/composables/useI18n': surface_28,
    'vue/composables/usePopper': surface_29,
    'request/composables/useAjax': surface_30,
    'vue/datepicker/datetime-pair-utils': surface_31,
    'vue/datepicker/datetime-pair-range-validation': surface_31b,
    'vue/controls/layout/accordion-dom': surface_32,
    'vue/controls/layout/accordion-jquery-ext': surface_32a,
    'vue/controls/layout/load-accordion': surface_32b,
    'vue/controls/layout/nts-accordion-ko-ext': surface_33,
    'vue/controls/layout/widget-storage': surface_34,
    'vue/controls/lists/swapListTransport': surface_35,
    'vue/controls/tree/tree-constants': surface_36,
    'vue/core/types': surface_37,
    'vue/datepicker/datepicker-flip': surface_38,
    'vue/datepicker/load-datepicker': surface_39,
    'vue/datepicker/useNtsDatepicker': surface_40,
    'vue/datepicker/datepicker-config': surface_40b,
    'vue/datepicker/datepicker-validation': surface_40c,
    'vue/datepicker/datepicker-normalizer': surface_40d,
    'vue/datepicker/date-range-validation': surface_40e,
    'vue/datepicker/sync-model-to-picker': surface_40f,
    'vue/datepicker/date-time-display': surface_40g,
    'vue/dialog/dialog-service': surface_41,
    'vue/dialog/popup-engine': surface_42,
    'vue/dialog/popup-service': surface_43,
    'vue/directives/index': surface_44,
    'vue/directives/vClick': surface_45,
    'vue/directives/vDraggable': surface_46,
    'vue/directives/vFloating': surface_47,
    'vue/directives/vI18n': surface_48,
    'vue/directives/vSortable': surface_49,
    'vue/directives/vDate': surface_49b,
    'vue/directives/vTime': surface_49c,
    'vue/directives/vMutable': surface_49d,
    'vue/directives/vLabelConstraint': surface_49e,
    'vue/errors/bind-error-style': surface_50,
    'vue/errors/constants': surface_51,
    'vue/errors/error-service': surface_52,
    'vue/errors/useErrors': surface_53,
    'vue/errors/useNtsControlError': surface_54,
    'vue/feedback/svg-icons': surface_55,
    'vue/controls/misc/fileupload/open-pdf-preview-dialog': surface_56,
    'vue/controls/misc/fileupload/useMultiFileUpload': surface_57,
    'vue/fixed-table/useFixedTable': surface_58,
    'vue/grid/grid-constants': surface_59,
    'vue/grid/grid-scroll': surface_60,
    'vue/image-editor/image-editor-helper': surface_61,
    'vue/image-editor/load-cropper': surface_62,
    'vue/image-editor/types': surface_63,
    'vue/image-editor/useImageEditor': surface_64,
    'vue/layout/useContentsAreaHeight': surface_65,
    'jquery-shims/load-jquery-ui': surface_66,
    'vue/load-script': surface_67,
    'vue/tgrid/adapter/actions': surface_68,
    'vue/tgrid/adapter/to-tgrid-options': surface_69,
    'vue/tgrid/adapter/constants': surface_70,
    'vue/pdf-preview/pdf-preview-core': surface_71,
    'vue/plugin': surface_72,
    'vue/sidebar/useSidebarErrors': surface_73,
    'vue/sortable/load-sortable': surface_74,
    'vue/sortable/nts-sortable-engine': surface_75,
    'vue/sortable/nts-sortable-native': surface_76,
    'vue/static-path': surface_77,
    'vue/style/load-base-styles': surface_78,
    'vue/tgrid/cell-colors': surface_79,
    'vue/tgrid/composables/useTGridCellState': surface_80,
    'vue/tgrid/composables/useTGridColumnResize': surface_81,
    'vue/tgrid/composables/useTGridColumns': surface_82,
    'vue/tgrid/composables/useTGridControls': surface_83,
    'vue/tgrid/composables/useTGridCopyPaste': surface_84,
    'vue/tgrid/composables/useTGridCore': surface_85,
    'vue/tgrid/composables/useTGridDataSource': surface_86,
    'vue/tgrid/composables/useTGridEditing': surface_87,
    'vue/tgrid/composables/useTGridFiltering': surface_88,
    'vue/tgrid/composables/useTGridHeaderCheckbox': surface_89,
    'vue/tgrid/composables/useTGridLoadOnDemand': surface_90,
    'vue/tgrid/composables/useTGridPaging': surface_91,
    'vue/tgrid/composables/useTGridSelection': surface_92,
    'vue/tgrid/composables/useTGridSheet': surface_93,
    'vue/tgrid/composables/useTGridSorting': surface_94,
    'vue/tgrid/composables/useTGridSpecialColumn': surface_95,
    'vue/tgrid/composables/useTGridSummaries': surface_96,
    'vue/tgrid/composables/useTGridUndo': surface_97,
    'vue/tgrid/composables/useTGridValidation': surface_98,
    'vue/tgrid/composables/utils': surface_99,
    'vue/tgrid/constants': surface_100,
    'vue/tgrid/control-options': surface_101,
    'vue/tgrid/control-types': surface_102,
    'vue/tgrid/date-filter-tree': surface_103,
    'vue/tgrid/filter-advanced': surface_104,
    'vue/tgrid/filter-detail-dom': surface_105,
    'vue/tgrid/filter-icons': surface_106,
    'vue/tgrid/filter-options': surface_107,
    'vue/tgrid/grid-date-format': surface_108,
    'vue/tgrid/grid-layout': surface_109,
    'vue/tgrid/synthesize-headers': surface_110,
    'vue/tgrid/types': surface_111,
    'vue/tgrid/useTGrid': surface_112,
    'vue/tgrid/width-memory': surface_113,
    'vue/validation/editor-validator-factory': surface_114,
    'vue/validation/helpers': surface_115,
    'vue/validation/types': surface_116,
    'vue/validation/validators': surface_117,
    'vue/validation/validators-full': surface_118,
    'util/array-search': surface_119,
    'util/browser': surface_120,
    'util/key-codes': surface_121,
    'util/object': surface_122,
    'util/storage': surface_123,
    'view-context': surface_124,
} as const;

/** TrÃ¡nh tree-shake lÃºc build â€” Ä‘Æ°á»£c tham chiáº¿u tá»« register */
export function assertNtsUkGlobalSurfaces(registry: typeof ntsUkModuleSurfaces): void {
    void registry;
}
