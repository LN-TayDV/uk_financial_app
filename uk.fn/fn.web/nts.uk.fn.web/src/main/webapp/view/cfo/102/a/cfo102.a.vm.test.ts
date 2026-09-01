/**
 * CFO102_A — test ViewModel không DOM (P4). Scope: lifecycle, state mock ban đầu (3 covenant theo
 * NH + ngưỡng pháp lý tham chiếu readonly VB-10), và CRUD covenant (thêm/sửa/xóa, chặn thiếu field
 * + chặn trùng NH).
 */
import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {runScreenModelLifecycle} from '@common/screen';
import {setDialogService} from 'nts.uk.vue.web';

import {Cfo102A, NGUONG_PHAP_LY_DE} from './cfo102.a.vm';

/**
 * MOCK_COVENANTS trong cfo102.a.vm.ts là hằng module-level — ref() bọc theo tham chiếu, KHÔNG
 * copy. saveCovenant()/deleteCovenant() mutate thẳng mảng gốc, nên phải clone trước khi test nào
 * thao tác CRUD, tránh rò rỉ state sang test khác trong cùng tiến trình `node --test`.
 */
function newVm(): Cfo102A {
    const vm = new Cfo102A();
    vm.covenants.value = JSON.parse(JSON.stringify(vm.covenants.value));
    return vm;
}

let confirmResult = true;
setDialogService({
    info: async () => {
    },
    caution: async () => {
    },
    error: async () => {
    },
    alertError: async () => {
    },
    confirm: async () => confirmResult,
});

describe('CFO102_A — Cam kết Tín dụng (Covenant)', () => {
    it('lifecycle init/mount/destroy không throw', async () => {
        const vm = new Cfo102A();
        const log = await runScreenModelLifecycle(vm);
        assert.deepEqual(log, ['init', 'mount', 'unmounted', 'destroy']);
    });

    it('state mock ban đầu — 3 covenant theo NH, ngưỡng pháp lý D/E readonly = 3,0', () => {
        const vm = newVm();
        assert.equal(vm.covenants.value.length, 3);
        assert.ok(vm.covenants.value.some((c) => c.tenNganHangVay === 'Vietcombank'));
        assert.equal(vm.nguongPhapLyDE, 3.0);
        assert.equal(NGUONG_PHAP_LY_DE, 3.0);
    });

    it('addNew → saveCovenant — thêm covenant mới thành công, list tăng 1', async () => {
        const vm = newVm();
        const soLuongBanDau = vm.covenants.value.length;
        vm.addNew();
        assert.equal(vm.isNew.value, true);
        vm.form.value = {...vm.form.value, tenNganHangVay: 'MB Bank'};
        await vm.saveCovenant();
        assert.equal(vm.errorMessage.value, null);
        assert.equal(vm.covenants.value.length, soLuongBanDau + 1);
        assert.ok(vm.covenants.value.some((c) => c.tenNganHangVay === 'MB Bank'));
        assert.equal(vm.selectedId.value, null); // cancelEdit() reset sau khi lưu
    });

    it('saveCovenant — chặn khi thiếu Ngân hàng cho vay', async () => {
        const vm = newVm();
        const soLuongBanDau = vm.covenants.value.length;
        vm.addNew();
        vm.form.value = {...vm.form.value, tenNganHangVay: ''};
        await vm.saveCovenant();
        assert.ok(vm.errorMessage.value?.includes('Ngân hàng'));
        assert.equal(vm.covenants.value.length, soLuongBanDau);
    });

    it('saveCovenant — chặn trùng NH đã có covenant active', async () => {
        const vm = newVm();
        const soLuongBanDau = vm.covenants.value.length;
        const nhCoSan = vm.covenants.value[0].tenNganHangVay;
        vm.addNew();
        vm.form.value = {...vm.form.value, tenNganHangVay: nhCoSan};
        await vm.saveCovenant();
        assert.ok(vm.errorMessage.value?.includes('1 bộ'));
        assert.equal(vm.covenants.value.length, soLuongBanDau);
    });

    it('editCovenant — nạp đúng giá trị hàng đã chọn vào form', () => {
        const vm = newVm();
        const item = vm.covenants.value[0];
        vm.editCovenant(item.id);
        assert.equal(vm.isNew.value, false);
        assert.equal(vm.selectedId.value, item.id);
        assert.equal(vm.form.value.tenNganHangVay, item.tenNganHangVay);
        assert.equal(vm.form.value.icrToiThieu, item.icrToiThieu);
    });

    it('editCovenant → saveCovenant — sửa covenant hiện có, không tạo dòng mới', async () => {
        const vm = newVm();
        const soLuongBanDau = vm.covenants.value.length;
        const id = vm.covenants.value[0].id;
        vm.editCovenant(id);
        vm.form.value = {...vm.form.value, dscrToiThieu: 1.5};
        await vm.saveCovenant();
        assert.equal(vm.covenants.value.length, soLuongBanDau);
        assert.equal(vm.covenants.value.find((c) => c.id === id)?.dscrToiThieu, 1.5);
    });

    it('deleteCovenant — xóa khi confirm true', async () => {
        confirmResult = true;
        const vm = newVm();
        const soLuongBanDau = vm.covenants.value.length;
        const id = vm.covenants.value[0].id;
        await vm.deleteCovenant(id);
        assert.equal(vm.covenants.value.length, soLuongBanDau - 1);
        assert.ok(!vm.covenants.value.some((c) => c.id === id));
    });

    it('deleteCovenant — không xóa khi confirm false', async () => {
        confirmResult = false;
        const vm = newVm();
        const soLuongBanDau = vm.covenants.value.length;
        await vm.deleteCovenant(vm.covenants.value[0].id);
        assert.equal(vm.covenants.value.length, soLuongBanDau);
        confirmResult = true;
    });
});
