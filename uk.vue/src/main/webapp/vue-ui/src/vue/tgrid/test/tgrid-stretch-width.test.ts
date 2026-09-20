import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {distributeStretchWidths} from '../grid-layout';
import type {TGridColumn} from '../types';

/** R-table-07 â€” báº£ng trong `.uk-app-split__pane` pháº£i láº¥p Ä‘áº§y pane, khÃ´ng chá»«a vÃ¹ng cháº¿t */
describe('distributeStretchWidths', () => {
    const columns: TGridColumn[] = [
        {key: 'periodId', width: 100},
        {key: 'bctc', width: 90},
        {key: 'arAp', width: 90},
        {key: 'pack', width: 110},
    ];
    const baseWidthOf = (col: TGridColumn) => Number(col.width ?? 80);
    const totalBaseWidthPx = 390;

    it('chia háº¿t pháº§n dÆ° â€” tá»•ng cá»™t khá»›p Ä‘Ãºng pane', () => {
        const extra = distributeStretchWidths({
            columns,
            baseWidthOf,
            totalBaseWidthPx,
            availableWidthPx: 650,
        });
        const grown = columns.reduce((sum, c) => sum + baseWidthOf(c) + extra[c.key], 0);
        assert.equal(grown, 650);
        assert.ok(extra.periodId > extra.bctc, 'cá»™t rá»™ng hÆ¡n nháº­n pháº§n lá»›n hÆ¡n');
    });

    it('cá»™t Ä‘Ã£ vá»«a hoáº·c trÃ n pane thÃ¬ khÃ´ng giÃ£n', () => {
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

    it('khÃ´ng cÃ³ cá»™t giÃ£n Ä‘Æ°á»£c thÃ¬ tráº£ rá»—ng', () => {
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
