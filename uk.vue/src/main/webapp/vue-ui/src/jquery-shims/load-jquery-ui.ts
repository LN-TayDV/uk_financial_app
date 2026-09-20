/**
 * jQuery + jQuery UI â€” lazy load (sau náº¡p dÃ¹ng $() nhÆ° project thÆ°á»ng)
 */
import {installNtsErrorShim} from './nts-error-shim';
import {loadScriptOnce} from '@/vue/load-script';
import {JQUERY_UI_SCRIPTS, rewriteStaticPrefix, VUE_WEB_STATIC} from '@/vue/static-path';
import {viLocale} from '@/locale/vi';

let loadPromise: Promise<void> | null = null;

function isJQueryUiReady(): boolean {
    return typeof window !== 'undefined' && typeof $ !== 'undefined' && typeof $.fn?.sortable === 'function';
}

/** Náº¡p jQuery + jQuery UI 1 láº§n â€” sau Ä‘Ã³ dÃ¹ng global $() */
export function ensureJQueryUi(staticPrefix: string = VUE_WEB_STATIC): Promise<void> {
    if (typeof window === 'undefined') {
        return Promise.resolve();
    }
    if (isJQueryUiReady()) {
        return Promise.resolve();
    }

    if (!loadPromise) {
        const base = staticPrefix.replace(/\/$/, '');
        loadPromise = (async () => {
            for (const rel of JQUERY_UI_SCRIPTS) {
                await loadScriptOnce(rewriteStaticPrefix(rel, base));
            }
            if (typeof jQuery === 'undefined' || typeof $ === 'undefined') {
                throw new Error(viLocale.runtime.jqueryLoadFailed);
            }
            if (!isJQueryUiReady()) {
                throw new Error(viLocale.runtime.jqueryUiLoadFailed);
            }
            installNtsErrorShim();
        })();
    }
    return loadPromise;
}

/** Alias cá»§a ensureJQueryUi */
export const ensureJQuery = ensureJQueryUi;

/** Bá» máº·t global cÃ´ng khai */
export const common_jquery_shims_load_jquery_ui = {
    ensureJQuery,
    ensureJQueryUi,
} as const;
