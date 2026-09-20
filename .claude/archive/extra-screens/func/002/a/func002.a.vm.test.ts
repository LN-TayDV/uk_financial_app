/**
 * FUNC002_A — test ViewModel không DOM (P4). Scope: lifecycle + pure state helpers only —
 * network calls (registry/eligibility/estimate/quantify) are exercised by the backend smoke
 * tests, not re-mocked here (see docs/research/IMPLEMENTATION_AUDIT — Phase A section).
 */
import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {runScreenModelLifecycle} from '@common/screen';
import {setDialogService} from 'nts.uk.vue.web';

import {Func002A} from './func002.a.vm';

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

describe('FUNC002_A — Mô hình Kinh tế lượng', () => {
    it('lifecycle init/mount/destroy không throw', async () => {
        const vm = new Func002A();
        const log = await runScreenModelLifecycle(vm);
        assert.deepEqual(log, ['init', 'mount', 'unmounted', 'destroy']);
    });

    it('activeTab mặc định là regression, modelsForActiveTab rỗng khi registry chưa tải', () => {
        const vm = new Func002A();
        assert.equal(vm.activeTab.value, 'regression');
        assert.deepEqual(vm.modelsForActiveTab.value, []);
    });

    it('setTab chuyển tab đúng, kể cả sang results', () => {
        const vm = new Func002A();
        vm.setTab('volatility');
        assert.equal(vm.activeTab.value, 'volatility');
        vm.setTab('results');
        assert.equal(vm.activeTab.value, 'results');
    });

    it('modelsForFamily lọc đúng theo model_family khi registry đã có dữ liệu', () => {
        const vm = new Func002A();
        vm.registry.value = [
            {model_id: 'FE-M-001', model_family: 'REGRESSION'} as any,
            {model_id: 'FE-M-011', model_family: 'VOLATILITY'} as any,
        ];
        assert.deepEqual(
            vm.modelsForFamily('REGRESSION').map((m) => m.model_id),
            ['FE-M-001'],
        );
        assert.deepEqual(
            vm.modelsForFamily('VOLATILITY').map((m) => m.model_id),
            ['FE-M-011'],
        );
    });
});
