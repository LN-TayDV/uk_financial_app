// @ts-check
const assert = require('node:assert/strict');
const { describe, it } = require('node:test');

const { resolveScreenBuildConcurrency } = require('../cli/lib/build-concurrency.cjs');
const { runWorkPool } = require('../cli/lib/work-pool.cjs');

describe('build-concurrency', () => {
    it('respects SCREEN_BUILD_CONCURRENCY env', () => {
        const prev = process.env.SCREEN_BUILD_CONCURRENCY;
        process.env.SCREEN_BUILD_CONCURRENCY = '8';
        try {
            assert.equal(resolveScreenBuildConcurrency(), 8);
        } finally {
            if (prev === undefined) {
                delete process.env.SCREEN_BUILD_CONCURRENCY;
            } else {
                process.env.SCREEN_BUILD_CONCURRENCY = prev;
            }
        }
    });
});

describe('work-pool', () => {
    it('runs all items with concurrency limit', async () => {
        /** @type {number[]} */
        const order = [];
        const results = await runWorkPool([1, 2, 3, 4], 2, async (n) => {
            order.push(n);
            return n * 2;
        });
        assert.deepEqual(results.sort((a, b) => a - b), [2, 4, 6, 8]);
        assert.equal(order.length, 4);
    });
});
