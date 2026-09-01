/**
 * SYS106_A — test ViewModel không DOM (P4). Scope: lifecycle, state mock ban đầu (locale VN cố
 * định MVP-lock + đơn vị tiền mặc định VND), đổi đơn vị tiền + Lưu/Hủy.
 */
import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {runScreenModelLifecycle} from '@common/screen';
import {setDialogService} from 'nts.uk.vue.web';

import {DINH_DANG_NGAY_MVP, DINH_DANG_TIEN_MVP, NGON_NGU_MVP, Sys106A} from './sys106.a.vm';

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

describe('SYS106_A — Ngôn ngữ & định dạng', () => {
    it('lifecycle init/mount/destroy không throw', async () => {
        const vm = new Sys106A();
        const log = await runScreenModelLifecycle(vm);
        assert.deepEqual(log, ['init', 'mount', 'unmounted', 'destroy']);
    });

    it('state mock ban đầu — locale VN cố định (MVP-lock), đơn vị tiền mặc định VND', () => {
        const vm = new Sys106A();
        assert.equal(vm.ngonNgu, NGON_NGU_MVP);
        assert.equal(vm.dinhDangNgay, DINH_DANG_NGAY_MVP);
        assert.equal(vm.dinhDangTien, DINH_DANG_TIEN_MVP);
        assert.equal(vm.donViTienMacDinh.value, 'VND');
    });

    it('selectCurrency — đổi đơn vị tiền mặc định', () => {
        const vm = new Sys106A();
        vm.selectCurrency('USD');
        assert.equal(vm.donViTienMacDinh.value, 'USD');
    });

    it('saveLocale — lưu đơn vị tiền mới không throw', async () => {
        const vm = new Sys106A();
        vm.selectCurrency('EUR');
        await vm.saveLocale();
        assert.equal(vm.donViTienMacDinh.value, 'EUR');
    });

    it('cancelEdit — khôi phục đơn vị tiền về giá trị đã lưu gần nhất', async () => {
        const vm = new Sys106A();
        vm.selectCurrency('USD');
        await vm.saveLocale();
        vm.selectCurrency('EUR');
        vm.cancelEdit();
        assert.equal(vm.donViTienMacDinh.value, 'USD');
    });
});
