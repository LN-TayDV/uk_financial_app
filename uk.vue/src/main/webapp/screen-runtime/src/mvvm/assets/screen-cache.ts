/**
 * Cache màn hình — tránh load trùng VM / CSS / JS / @Bean (SSOT runtime).
 *
 * Chính sách:
 * - CSS platform → common.bundle.css (HTML / import map)
 * - CSS màn → inject <link> một lần theo path
 * - JS chunk → chia sẻ Promise dynamic import theo URL (parse một lần)
 * - VM (SFC) → cache Component (dev/prod); HMR dispose xóa cache
 * - @Bean → bỏ qua import *.vm.ts nếu path đã load trong session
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

/** LRU — tránh giữ VM không giới hạn trên session dài */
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

/** Chuẩn hóa URL asset — bỏ query/hash, dùng làm cache key */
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

/** Prod/modal — lấy SFC đã cache (VM vẫn recreate qua prepareModalScreenVm) */
export function getCachedScreenVm(viewPath: string): Component | undefined {
    return vmComponents.get(normalizeScreenPath(viewPath));
}

export function cacheScreenVm(viewPath: string, component: Component): void {
    touchVmCache(normalizeScreenPath(viewPath), component);
}

/** CSS màn phụ — cùng URL chỉ một <link> trong DOM */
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

/** Đánh dấu script URL đã dynamic import */
export function markScreenScriptLoaded(jsUrl: string): void {
    const key = normalizeScreenAssetUrl(jsUrl);
    if (key) {
        loadedScriptUrls.add(key);
    }
}

export function isScreenScriptLoaded(jsUrl: string): boolean {
    return loadedScriptUrls.has(normalizeScreenAssetUrl(jsUrl));
}

/** *.vm.ts đã evaluate — modal mở lại bỏ qua import bean */
export function markScreenBeanLoaded(viewPath: string): void {
    loadedBeanPaths.add(normalizeScreenPath(viewPath));
}

export function isScreenBeanLoaded(viewPath: string): boolean {
    return loadedBeanPaths.has(normalizeScreenPath(viewPath));
}

/**
 * Chunk JS màn — chia sẻ Promise import theo URL (độc lập cache SFC).
 * Lần hai trở đi resolve ngay, không tải/parse lại.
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

/** Kiểm tra common.bundle.css đã có trong head */
export function isPlatformBundleCssLoaded(): boolean {
    if (typeof document === 'undefined') {
        return false;
    }
    return !!document.querySelector('link[href*="common.bundle.css"]');
}

const MODULE_PRELOAD_ATTR = 'data-screen-asset-preload';

/**
 * Prefetch JS/CSS màn — hover menu / trước soft nav (tăng tốc chuyển màn).
 * Cùng URL chỉ inject một link modulepreload.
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

/** HMR / test — xóa toàn bộ cache runtime */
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
