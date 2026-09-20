/**
 * TGrid layout metrics â€Etgrid/theme/_tgrid-spacing.scss ã® CSS å¤‰æ•°ã¨åŒæœŸ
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

/** uk-vue-app â€Etgrid-uk-app.scss ã® --tg-* ã¨åŒæœŸ */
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

/** å®Ÿè¡Œæ™‚ â€Ehtml.uk-vue-app ãªã‚Euk-app metricsã€ãã‚Œä»¥å¤Elegacy */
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
