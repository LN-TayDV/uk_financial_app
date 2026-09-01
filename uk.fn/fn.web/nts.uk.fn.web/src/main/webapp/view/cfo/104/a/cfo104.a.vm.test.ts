/**
 * CFO104_A — test ViewModel không DOM (P4). Scope: lifecycle, state mock ban đầu (ngưỡng tập
 * trung kinh tế VB-15), validate Lưu (% và số không âm), và Hủy khi form dirty.
 *
 * CANONICAL (đồng bộ header cfo104.a.vm.ts, khớp fn-cfo-006): thị phần kết hợp 20%, tổng tài sản
 * kết hợp 800.000.000.000₫ (800 tỷ), tổng doanh thu kết hợp 1.000.000.000.000₫ (1.000 tỷ).
 */
import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {runScreenModelLifecycle} from '@common/screen';
import {setDialogService} from 'nts.uk.vue.web';

import {Cfo104A} from './cfo104.a.vm';

let infoCallCount = 0;
let confirmResult = true;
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
    confirm: async () => confirmResult,
});

describe('CFO104_A — Ngưỡng tập trung kinh tế (VB-15)', () => {
    it('lifecycle init/mount/destroy không throw', async () => {
        const vm = new Cfo104A();
        const log = await runScreenModelLifecycle(vm);
        assert.deepEqual(log, ['init', 'mount', 'unmounted', 'destroy']);
    });

    it('state mock ban đầu — đúng ngưỡng VB-15 mặc định', () => {
        const vm = new Cfo104A();
        assert.equal(vm.form.value.nguongThiPhanKetHop, 20);
        assert.equal(vm.form.value.nguongTongTaiSanKetHop, 800_000_000_000);
        assert.equal(vm.form.value.nguongTongDoanhThuKetHop, 1_000_000_000_000);
        assert.equal(vm.form.value.doTreXinPhepUocTinh, 45);
        assert.equal(vm.form.value.chiPhiTuanThuUocTinh, 800_000_000);
        assert.equal(vm.isDirty.value, false);
    });

    it('canonical VB-15 — thị phần 20% / tổng tài sản 800 tỷ / tổng doanh thu 1.000 tỷ (khớp fn-cfo-006)', () => {
        const vm = new Cfo104A();
        assert.equal(vm.form.value.nguongThiPhanKetHop, 20);
        assert.equal(vm.form.value.nguongTongTaiSanKetHop, 800 * 1_000_000_000);
        assert.equal(vm.form.value.nguongTongDoanhThuKetHop, 1_000 * 1_000_000_000);
    });

    it('save — chặn khi ngưỡng thị phần kết hợp ngoài 0–100%', async () => {
        const vm = new Cfo104A();
        vm.form.value = {...vm.form.value, nguongThiPhanKetHop: 150};
        await vm.save();
        assert.ok(vm.errorMessage.value?.includes('0–100%'));
    });

    it('save — chặn khi tổng tài sản/doanh thu/độ trễ/chi phí là số âm', async () => {
        const vm = new Cfo104A();
        vm.form.value = {...vm.form.value, chiPhiTuanThuUocTinh: -1};
        await vm.save();
        assert.ok(vm.errorMessage.value?.includes('không âm'));
    });

    it('save — lưu thành công khi hợp lệ', async () => {
        infoCallCount = 0;
        const vm = new Cfo104A();
        vm.form.value = {...vm.form.value, doTreXinPhepUocTinh: 50};
        await vm.save();
        assert.equal(vm.errorMessage.value, null);
        assert.equal(vm.isDirty.value, false);
        assert.equal(infoCallCount, 1);
    });

    it('cancel — form dirty, confirm true → revert snapshot đã lưu gần nhất', async () => {
        confirmResult = true;
        const vm = new Cfo104A();
        vm.form.value = {...vm.form.value, nguongThiPhanKetHop: 25};
        assert.equal(vm.isDirty.value, true);
        await vm.cancel();
        assert.equal(vm.form.value.nguongThiPhanKetHop, 20);
        assert.equal(vm.errorMessage.value, null);
    });

    it('cancel — form dirty, confirm false → giữ nguyên thay đổi chưa lưu', async () => {
        confirmResult = false;
        const vm = new Cfo104A();
        vm.form.value = {...vm.form.value, nguongThiPhanKetHop: 25};
        await vm.cancel();
        assert.equal(vm.form.value.nguongThiPhanKetHop, 25);
        confirmResult = true;
    });
});
