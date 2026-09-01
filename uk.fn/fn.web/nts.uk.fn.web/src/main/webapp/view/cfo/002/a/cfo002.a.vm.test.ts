/**
 * CFO002_A — test ViewModel không DOM (P4). Scope: lifecycle, state mock ban đầu (12Q Z″-Score,
 * kỳ chọn mặc định = kỳ cuối), và hành động chính (vùng rủi ro 2025-Q3/2025-Q4 phải "Cảnh báo" —
 * không lặp bug cũ gắn nhầm "An toàn"; selectPeriod; covenant headroom dương).
 */
import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {runScreenModelLifecycle} from '@common/screen';
import {setDialogService} from 'nts.uk.vue.web';

import {Cfo002A} from './cfo002.a.vm';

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

describe('CFO002_A — Đánh giá Sức khỏe Tài chính (Z-Score)', () => {
    it('lifecycle init/mount/destroy không throw', async () => {
        const vm = new Cfo002A();
        const log = await runScreenModelLifecycle(vm);
        assert.deepEqual(log, ['init', 'mount', 'unmounted', 'destroy']);
    });

    it('state mock ban đầu — 12 kỳ Z″, tab zscore, kỳ chọn mặc định = kỳ cuối (2026-Q2)', () => {
        const vm = new Cfo002A();
        assert.equal(vm.activeTab.value, 'zscore');
        assert.equal(vm.zRows.length, 12);
        assert.equal(vm.selectedPeriod.value, '2026-Q2');
        assert.equal(vm.selectedRow.value.z, 2.71);
    });

    it('vùng rủi ro 2025-Q3 (Z=2,85) và 2025-Q4 (Z=2,78) PHẢI là Cảnh báo — không lặp bug cũ "An toàn"', () => {
        const vm = new Cfo002A();
        vm.selectPeriod('2025-Q3');
        assert.equal(vm.selectedRow.value.z, 2.85);
        assert.equal(vm.vungRuiRo.value, 'Cảnh báo');

        vm.selectPeriod('2025-Q4');
        assert.equal(vm.selectedRow.value.z, 2.78);
        assert.equal(vm.vungRuiRo.value, 'Cảnh báo');
    });

    it('kỳ hiện tại 2026-Q2 (Z=2,71) cũng là Cảnh báo (dưới ngưỡng An toàn 2,9)', () => {
        const vm = new Cfo002A();
        assert.equal(vm.vungRuiRo.value, 'Cảnh báo');
    });

    it('setTab — chuyển tab zscore/covenant, headroom covenant dương (chưa vi phạm)', () => {
        const vm = new Cfo002A();
        vm.setTab('covenant');
        assert.equal(vm.activeTab.value, 'covenant');
        assert.ok(vm.icrHeadroom.value > 0);
        assert.ok(vm.noEbitdaHeadroom.value > 0);
        assert.ok(vm.dscrHeadroom.value > 0);
    });

    it('Δ/YoY per-row và KPI strip Z hiện tại/ΔQoQ/ΔYoY/CAGR 12Q — tính live (SPEC §12)', () => {
        const vm = new Cfo002A();
        const first = vm.zRows[0];
        assert.equal(first.delta, null, 'kỳ đầu dải không có Δ (kỳ trước)');
        assert.equal(first.yoy, null, 'kỳ đầu dải không có YoY (chưa đủ 4 quý)');

        const q5 = vm.zRows[4]; // 2024-Q3, đủ 4 quý để có YoY
        assert.ok(Math.abs(q5.delta! - (q5.z - vm.zRows[3].z)) < 1e-9);
        assert.ok(Math.abs(q5.yoy! - (q5.z - vm.zRows[0].z)) < 1e-9);

        assert.equal(vm.zHienTai.value.period, '2026-Q2');
        assert.ok(Math.abs(vm.zDeltaQoQ.value! - (2.71 - 2.74)) < 1e-9, `zDeltaQoQ=${vm.zDeltaQoQ.value}`);
        assert.ok(Math.abs(vm.zDeltaYoY.value! - (2.71 - 2.87)) < 1e-9, `zDeltaYoY=${vm.zDeltaYoY.value}`);
        assert.ok(vm.zCagr12Q.value !== null && vm.zCagr12Q.value < 0, 'Z giảm dần 12Q — CAGR phải âm (khớp mô tả SPEC §12 CAGR≈-6,8%/năm)');
    });

    it('coNoQuaHan — true vì ngày quá hạn mock (95) > ngưỡng kích hoạt lớp 2 (90)', () => {
        const vm = new Cfo002A();
        assert.equal(vm.ngayQuaHan.value, 95);
        assert.equal(vm.coNoQuaHan.value, true);
    });
});
