/**
 * CFO004_A — test ViewModel không DOM (P4). Scope: lifecycle, state mock ban đầu (Tab1 mặc định,
 * baseline DSO/DPO/tỷ lệ vay), và hành động chính (Tab4 Đòn bẩy & Hòa vốn khớp canonical
 * DOL=2,15/DFL=1,14/DCL=2,44 — UAT-CFO04-07; savePlan; setScenario Tab2 APV).
 */
import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {runScreenModelLifecycle} from '@common/screen';
import {setDialogService} from 'nts.uk.vue.web';

import {Cfo004A} from './cfo004.a.vm';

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

describe('CFO004_A — Buồng Chỉ huy Chiến lược', () => {
    it('lifecycle init/mount/destroy không throw', async () => {
        const vm = new Cfo004A();
        const log = await runScreenModelLifecycle(vm);
        assert.deepEqual(log, ['init', 'mount', 'unmounted', 'destroy']);
    });

    it('state mock ban đầu — Tab1 mặc định, baseline DSO=45/DPO=30, tỷ lệ vay=35%', () => {
        const vm = new Cfo004A();
        assert.equal(vm.activeTab.value, 'tab1');
        assert.equal(vm.giaDinhDSO.value, 45);
        assert.equal(vm.giaDinhDPO.value, 30);
        assert.equal(vm.giaDinhTyLeVay.value, 35);
        // Ở baseline, mô phỏng chưa lệch so với FCFE cơ sở
        assert.equal(vm.wcCashEffect.value, 0);
        assert.equal(vm.netBorrowingEffect.value, 0);
    });

    it('Tab4 Đòn bẩy & Hòa vốn — khớp canonical DOL=2,15 / DFL=1,14 / DCL=2,44 (UAT-CFO04-07)', () => {
        const vm = new Cfo004A();
        assert.ok(Math.abs(vm.dol.value - 2.15) < 0.01, `dol=${vm.dol.value}`);
        assert.ok(Math.abs(vm.dfl.value - 1.14) < 0.01, `dfl=${vm.dfl.value}`);
        assert.ok(Math.abs(vm.dcl.value - 2.44) < 0.01, `dcl=${vm.dcl.value}`);
        assert.ok(Math.abs(vm.diemHoaVon.value - 127_572_600_000) < 1_000_000, `breakeven=${vm.diemHoaVon.value}`);
        assert.ok(Math.abs(vm.bienAnToan.value - 46.6) < 0.1, `mos=${vm.bienAnToan.value}`);
    });

    it('setTab — chuyển tab tab1..tab4', () => {
        const vm = new Cfo004A();
        vm.setTab('tab4');
        assert.equal(vm.activeTab.value, 'tab4');
    });

    it('WC what-if — tăng DPO thêm cải thiện FCFE mô phỏng (dòng tiền dương hơn)', () => {
        const vm = new Cfo004A();
        const fcfeBase = vm.fcfeMoPhong.value;
        vm.giaDinhDPO.value = 45; // trả chậm hơn 15 ngày so baseline 30
        assert.ok(vm.fcfeMoPhong.value > fcfeBase);
    });

    it('setScenario (Tab2 APV) — kịch bản stress_nang giảm EBITDA mô phỏng so với cơ sở', () => {
        const vm = new Cfo004A();
        const ebitdaCoSo = vm.ebitdaMoPhong.value;
        vm.setScenario('stress_nang');
        assert.equal(vm.scenarioId.value, 'stress_nang');
        assert.ok(vm.ebitdaMoPhong.value < ebitdaCoSo);
    });

    it('savePlan — thêm kế hoạch mới vào savedPlans, removePlan xoá lại', async () => {
        const vm = new Cfo004A();
        await vm.savePlan();
        assert.equal(vm.savedPlans.value.length, 1);
        const id = vm.savedPlans.value[0].id;
        vm.removePlan(id);
        assert.equal(vm.savedPlans.value.length, 0);
    });
});
