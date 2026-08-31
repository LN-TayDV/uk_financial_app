import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {FEATURE} from '../types';
import {cloneDeep, findFeature} from '../composables/utils';

describe('cloneDeep', () => {
    it('deep-clone nested objects', () => {
        const src = {a: 1, b: {c: [2]}};
        const copy = cloneDeep(src);
        copy.b.c[0] = 99;
        assert.equal(src.b.c[0], 2);
    });
});

describe('findFeature', () => {
    it('get feature by name', () => {
        const paging = {name: FEATURE.PAGING, pageSize: 20};
        const found = findFeature([paging, {name: FEATURE.SORTING}], FEATURE.PAGING);
        assert.deepEqual(found, paging);
    });

    it('WidthSaving / WidthMemory match by alias', () => {
        const wm = {name: 'WidthMemory'};
        assert.deepEqual(findFeature([wm], 'WidthSaving'), wm);
        assert.deepEqual(findFeature([{name: 'WidthSaving'}], 'WidthMemory'), {name: 'WidthSaving'});
    });

    it('Tooltip / CellTooltips match by alias', () => {
        const tt = {name: 'CellTooltips'};
        assert.deepEqual(findFeature([tt], 'Tooltip'), tt);
    });

    it('undefined when missing', () => {
        assert.equal(findFeature(undefined, FEATURE.PAGING), undefined);
        assert.equal(findFeature([], FEATURE.FILTERING), undefined);
    });
});
