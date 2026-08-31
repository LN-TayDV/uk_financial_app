/**
 * createChartOptions — SoT cho option ECharts trong uk-vue-app (R-compose-04).
 *
 * 画面は grid / fontSize を手書きしない。回転ラベル・下部凡例の余白は自動計算し、
 * `containLabel: true` を強制するので軸ラベルが切れて消えることがない。
 */
import {CHART_METRICS, resolveChartGrid, type ChartGridInput} from './chart-defaults';

type ChartOption = Record<string, unknown>;

export interface CreateChartOptionsInput extends ChartGridInput {
    option: ChartOption;
}

function axisRotate(axis: unknown): number {
    if (!axis || typeof axis !== 'object') return 0;
    const label = (axis as {axisLabel?: {rotate?: number}}).axisLabel;
    return typeof label?.rotate === 'number' ? label.rotate : 0;
}

function hasBottomLegend(option: ChartOption): boolean {
    const legend = option.legend;
    if (!legend || typeof legend !== 'object') return false;
    const {bottom, orient} = legend as {bottom?: unknown; orient?: string};
    return bottom !== undefined || orient === 'horizontal';
}

type Axis = Record<string, unknown>;

function axesOf(axis: unknown): Axis[] {
    if (!axis) return [];
    if (Array.isArray(axis)) {
        return axis.filter((item): item is Axis => !!item && typeof item === 'object');
    }
    return typeof axis === 'object' ? [axis as Axis] : [];
}

function hasAxisName(axis: unknown): boolean {
    return axesOf(axis).some((item) => typeof item.name === 'string' && item.name.trim().length > 0);
}

function hasNamedAxisAt(axis: unknown, position: 'left' | 'right'): boolean {
    return axesOf(axis).some((item) =>
        typeof item.name === 'string'
        && item.name.trim().length > 0
        && (item.position ?? 'left') === position,
    );
}

function withOneAxisDefaults(axis: Axis): Axis {
    const label = (axis.axisLabel ?? {}) as Axis;
    const nameTextStyle = (axis.nameTextStyle ?? {}) as Axis;
    return {
        ...axis,
        axisLabel: {fontSize: CHART_METRICS.axisLabelFontSize, ...label},
        ...(typeof axis.name === 'string' && axis.name.trim().length > 0
            ? {
                nameLocation: axis.nameLocation ?? 'end',
                nameGap: axis.nameGap ?? 8,
                nameTextStyle: {
                    fontSize: 11,
                    overflow: 'break',
                    ...nameTextStyle,
                },
            }
            : {}),
    };
}

function withAxisDefaults(axis: unknown): unknown {
    if (!axis || typeof axis !== 'object') return axis;
    return Array.isArray(axis)
        ? axis.map((item) => (item && typeof item === 'object' ? withOneAxisDefaults(item as Axis) : item))
        : withOneAxisDefaults(axis as Axis);
}

/**
 * Bọc option thô thành option chuẩn UK: grid tính theo rotate/legend, font theo density.
 * Giá trị do màn truyền vào luôn thắng — factory chỉ điền phần thiếu.
 */
export function createChartOptions(input: CreateChartOptionsInput | ChartOption): ChartOption {
    const isWrapped = 'option' in input && typeof (input as CreateChartOptionsInput).option === 'object';
    const {option, ...gridInput} = isWrapped
        ? (input as CreateChartOptionsInput)
        : {option: input as ChartOption};

    const rotate = gridInput.rotate ?? axisRotate(option.xAxis);
    const legendBottom = gridInput.legendBottom ?? hasBottomLegend(option);
    const explicitGrid = (option.grid ?? {}) as Record<string, unknown>;

    const legend = option.legend && typeof option.legend === 'object'
        ? {
            textStyle: {fontSize: CHART_METRICS.legendFontSize},
            ...(option.legend as Record<string, unknown>),
        }
        : option.legend;

    const safeGrid = resolveChartGrid({...gridInput, rotate, legendBottom});
    // 画面が bottom を明示しても、回転ラベル/凡例に必要な最小余白は下回らせない
    const explicitBottom = explicitGrid.bottom;
    const bottom = typeof explicitBottom === 'number'
        ? Math.max(explicitBottom, safeGrid.bottom)
        : explicitBottom ?? safeGrid.bottom;
    const yAxis = option.yAxis;
    const namedAxes = hasAxisName(option.xAxis) || hasAxisName(yAxis);
    const namedYAxisCount = axesOf(yAxis).filter((axis) =>
        typeof axis.name === 'string' && axis.name.trim().length > 0,
    ).length;
    const minTop = namedAxes
        ? (namedYAxisCount >= 2 ? CHART_METRICS.dualAxisNameTopReserve : CHART_METRICS.axisNameTopReserve)
        : safeGrid.top;
    const explicitTop = explicitGrid.top;
    const top = typeof explicitTop === 'number'
        ? Math.max(explicitTop, minTop)
        : explicitTop ?? minTop;
    const left = hasNamedAxisAt(yAxis, 'left')
        ? Math.max(
            typeof explicitGrid.left === 'number' ? explicitGrid.left : safeGrid.left,
            CHART_METRICS.axisNameSideReserve,
        )
        : explicitGrid.left ?? safeGrid.left;
    const right = hasNamedAxisAt(yAxis, 'right')
        ? Math.max(
            typeof explicitGrid.right === 'number' ? explicitGrid.right : safeGrid.right,
            CHART_METRICS.axisNameSideReserve,
        )
        : explicitGrid.right ?? safeGrid.right;

    return {
        ...option,
        ...(legend === undefined ? {} : {legend}),
        ...(option.xAxis === undefined ? {} : {xAxis: withAxisDefaults(option.xAxis)}),
        ...(option.yAxis === undefined ? {} : {yAxis: withAxisDefaults(option.yAxis)}),
        grid: {
            ...safeGrid,
            ...explicitGrid,
            left,
            right,
            top,
            bottom,
            containLabel: true,
        },
    };
}
