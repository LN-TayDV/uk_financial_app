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

/** vue.web / public/lib â€Edanh sÃ¡ch BASIC URL (runtime cÃ³ thá»Ethay S6 lite qua resolveBasicStylesheetUrls) */
export const BASIC_STYLESHEETS = BASIC_STYLESHEET_URLS;

const INJECT_FLAG = '__hrBaseStylesInjected';

const BUNDLE_CSS_SELECTOR = 'link[href*="common.bundle.css"]';

/** HTML Ä‘Ã£ cÃ³ common.bundle.css (dev/prod screen) */
export function hasPrebuiltCommonBundleCss(): boolean {
    if (typeof document === 'undefined') {
        return false;
    }
    return !!document.querySelector(BUNDLE_CSS_SELECTOR);
}

/** Vite dev â€EtrÃ¡nh import.meta trá»±c tiáº¿p (tsc CommonJS ui-test khÃ´ng parse Ä‘Æ°á»£c) */
function isViteDevRuntime(): boolean {
    try {
        const im = (0, eval)('import.meta');
        return !!im?.env?.DEV;
    } catch {
        return false;
    }
}

/**
 * Cháº¿ Ä‘á»Eload CSS platform â€Exem STYLE_LOAD_MODES trong style-stack.ts.
 * Chá»EinjectBaseStyles() quyáº¿t Ä‘á»‹nh L0/L4; L1â€“L3 Ä‘áº¿n tá»« bundle link hoáº·c Vite import index.scss.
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

/** Gá»¡ link Google Fonts tá»« build cÅ© â€ECJK ~30 woff2 trong 1 CSS */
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
    /* bundle mode â€EL0 vendor (jquery-ui, infragistics, spectrum) pháº£i Ä‘á»©ng TRÆ¯á»šC common.bundle.css */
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

/** Chá»Estylesheet load â€Ethá»© tá»± cascade: vendor â†Ebundle â†EL4 */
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

/** L4 â€Einject inline cuá»‘i head sau base.css (luÃ´n lÃ  con cuá»‘i) */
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

/** common.bundle.css æ¸ˆã¿ â€Echá»Edá»n font cÅ© (L4 chá»EinjectBaseStyles) */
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
        /* HMR lÃ m lá»‡ch cuá»‘i head thÃ¬ xÃ¡c Ä‘á»‹nh láº¡i L4 */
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
        /* legacy-base migration: base.css + common.bundle overlay (S6 lite). KhÃ´ng dÃ¹ng khi platform-bundle / vite-inline. */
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

/** Bá»Emáº·t global window.nts.uk â€EregisterNtsUkGlobals tham chiáº¿u, khÃ´ng xÃ³a */
const common_ui_style_load_base_styles = {
    BASIC_STYLESHEETS,
    ensurePostBaseInlineStyles,
    /** Alias tÃªn legacy trÃªn window.nts.uk */
    ensureScrollbarOverride: ensurePostBaseInlineStyles,
    hasPrebuiltCommonBundleCss,
    injectBaseStyles,
    prepareStylesWhenPlatformBundlePresent,
    resolveStyleLoadMode,
};

export {common_ui_style_load_base_styles};
