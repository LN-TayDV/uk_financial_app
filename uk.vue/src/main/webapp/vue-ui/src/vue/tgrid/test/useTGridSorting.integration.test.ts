import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {useTGridSorting} from '../composables/useTGridSorting';
import {mountCore, sampleColumns, sampleRows} from './integration-harness';

describe('useTGridSorting integration', () => {
    it('name column  â€” localeCompare ascending', () => {
        const {core} = mountCore({features: []});
        const sorting = useTGridSorting(core);
        sorting.toggleSort('name');
        const sorted = sorting.applySort([...sampleRows]);
        assert.deepEqual(
            sorted.map((r) => r.name),
            ['Alice', 'Bob', 'Charlie'],
        );
    });

    it('amount column  â€” numeric sort descending', () => {
        const {core} = mountCore({features: [], columns: sampleColumns});
        const sorting = useTGridSorting(core);
        sorting.toggleSort('amount');
        sorting.toggleSort('amount');
        const sorted = sorting.applySort([...sampleRows]);
        assert.deepEqual(
            sorted.map((r) => r.amount),
            [30, 20, 10],
        );
    });

    it('date column  â€” YYYYMMDD sort', () => {
        const {core} = mountCore({features: [], columns: sampleColumns});
        const sorting = useTGridSorting(core);
        sorting.toggleSort('date');
        const sorted = sorting.applySort([...sampleRows]);
        assert.deepEqual(
            sorted.map((r) => r.date),
            ['20240601', '20240608', '20240615'],
        );
    });

    it('blank values last (ascending)', () => {
        const {core} = mountCore({features: [], columns: sampleColumns});
        const sorting = useTGridSorting(core);
        const rows = [...sampleRows, {id: '9', name: '', dept: 'Z', amount: 0, date: ''}];
        sorting.toggleSort('name');
        const sorted = sorting.applySort(rows);
        assert.equal(sorted[sorted.length - 1].name, '');
    });

    it('Filtering when enabled does not sort', () => {
        const {core} = mountCore({features: [{name: 'Filtering'}]});
        const sorting = useTGridSorting(core);
        sorting.toggleSort('name');
        const sorted = sorting.applySort([...sampleRows]);
        assert.deepEqual(sorted, sampleRows);
    });

    it('sortIconClass', () => {
        const {core} = mountCore({features: []});
        const sorting = useTGridSorting(core);
        assert.equal(sorting.sortIconClass('name'), '');
        sorting.toggleSort('name');
        assert.equal(sorting.sortIconClass('name'), 'view-facon-asc');
        sorting.toggleSort('name');
        assert.equal(sorting.sortIconClass('name'), 'view-facon-desc');
    });
});
