/**
 * Loader VM mÃ n hÃ¬nh â€” dev (Vite) vÃ  prod (manifest chunk).
 *
 * Cache SFC (Component) â‰  cache VM instance:
 * modal registerOnly luÃ´n prepareModalScreenVm trÆ°á»›c render dÃ¹ SFC Ä‘Ã£ cache.
 *
 * Prebuilt common.bundle cÃ³ import.meta.env.DEV=false â€” khi cháº¡y qua Vite gateway
 * (`register-vite-dev-screen-loader.ts`) pháº£i dÃ¹ng hub loader, khÃ´ng Ä‘i loadProdScreenView.
 */
import type { Component } from 'vue';
import {
    cacheScreenVm,
    clearScreenCache,
    ensureScreenStylesOnce,
    getCachedScreenVm,
    getOrLoadScreenScript,
    markScreenScriptLoaded,
} from '../../assets/screen-cache';
import { getScreenAssetEntry } from '../../assets/screen-asset-manifest';
import { normalizeScreenPath } from '../../../url/screen-paths';
import { prepareModalScreenVm } from '../../view-model/prepare-modal-screen-vm';
import { getInjectedDevScreenLoader, isViteScreenHub } from './vite-screen-hub';

type ScreenViewModule = { default: Component };

const isDev = typeof import.meta !== 'undefined' && !!import.meta.env?.DEV;

if (isDev && import.meta.hot) {
    import.meta.hot.dispose(() => {
        clearScreenCache({ includeBeanRegistry: true });
    });
}

/**
 * Prod â€” load chunk tá»« screen-asset-manifest.json.
 * Chá»‰ cho mÃ n phá»¥ `registerOnly` (modal-entry export index.vue, khÃ´ng mountBean).
 * MÃ n chÃ­nh dÃ¹ng soft-nav â†’ import chunk tá»± mountBean; khÃ´ng Ä‘i qua API nÃ y.
 */
async function loadProdScreenView(viewPath: string): Promise<Component> {
    const normalized = normalizeScreenPath(viewPath);
    const entry = await getScreenAssetEntry(normalized);
    if (!entry) {
        throw new Error(
            `[ntsModal] No manifest entry for "${normalized}" â€” run: npm run uk -- sync && npm run build -- <module>`,
        );
    }
    if (!entry.registerOnly) {
        throw new Error(
            `[ntsModal] "${normalized}" is a main screen (registerOnly: false) â€” use navigateToScreenId / soft-nav, not ntsModal`,
        );
    }

    ensureScreenStylesOnce(entry.css);

    const mod = await getOrLoadScreenScript(entry.js, () =>
        import(/* @vite-ignore */ entry.js),
    );
    markScreenScriptLoaded(entry.js);
    prepareModalScreenVm(normalized);

    const component = (mod as ScreenViewModule).default as Component | undefined;
    if (!component) {
        throw new Error(`[ntsModal] Modal chunk has no default export: ${entry.js}`);
    }
    return component;
}

/** Vite hub / import.meta.env.DEV â€” load index.vue via codegen loaders */
async function loadDevOrHubScreenView(viewPath: string): Promise<Component> {
    if (isDev) {
        const { loadDevScreenView } = await import('./load-screen-vm.dev');
        return loadDevScreenView(viewPath);
    }
    const injected = getInjectedDevScreenLoader();
    if (!injected) {
        throw new Error(
            `[ntsModal] Vite screen hub active but loader missing â€” ensure register-vite-dev-screen-loader.ts runs before *.vm.ts`,
        );
    }
    return injected(viewPath);
}

/**
 * Dynamic load index.vue â€” dev vÃ  prod dÃ¹ng chung cache SFC.
 *
 * [1] Cache hit â†’ prepareModalScreenVm (VM má»›i) â†’ tráº£ Component cÅ©
 * [2] Cache miss â†’ load dev/hub/prod â†’ cache â†’ tráº£ Component
 */
export async function loadScreenVm(viewPath: string): Promise<Component> {
    const cacheKey = normalizeScreenPath(viewPath);

    const cached = getCachedScreenVm(cacheKey);
    if (cached) {
        prepareModalScreenVm(cacheKey);
        return cached;
    }

    const component =
        isDev || isViteScreenHub()
            ? await loadDevOrHubScreenView(viewPath)
            : await loadProdScreenView(viewPath);
    // Hub loader may skip prepare â€” safe no-op for main screens (registerOnly only)
    prepareModalScreenVm(cacheKey);
    cacheScreenVm(cacheKey, component);
    return component;
}
