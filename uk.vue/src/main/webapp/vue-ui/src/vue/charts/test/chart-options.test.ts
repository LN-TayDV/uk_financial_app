/**
 * R-compose-04 â€” createChartOptions ã¯è»¸ãƒ©ãƒ™ãƒ«ãŒåˆ‡ã‚Œãªã„ grid ã‚’ä¿è¨¼ã™ã‚‹ã€‚
 */
import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {CHART_METRICS, resolveChartGrid} from '../chart-defaults';
import {createChartOptions} from '../chart-options';

type Grid = {left: number; right: number; top: number; bottom: number; containLabel: boolean};

function gridOf(option: Record<string, unknown>): Grid {
    return option.grid as Grid;
}

describe('createChartOptions â€” R-compose-04', () => {
    it('containLabel ã¯å¸¸ã« trueï¼ˆç”»é¢ãŒ false ã‚’æ¸¡ã—ã¦ã‚‚ä¸Šæ›¸ãï¼‰', () => {
        const option = createChartOptions({
            grid: {containLabel: false},
            xAxis: {type: 'category', data: ['a']},
            series: [],
        });
        assert.equal(gridOf(option).containLabel, true);
    });

    it('å›žè»¢ãƒ©ãƒ™ãƒ«ã¯ bottom ã«ä½™ç™½ã‚’è‡ªå‹•åŠ ç®—', () => {
        const flat = createChartOptions({xAxis: {type: 'category', data: ['a']}, series: []});
        const rotated = createChartOptions({
            xAxis: {type: 'category', data: ['a'], axisLabel: {rotate: 40}},
            series: [],
        });
        assert.ok(gridOf(rotated).bottom > gridOf(flat).bottom);
    });

    it('ä¸‹éƒ¨å‡¡ä¾‹ã¯ legendReserve åˆ†ã ã‘ bottom ã‚’åºƒã’ã‚‹', () => {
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

    it('ç”»é¢ãŒå°ã•ã™ãŽã‚‹ bottom ã‚’æŒ‡å®šã—ã¦ã‚‚å®‰å…¨å´ã®æœ€å°å€¤ã‚’ä¸‹å›žã‚‰ãªã„', () => {
        const option = createChartOptions({
            grid: {bottom: 0},
            legend: {bottom: 0},
            xAxis: {type: 'category', axisLabel: {rotate: 30}},
            series: [],
        });
        const safe = resolveChartGrid({rotate: 30, legendBottom: true});
        assert.equal(gridOf(option).bottom, safe.bottom);
    });

    it('ç”»é¢ãŒåºƒã„ bottom ã‚’æŒ‡å®šã—ãŸå ´åˆã¯ãã®å€¤ã‚’å°Šé‡', () => {
        const option = createChartOptions({grid: {bottom: 120}, xAxis: {type: 'category'}, series: []});
        assert.equal(gridOf(option).bottom, 120);
    });

    it('left/right/top ã¯ç”»é¢æŒ‡å®šãŒå„ªå…ˆ', () => {
        const option = createChartOptions({grid: {left: 70, top: 4}, series: []});
        assert.equal(gridOf(option).left, 70);
        assert.equal(gridOf(option).top, 4);
    });

    it('axis name ã¯ top/side inset ã‚’å®‰å…¨å´ã« clamp ã™ã‚‹', () => {
        const option = createChartOptions({
            grid: {left: 4, right: 4, top: 4},
            yAxis: {type: 'value', name: 'tá»· â‚«'},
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
                {type: 'value', name: '% dÃ¹ng'},
                {type: 'value', name: 'tá»· â‚«', position: 'right'},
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

    it('è»¸ãƒ»å‡¡ä¾‹ã®ãƒ•ã‚©ãƒ³ãƒˆã¯ density scale ã‚’æ—¢å®šã«ã—ã€ç”»é¢æŒ‡å®šã‚’å£Šã•ãªã„', () => {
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

    it('series/data ã¯ä¸€åˆ‡æ›¸ãæ›ãˆãªã„', () => {
        const series = [{type: 'bar', data: [1, 2, 3]}];
        const option = createChartOptions({xAxis: {type: 'category'}, series});
        assert.deepEqual(option.series, series);
    });
});
