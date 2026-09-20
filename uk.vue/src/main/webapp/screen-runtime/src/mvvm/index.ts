/**
 * MVVM runtime â€” public barrel (ná»™i bá»™ screen-runtime).
 * Consumer nÃªn import tá»« `@common/screen` (index.ts).
 */

export type { MvvmPipelineStage, MvvmArtifacts } from './pipeline';
export { MVVM_PIPELINE_ORDER } from './pipeline';

/** Registration â€” @Bean metadata & registry */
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
} from './registration/screen-bean.decorator';
export { screenBeanRegistry, clearScreenBeanRegistry } from './registration/screen-bean.registry';
export {
    autoBootstrapBean,
    markScreenVmHtmlEntry,
    shouldAutoMountBean,
} from './registration/screen-bean.bootstrap';
export { resolveBeanLayout } from './registration/screen-bean.resolve';
export { resolveBeanScreenId } from './registration/resolve-bean-screen-id';

/** ViewModel â€” ScreenModel + registry + bindings */
export {
    ScreenModel,
    buildScreenLifecycle,
    mountScreenView,
    registerScreenView,
    type MountScreenViewOptions,
    type BuildScreenLifecycleOptions,
} from './view-model/screen-model';
export {
    getModel,
    listBeanScreenIds,
} from './view-model/screen-vm-registry';
export { ScreenModal, type ScreenModalParamsOf, type ScreenModalResultOf } from './view-model/screen-modal';
export { createVmView, getVmRaw, vmModel, vmReadonly, type VmView } from './view-model/screen-vm-bindings';
export { resetRefs, resetModalRefs, type RefResetValues } from './view-model/screen-vm-reset';
export {
    createScreenModelLifecycleSpy,
    runScreenModelLifecycle,
    toScreenMainLifecycle,
    type ScreenModelLike,
    type ScreenModelLifecyclePhase,
    type RunScreenModelLifecycleOptions,
} from './view-model/screen-model-test-harness';

/** View â€” dynamic load index.vue */
export { loadScreenVm } from './view/loaders/load-screen-vm';
export { loadDevScreenView } from './view/loaders/load-screen-vm.dev';

/** Shell â€” mount #app + common init */
export {
    mountScreen,
    unmountScreen,
    getCurrentScreenPath,
    isScreenMounted,
    type MountScreenOptions,
} from './shell/mount-screen';
export {
    initCommon,
    isCommonInitialized,
    resetCommonInit,
    whenCommonWarmupDone,
} from './shell/init-common';

/** Lifecycle */
export type {
    ScreenLifecycle,
    ScreenLifecycleHook,
    ScreenLifecyclePhase,
    ScreenMainLifecycle,
} from './lifecycle/screen-lifecycle.types';
export { useScreenLifecycle } from './lifecycle/use-screen-lifecycle';
export {
    getScreenMainLifecycle,
    registerScreenMainLifecycle,
} from './lifecycle/screen-lifecycle-registry';

/** Constraints */
export {
    applyConstraints,
    defineConstraints,
    type ConstraintMap,
    resolveBeanConstraints,
    type ConstraintsDef,
    type ConstraintsDefShape,
    type ApplyConstraintsOptions,
} from './constraints/define-constraints';

/** Assets */
export {
    loadScreenAssetManifest,
    prefetchScreenAssetsForPath,
    getScreenAssetEntry,
    type ScreenAssetEntry,
    type ScreenAssetManifest,
} from './assets/screen-asset-manifest';
