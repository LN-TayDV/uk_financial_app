/**
 * DATA004_A — test ViewModel không DOM (T-022). Tab AR nay đọc hoá đơn THẬT qua
 * invoiceApi.fetchInvoices() (mocked, node:test's built-in mock.method) — không còn AR_INVOICES
 * hard-code, không còn dòng lỗi demo E-DATA004-01. Tab AP KHÔNG đổi — vẫn AP_INVOICES mock, vẫn
 * cross-check được với DATA002_A (giữ nguyên bài test đó).
 */
import assert from 'node:assert/strict';
import {describe, it, mock} from 'node:test';

import {runScreenModelLifecycle} from '@common/screen';
import {setDialogService} from 'nts.uk.vue.web';

import {Data002A} from '../../002/a/data002.a.vm';
import {Data004A} from './data004.a.vm';
import {invoiceApi, type Invoice} from '../../../apar/invoice-api';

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

function invoice(overrides: Partial<Invoice>): Invoice {
    return {
        id: 'INV001',
        customerName: 'Cty CP ABC',
        issueDate: '2026-05-15',
        dueDate: '2026-06-14',
        amount: 20_000_000_000,
        currency: 'VND',
        status: 'OPEN',
        updatedAt: '2026-05-15T00:00:00+07:00',
        ...overrides,
    };
}

describe('DATA004_A — Công nợ mở (Phải thu / Phải trả) — T-022', () => {
    it('lifecycle init/mount/destroy không throw — AR rỗng từ backend', async () => {
        mock.method(invoiceApi, 'fetchInvoices', async () => []);
        const vm = new Data004A();
        const log = await runScreenModelLifecycle(vm);
        assert.deepEqual(log, ['init', 'mount', 'unmounted', 'destroy']);
        assert.equal(vm.loading.value, false);
        assert.equal(vm.activeTab.value, 'AR');
        assert.equal(vm.soDong.value, 0);
        assert.equal(vm.soLoiValidate.value, 0);
        mock.restoreAll();
    });

    it('tab AR — hoá đơn thật luôn hợp lệ, KHÔNG còn dòng lỗi demo (loiValidate luôn null)', async () => {
        mock.method(invoiceApi, 'fetchInvoices', async () => [
            invoice({id: 'INV001'}),
            invoice({id: 'INV002', status: 'PAID'}), // PAID — không tính vào công nợ mở
        ]);
        const vm = new Data004A();
        await vm.mount();
        assert.equal(vm.soDong.value, 1);
        assert.equal(vm.soLoiValidate.value, 0);
        assert.ok(vm.arRows.value.every((r) => r.loiValidate === null));
        mock.restoreAll();
    });

    it('cross-check — tổng AP hợp lệ vẫn khớp field AP phẳng ở DATA002_A (AP không đổi ở T-022)', async () => {
        mock.method(invoiceApi, 'fetchInvoices', async () => []);
        const arApVm = new Data004A();
        await arApVm.mount();
        const bctcVm = new Data002A();
        const apFlat = bctcVm.flatRows.value.find((r) => r.code === 'AP')?.giaTri;

        arApVm.setTab('AP');
        assert.equal(arApVm.tongMo.value, apFlat);
        mock.restoreAll();
    });

    it('tab AR — bucket aging tính động từ asOf thật (hôm nay), không còn mốc cố định 2026-06-30', async () => {
        const farPastDue = new Date();
        farPastDue.setDate(farPastDue.getDate() - 100);
        const dueIso = farPastDue.toISOString().slice(0, 10);
        mock.method(invoiceApi, 'fetchInvoices', async () => [
            invoice({id: 'INV001', dueDate: dueIso}),
        ]);
        const vm = new Data004A();
        await vm.mount();
        assert.equal(vm.arRows.value[0]?.bucketId, 'PD90P');
        mock.restoreAll();
    });

    it('tab AP — bucket aging vẫn dùng mốc mock cố định 30/06/2026, không bị asOf thật (tab AR) ảnh hưởng', async () => {
        mock.method(invoiceApi, 'fetchInvoices', async () => []);
        const vm = new Data004A();
        await vm.mount();
        vm.setTab('AP');
        const oldest = vm.apRows.value.find((r) => r.invoiceId === 'INV-AP-2026-140');
        // Mốc 2026-06-30 − hạn 2026-03-02 = 120 ngày → PD90P, bất kể "hôm nay" thật là ngày nào.
        assert.equal(oldest?.bucketId, 'PD90P');
        assert.equal(oldest?.quaHanNgay, 120);
        mock.restoreAll();
    });

    it('setTab — chuyển AR/AP, đổi luôn currentRows (AP vẫn 4 dòng mock nguyên trạng)', async () => {
        mock.method(invoiceApi, 'fetchInvoices', async () => [invoice({id: 'INV001'})]);
        const vm = new Data004A();
        await vm.mount();
        const arCount = vm.currentRows.value.length;
        vm.setTab('AP');
        assert.equal(vm.activeTab.value, 'AP');
        assert.equal(vm.currentRows.value.length, 4);
        assert.notEqual(vm.currentRows.value.length, arCount);
        mock.restoreAll();
    });

    it('reload — fetchInvoices lỗi mạng → errorMessage hiển thị, KHÔNG throw', async () => {
        mock.method(invoiceApi, 'fetchInvoices', async () => {
            throw new Error('network down');
        });
        const vm = new Data004A();
        await vm.reload();
        assert.equal(vm.loading.value, false);
        assert.equal(vm.errorMessage.value, 'network down');
        mock.restoreAll();
    });

    it('exportErrorRows — không throw khi không có dòng lỗi (AR luôn hợp lệ)', async () => {
        mock.method(invoiceApi, 'fetchInvoices', async () => []);
        const vm = new Data004A();
        await vm.mount();
        assert.doesNotThrow(() => vm.exportErrorRows());
        mock.restoreAll();
    });

    it('goToInvoiceCapture — điều hướng screenId hợp lệ không throw', () => {
        const vm = new Data004A();
        const savedWindow = (globalThis as { window?: unknown }).window;
        delete (globalThis as { window?: unknown }).window;
        try {
            assert.doesNotThrow(() => vm.goToInvoiceCapture());
        } finally {
            (globalThis as { window?: unknown }).window = savedWindow;
        }
    });
});
