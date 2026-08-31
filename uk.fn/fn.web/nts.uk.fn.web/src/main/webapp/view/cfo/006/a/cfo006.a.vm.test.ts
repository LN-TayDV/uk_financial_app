/**
 * CFO006_A — test ViewModel không DOM (P4). Scope: lifecycle, state mock ban đầu (số liệu
 * canonical BA §10: Premium 21,2 tỷ, Synergy tổng 48,4 tỷ, NPV thương vụ 27,2 tỷ — KHÔNG cộng
 * Standalone vào NPV), và hành động chính (tinhToan validate rỗng, luuThuongVu push SavedDeals).
 */
import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {runScreenModelLifecycle} from '@common/screen';

import {Cfo006A} from './cfo006.a.vm';

describe('CFO006_A — Thẩm định M&A', () => {
    it('lifecycle init/mount/destroy không throw', async () => {
        const vm = new Cfo006A();
        const log = await runScreenModelLifecycle(vm);
        assert.deepEqual(log, ['init', 'mount', 'unmounted', 'destroy']);
    });

    it('state mock ban đầu — canonical BA §10: Premium 21,2 tỷ, Synergy tổng 48,4 tỷ, NPV 27,2 tỷ', () => {
        const vm = new Cfo006A();
        assert.equal(vm.congTyMucTieu.value, 'Công ty CP ABC Manufacturing');
        assert.equal(vm.giaDeXuat.value, 185_000_000_000);
        assert.equal(vm.giaTriStandalone, 163_800_000_000);
        assert.equal(vm.premium.value, 21_200_000_000);
        assert.equal(vm.synergyTong.value, 48_400_000_000);
        // NPV = Synergy tổng − Premium (KHÔNG cộng Standalone — bug đã sửa 2 lần trong SPEC)
        assert.equal(vm.npvThuongVu.value, 27_200_000_000);
        assert.equal(vm.savedDeals.value.length, 1);
    });

    it('vuotNguongTapTrung — true vì thiPhanKetHop (22%) vượt ngưỡng 20%, dù 2 tiêu chí còn lại không vượt', () => {
        const vm = new Cfo006A();
        assert.equal(vm.vuotThiPhan.value, true);
        assert.equal(vm.vuotTongTaiSan.value, false);
        assert.equal(vm.vuotTongDoanhThu.value, false);
        assert.equal(vm.vuotNguongTapTrung.value, true);
    });

    it('tinhToan — chặn khi tên công ty mục tiêu rỗng, không throw', () => {
        const vm = new Cfo006A();
        vm.congTyMucTieu.value = '   ';
        vm.tinhToan();
        assert.ok(vm.errorMessage.value);
        vm.congTyMucTieu.value = 'Công ty CP XYZ';
        vm.tinhToan();
        assert.equal(vm.errorMessage.value, null);
    });

    it('luuThuongVu — thêm thương vụ hiện tại vào savedDeals với NPV/Premium khớp computed', () => {
        const vm = new Cfo006A();
        const soLuongTruoc = vm.savedDeals.value.length;
        vm.luuThuongVu();
        assert.equal(vm.savedDeals.value.length, soLuongTruoc + 1);
        const last = vm.savedDeals.value[vm.savedDeals.value.length - 1]!;
        assert.equal(last.npvThuongVu, vm.npvThuongVu.value);
        assert.equal(last.premium, vm.premium.value);
    });
});
