/**
 * DATA102_A — test ViewModel không DOM (P4). Scope: lifecycle, state mock ban đầu (10 field
 * Dupont+Z theo IMPORT-SCHEMAS.md §2.1 + 2 field WC-Inventory + 4 field CAPEX-PPE), và CRUD
 * mapping chính.
 */
import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {runScreenModelLifecycle} from '@common/screen';
import {setDialogService} from 'nts.uk.vue.web';

import {Data102A} from './data102.a.vm';

function newVm(): Data102A {
    const vm = new Data102A();
    vm.mapRows.value = JSON.parse(JSON.stringify(vm.mapRows.value));
    return vm;
}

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

describe('DATA102_A — Mapping chỉ tiêu & quy tắc validate', () => {
    it('lifecycle init/mount/destroy không throw', async () => {
        const vm = new Data102A();
        const log = await runScreenModelLifecycle(vm);
        assert.deepEqual(log, ['init', 'mount', 'unmounted', 'destroy']);
    });

    it('state mock ban đầu — đủ 16 field (10 Dupont+Z + 2 WC-Inventory + 4 CAPEX-PPE)', () => {
        const vm = newVm();
        assert.equal(vm.mapRows.value.length, 16);
        assert.ok(vm.mapRows.value.some((r) => r.maNoiBo === 'WC'));
        assert.ok(vm.mapRows.value.some((r) => r.maNoiBo === 'TSCD_NG'));
        assert.equal(vm.hasNoMapping.value, false);
    });

    // fn-cfo-010 (2026-08): pack CAPEX-PPE phải gom đúng 4 field mới, không phá pack rules cũ.
    it('packRules — Pack "CAPEX-PPE" gom đúng 4 field TSCĐ mới', () => {
        const vm = newVm();
        const rule = vm.packRules.value.find((r) => r.packId === 'CAPEX-PPE');
        assert.ok(rule);
        assert.deepEqual(rule.requiredFields.sort(), ['CAPEX', 'KHAU_HAO', 'TSCD_HMLK', 'TSCD_NG']);
    });

    it('packRules — Pack "Z-Score" gom đúng các field batBuocPack chứa Z-Score', () => {
        const vm = newVm();
        const zRule = vm.packRules.value.find((r) => r.packId === 'Z-Score');
        assert.ok(zRule);
        assert.ok(zRule.requiredFields.includes('WC'));
        assert.ok(zRule.requiredFields.includes('EBIT'));
    });

    it('activeTab — mặc định "map", đổi được sang "rules"', () => {
        const vm = newVm();
        assert.equal(vm.activeTab.value, 'map');
        vm.activeTab.value = 'rules';
        assert.equal(vm.activeTab.value, 'rules');
    });

    it('saveMapping — chặn khi thiếu Mã nội bộ hoặc Cột file', async () => {
        const vm = newVm();
        vm.form.value = {...vm.form.value, maNoiBo: '', cotFile: ''};
        await vm.saveMapping();
        assert.ok(vm.errorMessage.value?.includes('Mã nội bộ'));
    });

    it('editRow → saveMapping — sửa dòng hiện có, không tạo dòng mới', async () => {
        const vm = newVm();
        const soLuongBanDau = vm.mapRows.value.length;
        vm.editRow('DT');
        vm.form.value = {...vm.form.value, cotFile: 'col_A_moi'};
        await vm.saveMapping();
        assert.equal(vm.errorMessage.value, null);
        assert.equal(vm.mapRows.value.length, soLuongBanDau);
        assert.equal(vm.mapRows.value.find((r) => r.id === 'DT')?.cotFile, 'col_A_moi');
    });

    it('duplicateColumnWarning — false ở state mock ban đầu (không trùng cotFile)', () => {
        const vm = newVm();
        assert.equal(vm.duplicateColumnWarning.value, false);
    });

    it('importMap — nạp lại map mẫu không throw', async () => {
        const vm = newVm();
        await vm.importMap();
        assert.equal(vm.mapRows.value.length, 16);
    });
});
