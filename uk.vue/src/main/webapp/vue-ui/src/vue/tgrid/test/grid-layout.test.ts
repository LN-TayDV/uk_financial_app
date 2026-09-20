import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {GRID_DISTANCE, PAGE_HEIGHT} from '../constants';
import {
    calcBodyHeight,
    calcBottomBandWidth,
    calcColumnsWidth,
    calcFittedBodyHeight,
    calcPagingTop,
    calcSheetTop,
    calcSummaryTop,
    parseColumnWidth,
    parseSizePx,
    summaryPaneWrapperStyle,
    wrapperPaneStyle,
} from '../grid-layout';

describe('parseColumnWidth / parseSizePx', () => {
    it('parse numeric and px strings', () => {
        assert.equal(parseColumnWidth(120), 120);
        assert.equal(parseColumnWidth('90px'), 90);
        assert.equal(parseColumnWidth(undefined), 80);
        assert.equal(parseColumnWidth('bad'), 80);
        assert.equal(parseSizePx('200px', 100), 200);
        assert.equal(parseSizePx(undefined, 100), 100);
    });
});

describe('calcColumnsWidth', () => {
    it('sum widths with hidden and group', () => {
        const w = calcColumnsWidth([
            {key: 'a', width: 50},
            {key: 'h', width: 99, hidden: true},
            {key: 'g', group: [{key: 'b', width: 30}, {key: 'c', width: 20}]},
        ]);
        assert.equal(w, 100);
    });
});

describe('layout calc functions', () => {
    it('calcBodyHeight', () => {
        assert.equal(calcBodyHeight(400, 40), 360);
    });

    it('calcFittedBodyHeight  â€” subtract chrome height', () => {
        const body = calcFittedBodyHeight(500, 40, PAGE_HEIGHT, 45, 27);
        assert.equal(body, 500 - 40 - GRID_DISTANCE - PAGE_HEIGHT - 45 - 27);
    });

    it('calcSummaryTop / calcPagingTop / calcSheetTop', () => {
        const h = 300;
        const scroll = 17;
        const sum = 27;
        assert.equal(calcSummaryTop(h, scroll, sum), h + GRID_DISTANCE - scroll - sum);
        assert.equal(calcPagingTop(h), h + GRID_DISTANCE);
        assert.equal(calcSheetTop(h, true, PAGE_HEIGHT), h + GRID_DISTANCE + PAGE_HEIGHT);
        assert.equal(calcSheetTop(h, false, PAGE_HEIGHT), h + GRID_DISTANCE);
    });

    it('calcBottomBandWidth  â€” add gap when fixed columns exist', () => {
        assert.equal(calcBottomBandWidth(500, 100, 200, 17, true), Math.min(500, 100 + 200 + 1) + 17);
        assert.equal(calcBottomBandWidth(500, 0, 200, 17, false), Math.min(500, 200) + 17);
    });
});

describe('wrapperPaneStyle', () => {
    it('build base styles', () => {
        const style = wrapperPaneStyle({top: 1, left: 2, width: 100, height: 50});
        assert.equal(style.position, 'absolute');
        assert.equal(style.top, '1px');
        assert.equal(style.paddingRight, undefined);
    });

    it('padRight adds padding-right', () => {
        const style = wrapperPaneStyle({top: 0, left: 0, width: 100, height: 50, padRight: true});
        assert.equal(style.paddingRight, '1px');
    });

    it('cap width with maxWidth', () => {
        const style = wrapperPaneStyle({top: 0, left: 0, width: 200, height: 10, maxWidth: 150});
        assert.equal(style.width, '150px');
    });

    it('summaryPaneWrapperStyle  â€” no padding-right', () => {
        const style = summaryPaneWrapperStyle({top: 0, left: 0, width: 100, height: 20});
        assert.equal(style.zIndex, '1');
        assert.equal(style.overflowX, 'hidden');
        assert.equal(style.paddingRight, undefined);
    });
});
