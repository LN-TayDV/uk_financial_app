/**
 * Loader VM màn hình — dev (Vite) và prod (manifest chunk).
 *
 * Cache SFC (Component) ≠ cache VM instance:
 * modal registerOnly luôn prepareModalScreenVm trước render dù SFC đã cache.
 *
 * Prebuilt common.bundle có import.meta.env.DEV=false — khi chạy qua Vite gateway
 * (`register-vite-dev-screen-loader.ts`) phải dùng hub loader, không đi loadProdScreenView.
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
 * Prod — load chunk từ screen-asset-manifest.json.
 * Chỉ cho màn phụ `registerOnly` (modal-entry export index.vue, không mountBean).
 * Màn chính dùng soft-nav → import chunk tự mountBean; không đi qua API này.
 */
async function loadProdScreenView(viewPath: string): Promise<Component> {
    const normalized = normalizeScreenPath(viewPath);
    const entry = await getScreenAssetEntry(normalized);
    if (!entry) {
        throw new Error(
            `[ntsModal] No manifest entry for "${normalized}" — run: npm run uk -- sync && npm run build -- <module>`,
        );
    }
    if (!entry.registerOnly) {
        throw new Error(
            `[ntsModal] "${normalized}" is a main screen (registerOnly: false) — use navigateToScreenId / soft-nav, not ntsModal`,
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

/** Vite hub / import.meta.env.DEV — load index.vue via codegen loaders */
async function loadDevOrHubScreenView(viewPath: string): Promise<Component> {
    if (isDev) {
        const { loadDevScreenView } = await import('./load-screen-vm.dev');
        return loadDevScreenView(viewPath);
    }
    const injected = getInjectedDevScreenLoader();
    if (!injected) {
        throw new Error(
            `[ntsModal] Vite screen hub active but loader missing — ensure register-vite-dev-screen-loader.ts runs before *.vm.ts`,
        );
    }
    return injected(viewPath);
}

/**
 * Dynamic load index.vue — dev và prod dùng chung cache SFC.
 *
 * [1] Cache hit → prepareModalScreenVm (VM mới) → trả Component cũ
 * [2] Cache miss → load dev/hub/prod → cache → trả Component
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
    // Hub loader may skip prepare — safe no-op for main screens (registerOnly only)
    prepareModalScreenVm(cacheKey);
    cacheScreenVm(cacheKey, component);
    return component;
}
