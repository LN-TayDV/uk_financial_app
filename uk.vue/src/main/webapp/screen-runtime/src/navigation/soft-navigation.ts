/**
 * Soft navigation â€” chuyá»ƒn mÃ n khÃ´ng reload common.bundle / khÃ´ng destroy App Shell.
 *
 * Phase C: teardown modal only â†’ load chunk â†’ mountScreen (swap ScreenOutlet).
 */
import { getOrLoadScreenScript, ensureScreenStylesOnce } from '../mvvm/assets/screen-cache';
import { getScreenAssetEntry, prefetchScreenAssetsForPath } from '../mvvm/assets/screen-asset-manifest';
import { loadScreenVm } from '../mvvm/view/loaders/load-screen-vm';
import { isViteScreenHub } from '../mvvm/view/loaders/vite-screen-hub';
import { closeScreenModal } from '../dialog/screen-modal-service';
import { registerInAppViewPathNavigator, isCurrentViewPath } from './view-path-navigate';
import { screenRoutingCatalog } from '../url/screen-routing-catalog';
import {
    viewPathFromScreenHref,
} from '../url/screen-path-routing';
import { normalizeScreenPath, normalizeViewPath } from '../url/screen-paths';
import { viewScreenUrl } from '../url/view-url';
import { resetModalErrorsScope } from 'nts.uk.vue.web';
import { resolveBeanConstraints } from '../mvvm/constraints/define-constraints';
import { resolveBeanLayout } from '../mvvm/registration/screen-bean.resolve';
import { resolveScreenViewInstance } from '../mvvm/registration/screen-bean.bootstrap';
import { screenBeanRegistry } from '../mvvm/registration/screen-bean.registry';
import { isCommonInitialized } from '../mvvm/shell/init-common';
import { getCurrentScreenPath, isScreenMounted } from '../mvvm/shell/mount-screen';
import { mountScreenView } from '../mvvm/view-model/screen-model';
import { screenPerfMark } from '../mvvm/assets/screen-perf';
import { syncNavigationMasterForCurrentScreen } from './use-navigation-tree';

export type SoftNavigateOptions = {
    replace?: boolean;
    fallbackHardNav?: boolean;
};

/** common.bundle builds with DEV=false â€” Vite gateway still needs SFC loaders via hub */
const isDev = typeof import.meta !== 'undefined' && !!import.meta.env?.DEV;
function useDevScreenLoaders(): boolean {
    return isDev || isViteScreenHub();
}

let softNavEnabled = true;
let softNavInFlight: Promise<boolean> | null = null;
let handlersInstalled = false;

export function setSoftNavigationEnabled(enabled: boolean): void {
    softNavEnabled = enabled;
}

export function isSoftNavigationEnabled(): boolean {
    return softNavEnabled;
}

/** CÃ³ thá»ƒ soft nav â€” platform Ä‘Ã£ init vÃ  mÃ n Ä‘ang mount trÃªn #app */
export function canSoftNavigate(): boolean {
    if (typeof window === 'undefined' || !softNavEnabled) {
        return false;
    }
    if (!(window as Window & { __UK_SOFT_NAV__?: boolean }).__UK_SOFT_NAV__) {
        return false;
    }
    return isCommonInitialized() && isScreenMounted();
}

/** [Teardown] Ä‘Ã³ng modal + clear lá»—i â€” KHÃ”NG unmount App Shell (Phase C).
 *  Destroy VM cÅ© xáº£y ra khi mountScreen() bump ScreenOutlet key. */
async function teardownCurrentScreen(): Promise<void> {
    closeScreenModal();
    resetModalErrorsScope();
}

/** Prod â€” load chunk; tráº£ module (cÃ³ thá»ƒ cÃ³ mountScreen tá»« prod-entry má»›i). */
async function loadProdMainChunk(viewPath: string): Promise<{ mountScreen?: () => Promise<unknown> }> {
    const entry = await getScreenAssetEntry(viewPath);
    if (!entry) {
        throw new Error(`[soft-nav] no manifest entry: ${viewPath}`);
    }
    if (entry.registerOnly) {
        throw new Error(`[soft-nav] registerOnly screen cannot be main route: ${viewPath}`);
    }
    prefetchScreenAssetsForPath(viewPath, 'eager');
    ensureScreenStylesOnce(entry.css);
    const mod = await getOrLoadScreenScript(entry.js, () =>
        import(/* @vite-ignore */ entry.js),
    );
    return (mod ?? {}) as { mountScreen?: () => Promise<unknown> };
}

/** Prod main chunk (`*.prod-entry`) â€” Æ°u tiÃªn mountScreen(); fallback chá» side-effect (chunk cÅ©). */
async function waitForProdMainMount(viewPath: string, timeoutMs = 8000): Promise<void> {
    const deadline = Date.now() + timeoutMs;
    while (Date.now() < deadline) {
        if (isScreenMounted() && getCurrentScreenPath() === viewPath) {
            return;
        }
        await new Promise<void>((resolve) => {
            setTimeout(resolve, 16);
        });
    }
    throw new Error(`[soft-nav] prod chunk did not mount main screen: ${viewPath}`);
}

/**
 * Mount mÃ n chÃ­nh.
 * - Dev / Vite hub: load index.vue qua loadScreenVm + mountScreenView.
 * - Prod WAR: gá»i `mountScreen()` tá»« chunk (hoáº·c chá» auto-mount chunk cÅ©).
 *   KhÃ´ng dÃ¹ng loadScreenVm â€” API Ä‘Ã³ chá»‰ cho registerOnly / ntsModal (trá»« Vite hub).
 */
async function mountRegisteredScreen(viewPath: string): Promise<void> {
    const route = screenRoutingCatalog.requireNavigable(viewPath);

    if (!useDevScreenLoaders()) {
        const mod = await loadProdMainChunk(viewPath);
        if (typeof mod.mountScreen === 'function') {
            await mod.mountScreen();
        } else {
            await waitForProdMainMount(viewPath);
        }
        const registration = screenBeanRegistry.getByPath(viewPath);
        if (!registration || registration.options.registerOnly) {
            throw new Error(
                `[soft-nav] @Bean not registered after prod chunk: ${viewPath} (${route.screenId})`,
            );
        }
        return;
    }

    const view = await loadScreenVm(viewPath);
    const registration = screenBeanRegistry.getByPath(viewPath);
    if (!registration || registration.options.registerOnly) {
        throw new Error(
            `[soft-nav] @Bean not registered after load: ${viewPath} (${route.screenId})`,
        );
    }
    await mountScreenView(resolveScreenViewInstance(registration.BeanClass), view, {
        screenPath: viewPath,
        layout: resolveBeanLayout(registration.options),
        selector: registration.options.selector,
        constraints: resolveBeanConstraints(registration.options),
    });
}

function syncHistory(viewPath: string, replace: boolean): void {
    const url = viewScreenUrl(normalizeViewPath(viewPath));
    const method = replace ? 'replaceState' : 'pushState';
    window.history[method]({ ukViewPath: viewPath }, '', url);
}

export async function navigateToViewPathSoft(
    viewPath: string,
    options: SoftNavigateOptions = {},
): Promise<boolean> {
    const normalized = normalizeViewPath(viewPath);
    if (!normalized || typeof window === 'undefined') {
        return false;
    }

    const targetPath = normalizeScreenPath(normalized);
    if (getCurrentScreenPath() === targetPath && isScreenMounted()) {
        syncHistory(targetPath, options.replace ?? false);
        return true;
    }

    if (!useDevScreenLoaders()) {
        prefetchScreenAssetsForPath(targetPath, 'eager');
    }

    if (softNavInFlight) {
        return softNavInFlight;
    }

    softNavInFlight = (async () => {
        screenPerfMark('soft-nav:start');
        try {
            await teardownCurrentScreen();
            await mountRegisteredScreen(targetPath);
            syncHistory(targetPath, options.replace ?? false);
            syncNavigationMasterForCurrentScreen();
            screenPerfMark('soft-nav:end');
            return true;
        } catch (error) {
            console.warn('[soft-nav] failed â€” fallback to full reload', error);
            if (options.fallbackHardNav !== false) {
                window.location.assign(viewScreenUrl(normalized));
            }
            return false;
        } finally {
            softNavInFlight = null;
        }
    })();

    return softNavInFlight;
}

function hardNavigateToViewPath(viewPath: string): void {
    window.location.assign(viewScreenUrl(normalizeViewPath(viewPath)));
}

/** Soft nav náº¿u Ä‘Æ°á»£c; khÃ´ng thÃ¬ full reload */
export function navigateToViewPathWithCache(viewPath: string): void {
    const normalized = normalizeViewPath(viewPath);
    if (!normalized || typeof window === 'undefined' || isCurrentViewPath(normalized)) {
        return;
    }
    if (canSoftNavigate()) {
        void navigateToViewPathSoft(normalized);
        return;
    }
    hardNavigateToViewPath(normalized);
}

function viewPathFromLink(event: MouseEvent): string | null {
    if (
        !canSoftNavigate() ||
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
    ) {
        return null;
    }
    const anchor = (event.target instanceof Element ? event.target : null)?.closest('a[href]');
    if (!(anchor instanceof HTMLAnchorElement) || (anchor.target && anchor.target !== '_self')) {
        return null;
    }
    const href = anchor.getAttribute('href');
    if (!href || href.startsWith('#')) {
        return null;
    }
    try {
        const url = new URL(href, window.location.href);
        if (url.origin !== window.location.origin) {
            return null;
        }
        return viewPathFromScreenHref(url.pathname) || null;
    } catch {
        return null;
    }
}

/** Gáº¯n handler navigate + intercept link ná»™i bá»™ + popstate */
export function wireSoftNavigation(): void {
    if (typeof window === 'undefined' || handlersInstalled) {
        return;
    }
    handlersInstalled = true;
    registerInAppViewPathNavigator(navigateToViewPathWithCache);

    window.addEventListener('popstate', () => {
        if (!canSoftNavigate()) {
            return;
        }
        const path = viewPathFromScreenHref(window.location.pathname);
        if (path) {
            void navigateToViewPathSoft(path, { replace: true, fallbackHardNav: true });
        }
    });

    document.addEventListener(
        'click',
        (event) => {
            const viewPath = viewPathFromLink(event);
            if (viewPath) {
                event.preventDefault();
                if (!isDev) {
                    prefetchScreenAssetsForPath(normalizeScreenPath(viewPath), 'eager');
                }
                navigateToViewPathWithCache(viewPath);
            }
        },
        true,
    );
}
