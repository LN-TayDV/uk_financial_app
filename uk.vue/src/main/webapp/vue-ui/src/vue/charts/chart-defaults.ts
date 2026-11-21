/**
 * Chart layout metrics — R-compose-04 (11-spatial-density-contract).
 *
 * ECharts は canvas 内に軸ラベル/凡例を描くため、grid inset が足りないとラベルが
 * 切れて消える。画面ごとに grid を手書きせず、この既定値から組み立てる。
 */

export interface ChartGridInset {
    left: number;
    right: number;
    top: number;
    bottom: number;
    containLabel: true;
}

/** UK desktop density — 軸ラベル 10px / 凡例 11px を前提にした余白 */
export const CHART_METRICS = {
    /** grid 基本 inset（containLabel:true なので軸ラベル分は自動で追加される） */
    insetLeft: 8,
    insetRight: 8,
    insetTop: 24,
    insetBottom: 8,
    /** Axis name at `end` lives outside the plotting rect; reserve canvas room. */
    axisNameTopReserve: 40,
    axisNameSideReserve: 48,
    dualAxisNameTopReserve: 48,
    /** 凡例を下に置くときの追加余白 */
    legendReserve: 22,
    /** x 軸ラベルを回転させるときの追加余白（rotate 度あたり） */
    rotateReservePerDeg: 0.55,
    /** チャート pane の最小高さ — これを下回るとラベルが潰れる */
    minHostHeight: 200,
    axisLabelFontSize: 10,
    legendFontSize: 11,
    titleFontSize: 12,
} as const;

export interface ChartGridInput {
    /** x 軸ラベルの回転角（度） */
    rotate?: number;
    /** 下部に凡例を置くか */
    legendBottom?: boolean;
    /** 個別に上書きしたい inset */
    left?: number;
    right?: number;
    top?: number;
    bottom?: number;
}

/**
 * grid inset を算出する。`containLabel` は常に true（R-compose-04 必須）。
 * 回転ラベル・下部凡例の分を bottom に自動加算するので画面側で数値を持たない。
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
