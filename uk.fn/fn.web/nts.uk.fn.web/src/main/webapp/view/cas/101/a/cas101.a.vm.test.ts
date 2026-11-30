/**
 * CAS101_A — test ViewModel không DOM.
 */
import assert from 'node:assert/strict';
import {describe, it} from 'node:test';
import {runScreenModelLifecycle} from '@common/screen';
import {Cas101A, I18N_VI, I18N_EN} from './cas101.a.vm';

describe('CAS101_A — lifecycle', () => {
    it('init/destroy không throw', async () => {
        const vm = new Cas101A();
        const log = await runScreenModelLifecycle(vm, {phases: ['init', 'destroy']});
        assert.deepEqual(log, ['init', 'destroy']);
    });
    it('init sets state INITIAL', async () => {
        const vm = new Cas101A();
        await vm.init();
        assert.equal(vm.state.value, 'INITIAL');
        assert.deepEqual(vm.accounts.value, []);
    });
});

describe('CAS101_A — i18n', () => {
    it('vi/en key parity', () => {
        assert.deepEqual(Object.keys(I18N_VI).sort(), Object.keys(I18N_EN).sort());
    });
});
