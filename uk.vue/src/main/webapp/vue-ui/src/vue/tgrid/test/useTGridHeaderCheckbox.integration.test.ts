import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {mountGridStack} from './integration-harness';
import {useTGridHeaderCheckbox} from '../composables/useTGridHeaderCheckbox';

describe('useTGridHeaderCheckbox integration', () => {
    it('initAllChecks  â€” aggregate checkbox column', () => {
        const stack = mountGridStack({
            columns: [
                {key: 'id'},
                {key: 'done', checkbox: true},
            ],
            dataSource: [
                {id: '1', done: true},
                {id: '2', done: false},
                {id: '3', done: true},
            ],
        });
        const hdr = useTGridHeaderCheckbox(stack.optionsRef, stack.columns, stack.mergedData);
        assert.equal(hdr.allCheck.value.done.count, 2);
        assert.equal(hdr.allCheck.value.done.overall, 3);
        assert.equal(hdr.isHeaderChecked('done'), false);
    });

    it('onCheckboxCellChange  â€” update select-all state', () => {
        const stack = mountGridStack({
            columns: [{key: 'id'}, {key: 'done', checkbox: true}],
            dataSource: [
                {id: '1', done: true},
                {id: '2', done: true},
            ],
        });
        const hdr = useTGridHeaderCheckbox(stack.optionsRef, stack.columns, stack.mergedData);
        assert.equal(hdr.isHeaderChecked('done'), true);
        hdr.onCheckboxCellChange('done', true, false);
        assert.equal(hdr.allCheck.value.done.count, 1);
        assert.equal(hdr.isHeaderChecked('done'), false);
    });

    it('syncAllCheck  â€” header bulk check', () => {
        const stack = mountGridStack({
            columns: [{key: 'id'}, {key: 'done', checkbox: true}],
            dataSource: [{id: '1', done: false}, {id: '2', done: false}],
        });
        const hdr = useTGridHeaderCheckbox(stack.optionsRef, stack.columns, stack.mergedData);
        hdr.syncAllCheck('done', true);
        assert.equal(hdr.allCheck.value.done.count, 2);
        assert.equal(hdr.isHeaderChecked('done'), true);
    });
});
