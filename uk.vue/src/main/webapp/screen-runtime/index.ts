/**
 * @common/screen â€” entry runtime mÃ n hÃ¬nh (mount, @Bean, layout, dialog).
 *
 * â”€â”€ Entity scan contract (Screen Bean) â”€â”€
 * QuÃ©t filesystem CHá»ˆ á»Ÿ táº§ng infra (build/codegen, build/screen-discovery) â€” Phase 0 sync.
 * Runtime (layer â‘¡) bundle file nÃ y + src/** â€” KHÃ”NG walk view/, KHÃ”NG import.meta.glob (má»¥c tiÃªu).
 *
 * Luá»“ng dá»¯ liá»‡u:
 *   INFRA sync â†’ types/*.generated.ts, screen-asset-manifest.json
 *   RUNTIME    â†’ screenRoutingCatalog (Singleton), registry in-memory (@Bean evaluate)
 *
 * Dev/prod modal load: screen-dev-loaders.generated.ts (dev) + screen-asset-manifest.json (prod).
 *
 * Import map:
 * - IDE & tsc: build/typescript/ts-config.base.json (nts.uk.vue.web, @/*)
 * - Dev Vite: common-paths.ts
 * - Prod browser: common.bundle.js (ui + runtime)
 *
 * mvvm/ â€” kiáº¿n trÃºc MVVM (xem src/mvvm/README.md, docs/MVVM.md):
 *   registration/  @Bean, defineScreenRegistration, registry
 *   view-model/    ScreenModel, getModel, bindings, modal
 *   view/loaders/  dynamic load index.vue
 *   shell/         mountScreen, initCommon
 *   lifecycle/     init â†’ mount â†’ destroy
 *   constraints/   defineConstraints â†’ applyConstraints
 *   assets/        cache, manifest
 * layout/ + dialog/  View presentation shells
 * url/ + navigation/  Platform routing (ngoÃ i MVVM core)
 *
 * Build 3 layer (infra): build/cli/build-layers.cjs â€” incremental mtime + esbuild fast path
 */
/// <reference path="./types/ambient.d.ts" />
export { mountScreen, unmountScreen, getCurrentScreenPath, type MountScreenOptions } from './src/mvvm/shell/mount-screen';
export { type ScreenLayoutOptions } from './src/layout/screen-layout.types';
export { default as ScreenLayout } from './src/layout/ScreenLayout.vue';
export { default as AppPageLayout } from './src/layout/AppPageLayout.vue';
export { default as AppWorkspaceLayout } from './src/layout/AppWorkspaceLayout.vue';
export { default as AppMasterDetailLayout } from './src/layout/AppMasterDetailLayout.vue';
export { default as AppInquiryLayout } from './src/layout/AppInquiryLayout.vue';
export { default as AppTabbedDetailLayout } from './src/layout/AppTabbedDetailLayout.vue';
export { default as AppReportLayout } from './src/layout/AppReportLayout.vue';
export { default as AppApprovalLayout } from './src/layout/AppApprovalLayout.vue';
export { default as AppCompareLayout } from './src/layout/AppCompareLayout.vue';
export { default as AppMetricStripLayout } from './src/layout/AppMetricStripLayout.vue';
export { default as AppMetricCard } from './src/layout/AppMetricCard.vue';
export { default as AppSplitLayout } from './src/layout/AppSplitLayout.vue';
export { default as AppDashboardLayout } from './src/layout/AppDashboardLayout.vue';
export { default as AppDashboardTile } from './src/layout/AppDashboardTile.vue';
export { default as AppFormLayout } from './src/layout/AppFormLayout.vue';
export { default as AppToolbarLayout } from './src/layout/AppToolbarLayout.vue';
export type {
    AppApprovalStatusTone,
    AppBreadcrumbItem,
    AppMetricTone,
} from './src/layout/app-layout.types';
export {
    FINANCIAL_LAYOUT_GUIDE,
    FINANCIAL_LAYOUT_STACK,
    type FinancialLayoutGuideItem,
    type FinancialLayoutTier,
} from './src/layout/financial-layout-guide';
export {
    initCommon,
    isCommonInitialized,
    resetCommonInit,
    whenCommonWarmupDone,
} from './src/mvvm/shell/init-common';
export {
    canSoftNavigate,
    isSoftNavigationEnabled,
    navigateToViewPathSoft,
    navigateToViewPathWithCache,
    setSoftNavigationEnabled,
    type SoftNavigateOptions,
} from './src/navigation/soft-navigation';
export {
    loadScreenAssetManifest,
    prefetchScreenAssetsForPath,
    type ScreenAssetEntry,
    type ScreenAssetManifest,
} from './src/mvvm/assets/screen-asset-manifest';
export type {
    ScreenLifecycle,
    ScreenLifecycleHook,
    ScreenLifecyclePhase,
    ScreenMainLifecycle,
} from './src/mvvm/lifecycle/screen-lifecycle.types';
export { useScreenLifecycle } from './src/mvvm/lifecycle/use-screen-lifecycle';
export {
    ScreenModel,
    buildScreenLifecycle,
    mountScreenView,
    registerScreenView,
    type MountScreenViewOptions,
    type BuildScreenLifecycleOptions,
} from './src/mvvm/view-model/screen-model';
export { ScreenModal, type ScreenModalParamsOf, type ScreenModalResultOf } from './src/mvvm/view-model/screen-modal';
export { resetRefs, resetModalRefs, type RefResetValues } from './src/mvvm/view-model/screen-vm-reset';
export { createVmView, getVmRaw, vmModel, vmReadonly, type VmView } from './src/mvvm/view-model/screen-vm-bindings';
export {
    getModel,
    listBeanScreenIds,
} from './src/mvvm/view-model/screen-vm-registry';
export {
    createScreenModelLifecycleSpy,
    runScreenModelLifecycle,
    toScreenMainLifecycle,
    type ScreenModelLike,
    type ScreenModelLifecyclePhase,
    type RunScreenModelLifecycleOptions,
} from './src/mvvm/view-model/screen-model-test-harness';
export { resolveBeanScreenId } from './src/mvvm/registration/resolve-bean-screen-id';
export {
    Bean,
    defineScreenBean,
    defineScreenRegistration,
    getBeanMetadata,
    getScreenBean,
    getScreenBeanByClass,
    isScreenRegistration,
    listScreenBeans,
    mountBean,
    registerScreenModel,
    type DefineScreenBeanOptions,
    type ScreenBeanHandle,
    type ScreenBeanRegistration,
    type ScreenRegistration,
} from './src/mvvm/registration/screen-bean.decorator';
export { screenBeanRegistry, clearScreenBeanRegistry } from './src/mvvm/registration/screen-bean.registry';
export { resolveBeanLayout } from './src/mvvm/registration/screen-bean.resolve';
export {
    applyConstraints,
    defineConstraints,
    type ConstraintMap,
    resolveBeanConstraints,
    resolveConstraintFqcnList,
    type ConstraintsDef,
    type ConstraintsDefShape,
    type ApplyConstraintsOptions,
} from './src/mvvm/constraints/define-constraints';
export {
    autoBootstrapBean,
    markScreenVmHtmlEntry,
    shouldAutoMountBean,
} from './src/mvvm/registration/screen-bean.bootstrap';
export {
    getScreenMainLifecycle,
    registerScreenMainLifecycle,
} from './src/mvvm/lifecycle/screen-lifecycle-registry';
export type { MvvmPipelineStage, MvvmArtifacts } from './src/mvvm/pipeline';
export { MVVM_PIPELINE_ORDER } from './src/mvvm/pipeline';
export { viewScreenUrl, webApiUrl } from './src/url/view-url';
export {
    joinViewPath,
    normalizeViewPath,
    parseScreenViewPath,
    viewModuleDevUrl,
    viewPathFromProgramPath,
    viewPathFromScreenHref,
    viewScreenUrlForModule,
    viewScreenUrlWithQuery,
    isCurrentViewPath,
    navigateToViewPath,
    type ParsedScreenViewPath,
} from './src/url/screen-path-routing';
export {
    defaultScreenDialogTitle,
    normalizeScreenPath,
    parseScreenBeanTsUrl,
} from './src/url/screen-paths';
export {
    navigateProgramLink,
    navigateToProgramId,
    navigateToProgramPath,
    navigateToScreenId,
} from './src/url/routing-navigate';
export {
    dismissNotification,
    markNotificationRead,
    notificationServiceState,
    publishNotification,
    resolveNotification,
} from './src/notification/notification-service-state';
export type {
    NotificationAction,
    NotificationSeverity,
    NotificationSource,
    UkNotification,
    UkNotificationInput,
} from './src/notification/notification.types';
export {
    initializeScreenRoutingCatalog,
    isScreenRoutingCatalogReady,
    listAllScreenRoutes,
    screenRoutingCatalog,
    viewScreenUrlForProgramId,
    viewScreenUrlForProgramPath,
    viewScreenUrlForScreenId,
    viewScreenUrlForScreenIdWithQuery,
    ROUTING_BUILD_MODULES,
    type RoutingGraphEntry,
    type RoutingBuildModule,
} from './src/url/screen-routing-catalog';
export { DEFAULT_WEB_APP_ID } from './src/url/app-config';
export {
    ajaxRootDir,
    resolveWebAppId,
    viewBaseFor,
    webApiBaseFor,
    webAppName,
    WEB_APP_NAME,
    type WebAppId,
} from './src/url/view-routing';
export { resolveScreenDialogTitle } from './src/dialog/screen-dialog-title';
export { loadScreenVm } from './src/mvvm/view/loaders/load-screen-vm';
export {
    closeScreenModal,
    ntsModal,
    type ScreenModalClosedHandler,
    type ScreenModalHandle,
    type ScreenModalOpenOptions,
} from './src/dialog/screen-modal-service';
export { useScreenModal } from './src/dialog/use-screen-modal';
export type {
    ScreenNavigationGroupDef,
    ScreenNavigationLink,
    ScreenNavigationMasterDef,
    ScreenNavigationSubGroupDef,
    ScreenNavigationTree,
} from './src/navigation/screen-navigation.types';
export {
    clearNavigationTreeCache,
    fetchNavigationTree,
} from './src/navigation/fetch-navigation-tree';
export { default as HeaderNavigationMenu } from './src/navigation/HeaderNavigationMenu.vue';
export {
    cagrAnnualPercent,
    ensureGridColumnFormats,
    fmtCagr,
    fmtMoney,
    fmtNum,
    fmtPct,
    fmtRatio,
} from './src/format/fmt';
export { useFitFormLabelWidth } from './src/form/use-fit-form-label-width';
export { newEntityId, nextBusinessCode } from './src/form/business-code';
export * from 'nts.uk.vue.web';
