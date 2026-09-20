import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {computeSummariesFromRows, formatMinutesAsTime, parseTimeToMinutes,} from '../composables/useTGridSummaries';

describe('computeSummariesFromRows', () => {
    const rows = [
        {id: '1', qty: 10, time: '1:00'},
        {id: '2', qty: '25', time: '0:30'},
        {id: '3', qty: null, time: ''},
    ];
    const get = (row: Record<string, unknown>, key: string) => row[key];

    it('Number  â€” sum numeric and string values, skip NaN', () => {
        const result = computeSummariesFromRows(
            [{columnKey: 'qty', summaryCalculator: 'Number'}],
            rows,
            get,
        );
        assert.equal(result.qty, 35);
    });

    it('Time  â€” HH:mm sum across rows', () => {
        const result = computeSummariesFromRows(
            [{columnKey: 'time', summaryCalculator: 'Time'}],
            rows,
            get,
        );
        assert.equal(result.time, '1:30');
    });

    it('unknown calculator  â€” empty string', () => {
        const result = computeSummariesFromRows(
            [{columnKey: 'qty', summaryCalculator: 'Custom'}],
            rows,
            get,
        );
        assert.equal(result.qty, '');
    });

    it('empty rows  â€” Number sum is 0', () => {
        const result = computeSummariesFromRows(
            [{columnKey: 'qty', summaryCalculator: 'Number'}],
            [],
            get,
        );
        assert.equal(result.qty, 0);
    });
});

describe('parseTimeToMinutes / formatMinutesAsTime', () => {
    it('parse invalid values as 0', () => {
        assert.equal(parseTimeToMinutes(null), 0);
        assert.equal(parseTimeToMinutes('bad'), 0);
    });

    it('format negative duration', () => {
        assert.equal(formatMinutesAsTime(-90), '-1:30');
    });
});
