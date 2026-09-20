import {ajaxRootDir, location, WEB_APP_NAME, type WebAppId} from '../request/locator';
import {viLocale} from '@/locale/vi';
import {
    hydrateI18nFromSessionCache,
    persistI18nToSessionCache,
} from './platform-session-cache';

function notifyI18nLoaded(): void {
    try {
        const refresh = (nts.uk.ui?.errors as { refreshErrorsI18n?: () => void } | undefined)
            ?.refreshErrorsI18n;
        if (typeof refresh === 'function') {
            refresh();
        }
    } catch {
        /* nts.uk chưa đăng ký */
    }
}

/** URL script i18n WebApp hiện tại — WebAppRoutingFilter chỉ qua webapi/ */
function i18nScreenScriptUrl(appId?: WebAppId): string {
    const resolved: WebAppId = appId ?? location.currentAppId ?? 'fn';
    const root = ajaxRootDir.endsWith('/') ? ajaxRootDir : `${ajaxRootDir}/`;
    return `/${WEB_APP_NAME[resolved]}/${root}i18n/resources/screen`;
}

let loadPromise: Promise<void> | null = null;
let loadPromiseAppId: WebAppId | null = null;
/** Tránh spam console khi soft-nav nhiều màn cùng BE down */
let i18nFailWarned = false;

type ResourceWindow = Window & {
    names?: Record<string, string>;
    messages?: Record<string, string>;
    __i18nScreenLoaded?: boolean;
};

function resolveAppId(appId?: WebAppId): WebAppId {
    return appId ?? location.currentAppId ?? 'fn';
}

function ensureEmptyI18nMaps(w: ResourceWindow): void {
    if (!w.names || typeof w.names !== 'object') {
        w.names = {};
    }
    if (!w.messages || typeof w.messages !== 'object') {
        w.messages = {};
    }
}

function markI18nReady(w: ResourceWindow, resolved: WebAppId): void {
    w.__i18nScreenLoaded = true;
    persistI18nToSessionCache(resolved);
    notifyI18nLoaded();
}

/**
 * Soft-fail khi BE 404 / network fail — hydrate empty maps, resolve Promise.
 * Dev: BE :8082 down vẫn mount được. Prod vẫn warn 1 lần (không unhandled rejection).
 */
function softFailI18n(w: ResourceWindow, url: string, resolve: () => void): void {
    ensureEmptyI18nMaps(w);
    w.__i18nScreenLoaded = true;
    if (!i18nFailWarned) {
        i18nFailWarned = true;
        console.warn(viLocale.runtime.i18nLoadFailed(url));
    }
    notifyI18nLoaded();
    resolve();
}

/** Nạp names / messages từ BE (I18NResourcesWebService#getResourceForScreen) */
export function loadI18nResources(appId?: WebAppId): Promise<void> {
    if (typeof document === 'undefined') {
        return Promise.resolve();
    }

    const resolved = resolveAppId(appId);
    const w = window as ResourceWindow;

    if (w.__i18nScreenLoaded) {
        return Promise.resolve();
    }

    /* session singleton — màn 2+ trong cùng phiên: hydrate từ map, không gọi BE */
    if (hydrateI18nFromSessionCache(resolved)) {
        notifyI18nLoaded();
        return Promise.resolve();
    }

    if (loadPromise && loadPromiseAppId === resolved) {
        return loadPromise;
    }

    loadPromiseAppId = resolved;
    loadPromise = new Promise((resolve) => {
        try {
            const url = i18nScreenScriptUrl(resolved);
            const existing = document.querySelector(`script[src="${url}"]`) as HTMLScriptElement | null;
            if (existing) {
                if (w.__i18nScreenLoaded) {
                    markI18nReady(w, resolved);
                    resolve();
                    return;
                }
                existing.addEventListener('load', () => {
                    markI18nReady(w, resolved);
                    resolve();
                });
                existing.addEventListener('error', () => {
                    softFailI18n(w, url, resolve);
                });
                return;
            }

            const script = document.createElement('script');
            script.src = url;
            script.async = true;
            script.onload = () => {
                markI18nReady(w, resolved);
                resolve();
            };
            script.onerror = () => {
                softFailI18n(w, url, resolve);
            };
            document.head.appendChild(script);
        } catch (err) {
            const url = i18nScreenScriptUrl(resolved);
            softFailI18n(w, url, resolve);
            if (typeof console !== 'undefined' && console.debug) {
                console.debug('[i18n] load threw — soft-fail', err);
            }
        }
    });

    return loadPromise;
}

/** Dùng cho test / HMR */
export function resetI18nResourceLoadState(): void {
    loadPromise = null;
    loadPromiseAppId = null;
    i18nFailWarned = false;
}
