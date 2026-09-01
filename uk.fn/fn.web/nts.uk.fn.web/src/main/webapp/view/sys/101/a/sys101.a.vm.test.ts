/**
 * SYS101_A — test ViewModel không DOM (P4). Scope: lifecycle, state mock ban đầu (thông tin DN
 * mock cố định), validate Lưu (đủ field bắt buộc + tháng 1–12), và cảnh báo remap khi đổi Thông tư.
 */
import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {runScreenModelLifecycle} from '@common/screen';
import {setDialogService} from 'nts.uk.vue.web';

import {Sys101A} from './sys101.a.vm';

let infoCallCount = 0;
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
    confirm: async () => true,
});

describe('SYS101_A — Doanh nghiệp & chế độ BCTC', () => {
    it('lifecycle init/mount/destroy không throw', async () => {
        const vm = new Sys101A();
        const log = await runScreenModelLifecycle(vm);
        assert.deepEqual(log, ['init', 'mount', 'unmounted', 'destroy']);
    });

    it('state mock ban đầu — đúng thông tin DN mặc định', () => {
        const vm = new Sys101A();
        assert.equal(vm.form.value.tenDoanhNghiep, 'Công ty TNHH Demo ABC');
        assert.equal(vm.form.value.cheDoKeToan, 'TT200');
        assert.equal(vm.form.value.namTaiChinhBatDau, 1);
    });

    it('onChangeCheDoKeToan — đổi Thông tư khác → hiện dialog cảnh báo remap', async () => {
        infoCallCount = 0;
        const vm = new Sys101A();
        await vm.onChangeCheDoKeToan('TT133');
        assert.equal(vm.form.value.cheDoKeToan, 'TT133');
        assert.equal(infoCallCount, 1);
    });

    it('saveCompanyInfo — chặn khi thiếu field bắt buộc', async () => {
        const vm = new Sys101A();
        vm.form.value = {...vm.form.value, tenDoanhNghiep: ''};
        await vm.saveCompanyInfo();
        assert.ok(vm.errorMessage.value?.includes('Tên DN'));
    });

    it('saveCompanyInfo — chặn khi tháng bắt đầu năm tài chính ngoài 1–12', async () => {
        const vm = new Sys101A();
        vm.updateNamTaiChinhBatDau(13);
        await vm.saveCompanyInfo();
        assert.ok(vm.errorMessage.value?.includes('1–12'));
    });

    it('saveCompanyInfo — lưu thành công khi đủ field hợp lệ', async () => {
        const vm = new Sys101A();
        vm.form.value = {...vm.form.value, tenDoanhNghiep: 'Công ty Mới'};
        await vm.saveCompanyInfo();
        assert.equal(vm.errorMessage.value, null);
    });

    it('cancelEdit — khôi phục về snapshot đã lưu gần nhất', () => {
        const vm = new Sys101A();
        vm.form.value = {...vm.form.value, tenDoanhNghiep: 'Sửa tạm'};
        vm.cancelEdit();
        assert.equal(vm.form.value.tenDoanhNghiep, 'Công ty TNHH Demo ABC');
    });
});
