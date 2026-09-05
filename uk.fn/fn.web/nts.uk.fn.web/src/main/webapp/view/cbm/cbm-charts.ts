/**
 * CBM Wave 11 — CHARTDAT → nts-chart options (Excel-validated series; no hardcoded invent).
 */
import chartsJson from './charts.wave10.json';
import {translateCbmChartTitle, translateCbmSeriesName} from './cbm-i18n';

export type ChartSeries = {
    row: number;
    name: string;
    values: Array<number | null>;
    role?: string;
    a1Keys?: string[];
};

export type CbmChart = {
    id: string;
    excelName: string;
    screen: string;
    sheet: string;
    title: string;
    chartType: string;
    categories: string[];
    series: ChartSeries[];
    chartId?: string;
};

export type CbmChartsBundle = {
    schemaVersion: string;
    screenIndex: Record<string, string[]>;
    charts: CbmChart[];
    excluded?: Array<{ kind: string; reason?: string; ids?: string[] }>;
    counts?: { charts: number; screens: number; productChartsheets?: number };
};

export const chartsBundle = chartsJson as CbmChartsBundle;

export function chartsForScreen(path: string): CbmChart[] {
    const ids = chartsBundle.screenIndex[path] ?? [];
    const byId = new Map(chartsBundle.charts.map((c) => [c.id, c]));
    return ids
        .map((id) => byId.get(id))
        .filter((c): c is CbmChart => !!c)
        .map((c) => ({...c, title: translateCbmChartTitle(c.title)}));
}

/** Overlay engine chartMetrics (`chart_<id>_r<row>`) when finite. */
export function overlayEngineSeries(
    chart: CbmChart,
    getSeries: (metricId: string) => number[],
): CbmChart {
    const series = chart.series.map((s) => {
        const live = getSeries(`chart_${chart.id}_r${s.row}`);
        if (live.length === s.values.length && live.every((v) => Number.isFinite(v))) {
            return {...s, values: live};
        }
        return s;
    });
    return {...chart, series};
}

/** Build ECharts option for nts-chart. */
export function chartToOption(chart: CbmChart): Record<string, unknown> {
    const cats = chart.categories;
    const isCombo = chart.chartType === 'combo';
    const legend = chart.series.map((s) => translateCbmSeriesName(s.name));
    const series = chart.series.map((s) => {
        const type = isCombo ? (s.role === 'bar' ? 'bar' : 'line') : 'line';
        return {
            name: translateCbmSeriesName(s.name),
            type,
            data: s.values.map((v) => (v == null || !Number.isFinite(v) ? null : v)),
            smooth: type === 'line',
            ...(type === 'bar' ? {barMaxWidth: 18} : {}),
        };
    });
    return {
        grid: {left: 56, right: 16, top: 40, bottom: 36, containLabel: true},
        tooltip: {trigger: 'axis'},
        legend: {top: 4, type: 'scroll', data: legend, textStyle: {fontSize: 11}},
        xAxis: {type: 'category', data: cats},
        yAxis: {type: 'value', scale: true, splitNumber: 4},
        series,
    };
}
