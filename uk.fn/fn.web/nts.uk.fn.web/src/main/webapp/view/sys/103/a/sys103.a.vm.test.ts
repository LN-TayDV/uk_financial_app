/**
 * SYS103_A — test ViewModel không DOM (P4). Scope: lifecycle, state mock ban đầu (2 TK NH mock
 * độc lập), chọn/lưu TK mặc định, validate. KHÔNG gọi openCf101() thật trong test — hàm này
 * dispatch navigate thật (window.location) qua routing-navigate.ts, không có giá trị assert và có
 * thể phát sinh fetch nền không mong muốn trong môi trường test (xem screen-runtime/docs/MVVM.md).
 */
import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {runScreenModelLifecycle} from '@common/screen';
import {setDialogService} from 'nts.uk.vue.web';

import {Sys103A} from './sys103.a.vm';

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

describe('SYS103_A — Tài khoản ngân hàng', () => {
    it('lifecycle init/mount/destroy không throw', async () => {
        const vm = new Sys103A();
        const log = await runScreenModelLifecycle(vm);
        assert.deepEqual(log, ['init', 'mount', 'unmounted', 'destroy']);
    });

    it('state mock ban đầu — 2 tài khoản, mặc định là TK đầu tiên', () => {
        const vm = new Sys103A();
        assert.equal(vm.accountOptions.value.length, 2);
        assert.equal(vm.taiKhoanMacDinh.value, 'acc-1');
    });

    it('selectDefaultAccount — đổi tài khoản mặc định', () => {
        const vm = new Sys103A();
        vm.selectDefaultAccount('acc-2');
        assert.equal(vm.taiKhoanMacDinh.value, 'acc-2');
    });

    it('saveBankDefault — chặn khi tài khoản mặc định không tồn tại trong danh sách', async () => {
        const vm = new Sys103A();
        vm.taiKhoanMacDinh.value = 'acc-khong-ton-tai';
        await vm.saveBankDefault();
        assert.ok(vm.errorMessage.value?.includes('hợp lệ'));
    });

    it('saveBankDefault — lưu thành công khi tài khoản hợp lệ', async () => {
        const vm = new Sys103A();
        vm.selectDefaultAccount('acc-2');
        await vm.saveBankDefault();
        assert.equal(vm.errorMessage.value, null);
    });

    it('cancelEdit — khôi phục tài khoản mặc định về giá trị đã lưu', () => {
        const vm = new Sys103A();
        vm.selectDefaultAccount('acc-2');
        vm.cancelEdit();
        assert.equal(vm.taiKhoanMacDinh.value, 'acc-1');
    });
});
