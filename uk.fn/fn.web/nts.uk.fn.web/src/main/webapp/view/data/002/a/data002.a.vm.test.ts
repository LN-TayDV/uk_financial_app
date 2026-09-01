/**
 * DATA002_A — test ViewModel không DOM (P4). Scope: lifecycle, state mock ban đầu (B01 cân đối
 * TS=NV=420 tỷ, lỗi V-BCTC-02 dòng WC cố ý giữ), và hành động chính (setTab / toggleCompare /
 * importFile chặn khi có lỗi validate). Cross-check B03 tienCuoiKy PHẢI khớp field TIEN phẳng
 * cùng kỳ (SPEC §12) — không so với `Cf003A.tienCuoiKy` vì đó là mock nội bộ khác của CF-03
 * (comment đầu file data002.a.vm.ts đã ghi rõ, không tự đối chiếu tuyệt đối).
 */
import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {runScreenModelLifecycle} from '@common/screen';
import {setDialogService} from 'nts.uk.vue.web';

import {Data002A} from './data002.a.vm';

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

describe('DATA002_A — Bộ BCTC (B01 / B02 / B03)', () => {
    it('lifecycle init/mount/destroy không throw', async () => {
        const vm = new Data002A();
        const log = await runScreenModelLifecycle(vm);
        assert.deepEqual(log, ['init', 'mount', 'unmounted', 'destroy']);
    });

    it('state mock ban đầu — kỳ 2026-Q2, 21 dòng flat, B01 cân đối TS=NV=420 tỷ', () => {
        const vm = new Data002A();
        assert.equal(vm.kyBaoCao.value, '2026-Q2');
        assert.equal(vm.flatRows.value.length, 21);
        assert.equal(vm.b01TongTS.value, 420_000_000_000);
        assert.equal(vm.b01TongNV.value, 420_000_000_000);
        assert.equal(vm.b01Balanced.value, true);
        const tonKho = vm.flatRows.value.find((r) => r.code === 'TON_KHO');
        assert.equal(tonKho?.giaTri, 40_000_000_000);
        const gvhb = vm.flatRows.value.find((r) => r.code === 'GVHB');
        assert.equal(gvhb?.giaTri, 210_000_000_000);
        // fn-cfo-010 (2026-08): 4 field phẳng TSCĐ mới — Net PP&E (NG−HMLK) phải khớp B01
        // "TSCĐ (nguyên giá − hao mòn)" = 140 tỷ kỳ 2026-Q2 (business-analysis.md §2.2).
        const tscdNg = vm.flatRows.value.find((r) => r.code === 'TSCD_NG')?.giaTri;
        const tscdHmlk = vm.flatRows.value.find((r) => r.code === 'TSCD_HMLK')?.giaTri;
        assert.equal((tscdNg ?? 0) - (tscdHmlk ?? 0), 140_000_000_000);
        const capex = vm.flatRows.value.find((r) => r.code === 'CAPEX');
        assert.equal(capex?.giaTri, 8_000_000_000);
    });

    it('lỗi V-BCTC-02 dòng WC — cố ý giữ ở cả tab phẳng và B02 (demo, không tự sửa)', () => {
        const vm = new Data002A();
        assert.equal(vm.hasValidationError.value, true);
        assert.equal(vm.validationErrorCount.value, 1);
        const wcRow = vm.flatRows.value.find((r) => r.code === 'WC');
        assert.equal(wcRow?.loiValidate, 'V-BCTC-02');
        const wcB02 = vm.b02Rows.value.find((r) => r.label.includes('WC'));
        assert.equal(wcB02?.loiValidate, 'V-BCTC-02');
    });

    it('cross-check B03 tienCuoiKy PHẢI khớp field TIEN phẳng cùng kỳ (SPEC §12)', () => {
        const vm = new Data002A();
        const tienFlat = vm.flatRows.value.find((r) => r.code === 'TIEN')?.giaTri;
        assert.equal(vm.b03TienCuoiKy.value, tienFlat);
        assert.equal(vm.b03TienCuoiKy.value, 162_500_000_000);
    });

    // fn-cfo-010 (2026-08) OP-06 regression: dòng memo Khấu hao (B02)/CAPEX (B03) KHÔNG được đổi
    // EBIT/LNST/tổng CF đầu tư — risk-matrix.md R-FN-CFO-010-04 (rủi ro lớn nhất của màn này).
    it('OP-06 regression — dòng memo Khấu hao/CAPEX KHÔNG đổi EBIT/LNST/tổng CF đầu tư', () => {
        const vm = new Data002A();

        const ebitRow = vm.b02Rows.value.find((r) => r.label === 'EBIT');
        const lnstRow = vm.b02Rows.value.find((r) => r.label === 'Lợi nhuận sau thuế');
        assert.equal(ebitRow?.value, 60_000_000_000);
        assert.equal(lnstRow?.value, 45_000_000_000);
        const memoKhauHao = vm.b02Rows.value.find((r) => r.label === 'Trong đó: Khấu hao TSCĐ');
        assert.equal(memoKhauHao?.value, 3_000_000_000);
        assert.equal(memoKhauHao?.isMemo, true);

        const dongIIThat = vm.b03Info.value.rows.find((r) => r.label.startsWith('II.'));
        assert.equal(dongIIThat?.value, -8_000_000_000);
        const memoCapex = vm.b03Info.value.rows.find((r) => r.label.includes('CAPEX'));
        assert.equal(memoCapex?.value, 8_000_000_000);
        assert.equal(memoCapex?.isMemo, true);
        // Tổng CF thuần/tienCuoiKy phải loại trừ dòng memo — không cộng trùng CAPEX đã có trong "II."
        assert.equal(vm.b03LuuChuyenThuan.value, 35_300_000_000 - 8_000_000_000 - 4_800_000_000);
        assert.equal(vm.b03TienCuoiKy.value, 162_500_000_000);

        vm.kyBaoCao.value = '2026-Q1';
        const ebitQ1 = vm.b02Rows.value.find((r) => r.label === 'EBIT');
        const lnstQ1 = vm.b02Rows.value.find((r) => r.label === 'Lợi nhuận sau thuế');
        assert.equal(ebitQ1?.value, 57_000_000_000);
        assert.equal(lnstQ1?.value, 42_750_000_000);
        assert.equal(vm.b03LuuChuyenThuan.value, 32_000_000_000 - 7_500_000_000 - 4_500_000_000);
    });

    it('setTab — chuyển tab hiển thị', () => {
        const vm = new Data002A();
        assert.equal(vm.activeTab.value, 'flat');
        vm.setTab('b03');
        assert.equal(vm.activeTab.value, 'b03');
    });

    it('toggleCompare — bật/tắt hiển thị Δ% so với kỳ trước', () => {
        const vm = new Data002A();
        assert.equal(vm.showDelta.value, false);
        vm.toggleCompare();
        assert.equal(vm.showDelta.value, true);
    });

    it('importFile — báo lỗi khi còn dòng validate lỗi, không publish ngầm', async () => {
        const vm = new Data002A();
        await vm.importFile();
        assert.equal(vm.certificationBadge.value, 'Nháp');
    });
});
