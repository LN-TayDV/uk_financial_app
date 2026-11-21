import {registerBundleStylesSideEffect} from '@/vue/style/register-bundle-styles';

registerBundleStylesSideEffect();

export * from '@/manifest';
export * from '@/core-manifest';
export * from '@/view-context';
export * from '@/text';
export * from '@/util';
export * from '@/number';
export * from '@/request';
export * from '@/time';
export * from '@/vue/tgrid';
export * from '@/vue/validation';
export * from '@/vue/errors';
export * from '@/vue/composables';
export * from '@/vue/core/types';
export * from '@/vue/dialog/dialog-service';
export {
    initPopup, showPopup, hidePopup, togglePopup, destroyPopup, openPopup, closeAllPopups,
} from '@/vue/dialog/popup-service';
export type {PopupSetting, PopupPosition, PopupOpenOptions} from '@/vue/dialog/popup-service';
export * from '@/vue/components';
export {registerNtsUkGlobals} from '@/globals/register-nts-uk';
export {
    wireLegacyGlobals,
    getLegacyRequestApi,
    common_globals_wire_legacy_globals,
} from '@/globals/wire-legacy-globals';
export {wireLegacyUtilToWindow} from '@/util/base-web-archive';
export {createI18nResourceApi, type I18nResourceApi} from '@/resource/i18n-resource';
export {isResourceMessageId} from '@/resource/message-id';
export {loadI18nResources, resetI18nResourceLoadState} from '@/resource/load-i18n-resources';
export {
    hydrateI18nFromSessionCache,
    persistI18nToSessionCache,
    hydrateConstraintsFromSessionCache,
    persistConstraintsToSessionCache,
    isConstraintCached,
    isPlatformWarmupDoneInSession,
    markPlatformWarmupDoneInSession,
    resetPlatformSessionCache,
} from '@/resource/platform-session-cache';
export {VuePlugin, default} from '@/vue/plugin';
export {
    ensurePostBaseInlineStyles,
    hasPrebuiltCommonBundleCss,
    injectBaseStyles,
    prepareStylesWhenPlatformBundlePresent,
    resolveStyleLoadMode,
    BASIC_STYLESHEETS,
} from '@/vue/style/load-base-styles';
export {
    applyThemeVariant,
    resolveThemeVariant,
    UK_APP_THEME_NAME,
} from '@/vue/style/theme-variant';
export type {UkFnThemeVariant} from '@/vue/style/theme-variant';
export {
    STYLE_CASCADE_ORDER,
    STYLE_LAYERS,
    STYLE_RUNTIME_ORDER,
    STYLE_BUNDLE_ORDER,
    STYLE_LOAD_MODES,
    SHIM_REGISTRY,
    THEME_NEUTRAL_BUTTON_EXCLUDE_CLASSES,
    POST_BASE_INLINE_RULE_IDS,
} from '@/vue/style/style-stack';
export type {StyleLoadMode} from '@/vue/style/style-stack';
export {
    persistS6LiteFromQuery,
    resolveBasicStylesheetUrls,
    useS6LiteBaseCss,
} from '@/vue/static-path';
export type {NtsMultiFileUploadOptions} from '@/vue/controls/misc/fileupload/types';
export type {NtsGridOptions} from '@/vue/tgrid/adapter/types';
export type {GridColumn, GridListModelValue, GridSelectedRow} from '@/vue/grid/grid-types';
export type {PdfPreviewOptions, PdfPreviewFileSource} from '@/vue/pdf-preview/pdf-preview-core';
export {pdfPreviewBlockGrayout, pdfPreviewBlockClear} from '@/vue/pdf-preview/pdf-preview-core';
export * from '@/vue/tgrid/adapter';
export {
    ntsAccordionDestroy,
    ntsAccordionInit,
    ntsAccordionRefresh,
    ntsAccordionUpdate,
} from '@/vue/controls/layout/nts-accordion-ko-ext';
export {ensureAccordion} from '@/vue/controls/layout/load-accordion';
export {ensureSpectrum} from '@/vue/controls/forms/colorpicker/load-spectrum';
export {ensureJQuery, ensureJQueryUi} from '@/jquery-shims/load-jquery-ui';
export {installNtsErrorShim} from '@/jquery-shims/nts-error-shim';
export {installNtsPopupShim} from '@/jquery-shims/nts-popup-shim';
export {
    showLegacyDialogAlert,
    showLegacyDialogError,
} from '@/vue/dialog/notice-dialog-fallback';
export {ensureDatepicker} from '@/vue/datepicker';
export type {NtsAccordionBindingData} from '@/vue/controls/layout/nts-accordion-ko-ext';
export type {NtsSortableBindingValue, NtsSortableMoveArg} from '@/vue/sortable/types';
export {SVG_ICONS, getSvgIconMarkup} from '@/vue/feedback/svg-icons';
export {
    withScreenLoading,
    showScreenLoading,
    hideScreenLoading,
} from '@/vue/feedback/screen-loading';
export {createChartOptions} from '@/vue/charts/chart-options';
export type {CreateChartOptionsInput} from '@/vue/charts/chart-options';
export {ensureEcharts} from '@/vue/charts/load-echarts';
