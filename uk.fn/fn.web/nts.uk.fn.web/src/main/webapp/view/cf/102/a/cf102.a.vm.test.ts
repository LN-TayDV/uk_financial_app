/**
 * CF102_A — test ViewModel không DOM (P4). Scope: lifecycle, state mock ban đầu (3 kịch bản, đúng
 * 1 macDinh=true — "Cơ sở"), và hành động chính saveScenario() giữ đúng ràng buộc chỉ 1 macDinh
 * tại 1 thời điểm khi thêm mới hoặc sửa kịch bản khác thành mặc định.
 */
import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {runScreenModelLifecycle} from '@common/screen';
import {setDialogService} from 'nts.uk.vue.web';

import {Cf102A} from './cf102.a.vm';

/**
 * MOCK_SCENARIOS là hằng module-level — `ref()` bọc theo tham chiếu. saveScenario() push/gán
 * theo index + forEach mutate macDinh trực tiếp trên object trong mảng gốc, nên phải clone
 * sâu trước khi test nào CRUD, tránh rò rỉ state sang test khác trong cùng tiến trình
 * `node --test` (không phải bug thật — production chỉ tạo đúng 1 singleton/screenId).
 */
function newVm(): Cf102A {
    const vm = new Cf102A();
    // JSON round-trip thay vì structuredClone — scenarios.value là Proxy reactive của Vue,
    // structuredClone không xử lý được Proxy ("[object Array] could not be cloned").
    vm.scenarios.value = JSON.parse(JSON.stringify(vm.scenarios.value));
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

describe('CF102_A — Kịch bản Dự báo Dòng tiền', () => {
    it('lifecycle init/mount/destroy không throw', async () => {
        const vm = new Cf102A();
        const log = await runScreenModelLifecycle(vm);
        assert.deepEqual(log, ['init', 'mount', 'unmounted', 'destroy']);
    });

    it('state mock ban đầu — 3 kịch bản, đúng 1 macDinh=true ("Cơ sở")', () => {
        const vm = newVm();
        assert.equal(vm.scenarios.value.length, 3);
        const macDinh = vm.scenarios.value.filter((s) => s.macDinh);
        assert.equal(macDinh.length, 1);
        assert.equal(macDinh[0].id, 'coso');
    });

    it('saveScenario — sửa kịch bản khác ("lacquan") thành macDinh=true → unset macDinh cũ', async () => {
        const vm = newVm();
        vm.editScenario('lacquan');
        vm.form.value = {...vm.form.value, macDinh: true};
        await vm.saveScenario();
        assert.equal(vm.errorMessage.value, null);
        const macDinh = vm.scenarios.value.filter((s) => s.macDinh);
        assert.equal(macDinh.length, 1, 'chỉ 1 dòng macDinh=true tại 1 thời điểm');
        assert.equal(macDinh[0].id, 'lacquan');
        assert.equal(vm.scenarios.value.find((s) => s.id === 'coso')?.macDinh, false);
    });

    it('addScenario → saveScenario với macDinh=true — kịch bản mới thành mặc định duy nhất', async () => {
        const vm = newVm();
        const soLuongBanDau = vm.scenarios.value.length;
        vm.addScenario();
        vm.form.value = {
            ...vm.form.value,
            tenKichBan: 'Khủng hoảng',
            nguongTienMatAnToan: 10_000_000_000,
            macDinh: true,
        };
        await vm.saveScenario();
        assert.equal(vm.scenarios.value.length, soLuongBanDau + 1);
        const macDinh = vm.scenarios.value.filter((s) => s.macDinh);
        assert.equal(macDinh.length, 1);
        assert.equal(macDinh[0].tenKichBan, 'Khủng hoảng');
    });

    it('saveScenario — validate ngưỡng > 0 và tên trùng', async () => {
        const vm = newVm();
        const soLuongBanDau = vm.scenarios.value.length;
        vm.addScenario();
        vm.form.value = {...vm.form.value, tenKichBan: 'X', nguongTienMatAnToan: 0};
        await vm.saveScenario();
        assert.ok(vm.errorMessage.value?.includes('lớn hơn 0'));
        assert.equal(vm.scenarios.value.length, soLuongBanDau);

        vm.form.value = {...vm.form.value, tenKichBan: 'Cơ sở', nguongTienMatAnToan: 1};
        await vm.saveScenario();
        assert.ok(vm.errorMessage.value?.includes('trùng'));
        assert.equal(vm.scenarios.value.length, soLuongBanDau);
    });

    it('deleteScenario — xóa kịch bản khi confirm true', async () => {
        const vm = newVm();
        const soLuongBanDau = vm.scenarios.value.length;
        await vm.deleteScenario('lacquan');
        assert.equal(vm.scenarios.value.length, soLuongBanDau - 1);
        assert.ok(!vm.scenarios.value.some((s) => s.id === 'lacquan'));
    });

    it('deleteScenario — xóa đúng kịch bản macDinh=true vẫn xóa được sau khi cảnh báo + confirm true', async () => {
        const vm = newVm();
        const soLuongBanDau = vm.scenarios.value.length;
        assert.equal(vm.scenarios.value.find((s) => s.id === 'coso')?.macDinh, true);
        await vm.deleteScenario('coso');
        assert.equal(vm.scenarios.value.length, soLuongBanDau - 1);
        assert.ok(!vm.scenarios.value.some((s) => s.id === 'coso'), 'vẫn xóa được sau khi user xác nhận cảnh báo');
    });
});
