/**
 * APAR001_A — test ViewModel không DOM (P4). Scope: lifecycle, state mock ban đầu (5 hoá đơn AR,
 * tổng phải thu 50 tỷ khớp `data004.a.vm.ts`, DSO kỳ hiện tại = 52 ngày khớp `cfo007.a.vm.ts`) và
 * 2 hành động chính (filterOverdue, exportExcel) không throw.
 */
import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {runScreenModelLifecycle} from '@common/screen';
import {setDialogService} from 'nts.uk.vue.web';

import {Apar001A} from './apar001.a.vm';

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

describe('APAR001_A — Phân tích Phải thu & Tuổi nợ', () => {
    it('lifecycle init/mount/destroy không throw', async () => {
        const vm = new Apar001A();
        const log = await runScreenModelLifecycle(vm);
        assert.deepEqual(log, ['init', 'mount', 'unmounted', 'destroy']);
    });

    it('state mock ban đầu — 5 hoá đơn AR, tổng phải thu 50 tỷ (khớp data004.a.vm.ts)', () => {
        const vm = new Apar001A();
        assert.equal(vm.arRows.value.length, 5);
        assert.equal(vm.tongPhaiThu.value, 50_000_000_000);
    });

    it('DSO kỳ hiện tại = 52 ngày (khớp cfo007.a.vm.ts, chuỗi 24 tháng)', () => {
        const vm = new Apar001A();
        assert.equal(vm.dso24m.value.length, 24);
        assert.equal(vm.dsoHienTai.value, 52);
    });

    it('3/5 KH vượt ngưỡng cảnh báo 80% (ABC đúng ngưỡng, Đại Nam/Miền Đông vượt cao)', () => {
        const vm = new Apar001A();
        const over = vm.arRows.value.filter((r) => r.vuotNguongCanhBao);
        assert.equal(over.length, 3);
        assert.ok(over.some((r) => r.doiTac === 'Cty CP ABC'));
        assert.ok(over.some((r) => r.doiTac === 'Cty CP Đại Nam'));
        assert.ok(over.some((r) => r.doiTac === 'Cty TNHH Miền Đông'));
    });

    it('filterOverdue — chỉ giữ 4 dòng quá hạn (loại INV-AR-2026-102 còn trong hạn)', () => {
        const vm = new Apar001A();
        vm.filterOverdue();
        assert.equal(vm.bucketFilter.value, 'OVERDUE');
        assert.equal(vm.filteredRows.value.length, 4);
        assert.ok(!vm.filteredRows.value.some((r) => r.invoiceId === 'INV-AR-2026-102'));
    });

    it('exportExcel — không throw (client-side blob)', () => {
        const vm = new Apar001A();
        assert.doesNotThrow(() => vm.exportExcel());
    });

    it('goToDataSource / goToCf02 — điều hướng screenId hợp lệ không throw', async () => {
        const vm = new Apar001A();
        // navigateToScreenId tự bảo vệ SSR-safe khi typeof window === 'undefined' — bỏ window
        // tạm thời để test action không đụng vào hardNavigateToViewPath thật dưới happy-dom.
        const savedWindow = (globalThis as { window?: unknown }).window;
        delete (globalThis as { window?: unknown }).window;
        try {
            assert.doesNotThrow(() => vm.goToDataSource());
            await assert.doesNotReject(() => vm.goToCf02());
        } finally {
            (globalThis as { window?: unknown }).window = savedWindow;
        }
    });
});
