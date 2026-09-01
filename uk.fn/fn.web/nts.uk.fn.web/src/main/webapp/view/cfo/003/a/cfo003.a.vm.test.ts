/**
 * CFO003_A — test ViewModel không DOM (P4). Scope: lifecycle, state mock ban đầu (Tab1 mặc định,
 * CapEx/dòng tiền canonical BA §10 re-baseline 19/07/2026), và hành động chính (NPV/IRR/MIRR/PI/
 * Payback tính LIVE khớp canonical, runMonteCarlo mock, saveProject validate, Tab4 quyền chọn thực).
 */
import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {runScreenModelLifecycle} from '@common/screen';
import {setDialogService} from 'nts.uk.vue.web';

import {Cfo003A} from './cfo003.a.vm';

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

describe('CFO003_A — Thẩm định Dự án Đầu tư', () => {
    it('lifecycle init/mount/destroy không throw', async () => {
        const vm = new Cfo003A();
        const log = await runScreenModelLifecycle(vm);
        assert.deepEqual(log, ['init', 'mount', 'unmounted', 'destroy']);
    });

    it('state mock ban đầu — Tab1 mặc định, CapEx 15 tỷ, 5 năm dòng tiền, lãi suất chiết khấu 11,1%', () => {
        const vm = new Cfo003A();
        assert.equal(vm.activeTab.value, 'du_an');
        assert.equal(vm.chiPhiDauTu.value, 15_000_000_000);
        assert.equal(vm.dongTien.value.length, 5);
        assert.equal(vm.laiSuatChietKhau.value, 11.1);
    });

    it('NPV/IRR/MIRR/PI/Payback Tab1 tính LIVE khớp canonical BA §10 (re-baseline 19/07/2026)', () => {
        const vm = new Cfo003A();
        assert.ok(Math.abs(vm.npvTab1.value - 441_000_000) < 1_000_000, `npv=${vm.npvTab1.value}`);
        assert.ok(Math.abs((vm.irrTab1.value ?? 0) - 12.3) < 0.1, `irr=${vm.irrTab1.value}`);
        assert.ok(Math.abs(vm.mirrTab1.value - 11.7) < 0.1, `mirr=${vm.mirrTab1.value}`);
        assert.ok(Math.abs(vm.piTab1.value - 1.03) < 0.01, `pi=${vm.piTab1.value}`);
        assert.ok(Math.abs((vm.paybackTab1.value ?? 0) - 4.8) < 0.1, `payback=${vm.paybackTab1.value}`);
        assert.equal(vm.ketLuan.value, 'Nên đầu tư — biên an toàn mỏng');
    });

    it('runMonteCarlo (Tab2) — mock kết quả canonical, không throw', () => {
        const vm = new Cfo003A();
        assert.equal(vm.daChayMoPhong.value, false);
        vm.runMonteCarlo();
        assert.equal(vm.daChayMoPhong.value, true);
        assert.equal(vm.npvKyVong.value, 500_000_000);
        assert.equal(vm.var95.value, -3_800_000_000);
        assert.equal(vm.cvar95.value, -5_000_000_000);
        assert.equal(vm.xacSuatNpvAm.value, 35);
    });

    it('setKichBan (Tab3) — kịch bản Worst có NPV thấp hơn Base, Best cao hơn', () => {
        const vm = new Cfo003A();
        const npvBase = vm.npvKichBan.value;
        vm.setKichBan('worst');
        assert.ok(vm.npvKichBan.value < npvBase);
        vm.setKichBan('best');
        assert.ok(vm.npvKichBan.value > npvBase);
    });

    it('saveProject — chặn khi thiếu tên dự án, không throw', async () => {
        const vm = new Cfo003A();
        vm.tenDuAn.value = '';
        await vm.saveProject();
        assert.equal(vm.savedProjects.value.length, 0);
    });

    it('saveProject — hợp lệ thì thêm vào savedProjects, removeProject xoá lại', async () => {
        const vm = new Cfo003A();
        await vm.saveProject();
        assert.equal(vm.savedProjects.value.length, 1);
        const id = vm.savedProjects.value[0].id;
        vm.removeProject(id);
        assert.equal(vm.savedProjects.value.length, 0);
    });

    it('Tab4 — giá trị quyền chọn thực dương ⇒ đề xuất giai đoạn hoá (BA §10 ≈1,42 tỷ)', () => {
        const vm = new Cfo003A();
        assert.ok(Math.abs(vm.pvGiaTriMoRong.value - 4_860_000_000) < 20_000_000, `pv=${vm.pvGiaTriMoRong.value}`);
        assert.ok(vm.giaTriQuyenChonThuc.value > 0);
        assert.equal(vm.quyetDinhTab4.value, 'Giai đoạn hóa tạo giá trị hơn cam kết ngay');
        assert.ok(Math.abs(vm.npvCoQuyenChon.value - (vm.npvTab1.value + vm.giaTriQuyenChonThuc.value)) < 1e-6);
    });
});
