/**
 * FUNC001_A — test ViewModel không DOM (P4). Scope: lifecycle only — calculator state
 * sống trong composables catalog, ScreenModel không giữ domain state.
 */
import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {runScreenModelLifecycle} from '@common/screen';
import {setDialogService} from 'nts.uk.vue.web';

import {Func001A} from './func001.a.vm';

setDialogService({
    info: async () => {
    },
    caution: async () => {
    },
    error: async () => {
    },
    alertError: async () => {
    },
    confirm: async () => true,
});

describe('FUNC001_A — Máy tính / Thư viện Công thức', () => {
    it('lifecycle init/mount/destroy không throw', async () => {
        const vm = new Func001A();
        const log = await runScreenModelLifecycle(vm);
        assert.deepEqual(log, ['init', 'mount', 'unmounted', 'destroy']);
    });
});
