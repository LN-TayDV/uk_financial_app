/**
 * CAS003_A — test ViewModel không DOM.
 */
import assert from 'node:assert/strict';
import {describe, it} from 'node:test';
import {runScreenModelLifecycle} from '@common/screen';
import {Cas003A, I18N_VI, I18N_EN} from './cas003.a.vm';

describe('CAS003_A — lifecycle', () => {
    it('init/destroy không throw', async () => {
        const vm = new Cas003A();
        const log = await runScreenModelLifecycle(vm, {phases: ['init', 'destroy']});
        assert.deepEqual(log, ['init', 'destroy']);
    });
    it('init sets state INITIAL', async () => {
        const vm = new Cas003A();
        await vm.init();
        assert.equal(vm.state.value, 'INITIAL');
        assert.equal(vm.filing.value, null);
        assert.equal(vm.query.periodId, '2026-Q3');
    });
});

describe('CAS003_A — i18n', () => {
    it('vi/en key parity', () => {
        assert.deepEqual(Object.keys(I18N_VI).sort(), Object.keys(I18N_EN).sort());
    });
});
