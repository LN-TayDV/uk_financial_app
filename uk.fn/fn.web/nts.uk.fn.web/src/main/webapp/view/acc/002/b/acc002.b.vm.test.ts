/**
 * ACC002_B — test ViewModel không DOM.
 * Scope: lifecycle/open-close, BR-ACC002B-001 (pre-fill + reference),
 * BR-ACC002B-002/003/004 (ALGO-004 INV-DEP-001..003), BR-ACC002B-005
 * (enable rule), BR-ACC002B-006 (SUCCESS payload), BR-ACC002B-007 (ERROR + retry),
 * BR-ACC002B-008/009 (close), BR-ACC002B-010 (copy), BR-ACC002B-011 ( khoá form),
 * BR-ACC002B-012 (hạn mức còn lại), BR-ACC002B-013 (validate lại),
 * BR-ACC002B-014 (chặn double submit).
 */
import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {runScreenModelLifecycle} from '@common/screen';

import {Acc002B, MAX_DAILY_DEPOSIT, MIN_DEPOSIT} from './acc002.b.vm';

const realSetTimeout = globalThis.setTimeout;

/** Mock delay dài nhất là 120 ms. */
const flush = () => new Promise((r) => realSetTimeout(r, 200));

async function opened(): Promise<Acc002B> {
    const vm = new Acc002B();
    vm.mount();
    await flush();
    return vm;
}

/** Mốc thời gian cố định → reference/response xác định. */
function freezeClock(vm: Acc002B): void {
    vm.nowSource.value = () => new Date('2026-09-30T14:30:25.000Z');
    vm.randomSource.value = () => 0.1234;
}

describe('ACC002_B — lifecycle', () => {
    it('init/destroy không throw', async () => {
        const vm = new Acc002B();
        const log = await runScreenModelLifecycle(vm, {phases: ['init', 'destroy']});

        assert.deepEqual(log, ['init', 'destroy']);
    });

    it('mount → mở modal → LOADING → IDLE', async () => {
        const vm = await opened();

        assert.equal(vm.isOpen.value, true);
        assert.equal(vm.state.value, 'IDLE');
        assert.equal(vm.fetchCount.value, 1);
        assert.equal(vm.isError.value, false);
    });

    it('BR-ACC002B-001 — pre-fill account + amount 0 + BANK_TRANSFER mặc định', async () => {
        const vm = await opened();

        assert.equal(vm.amount.value, 0);
        assert.equal(vm.paymentMethod.value, 'BANK_TRANSFER');
        assert.equal(vm.account.value.accountId, 'acc-001');
        assert.equal(vm.account.value.availableBalance, 188_000_000);
        assert.equal(vm.account.value.dailyDepositLimit, MAX_DAILY_DEPOSIT);
    });

    it('BR-ACC002B-001 — reference theo format NAP_{YYYYMMDD}_{rand4}', async () => {
        const vm = await opened();
        freezeClock(vm);
        vm.regenerateReference();

        assert.match(vm.reference.value, /^NAP_20260930_\d{4}$/);
        assert.equal(vm.reference.value, 'NAP_20260930_2110');
    });

    it('BE lỗi khi mở → ERROR + message, dialog vẫn mở', async () => {
        const vm = new Acc002B();
        vm.failMode.value = true;
        vm.mount();
        await flush();

        assert.equal(vm.state.value, 'ERROR');
        assert.equal(vm.isError.value, true);
        assert.ok(vm.errorMessage.value);
        assert.equal(vm.isOpen.value, true);
    });

    it('loadAccount chỉ nạp, không mở dialog', async () => {
        const vm = new Acc002B();

        await vm.loadAccount();

        assert.equal(vm.state.value, 'LOADED');
        assert.equal(vm.isOpen.value, false);
    });
});

describe('ACC002_B — BR-ACC002B-002/003/004 ALGO-004', () => {
    it('amount 0 → INV-DEP-001 (phải > 0)', async () => {
        const vm = await opened();
        vm.setAmount(0);

        assert.equal(vm.amountError.value, 'ACC002B_13');
        assert.equal(vm.errors.value[0]?.code, 'INV-DEP-001');
        assert.equal(vm.isFormValid.value, false);
    });

    it('amount âm → INV-DEP-001', async () => {
        const vm = await opened();
        vm.setAmount(-5_000);

        assert.equal(vm.amountError.value, 'ACC002B_13');
    });

    it('amount vượt hạn mức còn lại → INV-DEP-002', async () => {
        const vm = await opened();
        vm.setAmount(vm.remainingDailyLimit.value + 1);

        assert.equal(vm.amountError.value, 'ACC002B_14');
        assert.equal(vm.errors.value[0]?.code, 'INV-DEP-002');
    });

    it('amount đúng bằng hạn mức còn lại → hợp lệ', async () => {
        const vm = await opened();
        vm.setAmount(vm.remainingDailyLimit.value);

        assert.equal(vm.amountError.value, null);
        assert.equal(vm.isFormValid.value, true);
    });

    it('amount tối thiểu hợp lệ (10.000)', async () => {
        const vm = await opened();
        vm.setAmount(MIN_DEPOSIT);

        assert.equal(vm.amountError.value, null);
    });

    it('không chọn phương thức → INV-DEP-003', async () => {
        const vm = await opened();
        vm.setAmount(1_000_000);
        vm.setPaymentMethod(null);

        assert.equal(vm.paymentMethodError.value, 'ACC002B_15');
        assert.equal(vm.errors.value.find((e) => e.field === 'paymentMethod')?.code, 'INV-DEP-003');
    });

    it('giá trị method không hợp lệ → null (kích hoạt INV-DEP-003)', async () => {
        const vm = await opened();

        vm.setPaymentMethod('CASH');

        assert.equal(vm.paymentMethod.value, null);
        assert.equal(vm.paymentMethodError.value, 'ACC002B_15');
    });

    it('đổi amount/method validate lại ngay (BR-ACC002B-013)', async () => {
        const vm = await opened();
        vm.setAmount(1_000_000);
        assert.equal(vm.isFormValid.value, true);

        vm.setAmount(0);
        assert.equal(vm.isFormValid.value, false);

        vm.setAmount(2_000_000);
        vm.setPaymentMethod('CARD');
        assert.equal(vm.isFormValid.value, true);
    });
});

describe('ACC002_B — BR-ACC002B-005 enable rule', () => {
    it('amount 0 → không confirm được', async () => {
        const vm = await opened();

        assert.equal(vm.canConfirm.value, false);
    });

    it('form hợp lệ → confirm được', async () => {
        const vm = await opened();
        vm.setAmount(10_000_000);

        assert.equal(vm.canConfirm.value, true);
    });

    it('PROCESSING → không confirm được + khoá form (BR-ACC002B-011)', async () => {
        const vm = await opened();
        vm.setAmount(10_000_000);

        const pending = vm.confirmDeposit();
        assert.equal(vm.isProcessing.value, true);
        assert.equal(vm.isLocked.value, true);
        assert.equal(vm.canConfirm.value, false);
        assert.equal(vm.confirmLabel.value, 'ACC002B_18');

        vm.setAmount(20_000_000);
        assert.equal(vm.amount.value, 10_000_000);

        await pending;
    });
});

describe('ACC002_B — BR-ACC002B-006 success', () => {
    it('confirm hợp lệ → PROCESSING → SUCCESS + payload đúng', async () => {
        const vm = await opened();
        freezeClock(vm);
        vm.setAmount(10_000_000);
        vm.setPaymentMethod('BANK_TRANSFER');

        const pending = vm.confirmDeposit();
        assert.equal(vm.state.value, 'PROCESSING');

        await pending;

        assert.equal(vm.state.value, 'SUCCESS');
        assert.equal(vm.isSuccess.value, true);
        assert.equal(vm.submitCount.value, 1);

        const res = vm.response.value;
        assert.ok(res);
        assert.equal(res?.amount, 10_000_000);
        assert.equal(res?.fee, 0);
        assert.equal(res?.netAmount, 10_000_000);
        assert.equal(res?.status, 'PENDING');
        assert.equal(res?.availableBalance, 198_000_000);
        assert.equal(res?.reference, vm.reference.value);
        assert.equal(res?.transactionDate, '2026-09-30T14:30:25.000Z');
    });

    it('balanceAfterPreview = available + amount', async () => {
        const vm = await opened();
        vm.setAmount(30_000_000);

        assert.equal(vm.balanceAfterPreview.value, 218_000_000);
    });
});

describe('ACC002_B — BR-ACC002B-007 error + retry', () => {
    it('BE lỗi khi confirm → ERROR, giữ form', async () => {
        const vm = await opened();
        vm.setAmount(10_000_000);
        vm.failMode.value = true;

        await vm.confirmDeposit();

        assert.equal(vm.state.value, 'ERROR');
        assert.equal(vm.errorMessage.value, 'ACC002B_17');
        assert.equal(vm.isOpen.value, true);
        assert.equal(vm.response.value, null);
    });

    it('retry sau lỗi → SUCCESS', async () => {
        const vm = await opened();
        vm.setAmount(10_000_000);
        vm.failMode.value = true;
        await vm.confirmDeposit();
        assert.equal(vm.state.value, 'ERROR');

        vm.failMode.value = false;
        await vm.retry();

        assert.equal(vm.state.value, 'SUCCESS');
        assert.equal(vm.submitCount.value, 2);
    });

    it('retry khi PROCESSING bị chặn', async () => {
        const vm = await opened();
        vm.setAmount(10_000_000);
        vm.state.value = 'PROCESSING';

        await vm.retry();

        assert.equal(vm.submitCount.value, 0);
    });
});

describe('ACC002_B — BR-ACC002B-008/009 đóng modal', () => {
    it('SUCCESS không auto-dismiss, [Đóng] mới đóng', async () => {
        const vm = await opened();
        vm.setAmount(10_000_000);
        await vm.confirmDeposit();

        assert.equal(vm.isOpen.value, true);

        vm.closeModal();

        assert.equal(vm.isOpen.value, false);
        assert.equal(vm.state.value, 'CLOSED');
        assert.equal(vm.isClosed.value, true);
        assert.equal(vm.response.value, null);
    });

    it('đóng rồi mở lại → form reset về IDLE', async () => {
        const vm = await opened();
        vm.setAmount(50_000_000);
        vm.closeModal();

        await vm.reopen();

        assert.equal(vm.state.value, 'IDLE');
        assert.equal(vm.amount.value, 0);
        assert.equal(vm.paymentMethod.value, 'BANK_TRANSFER');
        assert.equal(vm.isOpen.value, true);
    });
});

describe('ACC002_B — BR-ACC002B-010 copy', () => {
    it('copy chuỗi rỗng → false, không ghi lastCopied', async () => {
        const vm = await opened();

        const ok = await vm.copy('   ');

        assert.equal(ok, false);
        assert.equal(vm.lastCopied, null);
    });

    it('không có clipboard → false (môi trường test)', async () => {
        const vm = await opened();

        const ok = await vm.copyReference();

        assert.equal(typeof ok, 'boolean');
        assert.equal(vm.lastCopied, null);
    });

    it('copy bank/STK không throw khi clipboard thiếu', async () => {
        const vm = await opened();

        await vm.copyBankName();
        await vm.copyAccountNumber();

        assert.equal(vm.lastCopied, null);
    });
});

describe('ACC002_B — BR-ACC002B-012 hạn mức', () => {
    it('còn lại = 500tr − 50tr = 450tr', async () => {
        const vm = await opened();

        assert.equal(vm.remainingDailyLimit.value, 450_000_000);
        assert.equal(vm.minDeposit.value, MIN_DEPOSIT);
    });

    it('đã nạp hết hạn mức → còn lại 0, mọi amount > 0 đều lỗi', async () => {
        const vm = await opened();
        vm.account.value = {...vm.account.value, todayDepositAmount: MAX_DAILY_DEPOSIT};

        assert.equal(vm.remainingDailyLimit.value, 0);
        assert.equal(vm.amountError.value, 'ACC002B_13');
    });

    it('đã nạp vượt hạn mức (dữ liệu bẩn) → kẹp 0', async () => {
        const vm = await opened();
        vm.account.value = {...vm.account.value, todayDepositAmount: MAX_DAILY_DEPOSIT + 100};

        assert.equal(vm.remainingDailyLimit.value, 0);
    });
});

describe('ACC002_B — BR-ACC002B-014 chặn double submit', () => {
    it('form không hợp lệ → confirm không gọi BE', async () => {
        const vm = await opened();

        await vm.confirmDeposit();

        assert.equal(vm.submitCount.value, 0);
        assert.equal(vm.state.value, 'IDLE');
    });

    it('đã SUCCESS → confirm bị chặn', async () => {
        const vm = await opened();
        vm.setAmount(10_000_000);
        await vm.confirmDeposit();
        const before = vm.submitCount.value;

        await vm.confirmDeposit();

        assert.equal(vm.submitCount.value, before);
        assert.equal(vm.state.value, 'SUCCESS');
    });
});

describe('ACC002_B — helpers', () => {
    it('định dạng tiền + ngày giờ', async () => {
        const vm = await opened();

        assert.equal(vm.formatMoney(10_000_000), '10.000.000 ₫');
        assert.equal(vm.formatDateTime('2026-09-30T14:30:25.000Z').length, 19);
        assert.equal(vm.formatDateTime(''), '—');
        assert.equal(vm.formatDateTime('khong-phai-ngay'), '—');
    });

    it('nhãn phương thức + options', async () => {
        const vm = await opened();

        assert.equal(vm.methodLabelOf('CARD'), 'ACC002B_32');
        assert.equal(vm.methodLabelOf(null), 'ACC002B_31');
        assert.equal(vm.paymentMethodOptions.value.length, 2);
    });

    it('generateReference bám nowSource/randomSource', async () => {
        const vm = await opened();
        vm.nowSource.value = () => new Date('2026-01-05T00:00:00.000Z');
        vm.randomSource.value = () => 0.9999;

        assert.equal(vm.generateReference(), 'NAP_20260105_9999');
    });
});