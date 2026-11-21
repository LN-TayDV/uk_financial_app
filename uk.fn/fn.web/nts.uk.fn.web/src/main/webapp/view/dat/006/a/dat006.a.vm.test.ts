/**
 * DAT006_A — test ViewModel không DOM.
 * Scope: lifecycle, load, BR-DAT006-001 chỉ dòng OK vào kết quả,
 * BR-DAT006-003 chỉ validate không đổi dữ liệu, lọc lỗi, chọn file.
 */
import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {runScreenModelLifecycle} from '@common/screen';

import {
    DAT006_MSG,
    Dat006A,
    DEFAULT_BULK_TYPE,
    DEFAULT_PERIOD,
    MOCK_BULK_ROWS,
    PERIODS,
} from './dat006.a.vm';

const realSetTimeout = globalThis.setTimeout;

const flush = () => new Promise((r) => realSetTimeout(r, 800));

async function loaded(): Promise<Dat006A> {
    const vm = new Dat006A();
    vm.mount();
    await flush();
    return vm;
}

describe('DAT006_A — lifecycle', () => {
    it('init/destroy không throw', async () => {
        const vm = new Dat006A();
        const log = await runScreenModelLifecycle(vm, {phases: ['init', 'destroy']});

        assert.deepEqual(log, ['init', 'destroy']);
    });

    it('mount nạp dòng → LOADED', async () => {
        const vm = await loaded();

        assert.equal(vm.state.value, 'LOADED');
        assert.equal(vm.isError.value, false);
        assert.equal(vm.isEmpty.value, false);
    });

    it('mặc định bctc + kỳ hiện tại', async () => {
        const vm = await loaded();

        assert.equal(vm.bulkType.value, DEFAULT_BULK_TYPE);
        assert.equal(vm.periodId.value, DEFAULT_PERIOD);
        assert.equal(vm.loadStatus.value, 'READY');
    });

    it('typeOptions có 4 loại dữ liệu', async () => {
        const vm = await loaded();

        assert.deepEqual(
            vm.typeOptions.value.map((o) => o.value),
            ['bctc', 'nh', 'arap', 'drivers'],
        );
    });

    it('periodOptions khớp PERIODS', async () => {
        const vm = await loaded();

        assert.equal(vm.periodOptions.value.length, PERIODS.length);
    });
});

describe('DAT006_A — BR-DAT006-001 chỉ dòng OK được nạp', () => {
    it('totalRows / loadedRows / errorRows nhất quán', async () => {
        const vm = await loaded();

        assert.equal(vm.totalRows.value, vm.rows.value.length);
        assert.equal(vm.loadedRows.value, vm.rows.value.filter((r) => r.trangThai === 'OK').length);
        assert.equal(vm.errorRows.value, vm.rows.value.filter((r) => r.trangThai === 'ERROR').length);
        assert.equal(vm.loadedRows.value + vm.errorRows.value, vm.totalRows.value);
    });

    it('startBulkLoad chỉ tính dòng OK vào successRows', async () => {
        const vm = await loaded();
        const ok = vm.loadedRows.value;

        await vm.onStartBulkLoad();

        assert.equal(vm.state.value, 'BULK_RESULT');
        assert.ok(vm.bulkResult.value);
        assert.equal(vm.bulkResult.value?.totalRows, vm.totalRows.value);
        assert.equal(vm.bulkResult.value?.successRows, ok);
        assert.equal(vm.bulkResult.value?.errorRows, vm.errorRows.value);
    });

    it('loadHash khác nhau giữa 2 lần nạp (BR-DAT006-002)', async () => {
        const vm = await loaded();

        await vm.onStartBulkLoad();
        const first = vm.bulkResult.value?.loadHash;

        vm.onBackToRows();
        await vm.onStartBulkLoad();
        const second = vm.bulkResult.value?.loadHash;

        assert.ok(first);
        assert.ok(second);
        assert.notEqual(first, second);
    });

    it('mock có dòng lỗi để test', () => {
        assert.ok(MOCK_BULK_ROWS.some((r) => r.trangThai === 'ERROR'));
        assert.ok(MOCK_BULK_ROWS.some((r) => r.trangThai === 'OK'));
    });
});

describe('DAT006_A — BR-DAT006-003 chỉ validate', () => {
    it('validateOnly không đổi dữ liệu', async () => {
        const vm = await loaded();
        const before = vm.rows.value.map((r) => ({...r}));

        await vm.onValidateOnly();

        assert.equal(vm.state.value, 'LOADED');
        assert.deepEqual(
            vm.rows.value.map((r) => ({...r})),
            before,
        );
    });

    it('validateOnly không tạo kết quả nạp', async () => {
        const vm = await loaded();

        await vm.onValidateOnly();

        assert.equal(vm.bulkResult.value, null);
    });
});

describe('DAT006_A — lọc dòng lỗi', () => {
    it('mặc định hiện tất cả', async () => {
        const vm = await loaded();

        assert.equal(vm.showErrorsOnly.value, false);
        assert.equal(vm.filteredRows.value.length, vm.rows.value.length);
    });

    it('bật lọc → chỉ còn ERROR', async () => {
        const vm = await loaded();

        vm.toggleErrorsOnly();

        assert.equal(vm.showErrorsOnly.value, true);
        assert.equal(vm.filteredRows.value.length, vm.errorRows.value);
        assert.ok(vm.filteredRows.value.every((r) => r.trangThai === 'ERROR'));
    });

    it('tắt lọc → trở lại đầy đủ', async () => {
        const vm = await loaded();

        vm.toggleErrorsOnly();
        vm.toggleErrorsOnly();

        assert.equal(vm.showErrorsOnly.value, false);
        assert.equal(vm.filteredRows.value.length, vm.rows.value.length);
    });

    it('onErrorsFilterChange chỉ nhận true', async () => {
        const vm = await loaded();

        vm.onErrorsFilterChange('yes');
        assert.equal(vm.showErrorsOnly.value, false);

        vm.onErrorsFilterChange(true);
        assert.equal(vm.showErrorsOnly.value, true);
    });
});

describe('DAT006_A — chọn file / đổi loại', () => {
    it('onFileSelect chuyển NO_FILE → READY', async () => {
        const vm = new Dat006A();

        assert.equal(vm.loadStatus.value, 'NO_FILE');
        assert.equal(vm.hasFile.value, false);

        vm.onFileSelect();

        assert.equal(vm.loadStatus.value, 'READY');
        assert.equal(vm.hasFile.value, true);
    });

    it('onFileSelect khi đã có file giữ nguyên READY', async () => {
        const vm = await loaded();

        vm.onFileSelect();

        assert.equal(vm.loadStatus.value, 'READY');
    });

    it('đổi loại → nạp lại', async () => {
        const vm = await loaded();

        await vm.onBulkTypeChange('drivers');

        assert.equal(vm.bulkType.value, 'drivers');
        assert.equal(vm.state.value, 'LOADED');
        assert.equal(vm.lastFetchedType, 'drivers');
    });

    it('loại không hợp lệ → bctc', async () => {
        const vm = await loaded();

        await vm.onBulkTypeChange('xyz');

        assert.equal(vm.bulkType.value, 'bctc');
    });

    it('onPeriodChange rỗng → DEFAULT_PERIOD', async () => {
        const vm = await loaded();

        await vm.onPeriodChange('');

        assert.equal(vm.periodId.value, DEFAULT_PERIOD);
    });
});

describe('DAT006_A — trạng thái file / helpers', () => {
    it('loadStatusLabel theo trạng thái', async () => {
        const vm = await loaded();
        assert.equal(vm.loadStatusLabel.value, DAT006_MSG.ready);

        await vm.onStartBulkLoad();
        assert.equal(vm.loadStatusLabel.value, DAT006_MSG.loadedStatus);
    });

    it('certClass certified khi đã nạp', async () => {
        const vm = await loaded();

        // Sau mount file mới ở trạng thái READY → còn là bản nháp.
        assert.equal(vm.loadStatus.value, 'READY');
        assert.equal(vm.certClass.value, 'cert--draft');

        await vm.onStartBulkLoad();

        assert.equal(vm.certClass.value, 'cert--certified');
    });

    it('rowClass / badge / label theo trạng thái dòng', async () => {
        const vm = await loaded();
        const ok = {dong: 1, ma: 'A', truong: 't', giaTriGoc: '1', giaTriSau: '1', trangThai: 'OK' as const, thongBao: '—'};
        const bad = {...ok, trangThai: 'ERROR' as const};

        assert.equal(vm.rowClass(ok), '');
        assert.equal(vm.rowClass(bad), 'dat006-row--error');
        assert.equal(vm.rowBadgeClass(ok), 'dat006-badge--ok');
        assert.equal(vm.rowBadgeClass(bad), 'dat006-badge--error');
        assert.equal(vm.rowStatusLabel(ok), DAT006_MSG.ok);
        assert.equal(vm.rowStatusLabel(bad), DAT006_MSG.failed);
    });

    it('canBulkLoad cần có file và có dòng', async () => {
        const vm = await loaded();

        assert.equal(vm.canBulkLoad.value, true);

        vm.rows.value = [];
        assert.equal(vm.canBulkLoad.value, false);
    });

    it('onPreviewFile / onBackToRows cập nhật trạng thái', async () => {
        const vm = await loaded();

        vm.onPreviewFile();
        assert.equal(vm.lastAction, 'previewed');

        await vm.onStartBulkLoad();
        assert.equal(vm.isBulkResult.value, true);

        vm.onBackToRows();
        assert.equal(vm.state.value, 'LOADED');
    });
});