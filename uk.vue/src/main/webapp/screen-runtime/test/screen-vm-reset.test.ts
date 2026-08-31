import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { ref } from 'vue';

import { resetRefs, resetModalRefs } from '../src/mvvm/view-model/screen-vm-reset';

describe('resetRefs', () => {
    it('object map — gán giá trị ref rõ ràng', () => {
        const vm = {
            amount: ref<number | null>(99),
            name: ref('dirty'),
        };

        resetRefs(vm, { amount: null, name: '' });

        assert.equal(vm.amount.value, null);
        assert.equal(vm.name.value, '');
    });

    it('key list — suy luận null / rỗng', () => {
        const vm = {
            amount: ref<number | null>(42),
            name: ref('x'),
            active: ref(true),
            tags: ref(['a']),
        };

        resetRefs(vm, ['amount', 'name', 'active', 'tags']);

        assert.equal(vm.amount.value, null);
        assert.equal(vm.name.value, '');
        assert.equal(vm.active.value, false);
        assert.deepEqual(vm.tags.value, []);
    });
});

describe('resetModalRefs', () => {
    it('tự reset mọi writable ref trên instance', () => {
        const vm = {
            amount: ref<number | null>(99),
            name: ref('dirty'),
        };

        resetModalRefs(vm);

        assert.equal(vm.amount.value, null);
        assert.equal(vm.name.value, '');
    });

    it('override giá trị cụ thể', () => {
        const vm = { amount: ref(42) };

        resetModalRefs(vm, { amount: 0 });

        assert.equal(vm.amount.value, 0);
    });
});
