import assert from 'node:assert/strict';
import {describe, it} from 'node:test';
import {ref} from 'vue';

import {createVmView, getVmRaw, vmModel} from '../src/mvvm/view-model/screen-vm-bindings';

describe('createVmView', () => {
    it('unwraps Ref for template v-model', () => {
        const raw = {name: ref('abc'), save() {}};
        const vm = createVmView(raw);

        assert.equal(vm.name, 'abc');
        vm.name = 'xyz';
        assert.equal(raw.name.value, 'xyz');
    });

    it('vmModel(vm, key) works with view proxy', () => {
        const raw = {amount: ref(10)};
        const vm = createVmView(raw);
        const amount = vmModel(vm, 'amount');

        assert.equal(amount.value, 10);
        amount.value = 20;
        assert.equal(raw.amount.value, 20);
        assert.equal(getVmRaw(vm), raw);
    });

    it('getVmRaw tráº£ vá» instance gá»‘c', () => {
        const raw = {year: ref(30)};
        const vm = createVmView(raw);
        assert.equal(getVmRaw(vm), raw);
        assert.equal(vm.year, 30);
    });
});
