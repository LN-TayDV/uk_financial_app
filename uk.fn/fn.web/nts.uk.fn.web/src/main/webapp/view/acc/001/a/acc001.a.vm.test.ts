/**
 * ACC001_A — test ViewModel không DOM.
 * Scope: lifecycle, BR-ACC001-001 (kỳ mặc định + prev/next), BR-ACC001-002 (EMPTY),
 * BR-ACC001-003 (tổng theo type), BR-ACC001-004/005 (cumulative + breach),
 * BR-ACC001-006/007 (filter), BR-ACC001-008 (phân trang), BR-ACC001-009 (sort),
 * BR-ACC001-010 (export), BR-ACC001-011 (chọn dòng), BR-ACC001-012 (category/trend),
 * BR-ACC001-013 (đổi tab).
 */
import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {runScreenModelLifecycle} from '@common/screen';

import {ACC001_MSG, Acc001A, DEFAULT_PERIOD, SAFETY_THRESHOLD} from './acc001.a.vm';

const realSetTimeout = globalThis.setTimeout;

/** Mock delay dài nhất là 120 ms. */
const flush = () => new Promise((r) => realSetTimeout(r, 200));

async function loaded(): Promise<Acc001A> {
    const vm = new Acc001A();
    vm.mount();
    await flush();
    return vm;
}

describe('ACC001_A — lifecycle', () => {
    it('init/destroy không throw', async () => {
        const vm = new Acc001A();
        const log = await runScreenModelLifecycle(vm, {phases: ['init', 'destroy']});

        assert.deepEqual(log, ['init', 'destroy']);
    });

    it('mount nạp dữ liệu → LOADED', async () => {
        const vm = await loaded();

        assert.equal(vm.state.value, 'LOADED');
        assert.equal(vm.isError.value, false);
        assert.equal(vm.errorMessage.value, null);
    });

    it('mặc định Q3-2026 với 9 dòng LOCKED_V2', async () => {
        const vm = await loaded();

        assert.equal(vm.period.value.year, 2026);
        assert.equal(vm.period.value.quarter, 3);
        assert.equal(vm.movements.value.length, 9);
        assert.equal(vm.accountId.value, 'ABC-COMPANY');
    });
});

describe('ACC001_A — BR-ACC001-001 kỳ báo cáo', () => {
    it('prevPeriod Q3 → Q2, đổi khoảng ngày', async () => {
        const vm = await loaded();

        vm.prevPeriod();
        await flush();

        assert.equal(vm.period.value.quarter, 2);
        assert.equal(vm.period.value.dateFrom, '2026-04-01');
        assert.equal(vm.period.value.dateTo, '2026-06-30');
    });

    it('prevPeriod Q1 → Q4 năm trước', async () => {
        const vm = await loaded();
        vm.period.value = {year: 2026, quarter: 1, dateFrom: '2026-01-01', dateTo: '2026-03-31'};

        vm.prevPeriod();
        await flush();

        assert.equal(vm.period.value.year, 2025);
        assert.equal(vm.period.value.quarter, 4);
        assert.equal(vm.period.value.dateFrom, '2025-10-01');
        assert.equal(vm.period.value.dateTo, '2025-12-31');
    });

    it('nextPeriod Q4 → Q1 năm sau', async () => {
        const vm = await loaded();
        vm.period.value = {year: 2026, quarter: 4, dateFrom: '2026-10-01', dateTo: '2026-12-31'};

        vm.nextPeriod();
        await flush();

        assert.equal(vm.period.value.year, 2027);
        assert.equal(vm.period.value.quarter, 1);
    });

    it('DEFAULT_PERIOD khớp LOCKED_V2', () => {
        assert.deepEqual(DEFAULT_PERIOD, {
            year: 2026,
            quarter: 3,
            dateFrom: '2026-07-01',
            dateTo: '2026-09-30',
        });
    });
});

describe('ACC001_A — BR-ACC001-002 EMPTY', () => {
    it('kỳ không có dữ liệu → EMPTY', async () => {
        const vm = await loaded();

        vm.nextPeriod();
        await flush();

        assert.equal(vm.state.value, 'EMPTY');
        assert.equal(vm.isEmpty.value, true);
        assert.equal(vm.movements.value.length, 0);
    });

    it('EMPTY vẫn tính tổng bằng 0', async () => {
        const vm = await loaded();
        vm.nextPeriod();
        await flush();

        assert.equal(vm.totalInflow.value.value, 0);
        assert.equal(vm.totalOutflow.value.value, 0);
        assert.equal(vm.breachDate.value, null);
    });
});

describe('ACC001_A — BR-ACC001-003 tổng theo type', () => {
    it('tổng tiền vào/ra/cân đối của LOCKED_V2', async () => {
        const vm = await loaded();

        assert.equal(vm.totalInflow.value.value, 102);
        assert.equal(vm.totalOutflow.value.value, 86.1);
        assert.equal(vm.netFlow.value.value, 15.9);
    });

    it('đơn vị tiền tệ là VND/ty', async () => {
        const vm = await loaded();

        assert.equal(vm.totalInflow.value.currency, 'VND');
        assert.equal(vm.totalInflow.value.unit, 'ty');
        assert.equal(vm.safetyThreshold.value.value, SAFETY_THRESHOLD);
    });
});

describe('ACC001_A — BR-ACC001-004/005 cumulative + breach', () => {
    it('cumulative chạy theo thứ tự ngày tăng dần', async () => {
        const vm = await loaded();
        const byId = new Map(vm.movements.value.map((m) => [m.id, m.cumulative.value]));

        assert.equal(byId.get('CF001'), 45);
        assert.equal(byId.get('CF002'), 7);
        assert.equal(byId.get('CF003'), -5.5);
        assert.equal(byId.get('CF004'), 16.5);
    });

    it('isBreachDate chỉ true ở dòng đầu tiên vượt ngưỡng', async () => {
        const vm = await loaded();
        const breachRows = vm.movements.value.filter((m) => m.isBreachDate);

        // LOCKED_V2: dòng đầu chỉ còn 45 tỷ (< ngưỡng 120) → breach ngay CF001.
        assert.equal(breachRows.length, 1);
        assert.equal(breachRows[0]?.id, 'CF001');
        assert.equal(vm.breachDate.value, '2026-07-01');
    });

    it('isBreach bật khi có breachDate', async () => {
        const vm = await loaded();

        assert.equal(vm.isBreach.value, true);
    });

    it('cumulative luôn trên ngưỡng → isBreach false', async () => {
        const vm = await loaded();
        vm.rawRows.value = [
            {
                id: 'BIG-1',
                date: '2026-07-01',
                type: 'INFLOW',
                category: 'OPERATING',
                amount: 500,
                status: 'COMPLETED',
                description: 'Dòng tiền lớn',
                reference: 'NAP-900',
            },
        ];
        vm.clearFilters();
        await flush();

        assert.equal(vm.breachDate.value, null);
        assert.equal(vm.isBreach.value, false);
        assert.ok(vm.movements.value.every((m) => !m.isBreachDate));
    });
});

describe('ACC001_A — BR-ACC001-006/007 filter', () => {
    it('áp dụng không có filter → chặn', async () => {
        const vm = await loaded();
        const before = vm.appliedFilters.value;

        vm.applyFilters();

        assert.equal(vm.appliedFilters.value, before);
    });

    it('toggleCategory chọn nhiều rồi lọc', async () => {
        const vm = await loaded();

        vm.toggleCategory('OPERATING');
        vm.toggleCategory('FINANCING');
        vm.applyFilters();

        assert.deepEqual(vm.appliedFilters.value.category, ['OPERATING', 'FINANCING']);
        assert.ok(vm.movements.value.every((m) => m.category !== 'INVESTING'));
    });

    it('toggle lần hai bỏ chọn', async () => {
        const vm = await loaded();

        vm.toggleStatus('PENDING');
        vm.toggleStatus('PENDING');

        assert.deepEqual(vm.filterStatus.value, []);
    });

    it('khoảng ngày không hợp lệ → chặn + thông báo', async () => {
        const vm = await loaded();
        vm.setDateFrom('2026-09-30');
        vm.setDateTo('2026-07-01');

        assert.equal(vm.dateRangeInvalid.value, true);

        vm.applyFilters();

        assert.equal(vm.errorMessage.value, ACC001_MSG.filterRequired);
        assert.equal(vm.appliedFilters.value.dateFrom, '');
    });

    it('clearFilters xoá hết và về trang 1', async () => {
        const vm = await loaded();
        vm.toggleCategory('OPERATING');
        vm.applyFilters();
        vm.changePageSize(5);
        vm.goToPage(2);

        vm.clearFilters();

        assert.equal(vm.hasAppliedFilter.value, false);
        assert.equal(vm.hasDraftFilter.value, false);
        assert.equal(vm.currentPage.value, 1);
        assert.equal(vm.movements.value.length, 9);
    });

    it('filterByCategory chuyển sang tab Danh sách', async () => {
        const vm = await loaded();
        vm.setTab('category');

        vm.filterByCategory('INVESTING');
        await flush();

        assert.equal(vm.activeTab.value, 'list');
        assert.ok(vm.movements.value.every((m) => m.category === 'INVESTING'));
    });
});

describe('ACC001_A — BR-ACC001-008 phân trang', () => {
    it('pageSize mặc định 20 → 1 trang', async () => {
        const vm = await loaded();

        assert.equal(vm.pageSize.value, 20);
        assert.equal(vm.pagination.value.totalPages, 1);
        assert.equal(vm.pagedMovements.value.length, 9);
    });

    it('đổi pageSize về trang 1', async () => {
        const vm = await loaded();
        vm.changePageSize(5);
        vm.goToPage(2);
        vm.changePageSize(5);

        assert.equal(vm.currentPage.value, 1);
    });

    it('pageSize 5 → 2 trang, phân trang đúng', async () => {
        const vm = await loaded();
        vm.changePageSize(5);

        assert.equal(vm.pagination.value.totalPages, 2);
        assert.equal(vm.hasNextPage.value, true);
        assert.equal(vm.hasPrevPage.value, false);

        vm.nextPage();

        assert.equal(vm.currentPage.value, 2);
        assert.equal(vm.pagedMovements.value.length, 4);
        assert.equal(vm.hasPrevPage.value, true);
        assert.equal(vm.hasNextPage.value, false);
    });

    it('goToPage chặn ngoài [1, totalPages]', async () => {
        const vm = await loaded();
        vm.changePageSize(5);

        vm.goToPage(99);

        assert.equal(vm.currentPage.value, 2);

        vm.goToPage(-5);

        assert.equal(vm.currentPage.value, 1);
    });

    it('pageSize lạ bị chặn', async () => {
        const vm = await loaded();

        vm.changePageSize(7);

        assert.equal(vm.pageSize.value, 20);
    });
});

describe('ACC001_A — BR-ACC001-009 sort', () => {
    it('mặc định sort date desc', async () => {
        const vm = await loaded();

        assert.equal(vm.sortField.value, 'date');
        assert.equal(vm.sortOrder.value, 'desc');
        assert.equal(vm.movements.value[0]?.id, 'CF009');
    });

    it('toggleSort đổi chiều khi cùng field', async () => {
        const vm = await loaded();

        vm.toggleSort('date');

        assert.equal(vm.sortOrder.value, 'asc');
        assert.equal(vm.movements.value[0]?.id, 'CF001');
    });

    it('toggleSort sang amount → asc', async () => {
        const vm = await loaded();

        vm.toggleSort('amount');

        assert.equal(vm.sortField.value, 'amount');
        assert.equal(vm.sortOrder.value, 'asc');
        assert.equal(vm.movements.value[0]?.amount.value, 2.3);
    });
});

describe('ACC001_A — BR-ACC001-010 export', () => {
    it('chưa LOADED thì không export', async () => {
        const vm = new Acc001A();

        await vm.onExport();

        assert.equal(vm.exportResult, null);
    });

    it('LOADED → EXPORTING → LOADED', async () => {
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

    it('EMPTY vẫn cho export (rỗng)', async () => {
        const vm = await loaded();
        vm.nextPeriod();
        await flush();

        await vm.onExport();
        await flush();

        assert.equal(vm.exportResult, true);
        assert.equal(vm.state.value, 'EMPTY');
    });
});

describe('ACC001_A — BR-ACC001-011 chọn dòng', () => {
    it('chọn dòng hợp lệ → lưu id + điều hướng modal', async () => {
        const vm = await loaded();

        vm.selectMovement('CF003');

        assert.equal(vm.selectedMovementId, 'CF003');
        assert.equal(vm.lastNavigation, 'modal:acc/002/b?movementId=CF003');
    });

    it('chọn dòng không tồn tại → bỏ qua', async () => {
        const vm = await loaded();

        vm.selectMovement('CF999');

        assert.equal(vm.selectedMovementId, null);
        assert.equal(vm.lastNavigation, null);
    });

    it('dòng đang lọc không có trong trang vẫn chọn được', async () => {
        const vm = await loaded();
        vm.changePageSize(5);
        vm.goToPage(2);

        vm.selectMovement('CF001');

        assert.equal(vm.selectedMovementId, 'CF001');
    });

    it('onHome điều hướng HOM-001', async () => {
        const vm = await loaded();

        vm.onHome();

        assert.equal(vm.lastNavigation, 'hom/001/a');
    });
});

describe('ACC001_A — BR-ACC001-012 category/trend', () => {
    it('categoryItems đủ 3 danh mục, tổng khớp statements', async () => {
        const vm = await loaded();
        const items = vm.categoryItems.value;

        assert.equal(items.length, 3);
        assert.equal(items.reduce((s, i) => s + i.transactionCount, 0), vm.movements.value.length);

        const inflow = items.reduce((s, i) => s + i.inflowAmount.value, 0);
        const outflow = items.reduce((s, i) => s + i.outflowAmount.value, 0);

        assert.equal(inflow, vm.totalInflow.value.value);
        assert.equal(outflow, vm.totalOutflow.value.value);
    });

    it('percentageOfTotal cộng lại xấp xỉ 100', async () => {
        const vm = await loaded();
        const sum = vm.categoryItems.value.reduce((s, i) => s + i.percentageOfTotal, 0);

        assert.ok(sum >= 95 && sum <= 105, `sum=${sum}`);
    });

    it('trendPoints theo ngày, cumulative cuối khớp dòng cuối', async () => {
        const vm = await loaded();
        const points = vm.trendPoints.value;
        const last = points[points.length - 1];

        assert.equal(points.length, 9);
        assert.equal(last?.cumulative.value, 15.9);
        assert.equal(vm.trendPoints.value.filter((p) => p.isBreachDate).length, 1);
    });

    it('trendSummary có đủ 5 chỉ số', async () => {
        const vm = await loaded();
        const s = vm.trendSummary.value;

        assert.equal(s.avgDailyInflow.value, 11.3);
        assert.equal(s.peakInflow.value, 45);
        assert.equal(s.peakOutflow.value, 38);
        assert.ok(s.avgBalance.value !== 0);
    });

    it('chart option có series + axis', async () => {
        const vm = await loaded();
        const category = vm.categoryChartOption.value as {series: unknown[]; xAxis: unknown};
        const trend = vm.trendChartOption.value as {series: unknown[]; xAxis: unknown};

        assert.equal(category.series.length, 2);
        assert.ok(category.xAxis !== undefined);
        assert.equal(trend.series.length, 3);

        vm.setChartViewMode('net');

        assert.equal((vm.categoryChartOption.value as {series: unknown[]}).series.length, 1);
    });

    it('resetTrendZoom đưa view mode về amount', async () => {
        const vm = await loaded();
        vm.setChartViewMode('net');

        vm.resetTrendZoom();

        assert.equal(vm.chartViewMode.value, 'amount');
    });
});

describe('ACC001_A — BR-ACC001-013 đổi tab', () => {
    it('đổi tab không gọi BE', async () => {
        const vm = await loaded();
        const before = vm.fetchCount.value;

        vm.setTab('category');
        vm.setTab('trend');
        vm.setTab('list');

        assert.equal(vm.fetchCount.value, before);
        assert.equal(vm.state.value, 'LOADED');
        assert.equal(vm.activeTab.value, 'list');
    });

    it('prevPeriod gọi BE (khác đổi tab)', async () => {
        const vm = await loaded();
        const before = vm.fetchCount.value;

        vm.nextPeriod();
        await flush();

        assert.equal(vm.fetchCount.value, before + 1);
    });
});

describe('ACC001_A — error + retry', () => {
    it('BE lỗi → ERROR + retry load lại', async () => {
        const vm = await loaded();
        vm.failMode.value = true;

        await vm.loadData();

        assert.equal(vm.state.value, 'ERROR');
        assert.equal(vm.errorMessage.value, ACC001_MSG.error);

        vm.failMode.value = false;
        await vm.onRetry();

        assert.equal(vm.state.value, 'LOADED');
        assert.equal(vm.movements.value.length, 9);
    });

    it('onRefresh bị chặn khi đang bận', async () => {
        const vm = await loaded();
        vm.failMode.value = true;

        const first = vm.onRefresh();
        const second = vm.onRefresh();

        await Promise.all([first, second]);
        await flush();

        assert.equal(vm.fetchCount.value, 2);
        vm.failMode.value = false;
    });
});

describe('ACC001_A — helpers', () => {
    it('formatAmount định dạng 1 chữ số thập phân', async () => {
        const vm = await loaded();

        assert.equal(vm.formatAmount(15.9), '15,9 tỷ');
        assert.equal(vm.formatAmount(15.9, true), '+15,9 tỷ');
        assert.equal(vm.formatAmount(-5.5, true), '-5,5 tỷ');
    });

    it('formatDate trả dd/MM/yyyy', async () => {
        const vm = await loaded();

        assert.equal(vm.formatDate('2026-07-01'), '01/07/2026');
        assert.equal(vm.formatDate('khong-phai-ngay'), '—');
    });

    it('formatSigned dùng netAmount của dòng', async () => {
        const vm = await loaded();
        const row = vm.movements.value.find((m) => m.id === 'CF002');

        assert.ok(row !== undefined);
        assert.equal(vm.formatSigned(row), '-38,0 tỷ');
    });

    it('amountClassOf phân biệt thu/chi', async () => {
        const vm = await loaded();
        const inflow = vm.movements.value.find((m) => m.type === 'INFLOW');
        const outflow = vm.movements.value.find((m) => m.type === 'OUTFLOW');

        assert.ok(inflow && outflow);
        assert.equal(vm.amountClassOf(inflow), 'acc001-num--in');
        assert.equal(vm.amountClassOf(outflow), 'acc001-num--out');
    });

    it('periodLabel trả Qn-yyyy', async () => {
        const vm = await loaded();

        assert.equal(vm.periodLabel(vm.period.value), 'Q3-2026');
    });

    it('pageLabel trả current/totalPages + tổng dòng', async () => {
        const vm = await loaded();
        vm.changePageSize(5);
        vm.nextPage();

        assert.equal(vm.pageLabel(), '2/2 · 9 ACC001A_61');
    });

    it('categoryLabel/statusLabelOf trả key i18n', async () => {
        const vm = await loaded();

        assert.equal(vm.categoryLabel('OPERATING'), ACC001_MSG.categoryOperating);
        assert.equal(vm.statusLabelOf('PENDING'), ACC001_MSG.statusPending);
        assert.equal(vm.statusLabelOf('BREACH'), ACC001_MSG.statusBreach);
    });

    it('statusClassOf phân biệt 3 mức', async () => {
        const vm = await loaded();
        const classes = new Set([
            vm.statusClassOf('COMPLETED'),
            vm.statusClassOf('PENDING'),
            vm.statusClassOf('BREACH'),
        ]);

        assert.equal(classes.size, 3);
    });
});