import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {FEATURE} from '../types';
import {GRID_DISTANCE, HEADER_HEIGHT, PAGE_HEIGHT, SUM_HEIGHT} from '../constants';
import {calcFittedBodyHeight} from '../grid-layout';
import {flushPromises, mountShellLayout} from './dom-harness';

describe('useTGridShellLayout DOM', () => {
    it('rootStyle / bodyHeight  â€” dimension computed', async () => {
        const {layout, unmount} = mountShellLayout({height: 400, width: 720});
        await flushPromises();
        const expectedBody = calcFittedBodyHeight(400, HEADER_HEIGHT, 0, 0, 0);
        assert.equal(layout.bodyHeight.value, expectedBody);
        assert.equal(layout.rootStyle.value.height, '400px');
        assert.ok(Number.parseInt(layout.rootStyle.value.width, 10) > 0);
        unmount();
        await flushPromises();
    });

    it('syncVerticalScroll  â€” fixed / free sync scrollTop', async () => {
        const {layout, refs, unmount} = mountShellLayout();
        await flushPromises();
        const free = refs.freeBodyRef.value!;
        const fixed = refs.fixedBodyRef.value!;
        free.scrollTop = 120;
        layout.syncVerticalScroll({target: free} as any);
        assert.equal(fixed.scrollTop, 120);
        fixed.scrollTop = 60;
        layout.syncVerticalScroll({target: fixed} as any);
        assert.equal(free.scrollTop, 60);
        unmount();
        await flushPromises();
    });

    it('syncFreeScrollX  â€” header / summary sync scrollLeft', async () => {
        const {layout, refs, unmount} = mountShellLayout();
        await flushPromises();
        const free = refs.freeBodyRef.value!;
        const header = refs.freeHeaderRef.value!;
        const summary = refs.freeSummaryRef.value!;
        free.scrollLeft = 88;
        layout.syncFreeScrollX({target: free} as any);
        assert.equal(header.scrollLeft, 88);
        assert.equal(summary.scrollLeft, 88);
        unmount();
        await flushPromises();
    });

    it('scrollToRowIndex  â€” DOM scrollTop and sync with virtualScroll', async () => {
        const {layout, grid, refs, unmount} = mountShellLayout();
        await flushPromises();
        layout.scrollToRowIndex(3);
        const rh = grid.rowHeightPx.value;
        assert.equal(refs.freeBodyRef.value!.scrollTop, 3 * rh);
        assert.equal(refs.fixedBodyRef.value!.scrollTop, 3 * rh);
        assert.equal(grid.virtualScroll.scrollTop.value, 3 * rh);
        unmount();
        await flushPromises();
    });

    it('paging + summary  â€” reflect chrome height', async () => {
        const {layout, unmount} = mountShellLayout({
            features: [
                {name: FEATURE.PAGING, pageSize: 10},
                {name: FEATURE.SUMMARIES, columnSettings: [{columnKey: 'amount', summaryCalculator: 'Number'}]},
            ],
        });
        await flushPromises();
        const bodyTop = HEADER_HEIGHT + GRID_DISTANCE;
        assert.equal(layout.pagingStyle.value.top, `${bodyTop + layout.bodyHeight.value + SUM_HEIGHT}px`);
        assert.equal(layout.pagingStyle.value.minHeight, `${PAGE_HEIGHT}px`);
        unmount();
        await flushPromises();
    });

    it('recordLabel  â€” page record label', async () => {
        const {layout, unmount} = mountShellLayout({
            features: [{name: FEATURE.PAGING, pageSize: 2}],
        });
        await flushPromises();
        assert.equal(layout.recordLabel.value, '1-2 / 3');
        unmount();
        await flushPromises();
    });
});
