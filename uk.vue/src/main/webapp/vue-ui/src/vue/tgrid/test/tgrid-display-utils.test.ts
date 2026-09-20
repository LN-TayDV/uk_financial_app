import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {formatDisplayValue, isZeroValue} from '../tgrid-display-utils';

describe('isZeroValue', () => {
    it('detect zero for number type', () => {
        assert.equal(isZeroValue(0, 'amt', 'number'), true);
        assert.equal(isZeroValue('0', 'amt', 'integer'), true);
        assert.equal(isZeroValue(1, 'amt', 'number'), false);
    });

    it('zero representation for time type', () => {
        assert.equal(isZeroValue('0:00', 't', 'time'), true);
        assert.equal(isZeroValue('00:00', 't', 'time'), true);
        assert.equal(isZeroValue('1:00', 't', 'time'), false);
    });

    it('null / empty is false', () => {
        assert.equal(isZeroValue(null, 'x'), false);
        assert.equal(isZeroValue('', 'x'), false);
    });
});

describe('formatDisplayValue', () => {
    const col = {key: 'amt', dataType: 'number' as const};

    it('hideZero shows empty for zero', () => {
        assert.equal(formatDisplayValue(0, col, true), '');
        assert.equal(formatDisplayValue(5, col, true), '5');
    });

    it('prefer formatter', () => {
        const formatted = formatDisplayValue(
            10,
            col,
            false,
            (v) => `Â¥${v}`,
            {amt: 10},
        );
        assert.equal(formatted, 'Â¥10');
    });

    it('null becomes empty string', () => {
        assert.equal(formatDisplayValue(null, col, false), '');
    });
});
