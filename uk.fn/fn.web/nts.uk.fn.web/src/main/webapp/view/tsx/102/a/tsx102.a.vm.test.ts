/**
 * TSX 102 — A: Period spine & horizon — Unit Tests
 * Chạy: `npm test -- --run tsx/102/a`
 */

import assert from 'node:assert/strict';
import {describe, it} from 'node:test';



    it('en keys match vi keys (parity)', () => {
        const viKeys = Object.keys(I18N_VI).sort();
        const enKeys = Object.keys(I18N_EN).sort();
        assert.deepEqual(enKeys, viKeys);
    });

    it('t() returns correct language strings', () => {
        assert.equal(t('TSX102A_TITLE'), 'Period spine & horizon');
    });

    it('formatTemplate replaces placeholders', () => {
        const result = formatTemplate('Thông báo {msg}', {msg: 'x'});
        assert.equal(result, 'Thông báo x');
    });

    it('no dev shorthand in values', () => {
        const allValues = [...Object.values(I18N_VI), ...Object.values(I18N_EN)];
        for (const val of allValues) {
            assert.doesNotMatch(val, /^[A-Z_]+$/);
            assert.doesNotMatch(val, /^TODO/i);
            assert.doesNotMatch(val, /^FIXME/i);
            assert.doesNotMatch(val, /^XXX/i);
        }
    });
});
