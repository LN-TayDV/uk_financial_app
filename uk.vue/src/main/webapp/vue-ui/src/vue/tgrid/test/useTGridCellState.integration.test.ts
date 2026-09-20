import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {CELL_COLOR} from '../cell-colors';
import {useTGridCellState} from '../composables/useTGridCellState';
import {createOptionsRef, mountGridStack} from './integration-harness';

describe('useTGridCellState integration', () => {
    it('setState Lock  â€” isCellLocked', () => {
        const {ds} = mountGridStack();
        const state = useTGridCellState(ds);
        state.setState('1', 'name', [CELL_COLOR.Lock]);
        assert.equal(state.isCellLocked('1', 'name'), true);
    });

    it('setState Disable  â€” sync with dataSource disable', () => {
        const {ds} = mountGridStack();
        const state = useTGridCellState(ds);
        state.setState('2', 'amount', [CELL_COLOR.Disable]);
        assert.equal(state.isCellStateDisabled('2', 'amount'), true);
        assert.equal(ds.isCellDisabled('2', 'amount'), true);
    });

    it('applyInitialCellStyles  â€” CellStyles feature', () => {
        const optionsRef = createOptionsRef({
            features: [
                {
                    name: 'CellStyles',
                    states: [{rowId: '1', columnKey: 'name', state: [CELL_COLOR.Alarm]}],
                },
            ],
        });
        const {ds} = mountGridStack();
        const state = useTGridCellState(ds, optionsRef);
        state.applyInitialCellStyles();
        assert.deepEqual(state.getCellStateClasses('1', 'name'), [CELL_COLOR.Alarm]);
    });

    it('clearState  â€” clear Disable state', () => {
        const {ds} = mountGridStack();
        const state = useTGridCellState(ds);
        state.setState('1', 'name', [CELL_COLOR.Disable]);
        state.clearState(['1'], 'name');
        assert.equal(ds.isCellDisabled('1', 'name'), false);
    });
});
