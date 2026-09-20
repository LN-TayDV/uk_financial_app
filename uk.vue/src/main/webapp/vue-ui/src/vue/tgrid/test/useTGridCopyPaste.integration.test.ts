import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {mountCopyPaste} from './integration-harness';

describe('useTGridCopyPaste integration', () => {
    it('copieData  â€” serialize selection to TSV', async () => {
        const {selection, copyPaste, paging} = mountCopyPaste();
        selection.selectRange(0, 1, 'name', 'name', ['id', 'name', 'dept', 'amount', 'date']);
        const text = await copyPaste.copieData(false);
        assert.equal(text, 'Charlie\nAlice');
        assert.equal(copyPaste.clipboardText.value, text);
    });

    it('copieData(coupe)  â€” clear editable cells', async () => {
        const {selection, copyPaste, getCellValue, columns, paging} = mountCopyPaste();
        selection.selectCell(1, 'name');
        await copyPaste.copieData(true);
        const row = paging.pageData.value[1];
        const col = columns.activeFlatColumns.value.find((c) => c.key === 'name')!;
        assert.equal(getCellValue(row, col), '');
    });

    it('collerData  â€” paste TSV', async () => {
        const {selection, copyPaste, getCellValue, columns, paging} = mountCopyPaste();
        selection.selectCell(0, 'name');
        await copyPaste.collerData('Pasted');
        const row0 = paging.pageData.value[0];
        const nameCol = columns.activeFlatColumns.value.find((c) => c.key === 'name')!;
        assert.equal(getCellValue(row0, nameCol), 'Pasted');
    });

    it('collerData  â€” collerData works when Copy disabled', async () => {
        const {selection, copyPaste, getCellValue, columns, paging} = mountCopyPaste({features: []});
        selection.selectCell(2, 'name');
        await copyPaste.collerData('Bob2');
        const row = paging.pageData.value[2];
        const col = columns.activeFlatColumns.value.find((c) => c.key === 'name')!;
        assert.equal(getCellValue(row, col), 'Bob2');
    });

    it('enabled  â€” whether Copy feature exists', () => {
        const withCopy = mountCopyPaste();
        const without = mountCopyPaste({features: []});
        assert.equal(withCopy.copyPaste.enabled(), true);
        assert.equal(without.copyPaste.enabled(), false);
    });
});
