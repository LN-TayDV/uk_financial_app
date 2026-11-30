/**
 * CAS001_A — test ViewModel không DOM.
 */
import assert from 'node:assert/strict';
import {describe, it} from 'node:test';
import {runScreenModelLifecycle} from '@common/screen';
import {Cas001A, I18N_VI, I18N_EN} from './cas001.a.vm';

describe('CAS001_A — lifecycle', () => {
    it('init/destroy không throw', async () => {
        const vm = new Cas001A();
        const log = await runScreenModelLifecycle(vm, {phases: ['init', 'destroy']});
        assert.deepEqual(log, ['init', 'destroy']);
    });
    it('init sets state INITIAL', async () => {
        const vm = new Cas001A();
        await vm.init();
        assert.equal(vm.state.value, 'INITIAL');
        assert.deepEqual(vm.positions.value, []);
        assert.equal(vm.total.value, 0);
    });
});

describe('CAS001_A — i18n', () => {
    it('vi/en key parity', () => {
        assert.deepEqual(Object.keys(I18N_VI).sort(), Object.keys(I18N_EN).sort());
    });
    it('t() returns Vietnamese string', () => {
        const vm = new Cas001A();
        assert.equal(vm.t('CAS001A_1'), 'Vị thế tiền mặt');
    });
});
