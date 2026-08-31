/**
 * TGrid layout metrics  Etgrid/theme/_tgrid-spacing.scss の CSS 変数と同期
 */

export interface TGridThemeMetrics {
    bodyRowHeight: number;
    headerHeight: number;
    sumHeight: number;
    gridDistance: number;
}

/** legacy base.web 1:1 */
export const TGRID_LEGACY_METRICS: TGridThemeMetrics = {
    bodyRowHeight: 30,
    headerHeight: 40,
    sumHeight: 27,
    gridDistance: 1,
};

/** uk-vue-app  Etgrid-uk-app.scss の --tg-* と同期 */
export const TGRID_UK_APP_METRICS: TGridThemeMetrics = {
    bodyRowHeight: 30,
    headerHeight: 40,
    sumHeight: 27,
    gridDistance: 1,
};

export function isUkVueAppDocument(): boolean {
    return typeof document !== 'undefined'
        && document.documentElement.classList.contains('uk-vue-app');
}

/** 実行時  Ehtml.uk-vue-app なめEuk-app metrics、それ以夁Elegacy */
export function getTGridThemeMetrics(): TGridThemeMetrics {
    return isUkVueAppDocument() ? TGRID_UK_APP_METRICS : TGRID_LEGACY_METRICS;
}

export function getDefaultBodyRowHeight(): number {
    return getTGridThemeMetrics().bodyRowHeight;
}

export function getDefaultHeaderHeight(): number {
    return getTGridThemeMetrics().headerHeight;
}

export function getDefaultSumHeight(): number {
    return getTGridThemeMetrics().sumHeight;
}

export function getDefaultGridDistance(): number {
    return getTGridThemeMetrics().gridDistance;
}
