/**
 * finoraScenario — scenario-overlay merge logic for `FinoraChart`.
 *
 * The base chart option comes from the view (an `EChartsOption`). A scenario is
 * a named overlay: one or more series drawn on top of the base series so a
 * viewer can compare base case vs an alternative (e.g. FCFF at WACC ± 100 bps,
 * a downside revenue path). The merge is pure and returns a NEW option — the
 * inputs are never mutated — so it is trivially unit-testable without a chart
 * instance.
 */
import type {EChartsOption, SeriesOption} from 'echarts'

export interface ScenarioSeries {
    /** Human-readable scenario name (used for legend / label, e.g. "WACC +100 bps"). */
    name: string
    /** i18n aria label; falls back to `name`. */
    ariaLabel?: string
    /** Series to overlay. May be a single series or a group. */
    series: SeriesOption | SeriesOption[]
    /** Fixed line / series colour. Defaults to a dashed style so overlays read distinctly. */
    color?: string
}

function clone<T>(value: T): T {
    if (value === undefined || value === null) return value
    return JSON.parse(JSON.stringify(value)) as T
}

function withName(series: SeriesOption, name: string): SeriesOption {
    const s: SeriesOption = clone(series) ?? ({} as SeriesOption)
    s.name = name
    return s
}

function withOverlayStyle(series: SeriesOption, name: string, color?: string): SeriesOption {
    const s = withName(series, name)
    // Overlay series: dashed line + lighter colour so the base case stays dominant.
    if (s.type === 'line') {
        s.lineStyle = {...(s.lineStyle as object | undefined), type: 'dashed', ...(color ? {color} : {})}
    } else if (s.type === 'bar' || s.type === 'pie') {
        s.itemStyle = {...(s.itemStyle as object | undefined), ...(color ? {color, opacity: 0.55} : {opacity: 0.55})}
    }
    return s
}

/**
 * Merge a scenario's overlay series into a base option.
 *
 * - Appends (never replaces) the scenario series to `option.series`.
 * - If `option.legend` exists, the scenario name is added to `legend.data`
 *   (deduplicated) so the overlay is legend-identifiable.
 * - `scenario = null` returns a shallow-cloned base (still non-mutating).
 */
export function mergeScenarioOption(
    base: EChartsOption,
    scenario: ScenarioSeries | null
): EChartsOption {
    const merged: EChartsOption = {...base}
    merged.series = [
        ...(Array.isArray(base.series) ? base.series : base.series ? [base.series] : []),
    ]

    if (!scenario) return merged

    const overlaySeries: SeriesOption[] = Array.isArray(scenario.series)
        ? scenario.series
        : [scenario.series]
    for (const s of overlaySeries) {
        merged.series.push(withOverlayStyle(s, scenario.name, scenario.color))
    }

    if (merged.legend && Array.isArray((merged.legend as {data?: unknown[]}).data)) {
        // Clone the legend before touching it — the base option's legend object is
        // shared with the caller through the shallow spread above.
        const baseLegend = merged.legend as {data: string[]}
        const legend = {...baseLegend, data: [...baseLegend.data]}
        if (!legend.data.includes(scenario.name)) legend.data.push(scenario.name)
        merged.legend = legend
    }

    return merged
}
