import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {FEATURE} from '../types';
import {getSheetLabel, hasValidSheetFeature, normalizeSheetList} from '../composables/sheet-utils';

describe('normalizeSheetList', () => {
    it('normalize array-shaped sheets', () => {
        const list = normalizeSheetList({
            name: FEATURE.SHEET,
            sheets: [
                {name: 's1', text: 'Sheet 1', columns: ['a', 'b']},
                {name: '', columns: ['x']},
            ],
        });
        assert.deepEqual(list, [{name: 's1', text: 'Sheet 1', columns: ['a', 'b']}]);
    });

    it('normalize object-shaped sheets', () => {
        const list = normalizeSheetList({
            name: FEATURE.SHEET,
            sheets: {
                k1: {text: 'A', columns: ['col1']},
                k2: {name: 'custom', columns: [1 as any]},
            },
        });
        assert.deepEqual(list, [
            {name: 'k1', text: 'A', columns: ['col1']},
            {name: 'custom', text: undefined, columns: ['1']},
        ]);
    });

    it('invalid sheets become empty array', () => {
        assert.deepEqual(normalizeSheetList({name: FEATURE.SHEET}), []);
        assert.deepEqual(normalizeSheetList({name: FEATURE.SHEET, sheets: null as any}), []);
    });
});

describe('hasValidSheetFeature', () => {
    it('true when valid sheet exists', () => {
        assert.equal(
            hasValidSheetFeature({name: FEATURE.SHEET, sheets: [{name: 's1', columns: []}]}),
            true,
        );
    });

    it('false when sheet empty', () => {
        assert.equal(hasValidSheetFeature({name: FEATURE.SHEET, sheets: []}), false);
        assert.equal(hasValidSheetFeature(undefined), false);
    });
});

describe('getSheetLabel', () => {
    it('return text when present', () => {
        const feature = {name: FEATURE.SHEET, sheets: [{name: 's1', text: 'Display name', columns: []}]};
        assert.equal(getSheetLabel(feature, 's1'), 'Display name');
    });

    it('return name when text missing', () => {
        const feature = {name: FEATURE.SHEET, sheets: [{name: 's2', columns: []}]};
        assert.equal(getSheetLabel(feature, 's2'), 's2');
        assert.equal(getSheetLabel(undefined, 'fallback'), 'fallback');
    });
});
