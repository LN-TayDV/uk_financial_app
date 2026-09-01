/**
 * CF101_A — test ViewModel không DOM (P4). Scope: lifecycle, state mock ban đầu (2 TK NH), và CRUD
 * chính (thêm/sửa/xóa tài khoản) — mock local, dùng getDialogService giả lập qua setDialogService.
 */
import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {runScreenModelLifecycle} from '@common/screen';
import {setDialogService} from 'nts.uk.vue.web';

import {Cf101A} from './cf101.a.vm';

/**
 * MOCK_ACCOUNTS trong cf101.a.vm.ts là hằng module-level — `ref()` bọc theo tham chiếu, KHÔNG
 * copy. saveAccount() push/gán theo index mutate thẳng mảng gốc, nên phải clone trước khi test
 * nào thao tác CRUD, tránh rò rỉ state sang test khác trong cùng tiến trình `node --test`
 * (không phải bug thật — production chỉ tạo đúng 1 singleton/screenId).
 */
function newVm(): Cf101A {
    const vm = new Cf101A();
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

describe('CF101_A — Cấu hình Nguồn dữ liệu Dòng tiền', () => {
    it('lifecycle init/mount/destroy không throw', async () => {
        const vm = new Cf101A();
        const log = await runScreenModelLifecycle(vm);
        assert.deepEqual(log, ['init', 'mount', 'unmounted', 'destroy']);
    });

    it('state mock ban đầu — 2 tài khoản NH, đều Hoạt động', () => {
        const vm = newVm();
        assert.equal(vm.accounts.value.length, 2);
        assert.ok(vm.accounts.value.every((a) => a.trangThaiKetNoi === 'Hoạt động'));
    });

    it('addNew → saveAccount — thêm TK mới thành công, list tăng 1, form reset', async () => {
        const vm = newVm();
        const soLuongBanDau = vm.accounts.value.length;
        vm.addNew();
        assert.equal(vm.isNew.value, true);
        vm.form.value = {
            ...vm.form.value,
            tenNganHang: 'MB Bank',
            soTaiKhoan: '0123456789',
            taiKhoanKeToan: '1121',
            maAPI: 'mock-api-key-mb',
        };
        await vm.saveAccount();
        assert.equal(vm.errorMessage.value, null);
        assert.equal(vm.accounts.value.length, soLuongBanDau + 1);
        assert.ok(vm.accounts.value.some((a) => a.tenNganHang === 'MB Bank'));
        assert.ok(vm.selectedId.value); // giữ selectedId trên dòng vừa lưu (pane B)
    });

    it('saveAccount — chặn khi thiếu Mã API (1 trong 5 field bắt buộc theo SPEC)', async () => {
        const vm = newVm();
        const soLuongBanDau = vm.accounts.value.length;
        vm.addNew();
        vm.form.value = {...vm.form.value, tenNganHang: 'ACB', soTaiKhoan: '9999999999', maAPI: ''};
        await vm.saveAccount();
        assert.ok(vm.errorMessage.value?.includes('Mã API'));
        assert.equal(vm.accounts.value.length, soLuongBanDau); // không thêm mới
    });

    it('saveAccount — chặn trùng số tài khoản', async () => {
        const vm = newVm();
        const soLuongBanDau = vm.accounts.value.length;
        const soTaiKhoanCoSan = vm.accounts.value[0].soTaiKhoan;
        vm.addNew();
        vm.form.value = {
            ...vm.form.value,
            tenNganHang: 'BIDV',
            soTaiKhoan: soTaiKhoanCoSan,
            maAPI: 'mock-api-key-bidv',
        };
        await vm.saveAccount();
        assert.ok(vm.errorMessage.value?.includes('trùng'));
        assert.equal(vm.accounts.value.length, soLuongBanDau); // không thêm mới
    });

    it('editAccount → saveAccount — sửa TK hiện có, không tạo dòng mới', async () => {
        const vm = newVm();
        const soLuongBanDau = vm.accounts.value.length;
        const id = vm.accounts.value[0].id;
        vm.editAccount(id);
        vm.form.value = {...vm.form.value, taiKhoanKeToan: '1122'};
        await vm.saveAccount();
        assert.equal(vm.accounts.value.length, soLuongBanDau);
        assert.equal(vm.accounts.value.find((a) => a.id === id)?.taiKhoanKeToan, '1122');
    });

    it('deleteAccount — xóa TK khi confirm true', async () => {
        const vm = newVm();
        const soLuongBanDau = vm.accounts.value.length;
        const id = vm.accounts.value[0].id;
        await vm.deleteAccount(id);
        assert.equal(vm.accounts.value.length, soLuongBanDau - 1);
        assert.ok(!vm.accounts.value.some((a) => a.id === id));
    });

    it('deleteAccount — không xóa khi confirm false', async () => {
        setDialogService({
            info: async () => {
            },
            caution: async () => {
            },
            error: async () => {
            },
            alertError: async () => {
            },
            confirm: async () => false,
        });
        const vm = newVm();
        const soLuongBanDau = vm.accounts.value.length;
        await vm.deleteAccount(vm.accounts.value[0].id);
        assert.equal(vm.accounts.value.length, soLuongBanDau);
        // trả lại confirm=true cho các test sau trong tiến trình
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
    });
});
