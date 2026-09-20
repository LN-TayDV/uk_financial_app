/**
 * Khá»Ÿi táº¡o chung má»i mÃ n â€” routing catalog, globals, i18n, warmup ná»n.
 *
 * Ã nghÄ©a: mount-screen chá»‰ chá» pháº§n Ä‘á»“ng bá»™; jQuery UI / datepicker cháº¡y ná»n
 * Ä‘á»ƒ reload mÃ n â‰ˆ1s (mÃ n sau trong session bá» qua warmup Ä‘Ã£ xong).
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

/** Äá»“ng bá»™ viewContext tá»« window.__viewContext (BE inject vÃ o HTML) */
function syncViewContextFromWindow(): void {
    if (typeof window === 'undefined') {
        return;
    }
    const injected = (window as Window & { __viewContext?: Partial<ViewContextLike> }).__viewContext;
    if (injected) {
        setViewContext(injected);
    }
}

/** Expose ntsModal / mountScreen / getModel lÃªn window â€” legacy script vÃ  soft nav */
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

/** Soft navigation â€” intercept link + popstate (cÃ i má»™t láº§n) */
function installScreenSoftNavigation(): void {
    if (softNavigationInstalled || typeof window === 'undefined') {
        return;
    }
    softNavigationInstalled = true;
    wireSoftNavigation();
}

/** [Sync] Báº¯t buá»™c trÆ°á»›c má»i ajax / mount â€” khÃ´ng I/O */
export function ensureCommonSyncBootstrap(): void {
    initializeScreenRoutingCatalog();
    syncViewContextFromWindow();
    registerScreenGlobals();
    registerNtsUkGlobals();
    installScreenSoftNavigation();
    // T-002 (docs/research/system_audit/16_STATE_MANAGEMENT_AUDIT.md): registerScreenDialogService()
    // existed but was never called anywhere in the production bootstrap chain â€” getDialogService()
    // threw "DialogService is not registered" for any of the 85 fleet-wide call sites. Idempotent.
    registerScreenDialogService();
}

/** Pháº§n async cáº§n chá» trÆ°á»›c mount â€” i18n, theme, constraint cache */
async function initCommonForMount(): Promise<void> {
    ensureCommonSyncBootstrap();
    // Hydrate constraint tá»« session â€” loadPrimitiveConstraints cÃ³ thá»ƒ bá» qua API
    hydrateConstraintsFromSessionCache();
    // i18n soft-fail â€” BE down/404 khÃ´ng cháº·n mount
    try {
        await loadI18nResources();
    } catch (err) {
        console.warn('[init-common] i18n load failed â€” continuing mount', err);
    }
    // Theme brand â€” chá»‰ uk-fn-theme-* (trÃ¡nh trÃ¹ng CSS trÃªn html cha)
    applyThemeVariant();
    // Prod Ä‘Ã£ cÃ³ common.bundle.css â€” bá» warmup base.css legacy
    prepareStylesWhenPlatformBundlePresent();
}

/** jQuery UI / widget CSS â€” ná»n; mÃ n thá»© 2+ trong session bá» qua náº¿u Ä‘Ã£ warmup */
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
 * initCommon â€” singleton; láº§n gá»i sau tráº£ cÃ¹ng Promise.
 * TÃ i nguyÃªn náº·ng (datepicker, v.v.) cháº¡y ná»n sau khi mount Ä‘Æ°á»£c phÃ©p.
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

/** Test / SPA reset â€” xÃ³a singleton init vÃ  warmup */
export function resetCommonInit(): void {
    initPromise = null;
    warmupPromise = null;
    softNavigationInstalled = false;
    void import('../../url/screen-routing-catalog').then((m) => m.resetScreenRoutingCatalogForTests());
}

/** Chá» warmup ná»n â€” khi mÃ n cáº§n datepicker ngay sau mount */
export function whenCommonWarmupDone(): Promise<void> {
    return warmupPromise ?? Promise.resolve();
}
