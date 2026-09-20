import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {
    formatBusinessCode,
    newEntityId,
    nextBusinessCode,
    parseBusinessCodeNumber,
} from '../src/form/business-code';

describe('business-code', () => {
    it('formats zero-pad 5', () => {
        assert.equal(formatBusinessCode(1), '00001');
        assert.equal(formatBusinessCode(12), '00012');
    });

    it('next = max+1', () => {
        assert.equal(nextBusinessCode(['00001', '00003']), '00004');
        assert.equal(nextBusinessCode([]), '00001');
    });

    it('parses digits from code', () => {
        assert.equal(parseBusinessCodeNumber('00012'), 12);
        assert.equal(parseBusinessCodeNumber(''), 0);
    });

    it('newEntityId â€” random, khÃ´ng trÃ¹ng hai láº§n liÃªn tiáº¿p', () => {
        const a = newEntityId();
        const b = newEntityId();
        assert.ok(a.length > 8);
        assert.notEqual(a, b);
    });
});
