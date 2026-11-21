import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import type {TGridRowId} from '../types';
import {useTGridUndo} from '../composables/useTGridUndo';
import {mountGridStack} from './integration-harness';

describe('useTGridUndo integration', () => {
    it('recordChange + annuler  — restore cell value', () => {
        const {applyCellValue, getCellValue, columns, mergedData} = mountGridStack();
        const undo = useTGridUndo(applyCellValue);
        const row = mergedData.value[0];
        const col = columns.activeFlatColumns.value.find((c) => c.key === 'name')!;
        const oldVal = getCellValue(row, col);
        applyCellValue(row.id, 'name', 'Changed');
        undo.recordChange(row.id as TGridRowId, 'name', oldVal, 'Changed');
        undo.annuler();
        assert.equal(getCellValue(mergedData.value[0], col), oldVal);
    });

    it('recordBatch  — batch undo multiple cells', () => {
        const {applyCellValue, getCellValue, columns, mergedData} = mountGridStack();
        const undo = useTGridUndo(applyCellValue);
        const nameCol = columns.activeFlatColumns.value.find((c) => c.key === 'name')!;
        const amtCol = columns.activeFlatColumns.value.find((c) => c.key === 'amount')!;
        const oldName = getCellValue(mergedData.value[0], nameCol);
        const oldAmt = getCellValue(mergedData.value[0], amtCol);
        applyCellValue('1', 'name', 'X');
        applyCellValue('1', 'amount', 999);
        undo.recordBatch([
            {rowId: '1', columnKey: 'name', oldValue: oldName},
            {rowId: '1', columnKey: 'amount', oldValue: oldAmt},
        ]);
        undo.annuler();
        assert.equal(getCellValue(mergedData.value[0], nameCol), oldName);
        assert.equal(getCellValue(mergedData.value[0], amtCol), oldAmt);
    });

    it('recordChange  — skip duplicate values in history', () => {
        const {applyCellValue} = mountGridStack();
        const undo = useTGridUndo(applyCellValue);
        undo.recordChange('1', 'name', 'same', 'same');
        assert.equal(undo.history.value.length, 0);
    });

    it('clearHistory', () => {
        const {applyCellValue} = mountGridStack();
        const undo = useTGridUndo(applyCellValue);
        undo.recordChange('1', 'name', 'a', 'b');
        undo.clearHistory();
        assert.equal(undo.history.value.length, 0);
    });
});
