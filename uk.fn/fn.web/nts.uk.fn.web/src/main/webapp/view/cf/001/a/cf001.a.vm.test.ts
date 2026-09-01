/**
 * CF001_A — test ViewModel không DOM (P4), theo pattern
 * `runScreenModelLifecycle` / `createScreenModelLifecycleSpy`
 * (screen-runtime/screen-model-test-harness.ts — xem MVVM.md §"Test ViewModel không DOM").
 *
 * Scope: lifecycle cơ bản + state mock ban đầu (4 TK, TK BIDV feedError=true) + 1 hành động
 * chính (saveNewAccount — thêm TK mới không throw, cập nhật danh sách + tab).
 */
import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {runScreenModelLifecycle} from '@common/screen';
import {setDialogService} from 'nts.uk.vue.web';

import {Cf001A} from './cf001.a.vm';

/**
 * MOCK_ACCOUNTS trong cf001.a.vm.ts là hằng module-level — `ref()` bọc theo tham chiếu, KHÔNG
 * copy. Test nào mutate mảng (push/…) phải clone trước để tránh rò rỉ state sang test khác /
 * instance khác trong cùng tiến trình `node --test` (không phải bug thật — production chỉ tạo
 * đúng 1 singleton/screenId nên không bao giờ có 2 instance cùng lúc).
 */
function newVm(): Cf001A {
    const vm = new Cf001A();
    // JSON round-trip thay vì structuredClone — accounts.value là Proxy reactive của Vue,
    // structuredClone không xử lý được Proxy ("[object Array] could not be cloned").
    vm.accounts.value = JSON.parse(JSON.stringify(vm.accounts.value));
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

describe('CF001_A — Bảng điều khiển Dòng tiền', () => {
    it('lifecycle init/mount/destroy không throw', async () => {
        const vm = new Cf001A();
        const log = await runScreenModelLifecycle(vm);
        assert.deepEqual(log, ['init', 'mount', 'unmounted', 'destroy']);
    });

    it('state mock ban đầu — 4 tài khoản, BIDV feedError=true', () => {
        const vm = new Cf001A();
        assert.equal(vm.accounts.value.length, 4);
        const bidv = vm.accounts.value.find((a) => a.id === 'bidv');
        assert.ok(bidv);
        assert.equal(bidv?.feedError, true);
        assert.ok(bidv?.feedErrorMessage);
        const others = vm.accounts.value.filter((a) => a.id !== 'bidv');
        assert.ok(others.every((a) => a.feedError === false));
    });

    it('selectAccount đổi activeTab đúng id', () => {
        const vm = new Cf001A();
        vm.selectAccount('tcb');
        assert.equal(vm.activeTab.value, 'tcb');
        assert.equal(vm.selectedAccount.value?.id, 'tcb');
    });

    it('saveNewAccount — thêm TK mới vào danh sách, chuyển sang tab mới, reset form', () => {
        const vm = newVm();
        const soLuongBanDau = vm.accounts.value.length;
        vm.addForm.value = {
            tenNganHang: 'Sacombank',
            soTaiKhoan: '0099887766',
            chiNhanh: 'CN Quận 1',
            loaiTaiKhoan: 'Thanh toán',
            loaiTien: 'VND',
        };
        vm.saveNewAccount();
        assert.equal(vm.accounts.value.length, soLuongBanDau + 1);
        const added = vm.accounts.value.at(-1);
        assert.equal(added?.tenNganHang, 'Sacombank');
        assert.equal(added?.soTaiKhoanMasked, '**** 7766');
        assert.equal(vm.activeTab.value, added?.id);
        assert.equal(vm.addForm.value.tenNganHang, '');
    });

    it('saveNewAccount — bỏ qua khi thiếu tên NH hoặc số TK', () => {
        const vm = newVm();
        const soLuongBanDau = vm.accounts.value.length;
        vm.addForm.value = {tenNganHang: '', soTaiKhoan: '', chiNhanh: '', loaiTaiKhoan: 'Thanh toán', loaiTien: 'VND'};
        vm.saveNewAccount();
        assert.equal(vm.accounts.value.length, soLuongBanDau);
    });
});
