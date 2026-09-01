/**
 * CFO101_A — test ViewModel không DOM (P4). Scope: lifecycle, state mock ban đầu (form CAPM +
 * isCertified), công thức CAPM/WACC live (Re, WACC canonical), validate Lưu, và Hủy khi form dirty.
 *
 * CANONICAL (đồng bộ header cfo101.a.vm.ts): Re = 12,825%, WACC = 11,15%.
 */
import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {runScreenModelLifecycle} from '@common/screen';
import {setDialogService} from 'nts.uk.vue.web';

import {Cfo101A} from './cfo101.a.vm';

let infoCallCount = 0;
let confirmResult = true;
setDialogService({
    info: async () => {
        infoCallCount += 1;
    },
    caution: async () => {
    },
    error: async () => {
    },
    alertError: async () => {
    },
    confirm: async () => confirmResult,
});

describe('CFO101_A — Tham số WACC & CAPM', () => {
    it('lifecycle init/mount/destroy không throw', async () => {
        const vm = new Cfo101A();
        const log = await runScreenModelLifecycle(vm);
        assert.deepEqual(log, ['init', 'mount', 'unmounted', 'destroy']);
    });

    it('state mock ban đầu — đúng form CAPM chốt hiện tại', () => {
        const vm = new Cfo101A();
        assert.equal(vm.form.value.rf, 4.2);
        assert.equal(vm.form.value.rmRf, 7.5);
        assert.equal(vm.form.value.beta, 1.15);
        assert.equal(vm.form.value.dv, 35);
        assert.equal(vm.form.value.rdPreTax, 9.8);
        assert.equal(vm.thueSuatTNDN, 20);
        assert.equal(vm.isCertified.value, true);
        assert.equal(vm.isDirty.value, false);
    });

    it('Re — tính đúng công thức CAPM: Rf + Beta × (Rm−Rf) = 12,825%', () => {
        const vm = new Cfo101A();
        assert.equal(vm.re.value, 12.825);
    });

    it('WACC — tính đúng công thức: Ev×Re + Dv×Rd(sau thuế, hiệu dụng) = 11,15%', () => {
        const vm = new Cfo101A();
        assert.equal(vm.wacc.value.toFixed(2), '11.15');
    });

    it('save — chặn khi Rf/Rm−Rf/Rd/D-V ngoài 0–100%', async () => {
        const vm = new Cfo101A();
        vm.form.value = {...vm.form.value, rf: -1};
        await vm.save();
        assert.ok(vm.errorMessage.value?.includes('0–100%'));
    });

    it('save — chặn khi Beta ngoài 0–5', async () => {
        const vm = new Cfo101A();
        vm.form.value = {...vm.form.value, beta: 6};
        await vm.save();
        assert.ok(vm.errorMessage.value?.includes('Beta'));
    });

    it('save — lưu thành công, hiện cảnh báo mở lại GOV vì đã CERT', async () => {
        infoCallCount = 0;
        const vm = new Cfo101A();
        vm.form.value = {...vm.form.value, beta: 1.2};
        await vm.save();
        assert.equal(vm.errorMessage.value, null);
        assert.equal(vm.isDirty.value, false);
        assert.equal(infoCallCount, 1);
    });

    it('cancel — form dirty, confirm true → revert snapshot đã lưu gần nhất', async () => {
        confirmResult = true;
        const vm = new Cfo101A();
        vm.form.value = {...vm.form.value, dv: 40};
        assert.equal(vm.isDirty.value, true);
        await vm.cancel();
        assert.equal(vm.form.value.dv, 35);
        assert.equal(vm.errorMessage.value, null);
    });

    it('cancel — form dirty, confirm false → giữ nguyên thay đổi chưa lưu', async () => {
        confirmResult = false;
        const vm = new Cfo101A();
        vm.form.value = {...vm.form.value, dv: 40};
        await vm.cancel();
        assert.equal(vm.form.value.dv, 40);
        confirmResult = true;
    });
});
