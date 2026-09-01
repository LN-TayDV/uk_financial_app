/**
 * APAR002_A — test ViewModel không DOM (P4). Scope: lifecycle, state mock ban đầu (4 hoá đơn AP,
 * tổng phải trả 45 tỷ khớp `data004.a.vm.ts`, đến hạn 7N = 18 tỷ, tiết kiệm CK sớm = 630 triệu
 * khớp `apar101.a.vm.ts`) và 2 hành động chính (setBucketFilter, exportSchedule) không throw.
 */
import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {runScreenModelLifecycle} from '@common/screen';
import {setDialogService} from 'nts.uk.vue.web';

import {Apar002A} from './apar002.a.vm';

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

describe('APAR002_A — Phân tích Phải trả & Lịch đến hạn', () => {
    it('lifecycle init/mount/destroy không throw', async () => {
        const vm = new Apar002A();
        const log = await runScreenModelLifecycle(vm);
        assert.deepEqual(log, ['init', 'mount', 'unmounted', 'destroy']);
    });

    it('state mock ban đầu — 4 hoá đơn AP, tổng phải trả 45 tỷ (khớp data004.a.vm.ts)', () => {
        const vm = new Apar002A();
        assert.equal(vm.apRows.value.length, 4);
        assert.equal(vm.tongPhaiTra.value, 45_000_000_000);
    });

    it('lịch tuần — đến hạn 7 ngày = 18 tỷ (chỉ INV-AP-2026-201)', () => {
        const vm = new Apar002A();
        assert.equal(vm.lichTuan.value.length, 1);
        assert.equal(vm.lichTuan.value[0]?.invoiceId, 'INV-AP-2026-201');
        assert.equal(vm.denHan7Ngay.value, 18_000_000_000);
    });

    it('tiết kiệm CK sớm mô phỏng = 630 triệu (khớp apar101.a.vm.ts)', () => {
        const vm = new Apar002A();
        assert.equal(vm.tietKiemCkSom.value, 630_000_000);
    });

    it('DPO kỳ hiện tại = 36.0 ngày, chuỗi 24 tháng', () => {
        const vm = new Apar002A();
        assert.equal(vm.dpo24m.value.length, 24);
        assert.equal(vm.dpoHienTai.value, 36.0);
    });

    it('setBucketFilter — lọc PD90P chỉ còn INV-AP-2026-140 quá hạn > 90 ngày', () => {
        const vm = new Apar002A();
        vm.setBucketFilter('PD90P');
        assert.equal(vm.filteredRows.value.length, 1);
        assert.equal(vm.filteredRows.value[0]?.invoiceId, 'INV-AP-2026-140');
    });

    it('exportSchedule — không throw (client-side blob)', () => {
        const vm = new Apar002A();
        assert.doesNotThrow(() => vm.exportSchedule());
    });

    it('goToDataSource / goToCf02 — điều hướng screenId hợp lệ không throw', async () => {
        const vm = new Apar002A();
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
