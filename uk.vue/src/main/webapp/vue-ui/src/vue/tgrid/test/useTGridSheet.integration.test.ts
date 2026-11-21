import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {FEATURE} from '../types';
import {useTGridSheet} from '../composables/useTGridSheet';
import {mountCore, sampleColumns} from './integration-harness';

describe('useTGridSheet integration', () => {
    it('sheet filter columns per sheet', () => {
        const {core} = mountCore({
            columns: sampleColumns,
            features: [
                {
                    name: FEATURE.SHEET,
                    sheets: [
                        {name: 'basic', columns: ['id', 'name']},
                        {name: 'detail', columns: ['id', 'amount', 'date']},
                    ],
                    initialDisplay: 'detail',
                },
            ],
        });
        const sheet = useTGridSheet(core);
        sheet.resetSheet();
        assert.equal(sheet.currentSheet.value, 'detail');
        assert.deepEqual(sheet.sheetColumns.value.detail.map((c) => c.key), ['id', 'amount', 'date']);
        sheet.selectSheet('basic');
        assert.deepEqual(sheet.sheetColumns.value.basic.map((c) => c.key), ['id', 'name']);
    });

    it('sheet when disableduses default with all columns', () => {
        const {core} = mountCore({columns: sampleColumns, features: []});
        const sheet = useTGridSheet(core);
        sheet.resetSheet();
        assert.equal(sheet.currentSheet.value, 'default');
        assert.equal(sheet.sheetColumns.value.default.length, 5);
    });
});
