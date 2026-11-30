/**
 * ACC101_A — test ViewModel không DOM.
 */
import assert from 'node:assert/strict';
import {describe, it} from 'node:test';
import {runScreenModelLifecycle} from '@common/screen';
import {Acc101A, I18N_VI, I18N_EN} from './acc101.a.vm';

describe('ACC101_A — lifecycle', () => {
    it('init/destroy không throw', async () => {
        const vm = new Acc101A();
        const log = await runScreenModelLifecycle(vm, {phases: ['init', 'destroy']});
        assert.deepEqual(log, ['init', 'destroy']);
    });
    it('init sets state INITIAL', async () => {
        const vm = new Acc101A();
        await vm.init();
        assert.equal(vm.state.value, 'INITIAL');
        assert.deepEqual(vm.settings.value, []);
    });
});

describe('ACC101_A — i18n', () => {
    it('vi/en key parity', () => {
        assert.deepEqual(Object.keys(I18N_VI).sort(), Object.keys(I18N_EN).sort());
    });
    it('t() returns Vietnamese string', () => {
        const vm = new Acc101A();
        assert.equal(vm.t('ACC101A_1'), 'Cài đặt tài khoản');
    });
});
