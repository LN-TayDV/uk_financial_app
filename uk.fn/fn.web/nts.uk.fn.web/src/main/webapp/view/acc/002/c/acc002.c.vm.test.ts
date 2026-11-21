/**
 * ACC002_C — test ViewModel không DOM.
 * Scope: lifecycle/open-close, BR-ACC002C-001 (pre-fill + reference),
 * BR-ACC002C-002/003/004 (INV-WIT-001/002/003), BR-ACC002C-005/006 (INV-WIT-004/005),
 * BR-ACC002C-007 (ALGO-003 phí), BR-ACC002C-008 (enable rule),
 * BR-ACC002C-009 (SUCCESS payload), BR-ACC002C-010 (ERROR + retry),
 * BR-ACC002C-011/012 (đóng), BR-ACC002C-013 (khoá + double submit),
 * BR-ACC002C-014 (maxWithdrawable).
 */
import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {runScreenModelLifecycle} from '@common/screen';

import {Acc002C, MAX_FEE, MIN_FEE, PROCESSING_TIME} from './acc002.c.vm';

const realSetTimeout = globalThis.setTimeout;

/** Mock delay dài nhất là 120 ms. */
const flush = () => new Promise((r) => realSetTimeout(r, 200));

async function opened(): Promise<Acc002C> {
    const vm = new Acc002C();
    vm.mount();
    await flush();
    return vm;
}

function freezeClock(vm: Acc002C): void {
    vm.nowSource.value = () => new Date('2026-09-30T14:30:25.000Z');
    vm.randomSource.value = () => 0.1234;
}

/** Điền form hợp lệ tối thiểu. */
function fillValid(vm: Acc002C, amount = 5_000_000): void {
    vm.setAmount(amount);
    vm.setBankCode('VCB');
    vm.setBankAccountNumber('9876543210');
    vm.setBankAccountName('Nguyen Van A');
}

describe('ACC002_C — lifecycle', () => {
    it('init/destroy không throw', async () => {
        const vm = new Acc002C();
        const log = await runScreenModelLifecycle(vm, {phases: ['init', 'destroy']});

        assert.deepEqual(log, ['init', 'destroy']);
    });

    it('mount → mở modal → LOADING → IDLE', async () => {
        const vm = await opened();

        assert.equal(vm.isOpen.value, true);
        assert.equal(vm.state.value, 'IDLE');
        assert.equal(vm.fetchCount.value, 1);
    });

    it('BR-ACC002C-001 — pre-fill account + amount 0 + form trống', async () => {
        const vm = await opened();

        assert.equal(vm.amount.value, 0);
        assert.equal(vm.bankCode.value, '');
        assert.equal(vm.bankAccountNumber.value, '');
        assert.equal(vm.bankAccountName.value, '');
        assert.equal(vm.account.value.availableBalance, 188_000_000);
        assert.equal(vm.account.value.dailyWithdrawLimit, 200_000_000);
        assert.equal(vm.account.value.todayWithdrawAmount, 0);
    });

    it('BR-ACC002C-001 — reference WIT_{YYYYMMDD}_{rand4}', async () => {
        const vm = await opened();
        freezeClock(vm);
        vm.regenerateReference();

        assert.match(vm.reference.value, /^WIT_20260930_\d{4}$/);
        assert.equal(vm.reference.value, 'WIT_20260930_2110');
    });

    it('BE lỗi khi mở → ERROR, dialog vẫn mở', async () => {
        const vm = new Acc002C();
        vm.failMode.value = true;
        vm.mount();
        await flush();

        assert.equal(vm.state.value, 'ERROR');
        assert.ok(vm.errorMessage.value);
        assert.equal(vm.isOpen.value, true);
    });
});

describe('ACC002_C — BR-ACC002C-002/003/004 amount', () => {
    it('amount 0 → INV-WIT-001', async () => {
        const vm = await opened();
        fillValid(vm, 0);

        assert.equal(vm.amountError.value, 'ACC002C_14');
        assert.equal(vm.errors.value.find((e) => e.field === 'amount')?.code, 'INV-WIT-001');
    });

    it('amount vượt số dư khả dụng → INV-WIT-002', async () => {
        const vm = await opened();
        fillValid(vm, 188_000_001);

        assert.equal(vm.amountError.value, 'ACC002C_15');
        assert.equal(vm.errors.value.find((e) => e.field === 'amount')?.code, 'INV-WIT-002');
    });

    it('amount vượt hạn mức rút ngày → INV-WIT-003', async () => {
        const vm = await opened();
        vm.account.value = {...vm.account.value, dailyWithdrawLimit: 50_000_000};
        fillValid(vm, 60_000_000);

        assert.equal(vm.amountError.value, 'ACC002C_16');
        assert.equal(vm.errors.value.find((e) => e.field === 'amount')?.code, 'INV-WIT-003');
    });

    it('amount bằng đúng số dư khả dụng → hợp lệ', async () => {
        const vm = await opened();
        fillValid(vm, 188_000_000);

        assert.equal(vm.amountError.value, null);
        assert.equal(vm.isFormValid.value, true);
    });

    it('amount âm → INV-WIT-001', async () => {
        const vm = await opened();
        fillValid(vm, -1_000);

        assert.equal(vm.amountError.value, 'ACC002C_14');
    });
});

describe('ACC002_C — BR-ACC002C-005/006 bank fields', () => {
    it('thiếu STK → INV-WIT-004', async () => {
        const vm = await opened();
        fillValid(vm);
        vm.setBankAccountNumber('   ');

        assert.equal(vm.bankAccountNumberError.value, 'ACC002C_17');
        assert.equal(vm.errors.value.find((e) => e.field === 'bankAccountNumber')?.code, 'INV-WIT-004');
    });

    it('thiếu tên chủ TK → INV-WIT-005', async () => {
        const vm = await opened();
        fillValid(vm);
        vm.setBankAccountName('');

        assert.equal(vm.bankAccountNameError.value, 'ACC002C_18');
        assert.equal(vm.errors.value.find((e) => e.field === 'bankAccountName')?.code, 'INV-WIT-005');
    });

    it('thiếu ngân hàng → không có inline error nhưng chặn submit', async () => {
        const vm = await opened();
        fillValid(vm);
        vm.setBankCode('');

        assert.equal(vm.errors.value.length, 0);
        assert.equal(vm.isFormValid.value, false);
        assert.equal(vm.canConfirm.value, false);
    });

    it('đổi field validate lại ngay', async () => {
        const vm = await opened();
        fillValid(vm);
        assert.equal(vm.isFormValid.value, true);

        vm.setBankAccountName('');
        assert.equal(vm.isFormValid.value, false);
    });
});

describe('ACC002_C — BR-ACC002C-007 ALGO-003 phí', () => {
    it('amount nhỏ → phí = min 10.000', async () => {
        const vm = await opened();
        fillValid(vm, 100_000);

        assert.equal(vm.fee.value, MIN_FEE);
        assert.equal(vm.netAmount.value, 90_000);
    });

    it('amount lớn → phí = max 50.000', async () => {
        const vm = await opened();
        fillValid(vm, 100_000_000);

        assert.equal(vm.fee.value, MAX_FEE);
        assert.equal(vm.netAmount.value, 99_950_000);
    });

    it('amount 5.000.000 → 0,1% = 5.000 < min → phí = 10.000', async () => {
        const vm = await opened();
        fillValid(vm, 5_000_000);

        assert.equal(vm.fee.value, MIN_FEE);
        assert.equal(vm.netAmount.value, 4_990_000);
    });

    it('amount 10.000.000 → phí đúng 10.000 (biên min)', async () => {
        const vm = await opened();
        fillValid(vm, 10_000_000);

        assert.equal(vm.fee.value, MIN_FEE);
    });

    it('amount 0 → fee breakdown = 0/0/0', async () => {
        const vm = await opened();

        assert.deepEqual(vm.feeBreakdown.value, {amount: 0, fee: 0, netAmount: 0});
    });

    it('amount đổi → phí tính lại ngay (không cần submit)', async () => {
        const vm = await opened();
        vm.setAmount(1_000_000);
        assert.equal(vm.fee.value, MIN_FEE);

        vm.setAmount(20_000_000);
        assert.equal(vm.fee.value, 20_000);
    });
});

describe('ACC002_C — BR-ACC002C-008 enable rule', () => {
    it('form rỗng → không confirm', async () => {
        const vm = await opened();

        assert.equal(vm.canConfirm.value, false);
    });

    it('form hợp lệ → confirm được', async () => {
        const vm = await opened();
        fillValid(vm);

        assert.equal(vm.canConfirm.value, true);
    });

    it('PROCESSING → khoá form + chặn confirm (BR-ACC002C-013)', async () => {
        const vm = await opened();
        fillValid(vm);

        const pending = vm.confirmWithdrawal();
        assert.equal(vm.isProcessing.value, true);
        assert.equal(vm.isLocked.value, true);
        assert.equal(vm.canConfirm.value, false);
        assert.equal(vm.confirmLabel.value, 'ACC002C_21');

        vm.setAmount(1_000);
        vm.setBankAccountNumber('');
        assert.equal(vm.amount.value, 5_000_000);
        assert.equal(vm.bankAccountNumber.value, '9876543210');

        await pending;
    });
});

describe('ACC002_C — BR-ACC002C-009 success', () => {
    it('confirm hợp lệ → SUCCESS + payload đúng', async () => {
        const vm = await opened();
        freezeClock(vm);
        fillValid(vm, 5_000_000);

        const pending = vm.confirmWithdrawal();
        assert.equal(vm.state.value, 'PROCESSING');
        await pending;

        assert.equal(vm.state.value, 'SUCCESS');
        assert.equal(vm.submitCount.value, 1);

        const res = vm.response.value;
        assert.ok(res);
        assert.equal(res?.amount, 5_000_000);
        assert.equal(res?.fee, 10_000);
        assert.equal(res?.netAmount, 4_990_000);
        assert.equal(res?.status, 'PENDING');
        assert.equal(res?.availableBalance, 183_000_000);
        assert.equal(res?.processingTime, PROCESSING_TIME);
        assert.equal(res?.reference, vm.reference.value);
        assert.equal(res?.transactionDate, '2026-09-30T14:30:25.000Z');
    });
});

describe('ACC002_C — BR-ACC002C-010 error + retry', () => {
    it('BE lỗi khi confirm → ERROR, giữ form', async () => {
        const vm = await opened();
        fillValid(vm);
        vm.failMode.value = true;

        await vm.confirmWithdrawal();

        assert.equal(vm.state.value, 'ERROR');
        assert.equal(vm.errorMessage.value, 'ACC002C_20');
        assert.equal(vm.isOpen.value, true);
        assert.equal(vm.response.value, null);
    });

    it('retry sau lỗi → SUCCESS', async () => {
        const vm = await opened();
        fillValid(vm);
        vm.failMode.value = true;
        await vm.confirmWithdrawal();
        assert.equal(vm.state.value, 'ERROR');

        vm.failMode.value = false;
        await vm.retry();

        assert.equal(vm.state.value, 'SUCCESS');
        assert.equal(vm.submitCount.value, 2);
    });
});

describe('ACC002_C — BR-ACC002C-011/012 đóng modal', () => {
    it('SUCCESS không auto-dismiss, [Đóng] mới đóng', async () => {
        const vm = await opened();
        fillValid(vm);
        await vm.confirmWithdrawal();

        assert.equal(vm.isOpen.value, true);

        vm.closeModal();

        assert.equal(vm.isOpen.value, false);
        assert.equal(vm.state.value, 'CLOSED');
        assert.equal(vm.response.value, null);
    });

    it('mở lại → form reset', async () => {
        const vm = await opened();
        fillValid(vm);
        vm.closeModal();

        await vm.reopen();

        assert.equal(vm.state.value, 'IDLE');
        assert.equal(vm.amount.value, 0);
        assert.equal(vm.bankCode.value, '');
        assert.equal(vm.bankAccountNumber.value, '');
        assert.equal(vm.bankAccountName.value, '');
        assert.equal(vm.isOpen.value, true);
    });
});

describe('ACC002_C — BR-ACC002C-013 chặn double submit', () => {
    it('form không hợp lệ → không gọi BE', async () => {
        const vm = await opened();

        await vm.confirmWithdrawal();

        assert.equal(vm.submitCount.value, 0);
        assert.equal(vm.state.value, 'IDLE');
    });

    it('đã SUCCESS → confirm bị chặn', async () => {
        const vm = await opened();
        fillValid(vm);
        await vm.confirmWithdrawal();
        const before = vm.submitCount.value;

        await vm.confirmWithdrawal();

        assert.equal(vm.submitCount.value, before);
        assert.equal(vm.state.value, 'SUCCESS');
    });
});

describe('ACC002_C — BR-ACC002C-014 hạn mức', () => {
    it('maxWithdrawable = min(available, còn lại)', async () => {
        const vm = await opened();

        assert.equal(vm.remainingDailyLimit.value, 200_000_000);
        assert.equal(vm.maxWithdrawable.value, 188_000_000);
    });

    it('hạn mức ngày nhỏ hơn khả dụng → lấy hạn mức', async () => {
        const vm = await opened();
        vm.account.value = {...vm.account.value, dailyWithdrawLimit: 50_000_000, todayWithdrawAmount: 10_000_000};

        assert.equal(vm.remainingDailyLimit.value, 40_000_000);
        assert.equal(vm.maxWithdrawable.value, 40_000_000);
    });

    it('đã rút hết hạn mức → còn lại 0, amount > 0 đều lỗi', async () => {
        const vm = await opened();
        vm.account.value = {
            ...vm.account.value,
            dailyWithdrawLimit: 200_000_000,
            todayWithdrawAmount: 200_000_000,
        };

        assert.equal(vm.remainingDailyLimit.value, 0);
        fillValid(vm, 1_000);
        assert.equal(vm.amountError.value, 'ACC002C_16');
    });
});

describe('ACC002_C — helpers', () => {
    it('định dạng tiền + ngày + ngân hàng', async () => {
        const vm = await opened();

        assert.equal(vm.formatMoney(5_000_000), '5.000.000 ₫');
        assert.equal(vm.formatDateTime('2026-09-30T14:30:25.000Z').length, 19);
        assert.equal(vm.formatDateTime(''), '—');
        assert.equal(vm.bankLabelOf('VCB'), 'Vietcombank');
        assert.equal(vm.bankLabelOf('ZZZ'), 'ZZZ');
        assert.equal(vm.bankOptions.value.length, 7);
    });

    it('generateReference bám nowSource/randomSource', async () => {
        const vm = await opened();
        vm.nowSource.value = () => new Date('2026-02-09T00:00:00.000Z');
        vm.randomSource.value = () => 0.9999;

        assert.equal(vm.generateReference(), 'WIT_20260209_9999');
    });
});