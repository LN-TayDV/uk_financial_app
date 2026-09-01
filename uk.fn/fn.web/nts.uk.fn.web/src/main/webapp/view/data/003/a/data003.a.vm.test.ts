/**
 * DATA003_A — test ViewModel không DOM (P4). Scope: lifecycle, state mock ban đầu (4 TK NH, 1
 * Stale = BIDV), và cross-check BẮT BUỘC (BA §10): accounts/transactions PHẢI dùng lại đúng số
 * liệu thật của `view/cf/001/a/cf001.a.vm.ts` (Cf001A.accounts) — so trực tiếp bằng cách import
 * và khởi tạo Cf001A thật (không hardcode lại số ở đây), tránh drift khi cf001 đổi mock sau này.
 */
import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {runScreenModelLifecycle} from '@common/screen';
import {setDialogService} from 'nts.uk.vue.web';

import {Cf001A} from '../../../cf/001/a/cf001.a.vm';
import {Data003A} from './data003.a.vm';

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

describe('DATA003_A — Tiền mặt & Sao kê ngân hàng', () => {
    it('lifecycle init/mount/destroy không throw', async () => {
        const vm = new Data003A();
        const log = await runScreenModelLifecycle(vm);
        assert.deepEqual(log, ['init', 'mount', 'unmounted', 'destroy']);
    });

    it('state mock ban đầu — 4 TK NH, đúng 1 TK Stale (BIDV, E-CF001-01)', () => {
        const vm = new Data003A();
        assert.equal(vm.accounts.value.length, 4);
        assert.equal(vm.staleAccounts.value.length, 1);
        assert.equal(vm.staleAccounts.value[0].tenNganHang, 'BIDV');
    });

    it('cross-check BẮT BUỘC — tổng khả dụng + số giao dịch PHẢI khớp Cf001A (nguồn dữ liệu thật)', () => {
        const dataVm = new Data003A();
        const cfVm = new Cf001A();

        const cfTotal = cfVm.accounts.value.reduce((sum, a) => sum + a.tongSoDuKhaDung, 0);
        assert.equal(dataVm.totalAvailable.value, cfTotal);

        const cfTxnCount = cfVm.accounts.value.reduce((sum, a) => sum + a.transactions.length, 0);
        assert.equal(dataVm.transactions.value.length, cfTxnCount);
    });

    it('setTab — chuyển tab transactions và lọc theo TK', () => {
        const vm = new Data003A();
        vm.setTab('transactions');
        assert.equal(vm.activeTab.value, 'transactions');
        vm.filterAccountId.value = 'vcb';
        assert.ok(vm.filteredTransactions.value.every((t) => t.accountId === 'vcb'));
    });

    it('lechBctcNh — đối chiếu mềm BCTC–NH, không bắt buộc bằng 0', () => {
        const vm = new Data003A();
        assert.notEqual(vm.lechBctcNh.value, 0);
        assert.equal(typeof vm.lechBctcNh.value, 'number');
    });

    it('publishDraft — không throw khi hoàn tất', async () => {
        const vm = new Data003A();
        await vm.publishDraft();
        assert.equal(vm.certificationBadge.value, 'Nháp');
    });
});
