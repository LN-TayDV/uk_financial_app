/**
 * DATA101_A — test ViewModel không DOM (P4). Scope: lifecycle, state mock ban đầu (2 kênh nạp),
 * và CRUD chính (thêm/sửa/xóa kênh) — theo golden pattern `view/cf/101/a/cf101.a.vm.test.ts`.
 */
import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {runScreenModelLifecycle} from '@common/screen';
import {setDialogService} from 'nts.uk.vue.web';

import {Data101A} from './data101.a.vm';

/** Clone list trước mỗi test — saveChannel/deleteChannel mutate mảng gốc reactive (giống cf101). */
function newVm(): Data101A {
    const vm = new Data101A();
    vm.channels.value = JSON.parse(JSON.stringify(vm.channels.value));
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

describe('DATA101_A — Kết nối nguồn & lịch nạp', () => {
    it('lifecycle init/mount/destroy không throw', async () => {
        const vm = new Data101A();
        const log = await runScreenModelLifecycle(vm);
        assert.deepEqual(log, ['init', 'mount', 'unmounted', 'destroy']);
    });

    it('state mock ban đầu — 2 kênh nạp (File hoạt động, API lỗi)', () => {
        const vm = newVm();
        assert.equal(vm.channels.value.length, 2);
        assert.ok(vm.channels.value.some((c) => c.trangThai === 'Lỗi'));
    });

    it('saveChannel — chặn khi bật LichNhac nhưng thiếu OwnerKTT', async () => {
        const vm = newVm();
        vm.addNew();
        vm.form.value = {
            ...vm.form.value,
            kenhNap: 'Email',
            lichNhac: '0 0 * * *',
            ownerKTT: '',
            allowedSourceSystems: ['MISA']
        };
        await vm.saveChannel();
        assert.ok(vm.errorMessage.value?.includes('Người nhận cảnh báo'));
    });

    it('saveChannel — chặn khi không chọn AllowedSourceSystems nào', async () => {
        const vm = newVm();
        vm.addNew();
        vm.form.value = {...vm.form.value, ownerKTT: 'Ai đó', allowedSourceSystems: []};
        await vm.saveChannel();
        assert.ok(vm.errorMessage.value?.includes('hệ thống nguồn'));
    });

    it('addNew → saveChannel — thêm kênh mới thành công, list tăng 1', async () => {
        const vm = newVm();
        const soLuongBanDau = vm.channels.value.length;
        vm.addNew();
        vm.form.value = {
            ...vm.form.value,
            kenhNap: 'Email',
            ownerKTT: 'Lê Văn C (KTT)',
            allowedSourceSystems: ['Excel']
        };
        await vm.saveChannel();
        assert.equal(vm.errorMessage.value, null);
        assert.equal(vm.channels.value.length, soLuongBanDau + 1);
        assert.equal(vm.selectedId.value, null);
    });

    it('editChannel → saveChannel — sửa kênh hiện có, không tạo dòng mới', async () => {
        const vm = newVm();
        const soLuongBanDau = vm.channels.value.length;
        const id = vm.channels.value[0].id;
        vm.editChannel(id);
        vm.form.value = {...vm.form.value, lichNhac: '0 0 1 * *'};
        await vm.saveChannel();
        assert.equal(vm.channels.value.length, soLuongBanDau);
        assert.equal(vm.channels.value.find((c) => c.id === id)?.lichNhac, '0 0 1 * *');
    });

    it('deleteChannel — xóa kênh khi confirm true', async () => {
        const vm = newVm();
        const soLuongBanDau = vm.channels.value.length;
        const id = vm.channels.value[0].id;
        await vm.deleteChannel(id);
        assert.equal(vm.channels.value.length, soLuongBanDau - 1);
    });

    it('toggleSourceSystem — thêm/bỏ hệ thống nguồn trong form', () => {
        const vm = newVm();
        vm.addNew();
        vm.toggleSourceSystem('SAP');
        assert.ok(vm.form.value.allowedSourceSystems.includes('SAP'));
        vm.toggleSourceSystem('SAP');
        assert.ok(!vm.form.value.allowedSourceSystems.includes('SAP'));
    });
});
