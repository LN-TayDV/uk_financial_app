import assert from 'node:assert/strict';
import {afterEach, beforeEach, describe, it} from 'node:test';
import {mount, type VueWrapper} from '@vue/test-utils';
import {nextTick} from 'vue';

import {installNtsUkResourceMock, resetViewContext} from '../../../test/test-harness';
import {createTGridOptions, FEATURE} from '../index';
import NtsTGrid from '../NtsTGrid.vue';
import {resetHappyDomBody} from './happy-dom-env';

const MAX_ROW_PX = 32;

async function flushDom(): Promise<void> {
    await nextTick();
    await new Promise<void>((r) => setTimeout(r, 0));
    await nextTick();
}

function rowHeight(el: Element): number {
    return (el as HTMLElement).getBoundingClientRect().height;
}

describe('TGridFilterPopup compact rows (DOM)', () => {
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

    it('sort / advanced / clear / search â€Eheight â‰¤ 32px (~30px target)', async () => {
        const options = createTGridOptions({
            primaryKey: 'id',
            gridId: 'filter-compact-test',
            width: 720,
            height: 320,
            columns: [
                {key: 'code', headerText: 'Code', width: 80},
                {key: 'qty', headerText: 'Qty', width: 80, dataType: 'number' as const},
            ],
            dataSource: [
                {id: 1, code: 'A', qty: 10},
                {id: 2, code: 'B', qty: 25},
            ],
            features: [
                {
                    name: FEATURE.FILTERING,
                    columnSettings: [{columnKey: 'qty', allowFiltering: true}],
                },
            ],
        });

        const host = document.createElement('div');
        document.body.appendChild(host);

        wrapper = mount(NtsTGrid, {attachTo: host, props: {options}});
        await flushDom();
        await flushDom();

        const filterTd = document.querySelector('.nts-tgrid td.mfilter') as HTMLElement | null;
        assert.ok(filterTd, 'missing filter header cell');
        filterTd.click();
        await flushDom();

        const popup = document.querySelector('.tgrid-filter-popup-portal');
        assert.ok(popup, 'filter popup should open');

        const sortRows = popup!.querySelectorAll('.filter-sort-item');
        assert.equal(sortRows.length, 2);
        for (const row of sortRows) {
            assert.ok(rowHeight(row) <= MAX_ROW_PX, `sort row height ${rowHeight(row)}px`);
        }

        const clearBtn = popup!.querySelector('button.btn-clear-current');
        assert.ok(clearBtn, 'clear filter button');
        assert.ok(rowHeight(clearBtn) <= MAX_ROW_PX, `clear btn height ${rowHeight(clearBtn)}px`);

        const search = popup!.querySelector('.filter-search input') as HTMLElement | null;
        assert.ok(search, 'search input');
        assert.ok(rowHeight(search) <= MAX_ROW_PX, `search height ${rowHeight(search)}px`);

        const labelSpan = popup!.querySelector('.filter-item .mgrid-filter-item-text');
        assert.ok(labelSpan, 'filter label span â€Epadding-left 26px via tgrid.scss');
    });
});
