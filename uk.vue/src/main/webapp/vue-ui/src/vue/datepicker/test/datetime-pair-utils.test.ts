import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {
    combineDateTime,
    getDateTimePairFormat,
    isExistDate,
    isExistTime,
    parseDatePart,
    parseTimePart,
} from '../datetime-pair-utils';

describe('datetime-pair-utils', () => {
    it('isExistDate / isExistTime', () => {
        assert.equal(isExistDate('2024/01/02'), true);
        assert.equal(isExistDate('12:00'), false);
        assert.equal(isExistTime('12:30'), true);
        assert.equal(isExistTime('2024/01/02'), false);
    });

    it('getDateTimePairFormat', () => {
        assert.equal(getDateTimePairFormat('2024/01/02 9:00:00'), 'YYYY/MM/DD H:mm:ss');
        assert.equal(getDateTimePairFormat('02/01/2024 9:00:00'), 'DD/MM/YYYY H:mm:ss');
        assert.equal(getDateTimePairFormat('9:00'), 'H:mm:ss');
        assert.equal(getDateTimePairFormat('2024/01/02'), 'YYYY/MM/DD');
        assert.equal(getDateTimePairFormat('02/01/2024'), 'DD/MM/YYYY');
    });

    it('parseDatePart / parseTimePart', () => {
        assert.equal(parseDatePart('2024/01/02 9:00:00'), '2024/01/02');
        assert.equal(parseDatePart('02/01/2024 9:00:00'), '2024/01/02');
        assert.equal(parseTimePart('2024/01/02 9:05:30'), '9:05:30');
        assert.equal(parseDatePart(''), '');
        assert.equal(parseTimePart('invalid'), '');
    });

    it('combineDateTime', () => {
        assert.equal(combineDateTime('2024/01/02', '9:30'), '2024/01/02 9:30:00');
        assert.equal(combineDateTime('', '9:30'), '9:30');
        assert.equal(combineDateTime('2024/01/02', ''), '2024/01/02');
        assert.equal(combineDateTime('', ''), '');
    });
});
