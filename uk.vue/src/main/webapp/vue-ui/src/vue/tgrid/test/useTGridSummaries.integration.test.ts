import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {FEATURE} from '../types';
import {useTGridSummaries} from '../composables/useTGridSummaries';
import {mountActions, mountSummaries} from './integration-harness';

describe('useTGridSummaries integration', () => {
    it('summaryValues  â€” sum amount on current page', () => {
        const {summaries} = mountSummaries();
        // pageSize=2 â†Epage 1: Charlie(30) + Alice(10) = 40
        assert.equal(summaries.summaryValues.value.amount, 40);
    });

    it('goPage  â€” total changes on page switch', () => {
        const {summaries, paging} = mountSummaries();
        paging.goPage(1);
        assert.equal(summaries.summaryValues.value.amount, 20);
    });

    it('updateCell  â€” dirty cell recalculates summary on current page', () => {
        const stack = mountSummaries();
        stack.applyCellValue('1', 'amount', 100);
        assert.equal(stack.summaries.summaryValues.value.amount, 110);
    });

    it('removeRow  â€” summary excludes deleted row', () => {
        const stack = mountSummaries();
        stack.ds.removeRow('2');
        // Alice(10) å‰Šé™¤ â†Epage1: Charlie(30) + Bob(20) = 50
        assert.equal(stack.summaries.summaryValues.value.amount, 50);
    });

    it('insertRow  â€” summary includes inserted row on current page', () => {
        const stack = mountSummaries({
            features: [
                {name: FEATURE.SUMMARIES, columnSettings: [{columnKey: 'amount', summaryCalculator: 'Number'}]},
                {name: FEATURE.PAGING, pageSize: 10},
            ]
        });
        stack.ds.insertRow({id: '99', name: 'New', dept: 'A', amount: 7, date: '20240601'});
        assert.equal(stack.summaries.summaryValues.value.amount, 67);
    });

    it('hideRow  â€” hidden row excluded from summary', () => {
        const stack = mountSummaries({
            features: [
                {name: FEATURE.SUMMARIES, columnSettings: [{columnKey: 'amount', summaryCalculator: 'Number'}]},
                {name: FEATURE.PAGING, pageSize: 10},
            ]
        });
        stack.ds.hideRow('2');
        assert.equal(stack.summaries.summaryValues.value.amount, 50);
    });

    it('filtering  â€” summary follows filtered visible rows', () => {
        const stack = mountActions({
            features: [
                {name: FEATURE.SUMMARIES, columnSettings: [{columnKey: 'amount', summaryCalculator: 'Number'}]},
                {name: FEATURE.PAGING, pageSize: 10},
                {
                    name: FEATURE.FILTERING,
                    columnSettings: [{columnKey: 'dept', allowFiltering: true, dataType: 'string'}]
                },
            ],
        });
        const summaries = useTGridSummaries(stack.core, stack.ds, stack.paging, stack.columns, stack.pipelineData);
        assert.equal(summaries.summaryValues.value.amount, 60);
        stack.filtering.applyColumnFilter('dept', ['A'], null);
        assert.equal(summaries.summaryValues.value.amount, 30);
    });

    it('no paging  â€” sums all visible rows', () => {
        const stack = mountSummaries({
            features: [{name: FEATURE.SUMMARIES, columnSettings: [{columnKey: 'amount', summaryCalculator: 'Number'}]}],
        });
        assert.equal(stack.summaries.summaryValues.value.amount, 60);
    });

    it('Time calculator  â€” HH:mm sum', () => {
        const stack = mountSummaries({
            features: [
                {
                    name: FEATURE.SUMMARIES,
                    columnSettings: [{columnKey: 'time', summaryCalculator: 'Time'}],
                },
            ],
            columns: [
                {key: 'id'},
                {key: 'time', dataType: 'time'},
            ],
            dataSource: [
                {id: '1', time: '1:30'},
                {id: '2', time: '0:45'},
            ],
        });
        assert.equal(stack.summaries.summaryValues.value.time, '2:15');
    });

    it('hasSummaries  â€” false when feature missing', () => {
        const stack = mountSummaries({features: []});
        assert.equal(stack.summaries.hasSummaries.value, false);
    });
});
