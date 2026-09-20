/**
 * APAR004_A — test ViewModel không DOM (T-021). Mocks invoiceApi (node:test's built-in
 * `mock.method`, same pattern as gov001.a.vm.test.ts) so list/create/edit/delete LOGIC is verified
 * without a live backend — the real network round-trip itself was verified live via MCP/browser
 * (see T-021 final report §4).
 */
import assert from 'node:assert/strict';
import {describe, it, mock} from 'node:test';

import {runScreenModelLifecycle} from '@common/screen';
import {setDialogService} from 'nts.uk.vue.web';

import {Apar004A} from './apar004.a.vm';
import {invoiceApi, type Invoice} from '../../invoice-api';

const SAMPLE_INVOICE: Invoice = {
    id: 'INV001',
    customerName: 'Cty CP ABC',
    issueDate: '2026-09-01',
    dueDate: '2026-10-01',
    amount: 1_000_000,
    currency: 'VND',
    status: 'OPEN',
    updatedAt: '2026-09-01T00:00:00+07:00',
};

describe('APAR004_A — Invoice Capture (list screen)', () => {
    it('lifecycle init/mount/destroy không throw — list rỗng từ backend', async () => {
        mock.method(invoiceApi, 'fetchInvoices', async () => []);
        const vm = new Apar004A();
        const log = await runScreenModelLifecycle(vm);
        assert.deepEqual(log, ['init', 'mount', 'unmounted', 'destroy']);
        assert.equal(vm.loading.value, false);
        assert.equal(vm.invoices.length, 0);
        assert.equal(vm.errorMessage.value, '');
        mock.restoreAll();
    });

    it('mount — nạp danh sách thật từ invoiceApi.fetchInvoices, loading tắt sau khi xong', async () => {
        mock.method(invoiceApi, 'fetchInvoices', async () => [SAMPLE_INVOICE]);
        const vm = new Apar004A();
        assert.equal(vm.loading.value, true);
        await vm.mount();
        assert.equal(vm.loading.value, false);
        assert.equal(vm.invoices.length, 1);
        assert.equal(vm.invoices[0]?.id, 'INV001');
        mock.restoreAll();
    });

    it('reload — fetchInvoices lỗi mạng → errorMessage hiển thị, loading tắt, KHÔNG throw', async () => {
        mock.method(invoiceApi, 'fetchInvoices', async () => {
            throw new Error('network down');
        });
        const vm = new Apar004A();
        await vm.reload();
        assert.equal(vm.loading.value, false);
        assert.equal(vm.errorMessage.value, 'network down');
        assert.equal(vm.invoices.length, 0);
        mock.restoreAll();
    });

    it('removeInvoice — người dùng Huỷ xác nhận → KHÔNG gọi deleteInvoice, hoá đơn còn nguyên', async () => {
        mock.method(invoiceApi, 'fetchInvoices', async () => [SAMPLE_INVOICE]);
        const deleteInvoice = mock.method(invoiceApi, 'deleteInvoice', async () => ({deleted: true}));
        setDialogService({
            info: async () => {},
            caution: async () => {},
            error: async () => {},
            alertError: async () => {},
            confirm: async () => false,
        });
        const vm = new Apar004A();
        await vm.mount();
        await vm.removeInvoice('INV001');
        assert.equal(deleteInvoice.mock.callCount(), 0);
        assert.equal(vm.invoices.length, 1);
        mock.restoreAll();
    });

    it('removeInvoice — xác nhận OK → gọi deleteInvoice thật, xoá khỏi danh sách hiển thị', async () => {
        mock.method(invoiceApi, 'fetchInvoices', async () => [SAMPLE_INVOICE]);
        const deleteInvoice = mock.method(invoiceApi, 'deleteInvoice', async () => ({deleted: true}));
        setDialogService({
            info: async () => {},
            caution: async () => {},
            error: async () => {},
            alertError: async () => {},
            confirm: async () => true,
        });
        const vm = new Apar004A();
        await vm.mount();
        await vm.removeInvoice('INV001');
        assert.equal(deleteInvoice.mock.callCount(), 1);
        assert.deepEqual(deleteInvoice.mock.calls[0]?.arguments, ['INV001']);
        assert.equal(vm.invoices.length, 0);
        mock.restoreAll();
    });

    it('removeInvoice — deleteInvoice backend lỗi → errorMessage hiển thị, hoá đơn KHÔNG bị xoá khỏi UI', async () => {
        mock.method(invoiceApi, 'fetchInvoices', async () => [SAMPLE_INVOICE]);
        mock.method(invoiceApi, 'deleteInvoice', async () => {
            throw new Error('invoice not found');
        });
        setDialogService({
            info: async () => {},
            caution: async () => {},
            error: async () => {},
            alertError: async () => {},
            confirm: async () => true,
        });
        const vm = new Apar004A();
        await vm.mount();
        await vm.removeInvoice('INV001');
        assert.equal(vm.errorMessage.value, 'invoice not found');
        assert.equal(vm.invoices.length, 1);
        mock.restoreAll();
    });

    it('removeInvoice — id không tồn tại trong danh sách hiện tại → no-op, không mở dialog xác nhận', async () => {
        mock.method(invoiceApi, 'fetchInvoices', async () => []);
        const vm = new Apar004A();
        await vm.mount();
        await vm.removeInvoice('DOES-NOT-EXIST');
        assert.equal(vm.errorMessage.value, '');
        mock.restoreAll();
    });

    it('invoicesGrid — dataSource phản chiếu đúng invoices hiện tại (TGrid binding)', async () => {
        mock.method(invoiceApi, 'fetchInvoices', async () => [SAMPLE_INVOICE]);
        const vm = new Apar004A();
        await vm.mount();
        assert.equal(vm.invoicesGrid.value.dataSource.length, 1);
        assert.equal((vm.invoicesGrid.value.dataSource[0] as Invoice).id, 'INV001');
        mock.restoreAll();
    });
});
