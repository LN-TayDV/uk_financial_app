/**
 * CFO103_A — test ViewModel không DOM (P4). Scope: lifecycle, state mock ban đầu (lộ trình
 * 2024–2029 + danh sách TCTD), hạn mức tối đa VCB canonical, CRUD TCTD đầy đủ (thêm/sửa toàn bộ
 * field/xóa có confirm), và validate Lưu lộ trình (bảng riêng, không thuộc CRUD danh sách TCTD).
 *
 * CANONICAL (đồng bộ header cfo103.a.vm.ts, khớp fn-cfo-005): VCB VonTuCoNH = 142.000 tỷ ₫,
 * TyLeHanMuc1KH năm hiện tại (2026) = 12%, HanMucToiDa VCB = 142.000 × 12% = 17.040 tỷ ₫.
 */
import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {runScreenModelLifecycle} from '@common/screen';
import {setDialogService} from 'nts.uk.vue.web';

import {Cfo103A} from './cfo103.a.vm';

/**
 * buildDefaultTctds() trong cfo103.a.vm.ts trả mảng mới mỗi lần gọi, nhưng để nhất quán với
 * cfo102 (và tránh rò rỉ state nếu implementation đổi sang hằng module-level), clone trước khi
 * test nào thao tác CRUD.
 */
function newVm(): Cfo103A {
    const vm = new Cfo103A();
    vm.tctds.value = JSON.parse(JSON.stringify(vm.tctds.value));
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

describe('CFO103_A — Danh sách TCTD & Hạn mức tín dụng', () => {
    it('lifecycle init/mount/destroy không throw', async () => {
        const vm = new Cfo103A();
        const log = await runScreenModelLifecycle(vm);
        assert.deepEqual(log, ['init', 'mount', 'unmounted', 'destroy']);
    });

    it('state mock ban đầu — lộ trình năm hiện tại 2026 sửa được, % = 12/19', () => {
        const vm = new Cfo103A();
        assert.equal(vm.currentYear, 2026);
        const row2026 = vm.roadmap.value.find((r) => r.year === 2026);
        assert.equal(row2026?.readonly, false);
        assert.equal(row2026?.tyLeHanMuc1KH, 12);
        assert.equal(row2026?.tyLeHanMucNhomLienQuan, 19);
        assert.equal(vm.tyLeHanMuc1KH.value, 12);
        const vcb = vm.tctds.value.find((t) => t.tenTCTD === 'Vietcombank');
        assert.equal(vcb?.vonTuCoNH, 142_000_000_000_000);
    });

    it('hanMucToiDa — VCB: 142.000 tỷ × 12% = 17.040 tỷ ₫ (canonical, khớp fn-cfo-005)', () => {
        const vm = new Cfo103A();
        const vcb = vm.tctds.value.find((t) => t.tenTCTD === 'Vietcombank');
        assert.ok(vcb);
        const hanMuc = vm.hanMucToiDa(vcb!.vonTuCoNH);
        assert.equal(hanMuc, 17_040_000_000_000); // 17.040 tỷ ₫
    });

    it('tctdRows — kèm HanMucToiDa tính sẵn cho grid master', () => {
        const vm = new Cfo103A();
        const vcb = vm.tctdRows.value.find((t) => t.tenTCTD === 'Vietcombank');
        assert.equal(vcb?.hanMucToiDa, 17_040_000_000_000);
    });

    it('updateRoadmap — chặn sửa hàng readonly (2024), cho sửa hàng năm hiện tại (2026)', () => {
        const vm = new Cfo103A();
        vm.updateRoadmap('tyLeHanMuc1KH', 99);
        // 2024 readonly, không đổi; chỉ hàng 2026 (không readonly) nhận giá trị mới
        const row2024 = vm.roadmap.value.find((r) => r.year === 2024);
        const row2026 = vm.roadmap.value.find((r) => r.year === 2026);
        assert.equal(row2024?.tyLeHanMuc1KH, 14);
        assert.equal(row2026?.tyLeHanMuc1KH, 99);
        assert.equal(vm.tyLeHanMuc1KH.value, 99);
    });

    it('startAddTctd → saveTctdForm — thêm TCTD mới đủ field, list tăng 1', () => {
        const vm = newVm();
        const soLuongBanDau = vm.tctds.value.length;
        vm.startAddTctd();
        assert.equal(vm.isNewTctd.value, true);
        vm.tctdForm.value = {...vm.tctdForm.value, tenTCTD: 'ACB', vonTuCoNH: 30_000_000_000_000, ghiChu: 'NH mới'};
        vm.saveTctdForm();
        assert.equal(vm.errorMessage.value, null);
        assert.equal(vm.tctds.value.length, soLuongBanDau + 1);
        const added = vm.tctds.value.find((t) => t.tenTCTD === 'ACB');
        assert.equal(added?.vonTuCoNH, 30_000_000_000_000);
        assert.equal(added?.ghiChu, 'NH mới');
        assert.equal(vm.selectedTctdId.value, null); // cancelEditTctd() reset sau khi lưu
    });

    it('saveTctdForm — chặn khi thiếu Tên ngân hàng hoặc Vốn tự có ≤ 0', () => {
        const vm = newVm();
        const soLuongBanDau = vm.tctds.value.length;
        vm.startAddTctd();
        vm.tctdForm.value = {...vm.tctdForm.value, tenTCTD: '', vonTuCoNH: 0};
        vm.saveTctdForm();
        assert.ok(vm.errorMessage.value?.includes('Vốn tự có'));
        assert.equal(vm.tctds.value.length, soLuongBanDau);
    });

    it('editTctd — nạp đủ Tên TCTD/Vốn tự có/Ghi chú vào form (không chỉ 1 ô)', () => {
        const vm = newVm();
        const vcb = vm.tctds.value.find((t) => t.tenTCTD === 'Vietcombank')!;
        vm.editTctd(vcb.id);
        assert.equal(vm.isNewTctd.value, false);
        assert.equal(vm.selectedTctdId.value, vcb.id);
        assert.equal(vm.tctdForm.value.tenTCTD, 'Vietcombank');
        assert.equal(vm.tctdForm.value.vonTuCoNH, 142_000_000_000_000);
        assert.equal(vm.tctdForm.value.ghiChu, 'Ngân hàng chính');
    });

    it('editTctd → saveTctdForm — sửa đủ field (tên, vốn tự có, ghi chú), không tạo dòng mới', () => {
        const vm = newVm();
        const vcb = vm.tctds.value.find((t) => t.tenTCTD === 'Vietcombank')!;
        const soLuongBanDau = vm.tctds.value.length;
        vm.editTctd(vcb.id);
        vm.tctdForm.value = {
            ...vm.tctdForm.value,
            tenTCTD: 'Vietcombank (VCB)',
            vonTuCoNH: 150_000_000_000_000,
            ghiChu: 'Đã cập nhật'
        };
        vm.saveTctdForm();
        assert.equal(vm.tctds.value.length, soLuongBanDau);
        const updated = vm.tctds.value.find((t) => t.id === vcb.id);
        assert.equal(updated?.tenTCTD, 'Vietcombank (VCB)');
        assert.equal(updated?.vonTuCoNH, 150_000_000_000_000);
        assert.equal(updated?.ghiChu, 'Đã cập nhật');
        assert.equal(vm.hanMucToiDa(updated!.vonTuCoNH), 18_000_000_000_000);
    });

    it('cancelEditTctd — đóng form, reset về trống', () => {
        const vm = newVm();
        const vcb = vm.tctds.value.find((t) => t.tenTCTD === 'Vietcombank')!;
        vm.editTctd(vcb.id);
        vm.cancelEditTctd();
        assert.equal(vm.selectedTctdId.value, null);
        assert.equal(vm.isNewTctd.value, false);
        assert.equal(vm.tctdForm.value.tenTCTD, '');
    });

    it('deleteTctd — xóa khi confirm true', async () => {
        confirmResult = true;
        const vm = newVm();
        const soLuongBanDau = vm.tctds.value.length;
        const id = vm.tctds.value[0].id;
        await vm.deleteTctd(id);
        assert.equal(vm.tctds.value.length, soLuongBanDau - 1);
        assert.ok(!vm.tctds.value.some((t) => t.id === id));
    });

    it('deleteTctd — không xóa khi confirm false', async () => {
        confirmResult = false;
        const vm = newVm();
        const soLuongBanDau = vm.tctds.value.length;
        await vm.deleteTctd(vm.tctds.value[0].id);
        assert.equal(vm.tctds.value.length, soLuongBanDau);
        confirmResult = true;
    });

    it('save — % hạn mức trong dải 10–14% → lưu thẳng không hỏi confirm', async () => {
        const vm = new Cfo103A();
        await vm.save();
        assert.equal(vm.errorMessage.value, null);
    });

    it('save — % hạn mức ngoài dải 10–14%, confirm false → không lưu (savedRoadmap giữ nguyên)', async () => {
        confirmResult = false;
        const vm = new Cfo103A();
        vm.updateRoadmap('tyLeHanMuc1KH', 25);
        await vm.save();
        // save() bị hủy ở bước confirm → savedRoadmap KHÔNG cập nhật; cancel() phải revert về 12% gốc
        vm.cancel();
        assert.equal(vm.tyLeHanMuc1KH.value, 12);
        confirmResult = true;
    });

    it('cancel — revert roadmap về snapshot đã lưu gần nhất, đóng form TCTD đang mở', () => {
        const vm = new Cfo103A();
        vm.updateRoadmap('tyLeHanMuc1KH', 13);
        vm.startAddTctd();
        vm.cancel();
        assert.equal(vm.tyLeHanMuc1KH.value, 12);
        assert.equal(vm.selectedTctdId.value, null);
        assert.equal(vm.isNewTctd.value, false);
    });
});
