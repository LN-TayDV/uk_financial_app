/**
 * ACC001_A — test ViewModel không DOM.
 * Scope: lifecycle, i18n parity, computed isActive.
 */
import assert from 'node:assert/strict';
import {describe, it} from 'node:test';
import {runScreenModelLifecycle} from '@common/screen';
import {Acc001A, I18N_VI, I18N_EN, t} from './acc001.a.vm';

async function initVm(): Promise<Acc001A> {
    const vm = new Acc001A();
    await vm.init();
    return vm;
}

describe('ACC001_A — lifecycle', () => {
    it('init/destroy không throw', async () => {
        const vm = new Acc001A();
        const log = await runScreenModelLifecycle(vm, {phases: ['init', 'destroy']});
        assert.deepEqual(log, ['init', 'destroy']);
    });
    it('init sets state INITIAL', async () => {
        const vm = await initVm();
        assert.equal(vm.state.value, 'INITIAL');
        assert.equal(vm.account.value, null);
    });
});

describe('ACC001_A — i18n', () => {
    it('vi/en key parity', () => {
        const viKeys = Object.keys(I18N_VI).sort();
        const enKeys = Object.keys(I18N_EN).sort();
        assert.deepEqual(viKeys, enKeys);
        assert.ok(viKeys.length >= 15);
    });
    it('t() returns Vietnamese string', () => {
        const vm = new Acc001A();
        assert.equal(vm.t('ACC001A_1'), 'Số dư tài khoản');
        assert.equal(vm.t('ACC001A_22'), 'Nạp tiền');
    });
});

describe('ACC001_A — computed', () => {
    it('isActive theo status', async () => {
        const vm = await initVm();
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        (vm as any).account.value = {status: 'ACTIVE'} as any;
        assert.equal(vm.isActive.value, true);
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        (vm as any).account.value = {status: 'FROZEN'} as any;
        assert.equal(vm.isActive.value, false);
    });
});
