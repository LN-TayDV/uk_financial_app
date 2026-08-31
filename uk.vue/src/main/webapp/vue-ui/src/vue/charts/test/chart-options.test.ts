/**
 * R-compose-04 — createChartOptions は軸ラベルが切れない grid を保証する。
 */
import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {CHART_METRICS, resolveChartGrid} from '../chart-defaults';
import {createChartOptions} from '../chart-options';

type Grid = {left: number; right: number; top: number; bottom: number; containLabel: boolean};

function gridOf(option: Record<string, unknown>): Grid {
    return option.grid as Grid;
}

describe('createChartOptions — R-compose-04', () => {
    it('containLabel は常に true（画面が false を渡しても上書き）', () => {
        const option = createChartOptions({
            grid: {containLabel: false},
            xAxis: {type: 'category', data: ['a']},
            series: [],
        });
        assert.equal(gridOf(option).containLabel, true);
    });

    it('回転ラベルは bottom に余白を自動加算', () => {
        const flat = createChartOptions({xAxis: {type: 'category', data: ['a']}, series: []});
        const rotated = createChartOptions({
            xAxis: {type: 'category', data: ['a'], axisLabel: {rotate: 40}},
            series: [],
        });
        assert.ok(gridOf(rotated).bottom > gridOf(flat).bottom);
    });

    it('下部凡例は legendReserve 分だけ bottom を広げる', () => {
        const noLegend = createChartOptions({xAxis: {type: 'category'}, series: []});
        const withLegend = createChartOptions({
            legend: {bottom: 0},
            xAxis: {type: 'category'},
            series: [],
        });
        assert.equal(
            gridOf(withLegend).bottom - gridOf(noLegend).bottom,
            CHART_METRICS.legendReserve,
        );
    });

    it('画面が小さすぎる bottom を指定しても安全側の最小値を下回らない', () => {
        const option = createChartOptions({
            grid: {bottom: 0},
            legend: {bottom: 0},
            xAxis: {type: 'category', axisLabel: {rotate: 30}},
            series: [],
        });
        const safe = resolveChartGrid({rotate: 30, legendBottom: true});
        assert.equal(gridOf(option).bottom, safe.bottom);
    });

    it('画面が広い bottom を指定した場合はその値を尊重', () => {
        const option = createChartOptions({grid: {bottom: 120}, xAxis: {type: 'category'}, series: []});
        assert.equal(gridOf(option).bottom, 120);
    });

    it('left/right/top は画面指定が優先', () => {
        const option = createChartOptions({grid: {left: 70, top: 4}, series: []});
        assert.equal(gridOf(option).left, 70);
        assert.equal(gridOf(option).top, 4);
    });

    it('axis name は top/side inset を安全側に clamp する', () => {
        const option = createChartOptions({
            grid: {left: 4, right: 4, top: 4},
            yAxis: {type: 'value', name: 'tỷ ₫'},
            series: [],
        });
        assert.equal(gridOf(option).top, CHART_METRICS.axisNameTopReserve);
        assert.equal(gridOf(option).left, CHART_METRICS.axisNameSideReserve);
        assert.equal(gridOf(option).right, 4);
    });

    it('dual-Y axis names reserve both sides and additional top space', () => {
        const option = createChartOptions({
            grid: {left: 4, right: 4, top: 4},
            yAxis: [
                {type: 'value', name: '% dùng'},
                {type: 'value', name: 'tỷ ₫', position: 'right'},
            ],
            series: [],
        });
        assert.equal(gridOf(option).top, CHART_METRICS.dualAxisNameTopReserve);
        assert.equal(gridOf(option).left, CHART_METRICS.axisNameSideReserve);
        assert.equal(gridOf(option).right, CHART_METRICS.axisNameSideReserve);
    });

    it('axis names receive readable defaults without overriding screen values', () => {
        const option = createChartOptions({
            yAxis: {
                type: 'value',
                name: '%',
                nameTextStyle: {fontSize: 14},
            },
            series: [],
        });
        const yAxis = option.yAxis as {
            nameLocation: string;
            nameGap: number;
            nameTextStyle: {fontSize: number; overflow: string};
        };
        assert.equal(yAxis.nameLocation, 'end');
        assert.equal(yAxis.nameGap, 8);
        assert.equal(yAxis.nameTextStyle.fontSize, 14);
        assert.equal(yAxis.nameTextStyle.overflow, 'break');
    });

    it('軸・凡例のフォントは density scale を既定にし、画面指定を壊さない', () => {
        const option = createChartOptions({
            legend: {bottom: 0},
            xAxis: {type: 'category', axisLabel: {fontSize: 14}},
            yAxis: {type: 'value'},
            series: [],
        });
        const xAxis = option.xAxis as {axisLabel: {fontSize: number}};
        const yAxis = option.yAxis as {axisLabel: {fontSize: number}};
        const legend = option.legend as {textStyle: {fontSize: number}};
        assert.equal(xAxis.axisLabel.fontSize, 14);
        assert.equal(yAxis.axisLabel.fontSize, CHART_METRICS.axisLabelFontSize);
        assert.equal(legend.textStyle.fontSize, CHART_METRICS.legendFontSize);
    });

    it('series/data は一切書き換えない', () => {
        const series = [{type: 'bar', data: [1, 2, 3]}];
        const option = createChartOptions({xAxis: {type: 'category'}, series});
        assert.deepEqual(option.series, series);
    });
});
