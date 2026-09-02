/**
 * Khởi tạo chung mọi màn — routing catalog, globals, i18n, warmup nền.
 *
 * Ý nghĩa: mount-screen chỉ chờ phần đồng bộ; jQuery UI / datepicker chạy nền
 * để reload màn ≈1s (màn sau trong session bỏ qua warmup đã xong).
 */
import {
    ensureAccordion,
    ensureDatepicker,
    ensureJQueryUi,
    ensureSpectrum,
    injectBaseStyles,
    prepareStylesWhenPlatformBundlePresent,
    persistS6LiteFromQuery,
    loadI18nResources,
    registerNtsUkGlobals,
    applyThemeVariant,
    setViewContext,
    hydrateConstraintsFromSessionCache,
    isPlatformWarmupDoneInSession,
    markPlatformWarmupDoneInSession,
    type ViewContextLike,
} from 'nts.uk.vue.web';

import { ntsModal } from '../../dialog/screen-modal-service';
import { registerScreenDialogService } from '../../dialog/register-screen-dialog-service';
import { getModel } from '../view-model/screen-vm-registry';
import { mountScreen } from './mount-screen';
import { wireSoftNavigation } from '../../navigation/soft-navigation';
import { initializeScreenRoutingCatalog } from '../../url/screen-routing-catalog';

let initPromise: Promise<void> | null = null;
let softNavigationInstalled = false;

/** Đồng bộ viewContext từ window.__viewContext (BE inject vào HTML) */
function syncViewContextFromWindow(): void {
    if (typeof window === 'undefined') {
        return;
    }
    const injected = (window as Window & { __viewContext?: Partial<ViewContextLike> }).__viewContext;
    if (injected) {
        setViewContext(injected);
    }
}

/** Expose ntsModal / mountScreen / getModel lên window — legacy script và soft nav */
function registerScreenGlobals(): void {
    if (typeof window === 'undefined') {
        return;
    }
    const w = window as Window & {
        ntsModal?: typeof ntsModal;
        mountScreen?: typeof mountScreen;
        getModel?: typeof getModel;
        nts?: { uk?: { ui?: Record<string, unknown> } };
    };
    w.ntsModal = ntsModal;
    w.mountScreen = mountScreen;
    w.getModel = getModel;
    w.nts = w.nts ?? {};
    w.nts.uk = w.nts.uk ?? {};
    w.nts.uk.ui = w.nts.uk.ui ?? {};
    w.nts.uk.ui.ntsModal = ntsModal;
    w.nts.uk.ui.mountScreen = mountScreen;
}

/** Soft navigation — intercept link + popstate (cài một lần) */
function installScreenSoftNavigation(): void {
    if (softNavigationInstalled || typeof window === 'undefined') {
        return;
    }
    softNavigationInstalled = true;
    wireSoftNavigation();
}

/** [Sync] Bắt buộc trước mọi ajax / mount — không I/O */
export function ensureCommonSyncBootstrap(): void {
    initializeScreenRoutingCatalog();
    syncViewContextFromWindow();
    registerScreenGlobals();
    registerNtsUkGlobals();
    installScreenSoftNavigation();
    // T-002 (docs/research/system_audit/16_STATE_MANAGEMENT_AUDIT.md): registerScreenDialogService()
    // existed but was never called anywhere in the production bootstrap chain — getDialogService()
    // threw "DialogService is not registered" for any of the 85 fleet-wide call sites. Idempotent.
    registerScreenDialogService();
}

/** Phần async cần chờ trước mount — i18n, theme, constraint cache */
async function initCommonForMount(): Promise<void> {
    ensureCommonSyncBootstrap();
    // Hydrate constraint từ session — loadPrimitiveConstraints có thể bỏ qua API
    hydrateConstraintsFromSessionCache();
    // i18n soft-fail — BE down/404 không chặn mount
    try {
        await loadI18nResources();
    } catch (err) {
        console.warn('[init-common] i18n load failed — continuing mount', err);
    }
    // Theme brand — chỉ uk-fn-theme-* (tránh trùng CSS trên html cha)
    applyThemeVariant();
    // Prod đã có common.bundle.css — bỏ warmup base.css legacy
    prepareStylesWhenPlatformBundlePresent();
}

/** jQuery UI / widget CSS — nền; màn thứ 2+ trong session bỏ qua nếu đã warmup */
function startCommonWarmup(): void {
    if (warmupPromise || isPlatformWarmupDoneInSession()) {
        return;
    }

    warmupPromise = (async () => {
        persistS6LiteFromQuery();
        await Promise.all([
            injectBaseStyles(),
            ensureJQueryUi(),
        ]);
        await Promise.all([
            ensureDatepicker(),
            ensureAccordion(),
            ensureSpectrum(),
        ]);
        markPlatformWarmupDoneInSession();
    })();
}

let warmupPromise: Promise<void> | null = null;

/**
 * initCommon — singleton; lần gọi sau trả cùng Promise.
 * Tài nguyên nặng (datepicker, v.v.) chạy nền sau khi mount được phép.
 */
export async function initCommon(): Promise<void> {
    if (initPromise) {
        return initPromise;
    }

    initPromise = Promise.resolve().then(async () => {
        await initCommonForMount();
        if (import.meta.env?.DEV) {
            const { warnBeanCatalogDrift } = await import('../registration/screen-bean-catalog-dev');
            warnBeanCatalogDrift();
        }
        startCommonWarmup();
    });

    return initPromise;
}

export function isCommonInitialized(): boolean {
    return initPromise !== null;
}

/** Test / SPA reset — xóa singleton init và warmup */
export function resetCommonInit(): void {
    initPromise = null;
    warmupPromise = null;
    softNavigationInstalled = false;
    void import('../../url/screen-routing-catalog').then((m) => m.resetScreenRoutingCatalogForTests());
}

/** Chờ warmup nền — khi màn cần datepicker ngay sau mount */
export function whenCommonWarmupDone(): Promise<void> {
    return warmupPromise ?? Promise.resolve();
}
