/**
 * PFL 001 — A: Danh sách danh mục đầu tư — Unit Tests
 *
 * Tests cho ScreenModel logic: KPI computation, portfolio list, state transitions.
 * Chạy: `npm test -- --run pfl/001/a`
 */

import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

// Mock Vue reactivity

import {I18N_VI, I18N_EN, formatTemplate} from './pfl001.a.vm';

describe('PFL001_A — i18n', () => {
    it('en keys match vi keys (parity)', () => {
        const viKeys = Object.keys(I18N_VI).sort();
        const enKeys = Object.keys(I18N_EN).sort();
        assert.deepEqual(enKeys, viKeys);
    });

    it('no dev shorthand in values (user-facing only)', () => {
        const allValues = [...Object.values(I18N_VI), ...Object.values(I18N_EN)];
        for (const val of allValues) {
            assert.doesNotMatch(val, /^[A-Z][A-Z0-9]*_[A-Z0-9_]+$/);
            assert.doesNotMatch(val, /^TODO/i);
            assert.doesNotMatch(val, /^FIXME/i);
            assert.doesNotMatch(val, /^XXX/i);
        }
    });
});

describe('PFL001_A — formatTemplate', () => {
    it('replaces {var} placeholders', () => {
        const result = formatTemplate('Hello {name}, you have {count} items', {name: 'Test', count: 5});
        assert.equal(result, 'Hello Test, you have 5 items');
    });
});
