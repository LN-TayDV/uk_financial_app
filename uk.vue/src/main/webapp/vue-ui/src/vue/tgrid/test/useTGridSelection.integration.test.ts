import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {useTGridSelection} from '../composables/useTGridSelection';

describe('useTGridSelection integration', () => {
    const columnKeys = ['id', 'name', 'dept'];

    it('selectCell + isCellSelected', () => {
        const sel = useTGridSelection();
        sel.selectCell(1, 'name');
        assert.equal(sel.isCellSelected(1, 'name'), true);
        assert.equal(sel.isCellSelected(0, 'name'), false);
    });

    it('selectRange  â€” rectangular selection', () => {
        const sel = useTGridSelection();
        sel.selectRange(0, 2, 'id', 'name', columnKeys);
        assert.equal(sel.isCellSelected(1, 'dept'), false);
        assert.equal(sel.isCellSelected(2, 'name'), true);
        assert.equal(sel.isCellSelected(0, 'id'), true);
    });

    it('handleCellMouseDown  â€” Shift rangeextensions', () => {
        const sel = useTGridSelection();
        sel.handleCellMouseDown(0, 'id', columnKeys, {shiftKey: false, ctrlKey: false} as MouseEvent);
        sel.handleCellMouseDown(2, 'name', columnKeys, {shiftKey: true, ctrlKey: false} as MouseEvent);
        assert.equal(sel.isCellSelected(1, 'name'), true);
        assert.equal(sel.isCellSelected(2, 'dept'), false);
    });

    it('clearAll', () => {
        const sel = useTGridSelection();
        sel.selectCell(0, 'id');
        sel.clearAll();
        assert.equal(sel.isCellSelected(0, 'id'), false);
        assert.equal(sel.lastSelected.value, null);
    });
});
