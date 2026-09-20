import assert from 'node:assert/strict';
import {afterEach, beforeEach, describe, it} from 'node:test';

import {getWidthStorageKey, readWidthStore, replenLargeur, turfSurf, writeWidthStore,} from '../width-memory';
import {createMemoryStorage} from './helpers';

describe('width-memory localStorage', () => {
    const original = globalThis.localStorage;

    beforeEach(() => {
        (globalThis as any).localStorage = createMemoryStorage();
    });

    afterEach(() => {
        (globalThis as any).localStorage = original;
    });

    it('getWidthStorageKey  â€” urlPath/gridId', () => {
        assert.equal(getWidthStorageKey('/demo/001', 'grid1'), '/demo/001/grid1');
    });

    it('readWidthStore / writeWidthStore', () => {
        const key = 'test-key';
        writeWidthStore(key, {sheet1: {colA: 100}});
        assert.deepEqual(readWidthStore(key), {sheet1: {colA: 100}});
        assert.deepEqual(readWidthStore('missing'), {});
    });

    it('replenLargeur  â€” append-save column width', () => {
        const storageKey = 'k1';
        replenLargeur(storageKey, 'default', 'name', 150);
        const store = readWidthStore(storageKey);
        assert.equal(store.default.name, 150);
    });

    it('turfSurf  â€” save initial widths on first run', () => {
        const storageKey = 'k2';
        const cols = [{key: 'a', width: 80}, {key: 'b', width: 120}];
        const overrides = turfSurf(storageKey, cols, 'default', false);
        assert.deepEqual(overrides, {});
        const store = readWidthStore(storageKey);
        assert.equal(store.default.a, 80);
        assert.equal(store.default.b, 120);
    });

    it('turfSurf  â€” return saved widths as overrides', () => {
        const storageKey = 'k3';
        writeWidthStore(storageKey, {default: {a: 200, b: 90}});
        const overrides = turfSurf(storageKey, [{key: 'a'}, {key: 'b'}], 'default', false);
        assert.deepEqual(overrides, {a: 200, b: 90});
    });

    it('turfSurf reset  â€” clear sheet cache', () => {
        const storageKey = 'k4';
        writeWidthStore(storageKey, {default: {a: 50}});
        const overrides = turfSurf(storageKey, [{key: 'a', width: 80}], 'default', true);
        assert.deepEqual(overrides, {});
        assert.deepEqual(readWidthStore(storageKey), {});
    });
});
