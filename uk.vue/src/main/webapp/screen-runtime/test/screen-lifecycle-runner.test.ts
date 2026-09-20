import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {runScreenLifecycleHook} from '../src/mvvm/lifecycle/screen-lifecycle-runner';

describe('runScreenLifecycleHook', () => {
    it('cháº¡y hook thÃ nh cÃ´ng', async () => {
        const order: string[] = [];
        await runScreenLifecycleHook('init', async () => {
            order.push('init');
        });
        assert.deepEqual(order, ['init']);
    });

    it('exception â€” log, khÃ´ng throw', async () => {
        const original = console.error;
        const logs: unknown[] = [];
        console.error = (...args: unknown[]) => logs.push(args);
        try {
            await runScreenLifecycleHook('mount', () => {
                throw new Error('boom');
            });
            assert.ok(logs.length > 0);
        } finally {
            console.error = original;
        }
    });
});
