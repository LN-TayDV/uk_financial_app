import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {FEATURE} from '../types';
import {mountFiltering, sampleRows} from './integration-harness';

describe('useTGridFiltering integration', () => {
    it('applyColumnFilter  â€” filter rows by value', () => {
        const {filtering} = mountFiltering();
        filtering.applyColumnFilter('dept', ['A'], null);
        const ids = filtering.sortedFilteredData.value.map((r) => r.id);
        assert.deepEqual(ids.sort(), ['2', '3']);
    });

    it('filter stack  â€” apply multiple columns in order', () => {
        const {filtering} = mountFiltering();
        filtering.applyColumnFilter('dept', ['A'], null);
        filtering.applyColumnFilter('amount', [10], null);
        assert.equal(filtering.sortedFilteredData.value.length, 1);
        assert.equal(filtering.sortedFilteredData.value[0].id, '2');
    });

    it('date column  â€” YYYYMMDD format filter', () => {
        const {filtering} = mountFiltering();
        filtering.applyColumnFilter('date', ['20240608'], null);
        assert.equal(filtering.sortedFilteredData.value.length, 1);
        assert.equal(filtering.sortedFilteredData.value[0].id, '3');
    });

    it('sortOrder  â€” ascending sort (blanks last)', () => {
        const {filtering, mergedData} = mountFiltering();
        mergedData.value = [
            ...sampleRows,
            {id: '4', name: '', dept: 'Z', amount: 5, date: '20240101'},
        ];
        filtering.initFilterMaster();
        filtering.applyColumnFilter('name', [], 'asc');
        const names = filtering.sortedFilteredData.value.map((r) => r.name);
        assert.deepEqual(names.slice(0, 3), ['Alice', 'Bob', 'Charlie']);
        assert.equal(names[names.length - 1], '');
    });

    it('clearColumnFilter  â€” filterclear', () => {
        const {filtering} = mountFiltering();
        filtering.applyColumnFilter('dept', ['B'], null);
        assert.equal(filtering.sortedFilteredData.value.length, 1);
        filtering.clearColumnFilter('dept');
        assert.equal(filtering.sortedFilteredData.value.length, 3);
    });

    it('getHeaderFilterIconClass', () => {
        const {filtering} = mountFiltering();
        assert.equal(filtering.getHeaderFilterIconClass('dept'), 'flt-normal');
        filtering.applyColumnFilter('dept', ['A'], 'asc');
        assert.equal(filtering.getHeaderFilterIconClass('dept'), 'flt-sort-filter-asc');
    });

    it('checkbox / button / switch åˆE â€” isFilterable false', () => {
        const {filtering} = mountFiltering({
            columns: [
                {key: 'id'},
                {key: 'done', checkbox: true},
                {key: 'action', ntsControl: 'goBtn'},
                {key: 'del', ntsControl: 'delBtn'},
                {key: 'mode', ntsControl: 'modeSw'},
                {key: 'name'},
            ],
            ntsControls: [
                {name: 'goBtn', controlType: 'Button', text: 'Go'},
                {name: 'delBtn', controlType: 'DeleteButton', text: 'X'},
                {name: 'modeSw', controlType: 'SwitchButtons', options: [{code: 'D', name: 'Day'}]},
            ],
        });
        assert.equal(filtering.isFilterable('done'), false);
        assert.equal(filtering.isFilterable('action'), false);
        assert.equal(filtering.isFilterable('del'), false);
        assert.equal(filtering.isFilterable('mode'), false);
        assert.equal(filtering.isFilterable('name'), true);
    });

    it('columnSettings æŒEï¿½ï¿½æ™‚  â€” ãƒªã‚¹ãƒˆå¤–ï¿½Eã¯ filter ä¸å¯', () => {
        const {filtering} = mountFiltering({
            features: [{
                name: FEATURE.FILTERING,
                columnSettings: [
                    {columnKey: 'name', allowFiltering: true},
                    {columnKey: 'dept', allowFiltering: true},
                ],
            }],
        });
        assert.equal(filtering.isFilterable('name'), true);
        assert.equal(filtering.isFilterable('dept'), true);
        assert.equal(filtering.isFilterable('id'), false);
        assert.equal(filtering.isFilterable('amount'), false);
    });

    it('restoreFilterState Estale filterableCols E', () => {
        const {filtering} = mountFiltering({
            features: [{
                name: FEATURE.FILTERING,
                columnSettings: [{columnKey: 'name', allowFiltering: true}],
            }],
        });
        filtering.restoreFilterState({
            columnFilterStates: {mode: {values: ['D']}, name: {values: ['Alice']}},
            filterStack: ['mode', 'name'],
            filterableCols: ['mode', 'name', 'dept'],
        });
        assert.equal(filtering.isFilterable('mode'), false);
        assert.equal(filtering.isFilterable('name'), true);
        assert.equal(filtering.columnFilterStates.value.mode, undefined);
        assert.deepEqual(filtering.filterStack.value, ['name']);
    });
});
