/**
 * ACC102_A — test ViewModel không DOM.
 */
import assert from 'node:assert/strict';
import {describe, it} from 'node:test';
import {runScreenModelLifecycle} from '@common/screen';
import {Acc102A, I18N_VI, I18N_EN} from './acc102.a.vm';

describe('ACC102_A — lifecycle', () => {
    it('init/destroy không throw', async () => {
        const vm = new Acc102A();
        const log = await runScreenModelLifecycle(vm, {phases: ['init', 'destroy']});
        assert.deepEqual(log, ['init', 'destroy']);
    });
    it('init sets state INITIAL', async () => {
        const vm = new Acc102A();
        await vm.init();
        assert.equal(vm.state.value, 'INITIAL');
        assert.equal(vm.transactionId.value, 'TXN-001');
    });
    it('empty computed', async () => {
        const vm = new Acc102A();
        await vm.init();
        assert.equal(vm.empty.value, true);
    });
});

describe('ACC102_A — i18n', () => {
    it('vi/en key parity', () => {
        assert.deepEqual(Object.keys(I18N_VI).sort(), Object.keys(I18N_EN).sort());
    });
});
