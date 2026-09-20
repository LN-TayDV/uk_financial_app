/**
 * UK spectrum ? lazy load
 */
import {loadScriptOnce} from '../../../load-script';
import {ensureJQueryUi} from '@/jquery-shims/load-jquery-ui';
import {rewriteStaticPrefix, STATIC, VUE_WEB_STATIC} from '../../../static-path';

let spectrumPromise: Promise<void> | null = null;

function ensureSpectrumCss(staticPrefix: string): void {
    if (typeof document === 'undefined') return;
    const href = rewriteStaticPrefix(STATIC.spectrumCss, staticPrefix);
    if (document.querySelector(`link[href="${href}"]`)) return;
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = href;
    document.head.appendChild(link);
}

export function ensureSpectrum(staticPrefix: string = VUE_WEB_STATIC): Promise<void> {
    if (typeof window === 'undefined') return Promise.resolve();
    if (typeof $.fn?.spectrum === 'function') return Promise.resolve();

    if (!spectrumPromise) {
        const base = staticPrefix.replace(/\/$/, '');
        spectrumPromise = ensureJQueryUi(base)
            .then(() => {
                ensureSpectrumCss(base);
                return loadScriptOnce(rewriteStaticPrefix(STATIC.spectrumJs, base));
            })
            .then(() => {
                if (typeof $.fn?.spectrum !== 'function') {
                    throw new Error('UK spectrum failed to initialize');
                }
            });
    }
    return spectrumPromise;
}

export interface NtsSpectrumColor {
    toHexString(): string;
}

/** Bề mặt global công khai */
export const common_ui_colorpicker_load_spectrum = {
    ensureSpectrum,
} as const;
