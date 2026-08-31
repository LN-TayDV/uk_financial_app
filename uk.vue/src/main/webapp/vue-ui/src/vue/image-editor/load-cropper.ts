/**
 * N?p ??ng Cropper.js (base.web generic/cropper)
 */
import {loadScriptOnce} from '../load-script';
import {STATIC_REL, staticUrl, VUE_WEB_STATIC} from '../static-path';

export interface CropperInstance {
    getData(rounded?: boolean): { x: number; y: number; width: number; height: number; rotate: number };

    destroy(): void;

    clear(): void;
}

export type CropperConstructor = new (
    element: HTMLImageElement,
    options?: Record<string, any>,
) => CropperInstance;

let loadPromise: Promise<CropperConstructor> | null = null;

function injectCropperCss(staticPrefix = VUE_WEB_STATIC): void {
    if (typeof document === 'undefined') return;
    const href = `${staticPrefix.replace(/\/$/, '')}/${STATIC_REL.CROPPER_CSS.replace(/^\//, '')}`;
    if (document.querySelector(`link[data-uk-cropper="${href}"]`)) return;
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = href;
    link.setAttribute('data-uk-cropper', href);
    document.head.appendChild(link);
}

export function ensureCropper(staticPrefix = VUE_WEB_STATIC): Promise<CropperConstructor> {
    if (typeof window === 'undefined') {
        return Promise.reject(new Error('Cropper requires browser'));
    }
    const w = window as Window & { Cropper?: CropperConstructor };
    if (w.Cropper) return Promise.resolve(w.Cropper);

    if (!loadPromise) {
        injectCropperCss(staticPrefix);
        const jsUrl = staticUrl(STATIC_REL.CROPPER_JS);
        loadPromise = loadScriptOnce(jsUrl).then(() => {
            if (!w.Cropper) {
                throw new Error('Cropper.js failed to load');
            }
            return w.Cropper;
        });
    }
    return loadPromise!;
}

/** B? m?t global cong khai (window.nts.uk ? ???c registerNtsUkGlobals tham chi?u. Khong ???c xoa) */
export const common_ui_image_editor_load_cropper = {
    ensureCropper,
} as const;
