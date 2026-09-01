/**
 * FORM101_A — test ViewModel không DOM (P4). Scope: lifecycle, state mock ban đầu (14 biến chuẩn),
 * và hành động chính (saveVariable validate format/trùng mã — SPEC §8 rule 1/2; deleteVariable chặn
 * khi biến còn được công thức Hoạt động dùng — SPEC §8 rule 3).
 */
import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {runScreenModelLifecycle} from '@common/screen';
import {setDialogService} from 'nts.uk.vue.web';

import {Form101A} from './form101.a.vm';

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

describe('FORM101_A — Quản lý Biến số Hệ thống', () => {
    it('lifecycle init/mount/destroy không throw', async () => {
        const vm = new Form101A();
        const log = await runScreenModelLifecycle(vm);
        assert.deepEqual(log, ['init', 'mount', 'unmounted', 'destroy']);
    });

    it('state mock ban đầu — 14 biến chuẩn, chưa chọn biến nào', () => {
        const vm = new Form101A();
        assert.equal(vm.variables.value.length, 14);
        assert.equal(vm.selectedMaBien.value, null);
        assert.ok(vm.variables.value.some((v) => v.maBien === '{ThueSuatTNDN}'));
    });

    it('addNew — mở form trống, isNew true', () => {
        const vm = new Form101A();
        vm.addNew();
        assert.equal(vm.isNew.value, true);
        assert.equal(vm.form.value.maBien, '');
    });

    it('editVariable — nạp đúng biến đã chọn vào form', () => {
        const vm = new Form101A();
        vm.editVariable('{EBIT}');
        assert.equal(vm.selectedMaBien.value, '{EBIT}');
        assert.equal(vm.isNew.value, false);
        assert.equal(vm.form.value.tenBien, 'EBIT');
    });

    it('saveVariable — SPEC §8 rule 1: mã biến sai định dạng bị chặn, không throw', async () => {
        const vm = new Form101A();
        vm.addNew();
        vm.form.value = {
            ...vm.form.value,
            maBien: 'EBIT',
            tenBien: 'EBIT',
            kieuDuLieu: 'Tiền',
            nguonDuLieu: 'BCTC',
            duongDanBCTC: 'x'
        };
        await vm.saveVariable();
        assert.match(vm.errorMessage.value ?? '', /định dạng/);
        assert.equal(vm.variables.value.length, 14);
    });

    it('saveVariable — SPEC §8 rule 2: mã biến trùng bị chặn', async () => {
        const vm = new Form101A();
        vm.addNew();
        vm.form.value = {
            ...vm.form.value,
            maBien: '{EBIT}',
            tenBien: 'EBIT trùng',
            kieuDuLieu: 'Tiền',
            nguonDuLieu: 'BCTC',
            duongDanBCTC: 'x'
        };
        await vm.saveVariable();
        assert.match(vm.errorMessage.value ?? '', /trùng/);
        assert.equal(vm.variables.value.length, 14);
    });

    it('saveVariable — biến mới hợp lệ được thêm vào danh sách', async () => {
        const vm = new Form101A();
        vm.addNew();
        vm.form.value = {
            maBien: '{Test}',
            tenBien: 'Biến test',
            kieuDuLieu: 'Số',
            nguonDuLieu: 'Nhập tay',
            duongDanBCTC: '',
            moTa: '',
            dungBoiCongThuc: []
        };
        await vm.saveVariable();
        assert.equal(vm.errorMessage.value, null);
        assert.equal(vm.variables.value.length, 15);
        assert.equal(vm.selectedMaBien.value, null); // cancelEdit sau khi lưu
    });

    it('deleteVariable — SPEC §8 rule 3: chặn xoá biến còn công thức Hoạt động dùng', async () => {
        const vm = new Form101A();
        await vm.deleteVariable('{EBIT}');
        assert.match(vm.errorMessage.value ?? '', /đang được công thức/);
        assert.equal(vm.variables.value.length, 14);
    });
});
