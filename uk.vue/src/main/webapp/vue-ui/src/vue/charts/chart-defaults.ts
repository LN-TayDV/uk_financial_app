/**
 * Chart layout metrics â€” R-compose-04 (11-spatial-density-contract).
 *
 * ECharts ã¯ canvas å†…ã«è»¸ãƒ©ãƒ™ãƒ«/å‡¡ä¾‹ã‚’æããŸã‚ã€grid inset ãŒè¶³ã‚Šãªã„ã¨ãƒ©ãƒ™ãƒ«ãŒ
 * åˆ‡ã‚Œã¦æ¶ˆãˆã‚‹ã€‚ç”»é¢ã”ã¨ã« grid ã‚’æ‰‹æ›¸ãã›ãšã€ã“ã®æ—¢å®šå€¤ã‹ã‚‰çµ„ã¿ç«‹ã¦ã‚‹ã€‚
 */

export interface ChartGridInset {
    left: number;
    right: number;
    top: number;
    bottom: number;
    containLabel: true;
}

/** UK desktop density â€” è»¸ãƒ©ãƒ™ãƒ« 10px / å‡¡ä¾‹ 11px ã‚’å‰æã«ã—ãŸä½™ç™½ */
export const CHART_METRICS = {
    /** grid åŸºæœ¬ insetï¼ˆcontainLabel:true ãªã®ã§è»¸ãƒ©ãƒ™ãƒ«åˆ†ã¯è‡ªå‹•ã§è¿½åŠ ã•ã‚Œã‚‹ï¼‰ */
    insetLeft: 8,
    insetRight: 8,
    insetTop: 24,
    insetBottom: 8,
    /** Axis name at `end` lives outside the plotting rect; reserve canvas room. */
    axisNameTopReserve: 40,
    axisNameSideReserve: 48,
    dualAxisNameTopReserve: 48,
    /** å‡¡ä¾‹ã‚’ä¸‹ã«ç½®ãã¨ãã®è¿½åŠ ä½™ç™½ */
    legendReserve: 22,
    /** x è»¸ãƒ©ãƒ™ãƒ«ã‚’å›žè»¢ã•ã›ã‚‹ã¨ãã®è¿½åŠ ä½™ç™½ï¼ˆrotate åº¦ã‚ãŸã‚Šï¼‰ */
    rotateReservePerDeg: 0.55,
    /** ãƒãƒ£ãƒ¼ãƒˆ pane ã®æœ€å°é«˜ã• â€” ã“ã‚Œã‚’ä¸‹å›žã‚‹ã¨ãƒ©ãƒ™ãƒ«ãŒæ½°ã‚Œã‚‹ */
    minHostHeight: 200,
    axisLabelFontSize: 10,
    legendFontSize: 11,
    titleFontSize: 12,
} as const;

export interface ChartGridInput {
    /** x è»¸ãƒ©ãƒ™ãƒ«ã®å›žè»¢è§’ï¼ˆåº¦ï¼‰ */
    rotate?: number;
    /** ä¸‹éƒ¨ã«å‡¡ä¾‹ã‚’ç½®ãã‹ */
    legendBottom?: boolean;
    /** å€‹åˆ¥ã«ä¸Šæ›¸ãã—ãŸã„ inset */
    left?: number;
    right?: number;
    top?: number;
    bottom?: number;
}

/**
 * grid inset ã‚’ç®—å‡ºã™ã‚‹ã€‚`containLabel` ã¯å¸¸ã« trueï¼ˆR-compose-04 å¿…é ˆï¼‰ã€‚
 * å›žè»¢ãƒ©ãƒ™ãƒ«ãƒ»ä¸‹éƒ¨å‡¡ä¾‹ã®åˆ†ã‚’ bottom ã«è‡ªå‹•åŠ ç®—ã™ã‚‹ã®ã§ç”»é¢å´ã§æ•°å€¤ã‚’æŒãŸãªã„ã€‚
 */
export function resolveChartGrid(input: ChartGridInput = {}): ChartGridInset {
    const rotate = Math.abs(input.rotate ?? 0);
    const rotateReserve = rotate > 0 ? Math.round(rotate * CHART_METRICS.rotateReservePerDeg) : 0;
    const legendReserve = input.legendBottom ? CHART_METRICS.legendReserve : 0;
    return {
        left: input.left ?? CHART_METRICS.insetLeft,
        right: input.right ?? CHART_METRICS.insetRight,
        top: input.top ?? CHART_METRICS.insetTop,
        bottom: input.bottom ?? CHART_METRICS.insetBottom + rotateReserve + legendReserve,
        containLabel: true,
    };
}
