import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {distributeStretchWidths} from '../grid-layout';
import type {TGridColumn} from '../types';

/** R-table-07 — bảng trong `.uk-app-split__pane` phải lấp đầy pane, không chừa vùng chết */
describe('distributeStretchWidths', () => {
    const columns: TGridColumn[] = [
        {key: 'periodId', width: 100},
        {key: 'bctc', width: 90},
        {key: 'arAp', width: 90},
        {key: 'pack', width: 110},
    ];
    const baseWidthOf = (col: TGridColumn) => Number(col.width ?? 80);
    const totalBaseWidthPx = 390;

    it('chia hết phần dư — tổng cột khớp đúng pane', () => {
        const extra = distributeStretchWidths({
            columns,
            baseWidthOf,
            totalBaseWidthPx,
            availableWidthPx: 650,
        });
        const grown = columns.reduce((sum, c) => sum + baseWidthOf(c) + extra[c.key], 0);
        assert.equal(grown, 650);
        assert.ok(extra.periodId > extra.bctc, 'cột rộng hơn nhận phần lớn hơn');
    });

    it('cột đã vừa hoặc tràn pane thì không giãn', () => {
        assert.deepEqual(
            distributeStretchWidths({
                columns,
                baseWidthOf,
                totalBaseWidthPx,
                availableWidthPx: 390,
            }),
            {},
        );
        assert.deepEqual(
            distributeStretchWidths({
                columns,
                baseWidthOf,
                totalBaseWidthPx,
                availableWidthPx: 240,
            }),
            {},
        );
    });

    it('không có cột giãn được thì trả rỗng', () => {
        assert.deepEqual(
            distributeStretchWidths({
                columns: [],
                baseWidthOf,
                totalBaseWidthPx,
                availableWidthPx: 650,
            }),
            {},
        );
    });
});
