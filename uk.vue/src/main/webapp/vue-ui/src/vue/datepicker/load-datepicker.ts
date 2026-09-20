/**
 * Náº¡p UK bootstrap-datepicker (cáº§n datepicker-ko-ext)
 */
import {loadScriptOnce} from '../load-script';
import {ensureJQueryUi} from '@/jquery-shims/load-jquery-ui';
import {DATEPICKER_LANGUAGE} from './datepicker-locale';
import {rewriteStaticPrefix, STATIC, VUE_WEB_STATIC} from '../static-path';

let loadPromise: Promise<void> | null = null;

function isUkDatepickerReady(): boolean {
    if (typeof $ === 'undefined' || !$.fn) return false;
    const dp = ($.fn as { datepicker?: { languages?: Record<string, any> } }).datepicker;
    return Boolean(dp?.languages?.[DATEPICKER_LANGUAGE]);
}

export function ensureDatepicker(staticPrefix: string = VUE_WEB_STATIC): Promise<void> {
    if (typeof window === 'undefined') {
        return Promise.resolve();
    }
    if (isUkDatepickerReady()) {
        return Promise.resolve();
    }

    if (!loadPromise) {
        const base: string = staticPrefix.replace(/\/$/, '');
        loadPromise = ensureJQueryUi(base)
            .then(() => loadScriptOnce(rewriteStaticPrefix(STATIC.datepicker, base)))
            .then(() => loadScriptOnce(rewriteStaticPrefix(STATIC.datepickerVi, base)))
            .then(() => {
                if (!isUkDatepickerReady()) {
                    throw new Error(`UK datepicker (${DATEPICKER_LANGUAGE}) failed to initialize`);
                }
            });
    }

    return loadPromise;
}

/** Chain jQuery UK datepicker â€Esau ensureDatepicker() cÃ¹ng kiá»ƒu $() */
export type NtsDatepickerJQueryInstance = JQuery;

export const common_ui_datepicker_load_datepicker = {
    ensureDatepicker,
    isUkDatepickerReady,
} as const;
