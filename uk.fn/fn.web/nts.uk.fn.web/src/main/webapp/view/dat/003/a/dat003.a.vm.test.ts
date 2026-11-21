/**
 * DAT003_A — test ViewModel không DOM.
 * Scope: lifecycle, load, BR-DAT003-01 lọc chưa đối soát,
 * BR-DAT003-02 số dư theo tài khoản, sync / reconcile / tải sao kê.
 */
import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {runScreenModelLifecycle} from '@common/screen';

import {DAT003_MSG, Dat003A, DEFAULT_BANK, DEFAULT_PERIOD, MOCK_BALANCE} from './dat003.a.vm';

const realSetTimeout = globalThis.setTimeout;

const flush = () => new Promise((r) => realSetTimeout(r, 600));

async function loaded(): Promise<Dat003A> {
    const vm = new Dat003A();
    vm.mount();
    await flush();
    return vm;
}

describe('DAT003_A — lifecycle', () => {
    it('init/destroy không throw', async () => {
        const vm = new Dat003A();
        const log = await runScreenModelLifecycle(vm, {phases: ['init', 'destroy']});

        assert.deepEqual(log, ['init', 'destroy']);
    });

    it('mount nạp giao dịch → LOADED', async () => {
        const vm = await loaded();

        assert.equal(vm.state.value, 'LOADED');
        assert.equal(vm.isError.value, false);
        assert.equal(vm.isEmpty.value, false);
    });

    it('mount chọn tài khoản đầu của ngân hàng mặc định', async () => {
        const vm = await loaded();

        assert.equal(vm.bankId.value, DEFAULT_BANK);
        assert.equal(vm.accountId.value, 'acc1');
        assert.equal(vm.periodId.value, DEFAULT_PERIOD);
    });

    it('đồng bộ xong → trạng thái SYNCED', async () => {
        const vm = await loaded();

        assert.equal(vm.isSynced.value, true);
        assert.equal(vm.certClass.value, 'cert--certified');
    });
});

describe('DAT003_A — BR-DAT003-02 số dư', () => {
    it('đã chọn tài khoản → số dư MOCK_BALANCE', async () => {
        const vm = await loaded();

        assert.ok(vm.selectedAccount.value);
        assert.equal(vm.balance.value, MOCK_BALANCE);
    });

    it('không chọn tài khoản → số dư 0', async () => {
        const vm = await loaded();

        vm.accountId.value = '';

        assert.equal(vm.selectedAccount.value, null);
        assert.equal(vm.balance.value, 0);
    });

    it('accountOptions chỉ theo ngân hàng đang chọn', async () => {
        const vm = await loaded();

        for (const opt of vm.accountOptions.value) {
            const acc = vm.accounts.find((a) => a.id === opt.value);
            assert.equal(acc?.bankId, vm.bankId.value);
        }
    });

    it('đổi ngân hàng → reset tài khoản', async () => {
        const vm = await loaded();

        await vm.onBankChange('BIDV');

        assert.equal(vm.bankId.value, 'BIDV');
        assert.equal(vm.accountId.value, '');
        assert.equal(vm.balance.value, 0);
    });
});

describe('DAT003_A — BR-DAT003-01 lọc', () => {
    it('mặc định hiện tất cả giao dịch', async () => {
        const vm = await loaded();

        assert.equal(vm.showOnlyUnmatched.value, false);
        assert.equal(vm.filteredTxns.value.length, vm.txns.value.length);
    });

    it('bật lọc → chỉ còn UNMATCHED', async () => {
        const vm = await loaded();

        vm.toggleUnmatched();

        assert.equal(vm.showOnlyUnmatched.value, true);
        assert.equal(vm.filteredTxns.value.length, vm.unmatchedCount.value);
        assert.ok(vm.filteredTxns.value.every((t) => t.trangThai === 'UNMATCHED'));
    });

    it('tắt lọc → trở lại đầy đủ', async () => {
        const vm = await loaded();

        vm.toggleUnmatched();
        vm.toggleUnmatched();

        assert.equal(vm.showOnlyUnmatched.value, false);
        assert.equal(vm.filteredTxns.value.length, vm.txns.value.length);
    });

    it('unmatchedCount + matchedCount = txnCount', async () => {
        const vm = await loaded();

        assert.equal(vm.unmatchedCount.value + vm.matchedCount.value, vm.txnCount.value);
    });
});

describe('DAT003_A — helpers hiển thị', () => {
    it('txnClass map trạng thái', async () => {
        const vm = await loaded();

        assert.equal(vm.txnClass('MATCHED'), 'dat003-badge--ok');
        assert.equal(vm.txnClass('UNMATCHED'), 'dat003-badge--missing');
    });

    it('amountClass: âm → negative', async () => {
        const vm = await loaded();

        assert.equal(vm.amountClass(-500), 'dat003-amount--negative');
        assert.equal(vm.amountClass(500), '');
        assert.equal(vm.amountClass(null), '');
    });

    it('formatAmount null → —', async () => {
        const vm = await loaded();

        assert.equal(vm.formatAmount(null), '—');
    });

    it('formatAmount dùng locale vi-VN', async () => {
        const vm = await loaded();

        assert.equal(vm.formatAmount(1_500_000), '1.500.000');
    });
});

describe('DAT003_A — đồng bộ', () => {
    it('onSyncBank cập nhật thời điểm + giữ giao dịch', async () => {
        const vm = await loaded();
        const before = vm.txnCount.value;

        await vm.onSyncBank();

        assert.equal(vm.state.value, 'LOADED');
        assert.equal(vm.isSynced.value, true);
        assert.notEqual(vm.lastSyncAt.value, null);
        assert.equal(vm.txnCount.value, before);
    });

    it('onSyncBank không có tài khoản → lỗi, không đổi trạng thái', async () => {
        const vm = await loaded();

        vm.accountId.value = '';
        await vm.onSyncBank();

        assert.equal(vm.isSynced.value, true);
        assert.equal(vm.lastSyncedBank, null);
    });
});

describe('DAT003_A — đối soát', () => {
    it('onReconcile chuyển toàn bộ sang MATCHED', async () => {
        const vm = await loaded();
        assert.ok(vm.unmatchedCount.value > 0);

        await vm.onReconcile();

        assert.equal(vm.unmatchedCount.value, 0);
        assert.equal(vm.state.value, 'LOADED');
    });

    it('onReconcile không có giao dịch → bỏ qua', async () => {
        const vm = await loaded();

        vm.txns.value = [];
        await vm.onReconcile();

        assert.equal(vm.state.value, 'LOADED');
    });
});

describe('DAT003_A — đổi kỳ / tải sao kê', () => {
    it('onPeriodChange nạp lại', async () => {
        const vm = await loaded();

        await vm.onPeriodChange('2026-Q1');

        assert.equal(vm.periodId.value, '2026-Q1');
        assert.equal(vm.state.value, 'LOADED');
    });

    it('onPeriodChange rỗng → DEFAULT_PERIOD', async () => {
        const vm = await loaded();

        await vm.onPeriodChange('');

        assert.equal(vm.periodId.value, DEFAULT_PERIOD);
    });

    it('onDownloadStatement điều hướng', async () => {
        const vm = await loaded();

        vm.onDownloadStatement();

        assert.equal(vm.lastNavigation, DAT003_MSG.download);
    });
});