import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {FEATURE} from '../types';
import {mountGridStack, sampleColumns} from './integration-harness';

describe('useTGridColumns integration', () => {
    it('hideColumn  â€” remove from activeFlatColumns', () => {
        const {columns} = mountGridStack();
        columns.hideColumn('dept');
        assert.ok(!columns.activeFlatColumns.value.some((c) => c.key === 'dept'));
    });

    it('setHeaderText  â€” override header text', () => {
        const {columns} = mountGridStack();
        columns.setHeaderText('name', 'Name');
        const col = columns.activeFlatColumns.value.find((c) => c.key === 'name');
        assert.equal(col?.headerText, 'Name');
    });

    it('reorderColumns  â€” reorder free columns', () => {
        const {columns} = mountGridStack();
        columns.reorderColumns(['date', 'amount', 'name', 'dept', 'id']);
        assert.deepEqual(columns.flatFreeColumnKeys(), ['date', 'amount', 'name', 'dept', 'id']);
    });

    it('ColumnFixing  â€” fixed / free split', () => {
        const {columns} = mountGridStack({
            features: [
                {
                    name: FEATURE.COLUMN_FIX,
                    columnSettings: [
                        {columnKey: 'id', isFixed: true},
                        {columnKey: 'name', isFixed: true},
                    ],
                },
            ],
        });
        assert.deepEqual(columns.fixedColumns.value.map((c) => c.key), ['id', 'name']);
        assert.ok(columns.hasFixed.value);
        assert.deepEqual(columns.columnOrder().slice(0, 2), ['id', 'name']);
    });

    it('sheet sync  â€” columns for current sheet only', () => {
        const {columns, sheet} = mountGridStack({
            columns: sampleColumns,
            features: [
                {
                    name: FEATURE.SHEET,
                    sheets: [{name: 'mini', columns: ['id', 'name']}],
                    initialDisplay: 'mini',
                },
            ],
        });
        sheet.resetSheet();
        assert.deepEqual(columns.activeFlatColumns.value.map((c) => c.key), ['id', 'name']);
    });
});
