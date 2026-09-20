import assert from 'node:assert/strict';
import {afterEach, beforeEach, describe, it} from 'node:test';
import {mount, type VueWrapper} from '@vue/test-utils';
import {nextTick} from 'vue';

import {installNtsUkResourceMock, resetViewContext} from '../../../test/test-harness';
import {createTGridOptions, FEATURE} from '../index';
import NtsTGrid from '../NtsTGrid.vue';
import {
    assertHeaderBodyAligned,
    assertHeaderBodyCellWidthsMatch,
    readColgroupPixelWidths
} from '../tgrid-table-metrics';
import {resetHappyDomBody} from './happy-dom-env';

/** Catalog-like columns â€Efixed code + free pane with filter columns */
const catalogLikeColumns = [
    {key: 'code', headerText: 'Code', width: 80},
    {key: 'name', headerText: 'Name', width: 96},
    {key: 'qty', headerText: 'Qty', width: 60, dataType: 'number' as const},
    {key: 'workDate', headerText: 'Date', width: 100, dataType: 'date' as const},
    {key: 'workTime', headerText: 'Time', width: 70, dataType: 'time' as const},
    {key: 'mode', headerText: 'Mode', width: 160},
    {key: 'status', headerText: 'state', width: 100},
    {key: 'memo', headerText: 'Memo', width: 72},
    {key: 'flag', headerText: 'Flag', width: 48, checkbox: true},
    {key: 'action', headerText: 'Action', width: 58},
    {key: 'del', headerText: 'Delete', width: 64},
    {key: 'edgeNote', headerText: 'Edge', width: 72},
];

const catalogLikeRows = [
    {
        id: 1,
        code: 'C001',
        name: 'Product A',
        qty: 10,
        workDate: '20260604',
        workTime: '09:30',
        mode: 'D',
        status: 'A',
        memo: 'Memo A',
        flag: true,
        action: 'Go',
        del: '',
        edgeNote: 'Edge A',
    },
    {
        id: 2,
        code: 'C002',
        name: 'Product B',
        qty: 15,
        workDate: '20260605',
        workTime: '10:00',
        mode: 'M',
        status: 'I',
        memo: 'Memo B',
        flag: false,
        action: 'Go',
        del: '',
        edgeNote: 'Edge B',
    },
    {
        id: 3,
        code: 'C003',
        name: 'Product C',
        qty: 8,
        workDate: '20260606',
        workTime: '11:00',
        mode: 'Y',
        status: 'A',
        memo: 'Memo C',
        flag: true,
        action: 'Go',
        del: '',
        edgeNote: 'Edge C',
    },
    {
        id: 4,
        code: 'C004',
        name: 'Product D',
        qty: 12,
        workDate: '20260607',
        workTime: '12:00',
        mode: 'D',
        status: 'I',
        memo: 'Memo D',
        flag: false,
        action: 'Go',
        del: '',
        edgeNote: 'Edge D',
    },
    {
        id: 5,
        code: 'C005',
        name: 'Product E',
        qty: 20,
        workDate: '20260608',
        workTime: '13:00',
        mode: 'M',
        status: 'A',
        memo: 'Memo E',
        flag: true,
        action: 'Go',
        del: '',
        edgeNote: 'Edge E',
    },
];

async function flushDom(): Promise<void> {
    await nextTick();
    await new Promise<void>((r) => setTimeout(r, 0));
    await nextTick();
}

function queryPaneTable(pane: 'fixed' | 'free', part: 'header' | 'body'): HTMLTableElement {
    const sel =
        part === 'header'
            ? `.nts-tgrid .mgrid-${pane}.mgrid-header table`
            : `.nts-tgrid .mgrid-${pane}:not(.mgrid-header) table`;
    const table = document.querySelector(sel);
    assert.ok(table, `missing table: ${sel}`);
    return table as HTMLTableElement;
}

describe('NtsTGrid column alignment (DOM)', () => {
    let wrapper: VueWrapper | null = null;

    beforeEach(() => {
        document.documentElement.classList.add('uk-vue-app');
        resetHappyDomBody();
        installNtsUkResourceMock();
        resetViewContext();
    });

    afterEach(() => {
        wrapper?.unmount();
        wrapper = null;
        resetHappyDomBody();
    });

    it('fixed + free â€Eheader/body colgroup vÃ  biÃªn cá»™t khá»›p', async () => {
        const options = createTGridOptions({
            primaryKey: 'id',
            gridId: 'dom-align-test',
            width: 1152,
            height: 300,
            columns: catalogLikeColumns,
            dataSource: [...catalogLikeRows],
            features: [
                {name: FEATURE.PAGING, pageSize: 3, currentPageIndex: 0},
                {name: FEATURE.COLUMN_FIX, columnSettings: [{columnKey: 'code', isFixed: true}]},
                {name: FEATURE.SUMMARIES, columnSettings: [{columnKey: 'qty', summaryCalculator: 'Number'}]},
                {
                    name: FEATURE.FILTERING,
                    columnSettings: [
                        {columnKey: 'name', allowFiltering: true},
                        {columnKey: 'qty', allowFiltering: true},
                        {columnKey: 'workDate', allowFiltering: true, dataType: 'date'},
                        {columnKey: 'workTime', allowFiltering: true, dataType: 'time'},
                    ],
                },
            ],
        });

        const host = document.createElement('div');
        host.style.width = '1152px';
        host.style.height = '300px';
        document.body.appendChild(host);

        wrapper = mount(NtsTGrid, {
            attachTo: host,
            props: {options},
        });

        await flushDom();
        await flushDom();

        const fixedHeader = queryPaneTable('fixed', 'header');
        const fixedBody = queryPaneTable('fixed', 'body');
        const freeHeader = queryPaneTable('free', 'header');
        const freeBody = queryPaneTable('free', 'body');

        assertHeaderBodyAligned(fixedHeader, fixedBody, 2);
        assertHeaderBodyAligned(freeHeader, freeBody, 2);
        assertHeaderBodyCellWidthsMatch(fixedHeader, fixedBody, 1);
        assertHeaderBodyCellWidthsMatch(freeHeader, freeBody, 1);

        const mfilterHeaders = freeHeader.querySelectorAll('td.mfilter');
        assert.ok(mfilterHeaders.length >= 3, 'expected filter header cells');
        for (const td of mfilterHeaders) {
            const style = window.getComputedStyle(td as HTMLElement);
            assert.equal(style.paddingRight, style.paddingLeft, 'mfilter td padding pháº£i Ä‘á»‘i xá»©ng');
        }

        const expectedFreeTotal = catalogLikeColumns.slice(1).reduce((s, c) => s + (c.width as number), 0);
        const freeHeaderWrap = document.querySelector('.nts-tgrid .mgrid-free.mgrid-header') as HTMLElement;
        const freeBodyWrap = document.querySelector('.nts-tgrid .mgrid-free:not(.mgrid-header)') as HTMLElement;
        assert.ok(freeHeaderWrap && freeBodyWrap, 'missing free panes');
        assert.equal(parseFloat(freeHeaderWrap.style.width), expectedFreeTotal);
        assert.ok(
            parseFloat(freeBodyWrap.style.width) >= parseFloat(freeHeaderWrap.style.width),
            'free body wrapper should include scroll gutter',
        );

        const freeCols = readColgroupPixelWidths(freeBody);
        const bodyWidth = parseFloat(freeBody.style.width);
        assert.equal(bodyWidth, expectedFreeTotal);
        assert.equal(
            freeCols.reduce((a, b) => a + b, 0),
            expectedFreeTotal,
        );
    });
});
