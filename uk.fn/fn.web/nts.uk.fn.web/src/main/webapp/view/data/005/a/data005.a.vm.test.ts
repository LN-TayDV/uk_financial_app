/**
 * DATA005_A — test ViewModel không DOM (P4). Scope: lifecycle, state mock ban đầu (2 khoản vay
 * lệch tuần + 1 quá hạn warn + 1 Paid loại khỏi preview), và Preview 13W (SPEC §8 rule 4/5).
 */
import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {runScreenModelLifecycle} from '@common/screen';
import {setDialogService} from 'nts.uk.vue.web';

import {Data005A} from './data005.a.vm';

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

describe('DATA005_A — Giả định vận hành phục vụ dự báo', () => {
    it('lifecycle init/mount/destroy không throw', async () => {
        const vm = new Data005A();
        const log = await runScreenModelLifecycle(vm);
        assert.deepEqual(log, ['init', 'mount', 'unmounted', 'destroy']);
    });

    it('state mock ban đầu — 4 khoản vay, 3 chi định kỳ (1 inactive)', () => {
        const vm = new Data005A();
        assert.equal(vm.loans.value.length, 4);
        assert.equal(vm.recurring.value.length, 3);
        assert.equal(vm.hasNoDrivers.value, false);
    });

    it('SPEC §8 rule 1 — 1 khoản vay quá hạn (Due + dueDate quá khứ) chỉ warn, không block', () => {
        const vm = new Data005A();
        assert.equal(vm.pastDueWarnLoans.value.length, 1);
        assert.equal(vm.pastDueWarnLoans.value[0].loanId, 'HD-2025-014');
    });

    it('SPEC §8 rule 5 — khoản vay Paid không cộng vào Preview 13W', () => {
        const vm = new Data005A();
        const paidLoan = vm.loans.value.find((l) => l.status === 'Paid');
        assert.ok(paidLoan);
        assert.equal(vm.tongTuVay.value, vm.preview13w.value.reduce((s, w) => s + w.tuVay, 0));
        // Chỉ 2 khoản Due nằm trong horizon 13 tuần (loan-1, loan-2) cộng vào — Paid + quá khứ không cộng
        const expectedTuVay = 500_000_000 + 12_000_000 + (300_000_000 + 8_000_000);
        assert.equal(vm.tongTuVay.value, expectedTuVay);
    });

    it('setTab — chuyển tab loans/recurring', () => {
        const vm = new Data005A();
        assert.equal(vm.activeTab.value, 'loans');
        vm.setTab('recurring');
        assert.equal(vm.activeTab.value, 'recurring');
    });

    it('importRecurring — báo lỗi V-DRV-03 (dayOfMonth=31 ngoài khoảng 1-28)', async () => {
        const vm = new Data005A();
        await vm.importRecurring();
        assert.equal(vm.importErrorCount.value, 1);
    });

    it('publishDraft — publish nháp drivers không throw', async () => {
        const vm = new Data005A();
        await vm.publishDraft();
        assert.equal(vm.published.value, true);
    });
});
