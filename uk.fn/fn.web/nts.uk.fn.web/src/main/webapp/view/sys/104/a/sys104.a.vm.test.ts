/**
 * SYS104_A — test ViewModel không DOM (P4). Scope: lifecycle, state mock ban đầu (ma trận 8
 * module × 4 vai trò), và hành động chính cập nhật ma trận quyền — giữ đúng ràng buộc QTV không
 * bị thu hẹp (SPEC §8 mục 1).
 */
import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {runScreenModelLifecycle} from '@common/screen';
import {setDialogService} from 'nts.uk.vue.web';

import {Sys104A} from './sys104.a.vm';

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

describe('SYS104_A — Phân quyền màn hình', () => {
    it('lifecycle init/mount/destroy không throw', async () => {
        const vm = new Sys104A();
        const log = await runScreenModelLifecycle(vm);
        assert.deepEqual(log, ['init', 'mount', 'unmounted', 'destroy']);
    });

    it('state mock ban đầu — 8 module, QTV luôn Cấu hình', () => {
        const vm = new Sys104A();
        assert.equal(vm.matrix.value.length, 8);
        assert.ok(vm.matrix.value.every((r) => r.qtv === 'cauhinh'));
    });

    it('updatePermission — chặn thu hẹp quyền QTV, ma trận giữ nguyên', () => {
        const vm = new Sys104A();
        vm.updatePermission('SET', 'qtv', 'xem');
        assert.ok(vm.errorMessage.value?.includes('QTV'));
        assert.equal(vm.getPermission('SET', 'qtv'), 'cauhinh', 'quyền QTV không bị thu hẹp');
    });

    it('updatePermission — cập nhật vai trò khác (không phải QTV) thành công', () => {
        const vm = new Sys104A();
        vm.updatePermission('SET', 'ktt', 'xem');
        assert.equal(vm.errorMessage.value, null);
        assert.equal(vm.getPermission('SET', 'ktt'), 'xem');
    });

    it('savePermissionMatrix — lưu thành công khi QTV vẫn giữ Cấu hình mọi module', async () => {
        const vm = new Sys104A();
        vm.updatePermission('HOME', 'gd', 'cauhinh');
        await vm.savePermissionMatrix();
        assert.equal(vm.errorMessage.value, null);
    });

    it('restoreDefaultMatrix — khôi phục về ma trận factory', () => {
        const vm = new Sys104A();
        vm.updatePermission('SET', 'ktt', 'xem');
        vm.restoreDefaultMatrix();
        assert.equal(vm.getPermission('SET', 'ktt'), 'khong');
    });

    it('cancelEdit — khôi phục về baseline đã lưu gần nhất (không phải factory)', async () => {
        const vm = new Sys104A();
        vm.updatePermission('HOME', 'ktt', 'cauhinh');
        await vm.savePermissionMatrix();
        vm.updatePermission('HOME', 'ktt', 'khong');
        vm.cancelEdit();
        assert.equal(vm.getPermission('HOME', 'ktt'), 'cauhinh');
    });
});
