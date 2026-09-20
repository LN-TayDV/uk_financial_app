/**
 * Cache mÃ n hÃ¬nh â€” trÃ¡nh load trÃ¹ng VM / CSS / JS / @Bean (SSOT runtime).
 *
 * ChÃ­nh sÃ¡ch:
 * - CSS platform â†’ common.bundle.css (HTML / import map)
 * - CSS mÃ n â†’ inject <link> má»™t láº§n theo path
 * - JS chunk â†’ chia sáº» Promise dynamic import theo URL (parse má»™t láº§n)
 * - VM (SFC) â†’ cache Component (dev/prod); HMR dispose xÃ³a cache
 * - @Bean â†’ bá» qua import *.vm.ts náº¿u path Ä‘Ã£ load trong session
 */
import type { Component } from 'vue';

import { normalizeScreenPath } from '../../url/screen-paths';
import { clearScreenBeanRegistry } from '../registration/screen-bean.registry';
import { clearScreenVmRegistry } from '../view-model/screen-vm-registry';

const STYLE_LINK_ATTR = 'data-screen-asset-css';

export interface ScreenCacheStats {
    vmComponents: number;
    styleUrls: number;
    scriptUrls: number;
    scriptPromises: number;
    loadedBeans: number;
}

const vmComponents = new Map<string, Component>();
const loadedStyleUrls = new Set<string>();
const loadedScriptUrls = new Set<string>();
const screenScriptPromises = new Map<string, Promise<unknown>>();
const loadedBeanPaths = new Set<string>();

/** LRU â€” trÃ¡nh giá»¯ VM khÃ´ng giá»›i háº¡n trÃªn session dÃ i */
const MAX_VM_CACHE = 32;

function touchVmCache(key: string, component: Component): void {
    if (vmComponents.has(key)) {
        vmComponents.delete(key);
    }
    vmComponents.set(key, component);
    while (vmComponents.size > MAX_VM_CACHE) {
        const oldest = vmComponents.keys().next().value;
        if (oldest === undefined) {
            break;
        }
        vmComponents.delete(oldest);
    }
}

/** Chuáº©n hÃ³a URL asset â€” bá» query/hash, dÃ¹ng lÃ m cache key */
export function normalizeScreenAssetUrl(url: string): string {
    if (!url) {
        return '';
    }
    try {
        const base = typeof document !== 'undefined' ? document.baseURI : 'http://localhost/';
        const parsed = new URL(url, base);
        const path = parsed.pathname.replace(/\/+$/, '');
        return path || parsed.pathname;
    } catch {
        return url.split('?')[0].split('#')[0].replace(/\\/g, '/').replace(/\/+$/, '');
    }
}

/** Prod/modal â€” láº¥y SFC Ä‘Ã£ cache (VM váº«n recreate qua prepareModalScreenVm) */
export function getCachedScreenVm(viewPath: string): Component | undefined {
    return vmComponents.get(normalizeScreenPath(viewPath));
}

export function cacheScreenVm(viewPath: string, component: Component): void {
    touchVmCache(normalizeScreenPath(viewPath), component);
}

/** CSS mÃ n phá»¥ â€” cÃ¹ng URL chá»‰ má»™t <link> trong DOM */
export function ensureScreenStylesOnce(cssUrl: string | undefined): boolean {
    if (!cssUrl || typeof document === 'undefined') {
        return false;
    }
    const key = normalizeScreenAssetUrl(cssUrl);
    if (loadedStyleUrls.has(key)) {
        return false;
    }
    const existing = document.querySelector(`link[${STYLE_LINK_ATTR}="${key}"]`);
    if (existing) {
        loadedStyleUrls.add(key);
        return false;
    }
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = cssUrl;
    link.setAttribute(STYLE_LINK_ATTR, key);
    document.head.appendChild(link);
    loadedStyleUrls.add(key);
    return true;
}

/** ÄÃ¡nh dáº¥u script URL Ä‘Ã£ dynamic import */
export function markScreenScriptLoaded(jsUrl: string): void {
    const key = normalizeScreenAssetUrl(jsUrl);
    if (key) {
        loadedScriptUrls.add(key);
    }
}

export function isScreenScriptLoaded(jsUrl: string): boolean {
    return loadedScriptUrls.has(normalizeScreenAssetUrl(jsUrl));
}

/** *.vm.ts Ä‘Ã£ evaluate â€” modal má»Ÿ láº¡i bá» qua import bean */
export function markScreenBeanLoaded(viewPath: string): void {
    loadedBeanPaths.add(normalizeScreenPath(viewPath));
}

export function isScreenBeanLoaded(viewPath: string): boolean {
    return loadedBeanPaths.has(normalizeScreenPath(viewPath));
}

/**
 * Chunk JS mÃ n â€” chia sáº» Promise import theo URL (Ä‘á»™c láº­p cache SFC).
 * Láº§n hai trá»Ÿ Ä‘i resolve ngay, khÃ´ng táº£i/parse láº¡i.
 */
export function getOrLoadScreenScript<T>(
    jsUrl: string,
    loader: () => Promise<T>,
): Promise<T> {
    const key = normalizeScreenAssetUrl(jsUrl);
    if (!key) {
        return loader();
    }
    const pending = screenScriptPromises.get(key);
    if (pending) {
        return pending as Promise<T>;
    }
    const promise = loader()
        .then((mod) => {
            markScreenScriptLoaded(key);
            return mod;
        })
        .catch((error) => {
            screenScriptPromises.delete(key);
            throw error;
        });
    screenScriptPromises.set(key, promise);
    return promise;
}

/** Kiá»ƒm tra common.bundle.css Ä‘Ã£ cÃ³ trong head */
export function isPlatformBundleCssLoaded(): boolean {
    if (typeof document === 'undefined') {
        return false;
    }
    return !!document.querySelector('link[href*="common.bundle.css"]');
}

const MODULE_PRELOAD_ATTR = 'data-screen-asset-preload';

/**
 * Prefetch JS/CSS mÃ n â€” hover menu / trÆ°á»›c soft nav (tÄƒng tá»‘c chuyá»ƒn mÃ n).
 * CÃ¹ng URL chá»‰ inject má»™t link modulepreload.
 */
export function prefetchScreenAssets(
    entry: {
        js: string;
        css?: string;
        registerOnly?: boolean;
    },
    options?: { includeRegisterOnly?: boolean },
): void {
    if (typeof document === 'undefined') {
        return;
    }
    if (entry.registerOnly && !options?.includeRegisterOnly) {
        return;
    }
    if (entry.css) {
        ensureScreenStylesOnce(entry.css);
    }
    const jsKey = normalizeScreenAssetUrl(entry.js);
    if (!jsKey || loadedScriptUrls.has(jsKey)) {
        return;
    }
    const existing = document.querySelector(`link[${MODULE_PRELOAD_ATTR}="${jsKey}"]`);
    if (existing) {
        return;
    }
    const link = document.createElement('link');
    link.rel = 'modulepreload';
    link.href = entry.js;
    link.setAttribute(MODULE_PRELOAD_ATTR, jsKey);
    document.head.appendChild(link);
}

/** HMR / test â€” xÃ³a toÃ n bá»™ cache runtime */
export function clearScreenCache(options?: { includeBeanRegistry?: boolean }): void {
    vmComponents.clear();
    loadedStyleUrls.clear();
    loadedScriptUrls.clear();
    screenScriptPromises.clear();
    loadedBeanPaths.clear();
    if (options?.includeBeanRegistry) {
        clearScreenBeanRegistry();
        clearScreenVmRegistry();
    }
}

export function getScreenCacheStats(): ScreenCacheStats {
    return {
        vmComponents: vmComponents.size,
        styleUrls: loadedStyleUrls.size,
        scriptUrls: loadedScriptUrls.size,
        scriptPromises: screenScriptPromises.size,
        loadedBeans: loadedBeanPaths.size,
    };
}

export const common_screen_runtime_screen_cache = {
    normalizeScreenAssetUrl,
    getCachedScreenVm,
    cacheScreenVm,
    ensureScreenStylesOnce,
    markScreenScriptLoaded,
    isScreenScriptLoaded,
    markScreenBeanLoaded,
    isScreenBeanLoaded,
    getOrLoadScreenScript,
    isPlatformBundleCssLoaded,
    prefetchScreenAssets,
    clearScreenCache,
    getScreenCacheStats,
} as const;
