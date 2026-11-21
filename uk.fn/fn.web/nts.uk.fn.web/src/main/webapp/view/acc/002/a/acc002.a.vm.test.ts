/**
 * ACC002_A — test ViewModel không DOM.
 * Scope: lifecycle, BR-ACC002-001 (balance card theo kỳ), BR-ACC002-002/003
 * (ALGO-001/ALGO-002 trên fixture), BR-ACC002-004 (tab), BR-ACC002-005/006/007
 * (filter), BR-ACC002-008 (phân trang), BR-ACC002-009 (sort), BR-ACC002-010
 * (số dư dự kiến của dòng PENDING), BR-ACC002-011 (export), BR-ACC002-012
 * (refresh), BR-ACC002-013 (modal nạp/rút), BR-ACC002-014 (mở ACC-102),
 * BR-ACC002-015 (hạn mức ngày).
 */
import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {runScreenModelLifecycle} from '@common/screen';

import {Acc002A, DEFAULT_PERIOD_ID, OPENING_BALANCE, PERIOD_IDS} from './acc002.a.vm';

const realSetTimeout = globalThis.setTimeout;

/** Mock delay dài nhất là 120 ms. */
const flush = () => new Promise((r) => realSetTimeout(r, 200));

async function loaded(): Promise<Acc002A> {
    const vm = new Acc002A();
    vm.mount();
    await flush();
    return vm;
}

describe('ACC002_A — lifecycle', () => {
    it('init/destroy không throw', async () => {
        const vm = new Acc002A();
        const log = await runScreenModelLifecycle(vm, {phases: ['init', 'destroy']});

        assert.deepEqual(log, ['init', 'destroy']);
    });

    it('mount nạp dữ liệu → LOADED', async () => {
        const vm = await loaded();

        assert.equal(vm.state.value, 'LOADED');
        assert.equal(vm.isError.value, false);
        assert.equal(vm.errorMessage.value, null);
        assert.equal(vm.fetchCount.value, 1);
    });

    it('BR-ACC002-001 — mặc định Q3-2026, 13 dòng, balance card không đổi theo kỳ', async () => {
        const vm = await loaded();

        assert.equal(vm.periodId.value, DEFAULT_PERIOD_ID);
        assert.equal(vm.rows.value.length, 13);
        assert.equal(vm.account.value.totalBalance, 200_000_000);

        vm.periodId.value = 'Q2-2026';
        await vm.onPeriodChange('Q2-2026');
        await flush();

        assert.equal(vm.rows.value.length, 0);
        assert.equal(vm.account.value.totalBalance, 200_000_000);
    });

    it('mock BE lỗi → ERROR + message', async () => {
        const vm = new Acc002A();
        vm.failMode.value = true;
        vm.mount();
        await flush();

        assert.equal(vm.state.value, 'ERROR');
        assert.equal(vm.isError.value, true);
        assert.ok(vm.errorMessage.value);
    });
});

describe('ACC002_A — BR-ACC002-002 ALGO-001', () => {
    it('total = số dư đầu kỳ + thu ròng của COMPLETED', async () => {
        const vm = await loaded();

        assert.equal(OPENING_BALANCE, 133_295_000);
        assert.equal(vm.derivedBalance.value.total, 200_000_000);
        assert.equal(vm.derivedBalance.value.total, vm.account.value.totalBalance);
    });

    it('COMPLETED cộng, WITHDRAW/TRADE/FEE trừ netAmount, FEE trừ đúng phí', async () => {
        const vm = await loaded();
        const completed = vm.rawTransactions.value.filter((r) => r.status === 'COMPLETED');
        const expected = completed.reduce((sum, r) => {
            const net = r.amount - r.fee;
            const signed = r.type === 'DEPOSIT' || r.type === 'DIVIDEND' || r.type === 'INTEREST' ? net : -net;
            return sum + signed;
        }, OPENING_BALANCE);

        assert.equal(vm.derivedBalance.value.total, expected);
        assert.equal(completed.length, 11);
    });

    it('chuỗi balanceBefore/balanceAfter liên tục, dòng cuối = tổng', async () => {
        const vm = await loaded();
        const ascending = [...vm.rawTransactions.value].sort((a, b) => a.createdAt.localeCompare(b.createdAt));

        let running = OPENING_BALANCE;
        for (const row of ascending) {
            assert.equal(row.balanceBefore, running, `balanceBefore lệch ở ${row.id}`);
            if (row.status === 'COMPLETED') {
                running = row.balanceAfter;
            }
        }

        assert.equal(running, 200_000_000);
    });
});

describe('ACC002_A — BR-ACC002-003 ALGO-002', () => {
    it('pending = Σ amount giao dịch PENDING nhóm chi', async () => {
        const vm = await loaded();

        assert.equal(vm.derivedBalance.value.pending, 12_000_000);
        assert.equal(vm.account.value.pendingBalance, 12_000_000);
    });

    it('available = total − pending', async () => {
        const vm = await loaded();

        assert.equal(vm.derivedBalance.value.available, 188_000_000);
        assert.equal(vm.derivedBalance.value.available, vm.account.value.availableBalance);
    });

    it('PENDING nhóm thu không trừ vào số khả dụng', async () => {
        const vm = await loaded();
        vm.rawTransactions.value = [
            {
                id: 'in-1',
                createdAt: '2026-09-30T09:00:00Z',
                type: 'DEPOSIT',
                amount: 9_000_000,
                fee: 0,
                status: 'PENDING',
                reference: 'NAP-IN-1',
                description: 'Nạp đang chờ',
                counterparty: 'Vietcombank',
                paymentMethod: 'BANK_TRANSFER',
                balanceBefore: 200_000_000,
                balanceAfter: 200_000_000,
                completedAt: null,
            },
        ];

        assert.equal(vm.derivedBalance.value.pending, 0);
        assert.equal(vm.derivedBalance.value.available, vm.derivedBalance.value.total);
    });

    it('FAILED không ảnh hưởng số dư đã ghi sổ', async () => {
        const vm = await loaded();
        const failed = vm.rows.value.filter((r) => r.status === 'FAILED');

        assert.equal(failed.length, 1);
        assert.equal(failed[0]?.balanceAfter, 150_000_000);
    });
});

describe('ACC002_A — BR-ACC002-004 tab', () => {
    it('tab ALL = mọi giao dịch', async () => {
        const vm = await loaded();

        assert.equal(vm.activeTab.value, 'ALL');
        assert.equal(vm.rows.value.length, 13);
    });

    it('tab DEPOSIT chỉ giữ loại DEPOSIT', async () => {
        const vm = await loaded();
        vm.setTab('DEPOSIT');

        assert.ok(vm.rows.value.length > 0);
        assert.ok(vm.rows.value.every((r) => r.type === 'DEPOSIT'));
    });

    it('tab WITHDRAW chỉ giữ loại WITHDRAW', async () => {
        const vm = await loaded();
        vm.setTab('WITHDRAW');

        assert.ok(vm.rows.value.every((r) => r.type === 'WITHDRAW'));
    });

    it('tab HISTORY chỉ giữ COMPLETED', async () => {
        const vm = await loaded();
        vm.setTab('HISTORY');

        assert.ok(vm.rows.value.every((r) => r.status === 'COMPLETED'));
    });

    it('đổi tab không gọi BE, không đổi state', async () => {
        const vm = await loaded();
        const before = vm.fetchCount.value;

        vm.setTab('WITHDRAW');

        assert.equal(vm.fetchCount.value, before);
        assert.equal(vm.state.value, 'LOADED');
    });

    it('setTabFilter đổi tab theo loại', async () => {
        const vm = await loaded();

        vm.setTabFilter('DEPOSIT');
        assert.equal(vm.activeTab.value, 'DEPOSIT');
        vm.setTabFilter('WITHDRAW');
        assert.equal(vm.activeTab.value, 'WITHDRAW');
        vm.setTabFilter('TRADE');
        assert.equal(vm.activeTab.value, 'ALL');
    });
});

describe('ACC002_A — BR-ACC002-005/006/007 filter', () => {
    it('không có filter nào → chặn apply', async () => {
        const vm = await loaded();
        const before = vm.appliedFilters.value;

        vm.applyFilters();

        assert.deepEqual(vm.appliedFilters.value, before);
        assert.equal(vm.hasDraftFilter.value, false);
    });

    it('filter status → chỉ còn dòng đúng trạng thái', async () => {
        const vm = await loaded();

        vm.setFilterStatus('PENDING');
        vm.applyFilters();

        assert.equal(vm.hasDraftFilter.value, true);
        assert.equal(vm.rows.value.length, 1);
        assert.equal(vm.rows.value[0]?.status, 'PENDING');
    });

    it('filter type → chỉ còn loại đã chọn', async () => {
        const vm = await loaded();

        vm.setFilterType('TRADE');
        vm.applyFilters();

        assert.ok(vm.rows.value.length > 0);
        assert.ok(vm.rows.value.every((r) => r.type === 'TRADE'));
    });

    it('tìm kiếm theo mã tham chiếu', async () => {
        const vm = await loaded();

        vm.setFilterSearch('NAP-20260930-001');
        vm.applyFilters();

        assert.equal(vm.rows.value.length, 1);
        assert.equal(vm.rows.value[0]?.reference, 'NAP-20260930-001');
    });

    it('tìm kiếm theo đối tượng', async () => {
        const vm = await loaded();

        vm.setFilterSearch('vnm');
        vm.applyFilters();

        assert.ok(vm.rows.value.every((r) => r.counterparty.toLowerCase().includes('vnm')));
    });

    it('filter không khớp dòng nào → EMPTY', async () => {
        const vm = await loaded();

        vm.setFilterSearch('khong-co-gi-ca');
        vm.applyFilters();

        assert.equal(vm.state.value, 'EMPTY');
        assert.equal(vm.isEmpty.value, true);
        assert.equal(vm.rows.value.length, 0);
    });

    it('xóa filter reset về kỳ mặc định + trang 1', async () => {
        const vm = await loaded();
        vm.setFilterStatus('COMPLETED');
        vm.applyFilters();
        vm.goToPage(2);

        vm.clearFilters();

        assert.equal(vm.periodId.value, DEFAULT_PERIOD_ID);
        assert.equal(vm.appliedFilters.value.type, 'ALL');
        assert.equal(vm.appliedFilters.value.status, 'ALL');
        assert.equal(vm.appliedFilters.value.search, '');
        assert.equal(vm.currentPage.value, 1);
        assert.equal(vm.rows.value.length, 13);
        assert.equal(vm.state.value, 'LOADED');
    });

    it('filter + tab cộng dồn (WITHDRAW + COMPLETED)', async () => {
        const vm = await loaded();
        vm.setTab('WITHDRAW');
        vm.setFilterStatus('COMPLETED');
        vm.applyFilters();

        assert.ok(vm.rows.value.every((r) => r.type === 'WITHDRAW' && r.status === 'COMPLETED'));
        assert.equal(vm.rows.value.length, 2);
    });
});

describe('ACC002_A — BR-ACC002-008 phân trang', () => {
    it('mặc định pageSize 5 → 13 dòng / 3 trang', async () => {
        const vm = await loaded();

        assert.equal(vm.pageSize.value, 5);
        assert.equal(vm.pagination.value.total, 13);
        assert.equal(vm.pagination.value.totalPages, 3);
        assert.equal(vm.pagedRows.value.length, 5);
        assert.equal(vm.showPagination.value, true);
    });

    it('prev/next kẹp trong [1, totalPages]', async () => {
        const vm = await loaded();

        vm.prevPage();
        assert.equal(vm.currentPage.value, 1);

        vm.goToPage(99);
        assert.equal(vm.currentPage.value, 3);

        vm.goToPage(-5);
        assert.equal(vm.currentPage.value, 1);

        vm.goToPage(Number.NaN);
        assert.equal(vm.currentPage.value, 1);
    });

    it('đổi pageSize về trang 1 và tính lại totalPages', async () => {
        const vm = await loaded();
        vm.goToPage(3);

        vm.changePageSize(10);

        assert.equal(vm.pageSize.value, 10);
        assert.equal(vm.currentPage.value, 1);
        assert.equal(vm.pagination.value.totalPages, 2);
        assert.equal(vm.pagedRows.value.length, 10);
    });

    it('pageSize không hợp lệ → giữ nguyên', async () => {
        const vm = await loaded();

        vm.changePageSize(7);

        assert.equal(vm.pageSize.value, 5);
    });

    it('trang cuối chỉ còn 3 dòng', async () => {
        const vm = await loaded();
        vm.goToPage(3);

        assert.equal(vm.pagedRows.value.length, 3);
        assert.equal(vm.hasNextPage.value, false);
    });
});

describe('ACC002_A — BR-ACC002-009 sort', () => {
    it('mặc định ngày giảm dần', async () => {
        const vm = await loaded();
        const dates = vm.rows.value.map((r) => r.date);

        assert.deepEqual(dates, [...dates].sort((a, b) => b.localeCompare(a)));
    });

    it('toggleSort đổi sang tăng dần rồi quay lại', async () => {
        const vm = await loaded();

        vm.toggleSort();
        const ascending = vm.rows.value.map((r) => r.date);
        assert.deepEqual(ascending, [...ascending].sort((a, b) => a.localeCompare(b)));

        vm.toggleSort();
        const descending = vm.rows.value.map((r) => r.date);
        assert.deepEqual(descending, [...descending].sort((a, b) => b.localeCompare(a)));
    });
});

describe('ACC002_A — BR-ACC002-010 số dư dự kiến', () => {
    it('dòng PENDING hiển thị số dư dự kiến (posted − netAmount)', async () => {
        const vm = await loaded();
        const pending = vm.rows.value.find((r) => r.status === 'PENDING');

        assert.ok(pending);
        assert.equal(pending?.isPending, true);
        assert.equal(pending?.balanceBefore, 150_000_000);
        assert.equal(pending?.balanceAfter, 138_010_000);
    });

    it('dòng COMPLETED giữ số dư đã ghi sổ', async () => {
        const vm = await loaded();
        const last = vm.rows.value.find((r) => r.id === 'acc-tx-013');

        assert.equal(last?.isPending, false);
        assert.equal(last?.balanceAfter, 200_000_000);
    });

    it('dòng PENDING nhóm thu cộng vào số dư dự kiến', async () => {
        const vm = await loaded();
        vm.rawTransactions.value = [
            {
                id: 'in-1',
                createdAt: '2026-09-30T09:00:00Z',
                type: 'DEPOSIT',
                amount: 9_000_000,
                fee: 0,
                status: 'PENDING',
                reference: 'NAP-IN-1',
                description: 'Nạp đang chờ',
                counterparty: 'Vietcombank',
                paymentMethod: 'BANK_TRANSFER',
                balanceBefore: 200_000_000,
                balanceAfter: 200_000_000,
                completedAt: null,
            },
        ];

        assert.equal(vm.rows.value[0]?.balanceAfter, 209_000_000);
    });
});

describe('ACC002_A — BR-ACC002-011 export', () => {
    it('export khi LOADED → ok', async () => {
        const vm = await loaded();

        await vm.onExport();

        assert.equal(vm.exportResult, true);
        assert.equal(vm.errorMessage.value, null);
    });

    it('account rỗng → export fail + message', async () => {
        const vm = await loaded();
        vm.accountId.value = '  ';

        await vm.onExport();

        assert.equal(vm.exportResult, false);
        assert.ok(vm.errorMessage.value);
    });

    it('state LOADING → export bị chặn', async () => {
        const vm = new Acc002A();
        vm.state.value = 'LOADING';

        await vm.onExport();

        assert.equal(vm.exportResult, null);
    });
});

describe('ACC002_A — BR-ACC002-012 refresh / retry', () => {
    it('refresh gọi lại BE và giữ filter/tab', async () => {
        const vm = await loaded();
        vm.setTab('DEPOSIT');
        vm.setFilterStatus('COMPLETED');
        vm.applyFilters();

        await vm.onRefresh();

        assert.equal(vm.fetchCount.value, 2);
        assert.equal(vm.activeTab.value, 'DEPOSIT');
        assert.equal(vm.appliedFilters.value.status, 'COMPLETED');
    });

    it('refresh khi đang loading bị chặn', async () => {
        const vm = new Acc002A();
        vm.state.value = 'LOADING';

        await vm.onRefresh();

        assert.equal(vm.fetchCount.value, 0);
    });

    it('retry nạp lại từ ERROR → LOADED', async () => {
        const vm = new Acc002A();
        vm.failMode.value = true;
        vm.mount();
        await flush();
        assert.equal(vm.state.value, 'ERROR');

        vm.failMode.value = false;
        await vm.onRetry();

        assert.equal(vm.state.value, 'LOADED');
        assert.equal(vm.fetchCount.value, 2);
    });
});

describe('ACC002_A — BR-ACC002-013 modal nạp/rút', () => {
    it('openDeposit → acc/002/b', async () => {
        const vm = await loaded();

        vm.openDeposit();

        assert.equal(vm.lastModal, 'acc/002/b');
    });

    it('openWithdraw → acc/002/c', async () => {
        const vm = await loaded();

        vm.openWithdraw();

        assert.equal(vm.lastModal, 'acc/002/c');
    });

    it('đang loading → chặn mở modal', async () => {
        const vm = new Acc002A();
        vm.state.value = 'LOADING';

        vm.openDeposit();
        vm.openWithdraw();

        assert.equal(vm.lastModal, null);
    });
});

describe('ACC002_A — BR-ACC002-014 mở ACC-102', () => {
    it('selectTransaction ghi id + điều hướng', async () => {
        const vm = await loaded();

        vm.selectTransaction('acc-tx-013');

        assert.equal(vm.selectedTransactionId, 'acc-tx-013');
        assert.equal(vm.lastNavigation, 'acc/102/a?transactionId=acc-tx-013');
    });

    it('id không tồn tại → không đổi', async () => {
        const vm = await loaded();

        vm.selectTransaction('khong-ton-tai');

        assert.equal(vm.selectedTransactionId, null);
        assert.equal(vm.lastNavigation, null);
    });

    it('onBack → acc/001/a', async () => {
        const vm = await loaded();

        vm.onBack();

        assert.equal(vm.lastNavigation, 'acc/001/a');
    });
});

describe('ACC002_A — BR-ACC002-015 hạn mức ngày', () => {
    it('nạp 50/500 triệu → 10%', async () => {
        const vm = await loaded();

        assert.equal(vm.depositLimitUsage.value, 10);
        assert.equal(vm.depositRemaining.value, 450_000_000);
    });

    it('rút 0/200 triệu → 0%', async () => {
        const vm = await loaded();

        assert.equal(vm.withdrawLimitUsage.value, 0);
        assert.equal(vm.withdrawRemaining.value, 200_000_000);
    });

    it('vượt hạn mức → kẹp 100%, còn lại 0', async () => {
        const vm = await loaded();
        vm.rawAccount.value = {
            ...vm.rawAccount.value,
            todayWithdrawAmount: 250_000_000,
        };

        assert.equal(vm.withdrawLimitUsage.value, 100);
        assert.equal(vm.withdrawRemaining.value, 0);
    });
});

describe('ACC002_A — helpers hiển thị', () => {
    it('định dạng tiền tệ + ngày', async () => {
        const vm = await loaded();

        assert.equal(vm.formatMoney(1_234_567), '1.234.567 ₫');
        assert.equal(vm.formatDate('2026-09-30T09:30:00Z').length, 10);
        assert.equal(vm.formatDateTime(''), '—');
    });

    it('nhãn loại/trạng thái/phương thức trả về key i18n', async () => {
        const vm = await loaded();

        assert.equal(vm.typeLabelOf('TRADE'), 'ACC002A_35');
        assert.equal(vm.statusLabelOf('FAILED'), 'ACC002A_32');
        assert.equal(vm.paymentMethodLabelOf('CARD'), 'ACC002A_67');
        assert.equal(vm.accountTypeLabelOf('MAIN'), 'ACC002A_64');
        assert.equal(vm.amountClassOf(vm.rows.value[0] as never), 'acc002-num--in');
    });

    it('periodOptions đủ 6 kỳ, pageSize 3 mức', async () => {
        const vm = await loaded();

        assert.equal(vm.periodOptions.value.length, PERIOD_IDS.length);
        assert.deepEqual(vm.pageSizeOptions.value, [5, 10, 20]);
        assert.equal(vm.tabOptions.value.length, 4);
        assert.equal(vm.statusOptions.value.length, 4);
    });
});