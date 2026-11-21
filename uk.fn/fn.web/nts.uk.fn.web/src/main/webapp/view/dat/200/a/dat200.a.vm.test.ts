/**
 * DAT200_A — test ViewModel không DOM.
 * Scope: lifecycle, tab, BR-DAT200-001 (EMPTY), BR-DAT200-002/003/004 (schema),
 * BR-DAT200-005 (fillRate/validRows), BR-DAT200-006 (đổi tab),
 * BR-DAT200-007 (export), BR-DAT200-008 (error + retry).
 */
import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {runScreenModelLifecycle} from '@common/screen';

import {Dat200A, DAT200_MSG, TABS} from './dat200.a.vm';

const realSetTimeout = globalThis.setTimeout;

/** Mock delay dài nhất là 120 ms. */
const flush = () => new Promise((r) => realSetTimeout(r, 220));

async function loaded(datasetId = 'DS-200'): Promise<Dat200A> {
    const vm = new Dat200A();
    vm.datasetId.value = datasetId;
    vm.mount();
    await flush();
    return vm;
}

describe('DAT200_A — lifecycle', () => {
    it('init/destroy không throw', async () => {
        const vm = new Dat200A();
        const log = await runScreenModelLifecycle(vm, {phases: ['init', 'destroy']});

        assert.deepEqual(log, ['init', 'destroy']);
    });

    it('mount nạp dataset → LOADED', async () => {
        const vm = await loaded();

        assert.equal(vm.state.value, 'LOADED');
        assert.equal(vm.isError.value, false);
        assert.equal(vm.errorMessage.value, null);
    });

    it('nạp đúng dataset theo datasetId', async () => {
        const vm = await loaded();

        assert.equal(vm.dataset.value?.maTap, 'DS-200');
        assert.equal(vm.dataset.value?.tenTap, 'Báo cáo tài chính hợp nhất 2026');
        assert.equal(vm.dataset.value?.soDong, 10_000);
    });

    it('openDataset nạp tập khác', async () => {
        const vm = await loaded();

        vm.openDataset('DS-201');
        await flush();

        assert.equal(vm.dataset.value?.maTap, 'DS-201');
        assert.equal(vm.dataset.value?.soDong, 2_400);
    });
});

describe('DAT200_A — tab (SPEC §4.2)', () => {
    it('4 tab đúng thứ tự SPEC', () => {
        assert.deepEqual(
            TABS.map((t) => t.id),
            ['OVERVIEW', 'SCHEMA', 'SAMPLE', 'QUALITY'],
        );
    });

    it('tabOptions mang label key', async () => {
        const vm = await loaded();

        assert.equal(vm.tabOptions.value.length, 4);
        assert.equal(vm.tabOptions.value[0]?.label, DAT200_MSG.tabOverview);
    });

    it('BR-DAT200-006 — đổi tab không đổi state, không mất dữ liệu', async () => {
        const vm = await loaded();
        const before = vm.dataset.value;

        vm.setTab('SCHEMA');
        vm.setTab('SAMPLE');
        vm.setTab('QUALITY');

        assert.equal(vm.state.value, 'LOADED');
        assert.equal(vm.activeTab.value, 'QUALITY');
        assert.equal(vm.dataset.value, before);
    });

    it('mặc định mở tab Tổng quan', async () => {
        const vm = await loaded();

        assert.equal(vm.activeTab.value, 'OVERVIEW');
    });
});

describe('DAT200_A — BR-DAT200-001 EMPTY', () => {
    it('datasetId lạ → LOADED + isEmpty', async () => {
        const vm = await loaded('DS-999');

        assert.equal(vm.state.value, 'LOADED');
        assert.equal(vm.isEmpty.value, true);
        assert.equal(vm.dataset.value, null);
        assert.equal(vm.qualityRows.value.length, 0);
    });

    it('empty không cho export', async () => {
        const vm = await loaded('DS-999');

        assert.equal(vm.canExport.value, false);

        await vm.onExport();

        assert.equal(vm.exportResult, null);
        assert.equal(vm.state.value, 'LOADED');
    });
});

describe('DAT200_A — BR-DAT200-002/003/004 schema', () => {
    it('soDong ≥ 0 và soCot ≥ 1', async () => {
        const vm = await loaded();

        const ds = vm.dataset.value;
        assert.ok(ds !== null);
        assert.ok(ds.soDong >= 0);
        assert.ok(ds.soCot >= 1);
    });

    it('BR-DAT200-003 — cells khớp sampleColumns, số dòng mẫu ≤ soDong', async () => {
        const vm = await loaded();

        const ds = vm.dataset.value;
        assert.ok(ds !== null);

        for (const row of ds.sample) {
            assert.equal(row.cells.length, ds.sampleColumns.length);
        }
        assert.ok(ds.sample.length <= ds.soDong);
        for (const col of ds.sampleColumns) {
            assert.ok(ds.schema.some((f) => f.tenTruong === col));
        }
    });

    it('BR-DAT200-004 — schema không có kiểu lạ, batBuoc là boolean', async () => {
        const vm = await loaded();

        const ds = vm.dataset.value;
        assert.ok(ds !== null);

        for (const field of ds.schema) {
            assert.ok(['STRING', 'NUMBER', 'DATE', 'BOOLEAN'].includes(field.kieuDuLieu));
            assert.equal(typeof field.batBuoc, 'boolean');
        }
    });

    it('requiredFieldCount đếm trường bắt buộc', async () => {
        const vm = await loaded();

        const expected = vm.dataset.value?.schema.filter((f) => f.batBuoc).length ?? 0;

        assert.equal(vm.requiredFieldCount.value, expected);
        assert.ok(vm.requiredFieldCount.value > 0);
    });
});

describe('DAT200_A — BR-DAT200-005 chất lượng', () => {
    it('fillRate nằm trong [0,100]', async () => {
        const vm = await loaded();

        assert.ok(vm.fillRate.value >= 0 && vm.fillRate.value <= 100);
        assert.equal(vm.fillRate.value, (1 - 412 / (10_000 * 10)) * 100);
    });

    it('validRows = soDong − dongTrung', async () => {
        const vm = await loaded();

        assert.equal(vm.validRows.value, 9_992);
    });

    it('qualityRows đủ 4 chỉ số, PCT chỉ có 1 dòng', async () => {
        const vm = await loaded();

        assert.equal(vm.qualityRows.value.length, 4);
        assert.equal(vm.qualityRows.value.filter((m) => m.unit === 'PCT').length, 1);
    });

    it('formatMetric định dạng PCT/COUNT khác nhau', async () => {
        const vm = await loaded();

        assert.equal(vm.formatMetric({maChiSo: 'X', label: 'L', value: 99.588, unit: 'PCT'}), '99.59%');
        assert.equal(vm.formatMetric({maChiSo: 'Y', label: 'L', value: 9_992, unit: 'COUNT'}), '9.992');
    });

    it('certClass certified khi không có dòng trùng/ô rỗng', async () => {
        const clean = await loaded('DS-201');

        assert.equal(clean.certClass.value, 'cert--certified');

        const dirty = await loaded('DS-200');

        assert.equal(dirty.certClass.value, 'cert--draft');
    });
});

describe('DAT200_A — BR-DAT200-007 export', () => {
    it('chưa LOADED thì không export', async () => {
        const vm = new Dat200A();

        assert.equal(vm.canExport.value, false);

        await vm.onExport();

        assert.equal(vm.exportResult, null);
    });

    it('LOADED → EXPORTING → LOADED, exportResult true', async () => {
        const vm = await loaded();
        const seen: string[] = [];

        const task = vm.onExport().then(() => seen.push(vm.state.value));

        assert.equal(vm.state.value, 'EXPORTING');
        await task;
        await flush();

        assert.equal(vm.exportResult, true);
        assert.equal(vm.state.value, 'LOADED');
        assert.deepEqual(seen, ['LOADED']);
    });
});

describe('DAT200_A — BR-DAT200-008 error + retry', () => {
    it('BE lỗi → ERROR + errorMessage + retry load lại', async () => {
        const vm = await loaded();
        vm.failMode.value = true;

        await vm.onRefresh();

        assert.equal(vm.state.value, 'ERROR');
        assert.equal(vm.errorMessage.value, DAT200_MSG.error);
        assert.equal(vm.isError.value, true);

        vm.failMode.value = false;
        await vm.onRetry();

        assert.equal(vm.state.value, 'LOADED');
        assert.equal(vm.errorMessage.value, null);
        assert.equal(vm.dataset.value?.maTap, 'DS-200');
    });

    it('onRefresh bị chặn khi đang bận', async () => {
        const vm = await loaded();
        vm.failMode.value = true;

        const first = vm.onRefresh();
        const second = vm.onRefresh();

        await Promise.all([first, second]);
        await flush();

        assert.equal(vm.state.value, 'ERROR');

        vm.failMode.value = false;
    });
});

describe('DAT200_A — helpers', () => {
    it('formatDateTime trả dd/MM/yyyy HH:mm', async () => {
        const vm = await loaded();
        /** Tạo từ local time để test không phụ thuộc TZ của máy. */
        const iso = new Date(2026, 9, 25, 8, 0, 0).toISOString();

        assert.equal(vm.formatDateTime(iso), '25/10/2026 08:00');
        assert.equal(vm.formatDateTime('khong-phai-ngay'), '—');
    });

    it('formatNumber dùng vi-VN', async () => {
        const vm = await loaded();

        assert.equal(vm.formatNumber(10_000), '10.000');
    });

    it('fieldRequiredLabel trả key i18n', async () => {
        const vm = await loaded();

        assert.equal(
            vm.fieldRequiredLabel({tenTruong: 'A', kieuDuLieu: 'STRING', batBuoc: true}),
            DAT200_MSG.batBuoc,
        );
        assert.equal(
            vm.fieldRequiredLabel({tenTruong: 'B', kieuDuLieu: 'STRING', batBuoc: false}),
            DAT200_MSG.khongBatBuoc,
        );
    });

    it('onBack điều hướng về DAT-001', async () => {
        const vm = await loaded();

        vm.onBack();

        assert.equal(vm.lastNavigation, 'dat/001/a');
    });
});