/**
 * CFO001_A — test ViewModel không DOM (P4). Scope: lifecycle, state mock ban đầu (8Q Extended
 * DuPont với 2024-Q3 "Trống"), và hành động chính (tính ROE Dupont kỳ hiện tại ≈18,5%, EVA/ROIC
 * kỳ hiện tại khớp canonical BA §10, banner SGR breach, chuyển tab).
 */
import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {runScreenModelLifecycle} from '@common/screen';
import {setDialogService} from 'nts.uk.vue.web';

import {Cfo001A} from './cfo001.a.vm';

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

describe('CFO001_A — Phân tích Dupont (ROE)', () => {
    it('lifecycle init/mount/destroy không throw', async () => {
        const vm = new Cfo001A();
        const log = await runScreenModelLifecycle(vm);
        assert.deepEqual(log, ['init', 'mount', 'unmounted', 'destroy']);
    });

    it('state mock ban đầu — 8 kỳ, tab dupont mặc định, mở rộng 5 nhân tố bật sẵn, 2024-Q3 Trống', () => {
        const vm = new Cfo001A();
        assert.equal(vm.activeTab.value, 'dupont');
        assert.equal(vm.extendedDupont.value, true);
        assert.equal(vm.drivers.length, 8);
        assert.equal(vm.rows.value.length, 8);
        const q3 = vm.rows.value.find((r) => r.period === '2024-Q3');
        assert.ok(q3?.missing);
        assert.equal(q3?.roe, null);
    });

    it('setTab — chuyển tab dupont/roic', () => {
        const vm = new Cfo001A();
        vm.setTab('roic');
        assert.equal(vm.activeTab.value, 'roic');
    });

    it('ROE Dupont kỳ hiện tại (2026-Q2) ≈ 18,5% — canonical BA §10', () => {
        const vm = new Cfo001A();
        assert.equal(vm.kyHienTai.value.period, '2026-Q2');
        assert.ok(Math.abs(vm.roeHienTai.value - 18.5) < 0.05, `roeHienTai=${vm.roeHienTai.value}`);
        assert.ok(Math.abs(vm.bienLNRongHienTai.value - 8.2) < 0.05, `bienLNRong=${vm.bienLNRongHienTai.value}`);
    });

    it('ROIC/EVA kỳ hiện tại — EVA ≈ 4.283.000.000₫ (NOPAT − WACC×InvestedCapital)', () => {
        const vm = new Cfo001A();
        assert.ok(Math.abs(vm.evaHienTai.value - 4_283_245_000) < 1000, `eva=${vm.evaHienTai.value}`);
        assert.ok(vm.roicHienTai.value > vm.wacc, 'ROIC hiện tại phải > WACC (Spread dương)');
        assert.ok(Math.abs(vm.spreadHienTai.value - (vm.roicHienTai.value - vm.wacc)) < 1e-9);
    });

    it('sgrBreach — RevGrowth YoY (14,2%) > SGR mock → banner cảnh báo bật', () => {
        const vm = new Cfo001A();
        assert.equal(vm.revGrowthYoY.value, 14.2);
        assert.ok(vm.sgr.value < vm.revGrowthYoY.value);
        assert.equal(vm.sgrBreach.value, true);
    });

    it('ΔQoQ/ΔYoY/CAGR ROE — tính live theo dải 8Q (wireframe §4)', () => {
        const vm = new Cfo001A();
        const rows = vm.rows.value;
        const q1 = rows.find((r) => r.period === '2026-Q1')!.roe as number;
        const q2LastYear = rows.find((r) => r.period === '2025-Q2')!.roe as number;
        assert.ok(Math.abs(vm.deltaQoQ.value! - (vm.roeHienTai.value - q1)) < 1e-9);
        assert.ok(Math.abs(vm.deltaYoY.value! - (vm.roeHienTai.value - q2LastYear)) < 1e-9);
        assert.ok(vm.deltaQoQ.value! > 0, 'ROE tăng dần theo chuỗi mock — ΔQoQ dương');
        assert.ok(vm.deltaYoY.value! > 0, 'ROE tăng dần theo chuỗi mock — ΔYoY dương');
        assert.ok(vm.cagr.value !== null && vm.cagr.value > 0, 'CAGR dương vì ROE tăng dần từ 2024-Q4 (kỳ đầu không Trống) đến 2026-Q2');
    });

    it('toggleExplain — bật/tắt panel giải thích công thức', () => {
        const vm = new Cfo001A();
        assert.equal(vm.explainOpen.value, false);
        vm.toggleExplain();
        assert.equal(vm.explainOpen.value, true);
    });

    it('dupontGridColumns/Rows — matrix nhân tố × 8 quý, đủ 7 hàng khi mở rộng 5 nhân tố', () => {
        const vm = new Cfo001A();
        const cols = vm.dupontGridColumns.value;
        assert.equal(cols[0].key, 'metric');
        assert.equal(cols.length, 1 + vm.drivers.length);
        assert.deepEqual(
            cols.slice(1).map((c) => c.key),
            vm.drivers.map((d) => d.period),
        );

        const rows = vm.dupontGridRows.value;
        assert.equal(rows.length, 7, 'extendedDupont=true ⇒ 7 hàng nhân tố');
        assert.ok(rows.every((r) => typeof r.id === 'string' && typeof r.metric === 'string'));

        const roeRow = rows.find((r) => r.metric === 'ROE (%)')!;
        assert.equal(roeRow['2024-Q3'], '—', 'kỳ Trống → ô —');
        assert.notEqual(roeRow['2026-Q2'], '—');
    });

    it('dupontGridRows — tắt "Mở rộng 5 nhân tố" ⇒ chỉ còn 4 hàng (3 nhân tố + ROE)', () => {
        const vm = new Cfo001A();
        vm.extendedDupont.value = false;
        const rows = vm.dupontGridRows.value;
        assert.equal(rows.length, 4);
        assert.ok(!rows.some((r) => r.metric === 'Gánh nặng thuế'));
    });

    it('roicGridColumns/Rows — 2 hàng (ROIC/EVA) × 8 quý, kỳ Trống → —', () => {
        const vm = new Cfo001A();
        const cols = vm.roicGridColumns.value;
        assert.equal(cols[0].key, 'metric');
        assert.equal(cols.length, 1 + vm.roicRows.value.length);

        const rows = vm.roicGridRows.value;
        assert.equal(rows.length, 2);
        const roicRow = rows.find((r) => r.metric === 'ROIC (%)')!;
        const evaRow = rows.find((r) => r.metric === 'EVA (₫)')!;
        assert.equal(roicRow['2024-Q3'], '—');
        assert.equal(evaRow['2024-Q3'], '—');
        assert.notEqual(roicRow['2026-Q2'], '—');
        assert.notEqual(evaRow['2026-Q2'], '—');
    });
});
