import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {
    BLANK_DATE_KEY,
    buildDateFilterTree,
    dayKeysForMonth,
    dayKeysForYear,
    dayKeysToFilterValues,
    filterValuesToDayKeys,
} from '../date-filter-tree';

describe('buildDateFilterTree', () => {
    it('build year/month/day tree from date column', () => {
        const data = buildDateFilterTree(
            [
                {d: '20240608'},
                {d: '20240615'},
                {d: '20240501'},
                {d: ''},
            ],
            'd',
        );
        assert.equal(data.tree.length, 1);
        assert.equal(data.tree[0].year, 2024);
        assert.equal(data.tree[0].months.length, 2);
        assert.equal(data.tree[0].months[0].label, 'ThÃ¡ng 5');
        assert.equal(data.tree[0].months[1].label, 'ThÃ¡ng 6');
        assert.ok(data.hasBlank);
        assert.ok(data.allDayKeys.includes(BLANK_DATE_KEY));
        assert.ok(data.allDayKeys.includes('20240608'));
    });
});

describe('dayKeysToFilterValues / filterValuesToDayKeys', () => {
    it('round-trip selected dayKey and raw value', () => {
        const built = buildDateFilterTree(
            [{d: '20240608'}, {d: '20240608'}, {d: '20240615'}],
            'd',
        );
        const selected = new Set(['20240608', '20240615']);
        const values = dayKeysToFilterValues(selected, built.dayKeyToRawValues);
        assert.equal(values.length, 2);
        assert.ok(values.includes('20240608'));
        assert.ok(values.includes('20240615'));

        const roundTrip = filterValuesToDayKeys(['20240608'], built.dayKeyToRawValues);
        assert.ok(roundTrip.has('20240608'));
    });
});

describe('dayKeysForYear / dayKeysForMonth', () => {
    it('list dayKeys by year and month', () => {
        const built = buildDateFilterTree(
            [{d: '20240101'}, {d: '20240102'}, {d: '20240201'}],
            'd',
        );
        const yearKeys = dayKeysForYear(built.tree, 2024);
        assert.deepEqual(yearKeys.sort(), ['20240101', '20240102', '20240201']);
        const jan = dayKeysForMonth(built.tree, 2024, 0);
        assert.deepEqual(jan.sort(), ['20240101', '20240102']);
    });
});
