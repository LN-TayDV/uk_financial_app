/**
 * DAT002_A — test ViewModel không DOM.
 * Scope: lifecycle, load, BR-DAT002-01 lỗi validate,
 * BR-DAT002-09 chặn publish, BR-DAT002-04 khoá khi CERTIFIED,
 * so sánh kỳ trước (Δ%), lịch sử version.
 */
import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {runScreenModelLifecycle} from '@common/screen';

import {Dat002A, DEFAULT_PERIOD, previousPeriod} from './dat002.a.vm';

const realSetTimeout = globalThis.setTimeout;

const flush = () => new Promise((r) => realSetTimeout(r, 600));

async function loaded(): Promise<Dat002A> {
    const vm = new Dat002A();
    vm.mount();
    await flush();
    return vm;
}

describe('DAT002_A — previousPeriod', () => {
    it('Q2 → Q1 cùng năm', () => {
        assert.equal(previousPeriod('2026-Q2'), '2026-Q1');
    });

    it('Q1 → Q4 năm trước', () => {
        assert.equal(previousPeriod('2026-Q1'), '2025-Q4');
    });

    it('định dạng sai → null', () => {
        assert.equal(previousPeriod('2026'), null);
    });
});

describe('DAT002_A — lifecycle', () => {
    it('init/destroy không throw', async () => {
        const vm = new Dat002A();
        const log = await runScreenModelLifecycle(vm, {phases: ['init', 'destroy']});

        assert.deepEqual(log, ['init', 'destroy']);
    });

    it('mount nạp BCTC → LOADED', async () => {
        const vm = await loaded();

        assert.equal(vm.state.value, 'LOADED');
        assert.equal(vm.isError.value, false);
        assert.equal(vm.isEmpty.value, false);
        assert.ok(vm.items.value.length > 0);
    });

    it('mặc định kỳ + chuẩn kế toán', async () => {
        const vm = await loaded();

        assert.equal(vm.periodId.value, DEFAULT_PERIOD);
        assert.equal(vm.accountingStandard.value, 'TT133');
    });

    it('items khớp bctc.items', async () => {
        const vm = await loaded();

        assert.deepEqual(vm.items.value, vm.bctc.value?.items);
    });
});

describe('DAT002_A — BR-DAT002-01 lỗi validate', () => {
    it('đếm đúng số chỉ tiêu có loiValidate', async () => {
        const vm = await loaded();
        const expected = vm.items.value.filter((i) => !!i.loiValidate).length;

        assert.equal(vm.errorCount.value, expected);
        assert.ok(vm.errorCount.value > 0);
    });

    it('errorItems chỉ chứa item lỗi', async () => {
        const vm = await loaded();

        assert.ok(vm.errorItems.value.every((i) => !!i.loiValidate));
    });

    it('không có lỗi → errorCount = 0', async () => {
        const vm = await loaded();
        const base = vm.bctc.value;
        assert.ok(base);

        vm.bctc.value = {
            ...base,
            items: base.items.map((i) => ({...i, loiValidate: undefined})),
        };

        assert.equal(vm.errorCount.value, 0);
    });
});

describe('DAT002_A — BR-DAT002-09 publish', () => {
    it('có lỗi → publishDisabled', async () => {
        const vm = await loaded();

        assert.equal(vm.errorCount.value > 0, true);
        assert.equal(vm.publishDisabled.value, true);
    });

    it('publish khi có lỗi → không đổi trạng thái', async () => {
        const vm = await loaded();

        await vm.onPublishDraft();

        assert.equal(vm.isCertified.value, false);
        assert.equal(vm.lastPublishedPeriod, null);
    });

    it('publish khi sạch lỗi → CERTIFIED', async () => {
        const vm = await loaded();
        const base = vm.bctc.value;
        assert.ok(base);

        vm.bctc.value = {
            ...base,
            items: base.items.map((i) => ({...i, loiValidate: undefined})),
        };

        assert.equal(vm.publishDisabled.value, false);

        await vm.onPublishDraft();

        assert.equal(vm.isCertified.value, true);
        assert.equal(vm.state.value, 'CERTIFIED_LOCK');
        assert.equal(vm.lastPublishedPeriod, DEFAULT_PERIOD);
    });

    it('không có chỉ tiêu → publishDisabled', async () => {
        const vm = await loaded();
        const base = vm.bctc.value;
        assert.ok(base);

        vm.bctc.value = {...base, items: []};

        assert.equal(vm.publishDisabled.value, true);
        assert.equal(vm.isEmpty.value, true);
    });
});

describe('DAT002_A — BR-DAT002-04 khoá khi CERTIFIED', () => {
    it('kỳ CERTIFIED → CERTIFIED_LOCK', async () => {
        const vm = await loaded();
        const base = vm.bctc.value;
        assert.ok(base);

        vm.bctc.value = {...base, status: 'CERTIFIED'};
        await vm.loadData();
        vm.bctc.value = {...vm.bctc.value!, status: 'CERTIFIED'};

        assert.equal(vm.certifiedLock.value, true);
    });

    it('certLabel / certClass đổi theo trạng thái', async () => {
        const vm = await loaded();

        assert.equal(vm.certClass.value, 'cert--draft');

        const base = vm.bctc.value;
        assert.ok(base);
        vm.bctc.value = {...base, status: 'CERTIFIED'};

        assert.equal(vm.certClass.value, 'cert--certified');
    });

    it('import bị chặn khi đã chốt', async () => {
        const vm = await loaded();
        const base = vm.bctc.value;
        assert.ok(base);

        vm.bctc.value = {...base, status: 'CERTIFIED'};
        await vm.onImportFile();

        assert.equal(vm.importResult.value.rowCount, 0);
    });
});

describe('DAT002_A — so sánh kỳ trước', () => {
    it('chưa bật showDelta → deltaPercent null', async () => {
        const vm = await loaded();

        assert.equal(vm.showDelta.value, false);
        assert.equal(vm.deltaPercent(vm.items.value[0]), null);
    });

    it('onCompare bật showDelta + ghi lastComparison', async () => {
        const vm = await loaded();

        await vm.onCompare();

        assert.equal(vm.showDelta.value, true);
        assert.equal(vm.state.value, 'LOADED');
        assert.equal(vm.lastComparison?.periodId, DEFAULT_PERIOD);
        assert.equal(vm.lastComparison?.prevPeriodId, '2026-Q1');
    });

    it('deltaPercent tính đúng %', async () => {
        const vm = await loaded();

        await vm.onCompare();

        const item = vm.items.value.find((i) => i.maChiTieu === 'DT');
        assert.ok(item);

        const pct = vm.deltaPercent(item);
        assert.ok(pct !== null);
        assert.ok(Math.abs(pct - 12.5) < 0.001);
    });

    it('kỳ trước bằng 0 → null (tránh chia 0)', async () => {
        const vm = await loaded();
        const base = vm.bctc.value;
        assert.ok(base);

        vm.bctc.value = {
            ...base,
            items: [{...base.items[0], deltaKyTruoc: 0}],
        };
        vm.showDelta.value = true;

        assert.equal(vm.deltaPercent(vm.items.value[0]), null);
    });

    it('giaTri null → null', async () => {
        const vm = await loaded();
        const base = vm.bctc.value;
        assert.ok(base);

        vm.bctc.value = {
            ...base,
            items: [{...base.items[0], giaTri: null}],
        };
        vm.showDelta.value = true;

        assert.equal(vm.deltaPercent(vm.items.value[0]), null);
    });

    it('onCompare không có item → bỏ qua', async () => {
        const vm = await loaded();
        const base = vm.bctc.value;
        assert.ok(base);

        vm.bctc.value = {...base, items: []};
        await vm.onCompare();

        assert.equal(vm.showDelta.value, false);
    });
});

describe('DAT002_A — tabs', () => {
    it('setStatementTab đổi tab hiện tại', async () => {
        const vm = await loaded();

        vm.setStatementTab('B01');

        assert.equal(vm.isStatementTabActive('B01'), true);
        assert.equal(vm.isStatementTabActive('flat'), false);
    });

    it('setTab history nạp version', async () => {
        const vm = await loaded();

        vm.setTab('history');
        await flush();

        assert.equal(vm.activeTab.value, 'history');
        assert.equal(vm.versions.value.length, 2);
        assert.ok(vm.isVersionHistory.value);
    });

    it('setTab cùng tab → không nạp lại', async () => {
        const vm = await loaded();

        vm.setTab('grid');

        assert.equal(vm.state.value, 'LOADED');
    });
});

describe('DAT002_A — import / đổi kỳ / chuẩn', () => {
    it('onImportFile thành công → IMPORT_RESULT', async () => {
        const vm = await loaded();

        await vm.onImportFile();

        assert.equal(vm.importResult.value.success, true);
        assert.ok(vm.importResult.value.rowCount > 0);
        assert.equal(vm.importResult.value.errors.length, 0);
    });

    it('onPeriodChange nạp lại theo kỳ mới', async () => {
        const vm = await loaded();

        await vm.onPeriodChange('2026-Q1');

        assert.equal(vm.periodId.value, '2026-Q1');
        assert.equal(vm.bctc.value?.periodId, '2026-Q1');
    });

    it('onPeriodChange giá trị rỗng → DEFAULT_PERIOD', async () => {
        const vm = await loaded();

        await vm.onPeriodChange('');

        assert.equal(vm.periodId.value, DEFAULT_PERIOD);
    });

    it('đổi chuẩn kế toán → REMAP_WARNING rồi LOADED', async () => {
        const vm = await loaded();

        await vm.onStandardChange('TT200');

        assert.equal(vm.accountingStandard.value, 'TT200');
        assert.equal(vm.bctc.value?.accountingStandard, 'TT200');
        assert.equal(vm.state.value, 'LOADED');
    });

    it('chọn lại chuẩn hiện tại → không nạp lại', async () => {
        const vm = await loaded();

        await vm.onStandardChange('TT133');

        assert.equal(vm.state.value, 'LOADED');
    });

    it('onExportDraft điều hướng', async () => {
        const vm = await loaded();

        vm.onExportDraft();

        assert.ok(vm.lastNavigation);
    });

    it('onPreview điều hướng', async () => {
        const vm = await loaded();

        vm.onPreview();

        assert.ok(vm.lastNavigation);
    });
});