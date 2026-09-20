/**
 * Asset tÄ©nh vue.web â€EdÆ°á»›i public/lib (jQuery / spectrum / base.css / nittsu icons)
 * Máº·c Ä‘á»‹nh: public/lib â†EURL /lib/*
 *
 * KÃªnh load (xem STYLE_LOAD_MODES cho CSS):
 *   â€¢ Dev Vite: hub-common-dev-plugin â†Evue-ui/public/lib
 *   â€¢ Prod Spring: arc.fe.common.dir/vue-ui/public/lib (WebStaticResourceConfiguration)
 *   â€¢ Prod WAR classpath: /common/vue-ui/public/lib (fallback)
 *   â€¢ KhÃ´i phá»¥c ná»™i dung: npm postinstall â†Erestore-nittsu-lib.cjs (base.web / UK_NITTSU_LIB_SOURCE)
 */

/** Path tÆ°Æ¡ng Ä‘á»‘i dÆ°á»›i public/lib â€Eproduction cÄƒn theo CDN / root WAR */
export const VUE_WEB_STATIC = '/lib';

/**
 * Path tÆ°Æ¡ng Ä‘á»‘i tá»« base.web/lib/ â†Eháº±ng khá»›p bá»EtrÃ­ public/lib
 * Má»—i key STATIC_REL lÃ  path tÆ°Æ¡ng Ä‘á»‘i tá»« public/lib
 */
export const STATIC_REL = {
    JQUERY: 'generic/jquery/jquery.min.js',
    JQUERY_UI_JS: 'generic/jqueryui/jquery-ui.min.js',
    JQUERY_UI_CSS: 'generic/jqueryui/jquery-ui.css',
    DATEPICKER_JS: 'generic/jquery/datepicker.js',
    DATEPICKER_VI: 'generic/jquery/datepicker.vi-VN.js',
    SPECTRUM_JS: 'generic/spectrum/spectrum.js',
    SPECTRUM_CSS: 'generic/spectrum/spectrum.css',
    INFRAGISTICS_CSS: 'generic/igniteui/css/structure/infragistics.css',
    BASE_CSS: 'nittsu/ui/style/stylesheets/base.css',
    /** S6 lite â€EL0 rebuild tá»« base-s6-lite.scss (Ä‘á»Ekiá»ƒm tra) */
    BASE_CSS_LITE: 'nittsu/ui/style/stylesheets/base-lite.css',
    ICONS_DIR: 'nittsu/ui/style/stylesheets/images/icons',
    ICONS_NUMBERED_DIR: 'nittsu/ui/style/stylesheets/images/icons/numbered',
    CROPPER_JS: 'generic/cropper/cropper.min.js',
    CROPPER_CSS: 'generic/cropper/cropper.min.css',
    /** ECharts â€” loaded on demand by NtsChart (not in common.bundle) */
    ECHARTS_JS: 'generic/echarts/echarts.min.js',
} as const;

/** CSS theme chuáº©n uk.fn â€Echá»Einject POST_BASE á»Elegacy-base (xem STYLE_LOAD_MODES) */
export const APP_THEME_CSS = '/common/screen-runtime/dist-runtime/common.bundle.css';

/** Path tÆ°Æ¡ng Ä‘á»‘i â†EURL /lib/... */
export function staticUrl(relativePath: string): string {
    const p = relativePath.replace(/^\//, '');
    return `${VUE_WEB_STATIC}/${p}`;
}

/** Viáº¿t láº¡i URL báº±ng prefix tÄ©nh (vd: CDN / WAR khÃ¡c) */
export function rewriteStaticPrefix(url: string, staticPrefix = VUE_WEB_STATIC): string {
    const base = staticPrefix.replace(/\/$/, '');
    return url.replace(VUE_WEB_STATIC, base);
}

/** URL dÃ¹ng thÆ°á»ng xuyÃªn â€EinjectBaseStyles v.v. */
export const STATIC = {
    jquery: staticUrl(STATIC_REL.JQUERY),
    jqueryUiJs: staticUrl(STATIC_REL.JQUERY_UI_JS),
    jqueryUiCss: staticUrl(STATIC_REL.JQUERY_UI_CSS),
    datepicker: staticUrl(STATIC_REL.DATEPICKER_JS),
    datepickerVi: staticUrl(STATIC_REL.DATEPICKER_VI),
    spectrumJs: staticUrl(STATIC_REL.SPECTRUM_JS),
    spectrumCss: staticUrl(STATIC_REL.SPECTRUM_CSS),
    infragisticsCss: staticUrl(STATIC_REL.INFRAGISTICS_CSS),
    baseCss: staticUrl(STATIC_REL.BASE_CSS),
    baseCssLite: staticUrl(STATIC_REL.BASE_CSS_LITE),
} as const;

const S6_LITE_ENV_KEY = 'UK_FN_S6_LITE_BASE';

function queryFlagEnabled(value: string | null): boolean {
    return value === '1' || value === 'true';
}

/** S6 lite base.css â€Ebáº­t qua URL / DevTools / __viewContext.env */
export function useS6LiteBaseCss(): boolean {
    if (typeof window !== 'undefined') {
        const w = window as Window & { __UK_FN_S6_LITE_BASE__?: boolean };
        if (w.__UK_FN_S6_LITE_BASE__ === true) {
            return true;
        }
        try {
            const params = new URLSearchParams(window.location.search);
            if (queryFlagEnabled(params.get('s6lite'))) {
                return true;
            }
        } catch {
            /* SSR / file:// */
        }
        try {
            if (queryFlagEnabled(window.sessionStorage.getItem(S6_LITE_ENV_KEY))) {
                return true;
            }
        } catch {
            /* private mode */
        }
    }
    try {
        if (typeof __viewContext !== 'undefined' && __viewContext.env?.[S6_LITE_ENV_KEY] === 'true') {
            return true;
        }
    } catch {
        /* Host chÆ°a inject */
    }
    return false;
}

/** Giá»¯ demo URL ?s6lite=1 trong sessionStorage (lite L0 sau chuyá»ƒn mÃ n) */
export function persistS6LiteFromQuery(): void {
    if (typeof window === 'undefined') {
        return;
    }
    try {
        const params = new URLSearchParams(window.location.search);
        if (queryFlagEnabled(params.get('s6lite'))) {
            window.sessionStorage.setItem(S6_LITE_ENV_KEY, 'true');
            (window as Window & { __UK_FN_S6_LITE_BASE__?: boolean }).__UK_FN_S6_LITE_BASE__ = true;
        }
    } catch {
        /* noop */
    }
}

/** Thay URL base.css trong máº£ng BASIC báº±ng base-lite.css (kiá»ƒm tra S6) */
export function resolveBasicStylesheetUrls(
    staticPrefix = VUE_WEB_STATIC,
    useLite = useS6LiteBaseCss(),
): string[] {
    const base = staticPrefix.replace(/\/$/, '');
    return BASIC_STYLESHEET_URLS.map((href) => {
        const rewritten = rewriteStaticPrefix(href, base);
        if (useLite && href === STATIC.baseCss) {
            return rewriteStaticPrefix(STATIC.baseCssLite, base);
        }
        return rewritten;
    });
}

export const ICON_BASE = staticUrl(STATIC_REL.ICONS_DIR);

export const NUMBERED_ICON_BASE = staticUrl(STATIC_REL.ICONS_NUMBERED_DIR);

/** Icon Ä‘Ã¡nh sá»Eâ€EtÆ°Æ¡ng Ä‘Æ°Æ¡ng base.web icon-ko-ext (HTTP tá»« /lib/...) */
export function numberedIconUrl(num: number | string, extension = '.svg'): string {
    const id = String(num ?? '').trim();
    if (!id) {
        return '';
    }
    let file = `${id}${extension.startsWith('.') ? extension : `.${extension}`}`;
    if (id === '162' || id === '362') {
        file += '?v=1';
    }
    return `${NUMBERED_ICON_BASE}/${file}`;
}

/** jQuery + jQuery UI â€EdÃ¹ng cho sortable / legacy widgets */
export const JQUERY_UI_SCRIPTS = [STATIC.jquery, STATIC.jqueryUiJs] as const;

/** Script datepicker â€Eload-datepicker.ts tham chiáº¿u STATIC */
export const DATEPICKER_SCRIPTS = [STATIC.datepicker, STATIC.datepickerVi] as const;

/** Danh sÃ¡ch StyleFile BASIC â€Eload-base-styles.ts */
export const BASIC_STYLESHEET_URLS = [
    STATIC.jqueryUiCss,
    STATIC.infragisticsCss,
    STATIC.baseCss,
    STATIC.spectrumCss,
] as const;

/** Äá»c sau base.css â€Ecá»EÄ‘á»‹nh mÃ u UK legacy báº±ng theme HR */
export const POST_BASE_STYLESHEET_URLS = [APP_THEME_CSS] as const;

/** Bá»Emáº·t global cÃ´ng khai (window.nts.uk â€EÄ‘Æ°á»£c registerNtsUkGlobals tham chiáº¿u. KhÃ´ng Ä‘Æ°á»£c xÃ³a) */
export const common_ui_static_path = {
    BASIC_STYLESHEET_URLS,
    DATEPICKER_SCRIPTS,
    ICON_BASE,
    JQUERY_UI_SCRIPTS,
    NUMBERED_ICON_BASE,
    STATIC,
    STATIC_REL,
    VUE_WEB_STATIC,
    numberedIconUrl,
    persistS6LiteFromQuery,
    resolveBasicStylesheetUrls,
    rewriteStaticPrefix,
    staticUrl,
    useS6LiteBaseCss,
} as const;
