import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {calcPaneWidth} from '../grid-layout';
import type {TGridColumn} from '../types';

/** TGridPane tableWidthPx / header tableStyle â€EcÃ¹ng calcPaneWidth */
describe('TGridPane column width sync', () => {
    const columns: TGridColumn[] = [
        {key: 'code', headerText: 'Code', width: 80},
        {key: 'mode', headerText: 'Mode', width: 160},
        {key: 'flag', headerText: 'Flag', width: 48, checkbox: true},
    ];

    const grid = {
        columnResize: {
            getEffectiveWidth(col: TGridColumn) {
                return typeof col.width === 'number' ? col.width : 80;
            },
        },
    };

    it('header vÃ  body dÃ¹ng chung tá»•ng px cá»™t', () => {
        const total = calcPaneWidth(columns, grid);
        assert.equal(total, 288);
    });
});
