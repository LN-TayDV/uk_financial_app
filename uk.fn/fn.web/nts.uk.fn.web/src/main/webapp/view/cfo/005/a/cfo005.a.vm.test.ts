/**
 * CFO005_A — test ViewModel không DOM (P4). Scope: lifecycle, state mock ban đầu (4 TCTD canonical
 * khớp fn-cfo-103), và hành động chính (xác nhận cả 2 field VB-11 HanMucToiDa + hạn mức thực cấp
 * cùng tồn tại và đúng số VCB 17.040 tỷ / 120 tỷ; phanBoHopVon không cộng dồn 2 lần).
 */
import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {runScreenModelLifecycle} from '@common/screen';
import {setDialogService} from 'nts.uk.vue.web';

import {Cfo005A} from './cfo005.a.vm';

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

describe('CFO005_A — Huy động vốn & Hạn mức tín dụng Ngân hàng', () => {
    it('lifecycle init/mount/destroy không throw', async () => {
        const vm = new Cfo005A();
        const log = await runScreenModelLifecycle(vm);
        assert.deepEqual(log, ['init', 'mount', 'unmounted', 'destroy']);
    });

    it('state mock ban đầu — 4 TCTD, tỷ lệ hạn mức áp dụng 12%, khoản vay song phương mặc định', () => {
        const vm = new Cfo005A();
        assert.equal(vm.tctds.value.length, 4);
        assert.equal(vm.tyLeHanMucApDung, 12);
        assert.equal(vm.loaiKhoanVay.value, 'song_phuong');
    });

    it('VCB — CẢ 2 field VB-11 song song: HanMucToiDa (trần lý thuyết) 17.040 tỷ VÀ HanMucNhThucCap 120 tỷ', () => {
        const vm = new Cfo005A();
        const vcb = vm.rows.value.find((r) => r.tenTCTD === 'Vietcombank');
        assert.ok(vcb, 'phải có dòng Vietcombank');
        assert.equal(vcb!.vonTuCoNH, 142_000_000_000_000);
        assert.equal(vcb!.hanMucToiDa, 17_040_000_000_000); // (a) trần VB-11 Điều 136 = 142.000 tỷ × 12%
        assert.equal(vcb!.hanMucNhThucCap, 120_000_000_000); // (b) hạn mức thực tế NH đã cấp — KHÁC field (a)
        assert.notEqual(vcb!.hanMucToiDa, vcb!.hanMucNhThucCap);
        // Trần VB-11 ~0,4% mọi NH — không bao giờ kích hoạt banner ở quy mô DN này
        assert.ok(vcb!.duDiaConLaiPhapLy > vcb!.hanMucToiDa * 0.9);
    });

    it('ganHanMuc — banner cảnh báo dùng field (b) hạn mức thực cấp: chỉ Techcombank gần hạn mức', () => {
        const vm = new Cfo005A();
        const ganHanMuc = vm.nganHangGanHanMuc.value.map((r) => r.tenTCTD);
        assert.deepEqual(ganHanMuc, ['Techcombank']);
        const vcb = vm.rows.value.find((r) => r.tenTCTD === 'Vietcombank');
        assert.equal(vcb!.ganHanMuc, false);
    });

    it('sgrBreach — RevGrowth YoY (14,2%, copy từ fn-cfo-001) > SGR (12,03%) → true', () => {
        const vm = new Cfo005A();
        assert.equal(vm.sgr, 12.03);
        assert.equal(vm.revGrowthYoY, 14.2);
        assert.equal(vm.sgrBreach.value, true);
    });

    it('phanBoHopVon — chặn khi tổng tỷ lệ tham gia ≠ 100% hoặc số tiền ≤ 0', async () => {
        const vm = new Cfo005A();
        vm.tongDuNoHopVonMoi.value = 0;
        await vm.phanBoHopVon();
        assert.equal(vm.daPhanBoHopVon.value, false);
    });

    it('phanBoHopVon — hợp lệ thì phân bổ đúng % vào từng dòng DuNoHienTai, không cộng dồn lần 2', async () => {
        const vm = new Cfo005A();
        const duNoTruoc = vm.tctds.value.map((t) => t.duNoHienTai);
        vm.tongDuNoHopVonMoi.value = 100_000_000_000; // 100 tỷ, chia đều 25% x 4 TCTD

        await vm.phanBoHopVon();
        assert.equal(vm.daPhanBoHopVon.value, true);
        vm.tctds.value.forEach((t, i) => {
            assert.equal(t.duNoHienTai, duNoTruoc[i] + 25_000_000_000);
        });

        // Gọi lại lần 2 — không được cộng dồn thêm
        await vm.phanBoHopVon();
        vm.tctds.value.forEach((t, i) => {
            assert.equal(t.duNoHienTai, duNoTruoc[i] + 25_000_000_000);
        });
    });

    it('toggleDeXuat — bật/tắt panel đề xuất phương án huy động', () => {
        const vm = new Cfo005A();
        assert.equal(vm.deXuatOpen.value, false);
        vm.toggleDeXuat();
        assert.equal(vm.deXuatOpen.value, true);
    });
});
