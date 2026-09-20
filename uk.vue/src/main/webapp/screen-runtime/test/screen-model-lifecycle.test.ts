import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import {
    defineScreenRegistration,
    isScreenRegistration,
} from '../src/mvvm/registration/screen-registration';
import {
    createScreenModelLifecycleSpy,
    runScreenModelLifecycle,
    toScreenMainLifecycle,
} from '../src/mvvm/view-model/screen-model-test-harness';

describe('defineScreenRegistration — P3', () => {
    it('freeze + path bắt buộc', () => {
        const reg = defineScreenRegistration({ path: 'ffr/001/a', layout: { screenTitle: 'A' } });
        assert.equal(reg.path, 'ffr/001/a');
        assert.throws(() => {
            (reg as { path: string }).path = 'x';
        });
        assert.throws(
            () => defineScreenRegistration({ path: '' }),
            /path is required/,
        );
    });

    it('isScreenRegistration', () => {
        assert.equal(isScreenRegistration({ path: 'demo/001/a' }), true);
        assert.equal(isScreenRegistration({}), false);
        assert.equal(isScreenRegistration(null), false);
    });
});

describe('runScreenModelLifecycle — P4', () => {
    it('chạy init → mount → unmounted → destroy không DOM', async () => {
        const spy = createScreenModelLifecycleSpy();
        const log = await runScreenModelLifecycle(spy);
        assert.deepEqual(log, ['init', 'mount', 'unmounted', 'destroy']);
        assert.deepEqual(spy.phases, log);
    });

    it('chỉ chạy phases được chọn', async () => {
        const calls: string[] = [];
        const model = {
            init: () => {
                calls.push('init');
            },
            mount: () => {
                calls.push('mount');
            },
            destroy: () => {
                calls.push('destroy');
            },
        };
        const log = await runScreenModelLifecycle(model, { phases: ['init', 'destroy'] });
        assert.deepEqual(log, ['init', 'destroy']);
    });

    it('toScreenMainLifecycle — map hook', async () => {
        const spy = createScreenModelLifecycleSpy();
        const lifecycle = toScreenMainLifecycle(spy);
        await lifecycle.init?.();
        await lifecycle.mount?.();
        await lifecycle.unmounted?.();
        await lifecycle.destroy?.();
        assert.deepEqual(spy.phases, ['init', 'mount', 'unmounted', 'destroy']);
    });
});
