/**
 * SYS102_A — test ViewModel không DOM (P4). Scope: lifecycle, state mock ban đầu (5 năm, 2 năm
 * quá khứ readonly), hành động chính đổi thuế suất năm hiện tại (chặn năm readonly), và validate
 * Lưu 0–50%.
 */
import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {runScreenModelLifecycle} from '@common/screen';
import {setDialogService} from 'nts.uk.vue.web';

import {Sys102A} from './sys102.a.vm';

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

const CURRENT_YEAR = new Date().getFullYear();

describe('SYS102_A — Thuế suất mô hình', () => {
    it('lifecycle init/mount/destroy không throw', async () => {
        const vm = new Sys102A();
        const log = await runScreenModelLifecycle(vm);
        assert.deepEqual(log, ['init', 'mount', 'unmounted', 'destroy']);
    });

    it('state mock ban đầu — 5 năm, 2 năm quá khứ readonly, 20% mọi năm', () => {
        const vm = new Sys102A();
        assert.equal(vm.taxTable.value.length, 5);
        assert.equal(vm.taxTable.value.filter((r) => r.readonly).length, 2);
        assert.ok(vm.taxTable.value.every((r) => r.thueSuatTNDN === 20));
    });

    it('updateTaxRate — đổi thuế suất năm hiện tại thành công', () => {
        const vm = new Sys102A();
        vm.updateTaxRate(CURRENT_YEAR, 22);
        const row = vm.taxTable.value.find((r) => r.year === CURRENT_YEAR);
        assert.equal(row?.thueSuatTNDN, 22);
    });

    it('updateTaxRate — chặn đổi năm readonly (quá khứ)', () => {
        const vm = new Sys102A();
        const pastYear = CURRENT_YEAR - 1;
        vm.updateTaxRate(pastYear, 30);
        const row = vm.taxTable.value.find((r) => r.year === pastYear);
        assert.equal(row?.thueSuatTNDN, 20, 'năm readonly không được đổi');
    });

    it('saveTaxModel — chặn khi thuế suất ngoài 0–50%', async () => {
        const vm = new Sys102A();
        vm.updateTaxRate(CURRENT_YEAR, 55);
        await vm.saveTaxModel();
        assert.ok(vm.errorMessage.value?.includes('0–50'));
    });

    it('saveTaxModel — lưu thành công khi hợp lệ', async () => {
        const vm = new Sys102A();
        vm.updateTaxRate(CURRENT_YEAR, 22);
        await vm.saveTaxModel();
        assert.equal(vm.errorMessage.value, null);
    });

    it('cancelEdit — khôi phục bảng thuế về giá trị đã lưu', () => {
        const vm = new Sys102A();
        vm.updateTaxRate(CURRENT_YEAR, 22);
        vm.cancelEdit();
        const row = vm.taxTable.value.find((r) => r.year === CURRENT_YEAR);
        assert.equal(row?.thueSuatTNDN, 20);
    });
});
