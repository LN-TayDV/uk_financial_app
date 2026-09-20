/**
 * Náº¡p Ä‘á»™ng ECharts (public/lib/generic/echarts) â€” khÃ´ng bundle npm vÃ o common.bundle.
 * KhuÃ´n: load-cropper.ts / pdf.js vendor script.
 */
import {loadScriptOnce} from '../load-script';
import {STATIC_REL, staticUrl, VUE_WEB_STATIC} from '../static-path';

/** API tá»‘i thiá»ƒu dÃ¹ng bá»Ÿi NtsChart â€” trÃ¡nh import type tá»« npm 'echarts'. */
export interface EChartsInstance {
    setOption(option: Record<string, unknown>, notMerge?: boolean): void;
    resize(): void;
    dispose(): void;
    showLoading(type?: string, opts?: Record<string, unknown>): void;
    hideLoading(): void;
}

export interface EChartsGlobal {
    init(
        dom: HTMLElement,
        theme?: string | object | null,
        opts?: {renderer?: 'canvas' | 'svg'},
    ): EChartsInstance;
    getInstanceByDom(dom: HTMLElement): EChartsInstance | undefined;
}

let loadPromise: Promise<EChartsGlobal> | null = null;

export function ensureEcharts(staticPrefix = VUE_WEB_STATIC): Promise<EChartsGlobal> {
    if (typeof window === 'undefined') {
        return Promise.reject(new Error('ECharts requires browser'));
    }
    const w = window as Window & {echarts?: EChartsGlobal};
    if (w.echarts?.init) {
        return Promise.resolve(w.echarts);
    }

    if (!loadPromise) {
        const jsUrl = staticUrl(STATIC_REL.ECHARTS_JS);
        loadPromise = loadScriptOnce(jsUrl).then(() => {
            if (!w.echarts?.init) {
                throw new Error(
                    `ECharts failed to load from ${jsUrl}. ` +
                        'Run `npm install` (echarts in devDependencies) then `node build/cli/restore-vendor-libs.cjs`, ' +
                        'or copy node_modules/echarts/dist/echarts.min.js â†’ vue-ui/public/lib/generic/echarts/echarts.min.js.',
                );
            }
            return w.echarts;
        });
    }
    return loadPromise!;
}

/** Bá»™ máº·t global cÃ´ng khai (window.nts.uk â€” registerNtsUkGlobals tham chiáº¿u. KhÃ´ng Ä‘Æ°á»£c xÃ³a) */
export const common_ui_charts_load_echarts = {
    ensureEcharts,
} as const;
