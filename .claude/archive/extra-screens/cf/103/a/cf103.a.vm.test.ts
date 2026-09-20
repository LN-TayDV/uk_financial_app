/**
 * CF103_A — test ViewModel không DOM (P4). Scope: lifecycle, state mock ban đầu (3 TCTD), và CRUD
 * chính qua modal Thêm/Sửa/Xóa TCTD — phải thật sự hoạt động trên mock local (BA: tránh gap SPA gốc).
 */
import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {runScreenModelLifecycle} from '@common/screen';
import {setDialogService} from 'nts.uk.vue.web';

import {Cf103A} from './cf103.a.vm';

/**
 * MOCK_COUNTERPARTIES là hằng module-level — `ref()` bọc theo tham chiếu. saveCounterparty()
 * push/gán theo index mutate thẳng mảng gốc, nên phải clone sâu trước khi test nào CRUD, tránh
 * rò rỉ state sang test khác trong cùng tiến trình `node --test` (không phải bug thật —
 * production chỉ tạo đúng 1 singleton/screenId).
 */
function newVm(): Cf103A {
    const vm = new Cf103A();
    // JSON round-trip thay vì structuredClone — counterparties.value là Proxy reactive của Vue,
    // structuredClone không xử lý được Proxy ("[object Array] could not be cloned").
    vm.counterparties.value = JSON.parse(JSON.stringify(vm.counterparties.value));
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

describe('CF103_A — TCTD được cấp phép giao dịch phái sinh ngoại hối', () => {
    it('lifecycle init/mount/destroy không throw', async () => {
        const vm = new Cf103A();
        const log = await runScreenModelLifecycle(vm);
        assert.deepEqual(log, ['init', 'mount', 'unmounted', 'destroy']);
    });

    it('state mock ban đầu — 3 TCTD, chưa chọn dòng', () => {
        const vm = newVm();
        assert.equal(vm.counterparties.value.length, 3);
        assert.equal(vm.selectedId.value, null);
        assert.equal(vm.isNew.value, false);
    });

    it('addCounterparty → saveCounterparty — thêm TCTD mới, giữ selectedId', async () => {
        const vm = newVm();
        const soLuongBanDau = vm.counterparties.value.length;
        vm.addCounterparty();
        assert.equal(vm.isNew.value, true);
        vm.form.value = {...vm.form.value, tenTCTD: 'MB Bank', loaiHinhDuocPhep: ['Forward']};
        await vm.saveCounterparty();
        assert.equal(vm.isNew.value, false);
        assert.ok(vm.selectedId.value);
        assert.equal(vm.counterparties.value.length, soLuongBanDau + 1);
        assert.ok(vm.counterparties.value.some((c) => c.tenTCTD === 'MB Bank'));
    });

    it('saveCounterparty — validate tên TCTD bắt buộc', async () => {
        const vm = newVm();
        vm.addCounterparty();
        vm.form.value = {...vm.form.value, tenTCTD: ''};
        await vm.saveCounterparty();
        assert.ok(vm.errorMessage.value?.includes('tên TCTD'));
        assert.equal(vm.isNew.value, true, 'giữ pane B khi validate lỗi');
    });

    it('selectCounterparty → saveCounterparty — sửa TCTD hiện có, không tạo dòng mới', async () => {
        const vm = newVm();
        const soLuongBanDau = vm.counterparties.value.length;
        const id = vm.counterparties.value[0].id;
        vm.selectCounterparty(id);
        assert.equal(vm.isNew.value, false);
        vm.form.value = {...vm.form.value, ghiChu: 'Đối tác ưu tiên'};
        await vm.saveCounterparty();
        assert.equal(vm.counterparties.value.length, soLuongBanDau);
        assert.equal(vm.counterparties.value.find((c) => c.id === id)?.ghiChu, 'Đối tác ưu tiên');
        assert.equal(vm.selectedId.value, id);
    });

    it('deleteCounterparty — xóa khỏi danh sách khi confirm true', async () => {
        const vm = newVm();
        const soLuongBanDau = vm.counterparties.value.length;
        const id = vm.counterparties.value[0].id;
        await vm.deleteCounterparty(id);
        assert.equal(vm.counterparties.value.length, soLuongBanDau - 1);
        assert.ok(!vm.counterparties.value.some((c) => c.id === id));
    });

    it('cancelEdit — hủy thêm mới không lưu', () => {
        const vm = newVm();
        const soLuongBanDau = vm.counterparties.value.length;
        vm.addCounterparty();
        vm.cancelEdit();
        assert.equal(vm.isNew.value, false);
        assert.equal(vm.selectedId.value, null);
        assert.equal(vm.counterparties.value.length, soLuongBanDau);
    });
});
