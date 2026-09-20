import {
    BASIC_STYLESHEET_URLS,
    POST_BASE_STYLESHEET_URLS,
    resolveBasicStylesheetUrls,
    rewriteStaticPrefix,
    VUE_WEB_STATIC,
} from '../static-path';
import {HR_POST_BASE_INLINE_CSS} from './post-base-inline-css';
import {
    LEGACY_POST_BASE_STYLE_ELEMENT_ID,
    POST_BASE_INLINE_RULE_IDS,
    POST_BASE_STYLE_ELEMENT_ID,
    type StyleLoadMode,
} from './style-stack';
import {applyThemeVariant} from './theme-variant';

/** vue.web / public/lib  Edanh sách BASIC URL (runtime có thềEthay S6 lite qua resolveBasicStylesheetUrls) */
export const BASIC_STYLESHEETS = BASIC_STYLESHEET_URLS;

const INJECT_FLAG = '__hrBaseStylesInjected';

const BUNDLE_CSS_SELECTOR = 'link[href*="common.bundle.css"]';

/** HTML đã có common.bundle.css (dev/prod screen) */
export function hasPrebuiltCommonBundleCss(): boolean {
    if (typeof document === 'undefined') {
        return false;
    }
    return !!document.querySelector(BUNDLE_CSS_SELECTOR);
}

/** Vite dev  Etránh import.meta trực tiếp (tsc CommonJS ui-test không parse được) */
function isViteDevRuntime(): boolean {
    try {
        const im = (0, eval)('import.meta');
        return !!im?.env?.DEV;
    } catch {
        return false;
    }
}

/**
 * Chế đềEload CSS platform  Exem STYLE_LOAD_MODES trọng style-stack.ts.
 * ChềEinjectBaseStyles() quyết định L0/L4; L1–L3 đến từ bundle link hoặc Vite import index.scss.
 */
export function resolveStyleLoadMode(): StyleLoadMode {
    if (hasPrebuiltCommonBundleCss()) {
        return 'platform-bundle';
    }
    if (isViteDevRuntime()) {
        return 'vite-inline';
    }
    return 'legacy-base';
}

function findPrebuiltCommonBundleLink(): HTMLLinkElement | null {
    if (typeof document === 'undefined') {
        return null;
    }
    return document.querySelector<HTMLLinkElement>(BUNDLE_CSS_SELECTOR);
}

/** Gỡ link Google Fonts từ build cũ  ECJK ~30 woff2 trọng 1 CSS */
function removeStaleGoogleFontLinks(): void {
    if (typeof document === 'undefined') {
        return;
    }
    const stale = document.querySelectorAll<HTMLLinkElement>(
        'link[href*="fonts.googleapis.com"], link[href*="fonts.gstatic.com"], link[data-app-font]',
    );
    stale.forEach((link) => link.remove());
}

type StylesheetInsertAnchor = 'before-bundle' | 'head-end';

function resolveStylesheetAnchor(href: string, skipBaseCss: boolean): StylesheetInsertAnchor {
    if (!skipBaseCss) {
        return 'head-end';
    }
    /* bundle mode  EL0 vendor (jquery-ui, infragistics, spectrum) phải đứng TRƯỚC common.bundle.css */
    if (/\/base(?:-lite)?\.css(?:\?|$)/.test(href)) {
        return 'head-end';
    }
    if (findPrebuiltCommonBundleLink()) {
        return 'before-bundle';
    }
    return 'head-end';
}

function insertStylesheetLink(link: HTMLLinkElement, anchor: StylesheetInsertAnchor): void {
    if (anchor === 'before-bundle') {
        const bundleLink = findPrebuiltCommonBundleLink();
        if (bundleLink?.parentNode) {
            bundleLink.parentNode.insertBefore(link, bundleLink);
            return;
        }
    }
    document.head.appendChild(link);
}

/** ChềEstylesheet load  Ethứ tự cascade: vendor ↁEbundle ↁEL4 */
function appendStylesheetAsync(href: string, skipBaseCss: boolean): Promise<void> {
    const existing = document.querySelector<HTMLLinkElement>(`link[href="${href}"]`);
    if (existing) {
        return existing.sheet
            ? Promise.resolve()
            : new Promise((resolve) => {
                existing.addEventListener('load', () => resolve(), {once: true});
                existing.addEventListener('error', () => resolve(), {once: true});
            });
    }
    const anchor = resolveStylesheetAnchor(href, skipBaseCss);
    return new Promise((resolve) => {
        const link = document.createElement('link');
        link.rel = 'stylesheet';
        link.href = href;
        link.setAttribute('data-hr-style-inject', anchor === 'before-bundle' ? 'l0-vendor' : 'runtime');
        let settled = false;
        const finish = (): void => {
            if (settled) return;
            settled = true;
            clearTimeout(timer);
            resolve();
        };
        link.addEventListener('load', finish, {once: true});
        link.addEventListener('error', finish, {once: true});
        const timer = window.setTimeout(finish, 50);
        insertStylesheetLink(link, anchor);
    });
}

/** L4  Einject inline cuối head sau base.css (luôn là con cuối) */
export function ensurePostBaseInlineStyles(): void {
    if (typeof document === 'undefined') {
        return;
    }
    const styleId = POST_BASE_STYLE_ELEMENT_ID;
    const legacy = document.getElementById(LEGACY_POST_BASE_STYLE_ELEMENT_ID);
    legacy?.remove();

    const existing = document.getElementById(styleId);
    if (existing?.textContent === HR_POST_BASE_INLINE_CSS) {
        if (existing.parentNode === document.head && existing !== document.head.lastElementChild) {
            document.head.appendChild(existing);
        }
        return;
    }
    existing?.remove();
    const style = document.createElement('style');
    style.id = styleId;
    style.setAttribute('data-hr-layer', 'l4-post-base-inline');
    style.setAttribute('data-hr-post-base', POST_BASE_INLINE_RULE_IDS.join(','));
    style.textContent = HR_POST_BASE_INLINE_CSS;
    document.head.appendChild(style);
}

function isBaseStylesInjected(): boolean {
    return typeof window !== 'undefined' && !!(window as any)[INJECT_FLAG];
}

function markBaseStylesInjected(): void {
    if (typeof window !== 'undefined') {
        (window as any)[INJECT_FLAG] = true;
    }
}

/** common.bundle.css 済み  EchềEdọn font cũ (L4 chềEinjectBaseStyles) */
export function prepareStylesWhenPlatformBundlePresent(): void {
    if (!hasPrebuiltCommonBundleCss()) {
        return;
    }
    removeStaleGoogleFontLinks();
}

function isLegacyBaseStylesheet(href: string): boolean {
    return /\/base(?:-lite)?\.css(?:\?|$)/.test(href);
}

export function injectBaseStyles(staticPrefix = VUE_WEB_STATIC): Promise<void> {
    if (isBaseStylesInjected()) {
        removeStaleGoogleFontLinks();
        /* HMR làm lệch cuối head thì xác định lại L4 */
        ensurePostBaseInlineStyles();
        return Promise.resolve();
    }
    markBaseStylesInjected();
    removeStaleGoogleFontLinks();

    const base = staticPrefix.replace(/\/$/, '');
    applyThemeVariant();

    const injectLegacySheets = async (): Promise<void> => {
        const mode = resolveStyleLoadMode();
        const skipBaseCss = mode === 'platform-bundle' || mode === 'vite-inline';
        const sheets = resolveBasicStylesheetUrls(base).filter(
            (href) => !skipBaseCss || !isLegacyBaseStylesheet(href),
        );
        await Promise.all(sheets.map((href) => appendStylesheetAsync(href, skipBaseCss)));
        /* legacy-base migration: base.css + common.bundle overlay (S6 lite). Không dùng khi platform-bundle / vite-inline. */
        if (mode === 'legacy-base') {
            const postSheets = POST_BASE_STYLESHEET_URLS.map((href) =>
                href.startsWith('/common/') ? href : rewriteStaticPrefix(href, base),
            );
            await Promise.all(postSheets.map((href) => appendStylesheetAsync(href, false)));
        }
        ensurePostBaseInlineStyles();
    };

    return injectLegacySheets();
}

/** BềEmặt global window.nts.uk  EregisterNtsUkGlobals tham chiếu, không xóa */
const common_ui_style_load_base_styles = {
    BASIC_STYLESHEETS,
    ensurePostBaseInlineStyles,
    /** Alias tên legacy trên window.nts.uk */
    ensureScrollbarOverride: ensurePostBaseInlineStyles,
    hasPrebuiltCommonBundleCss,
    injectBaseStyles,
    prepareStylesWhenPlatformBundlePresent,
    resolveStyleLoadMode,
};

export {common_ui_style_load_base_styles};
