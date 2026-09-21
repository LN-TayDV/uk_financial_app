import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import type {TGridCellError} from '../types';
import {errorContextKey, mergeAllPageErrors} from '../composables/error-context-cache';

function err(id: any, columnKey: string): TGridCellError {
    return {id, columnKey, message: `err-${columnKey}`};
}

describe('errorContextKey', () => {
    it('page and sheet join with pipe', () => {
        assert.equal(errorContextKey(0 as string | number, 'default'), '0|default');
        assert.equal(errorContextKey('all', 'sheetB'), 'all|sheetB');
    });
});

describe('mergeAllPageErrors', () => {
    it('merge cached errors from other pages/sheets', () => {
        const current = [err(1, 'a')];
        const cache = {'1|other': [err(2, 'b')]};
        assert.deepEqual(mergeAllPageErrors(current, cache, '0|default'), [err(1, 'a'), err(2, 'b')]);
    });

    it('current context without duplicates', () => {
        const current = [err(1, 'a')];
        const cache = {
            '0|default': [err(99, 'dup')],
            '1|default': [err(2, 'b')],
        };
        const merged = mergeAllPageErrors(current, cache, '0|default');
        assert.equal(merged.length, 2);
        assert.deepEqual(merged, [err(1, 'a'), err(2, 'b')]);
    });

    it('merge errors from other sheets/pages', () => {
        const current = [err('x', 'col')];
        const cache = {
            '0|sheetA': [err('x', 'col')],
            '0|sheetB': [err('y', 'col')],
            '1|sheetA': [err('z', 'col')],
        };
        const merged = mergeAllPageErrors(current, cache, '0|sheetA');
        assert.deepEqual(merged, [err('x', 'col'), err('y', 'col'), err('z', 'col')]);
    });

    it('return value is deep clone (mutations do not affect source)', () => {
        const current = [err(1, 'a')];
        const cache = {'1|b': [err(2, 'b')]};
        const merged = mergeAllPageErrors(current, cache, '0|a');
        merged[0].message = 'mutated';
        assert.equal(current[0].message, 'err-a');
        assert.equal(cache['1|b'][0].message, 'err-b');
    });
});
