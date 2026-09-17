/**
 * APAR001_A — test ViewModel không DOM (T-022/T-023). arRows nay nạp hoá đơn THẬT qua
 * invoiceApi.fetchInvoices() (mocked ở đây, node:test's built-in mock.method — cùng pattern
 * gov001.a.vm.test.ts/apar004.a.vm.test.ts) thay vì mảng AR_INVOICES hard-code cũ. `buildArRows`
 * (pure, exported) được test độc lập cho logic bucket/hạn mức — không phụ thuộc network.
 *
 * T-023: AR_INVOICE_SEVERELY_OVERDUE là cảnh báo thật đầu tiên — test bằng cách gọi mount() thật
 * (không mock publishNotification) rồi đọc notificationServiceState.notifications trực tiếp,
 * đúng cách store này được thiết kế để dùng (screen-runtime/src/notification/notification-service-state.ts).
 */
import assert from 'node:assert/strict';
import {describe, it, mock} from 'node:test';

import {notificationServiceState, runScreenModelLifecycle} from '@common/screen';
import {setDialogService} from 'nts.uk.vue.web';

import {Apar001A, buildArRows, type Apar001ArInvoice} from './apar001.a.vm';
import {invoiceApi, type Invoice} from '../../invoice-api';
import {customerApi, type Customer} from '../../customer-api';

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

describe('buildArRows — pure bucket/hạn mức tín dụng logic (không phụ thuộc network, T-025)', () => {
    const invoices: Apar001ArInvoice[] = [
        {invoiceId: 'A', doiTac: 'Cty CP ABC', ngayPhatHanh: '2026-05-01', hanThanhToan: '2026-06-01', soTienConNo: 1000},
        {invoiceId: 'B', doiTac: 'Cty CP ABC', ngayPhatHanh: '2026-04-01', hanThanhToan: '2026-05-01', soTienConNo: 2000},
        {invoiceId: 'C', doiTac: 'Khách không có Customer record', ngayPhatHanh: '2026-06-20', hanThanhToan: '2026-07-20', soTienConNo: 500},
        {invoiceId: 'D', doiTac: 'Cty Ngưỡng Riêng', ngayPhatHanh: '2026-06-20', hanThanhToan: '2026-07-20', soTienConNo: 600},
    ];
    const asOf = '2026-06-30';
    const customersByName = {
        'Cty CP ABC': {creditLimit: 25_000_000_000, alertThresholdPercent: 80},
        // Customer thật với ngưỡng cảnh báo TỰ CHỌN khác mặc định 80 — chứng minh per-customer,
        // không còn hằng số toàn cục.
        'Cty Ngưỡng Riêng': {creditLimit: 1000, alertThresholdPercent: 50},
    };

    it('quá hạn 0 ngày (chưa tới hạn) → bucket CURRENT', () => {
        const rows = buildArRows(invoices, asOf, customersByName);
        const c = rows.find((r) => r.invoiceId === 'C')!;
        assert.equal(c.quaHanNgay, 0);
        assert.equal(c.bucketId, 'CURRENT');
    });

    it('quá hạn 29 ngày → bucket PD1_30', () => {
        const rows = buildArRows(invoices, asOf, customersByName);
        const a = rows.find((r) => r.invoiceId === 'A')!;
        assert.equal(a.quaHanNgay, 29);
        assert.equal(a.bucketId, 'PD1_30');
    });

    it('quá hạn 60 ngày → bucket PD31_60', () => {
        const rows = buildArRows(invoices, asOf, customersByName);
        const b = rows.find((r) => r.invoiceId === 'B')!;
        assert.equal(b.quaHanNgay, 60);
        assert.equal(b.bucketId, 'PD31_60');
    });

    it('khách hàng thật không khớp Customer nào → hạn mức=0, %hạn mức=0 (KHÔNG bịa)', () => {
        const rows = buildArRows(invoices, asOf, customersByName);
        const c = rows.find((r) => r.invoiceId === 'C')!;
        assert.equal(c.hanMucTinDung, 0);
        assert.equal(c.phanTramHanMuc, 0);
        assert.equal(c.vuotNguongCanhBao, false);
    });

    it('khách hàng khớp Customer thật (Cty CP ABC, hạn mức 25 tỷ) → %hạn mức tính đúng', () => {
        const rows = buildArRows(invoices, asOf, customersByName);
        const a = rows.find((r) => r.invoiceId === 'A')!;
        assert.equal(a.hanMucTinDung, 25_000_000_000);
        assert.equal(a.phanTramHanMuc, (1000 / 25_000_000_000) * 100);
    });

    it('Customer với alertThresholdPercent riêng (50%, không phải mặc định 80%) → dùng đúng ngưỡng riêng', () => {
        const rows = buildArRows(invoices, asOf, customersByName);
        const d = rows.find((r) => r.invoiceId === 'D')!;
        // 600 / 1000 = 60% — dưới 80% mặc định nhưng TRÊN ngưỡng riêng 50% của khách hàng này.
        assert.equal(d.phanTramHanMuc, 60);
        assert.equal(d.vuotNguongCanhBao, true);
    });

    it('không có Customer nào (map rỗng) → mọi hạn mức=0, không throw', () => {
        const rows = buildArRows(invoices, asOf, {});
        assert.ok(rows.every((r) => r.hanMucTinDung === 0 && r.phanTramHanMuc === 0));
    });
});

describe('APAR001_A — lifecycle + real invoice/customer fetch (T-022/T-025)', () => {
    it('lifecycle init/mount/destroy không throw — danh sách rỗng từ backend', async () => {
        mock.method(invoiceApi, 'fetchInvoices', async () => []);
        mock.method(customerApi, 'fetchCustomers', async () => []);
        const vm = new Apar001A();
        const log = await runScreenModelLifecycle(vm);
        assert.deepEqual(log, ['init', 'mount', 'unmounted', 'destroy']);
        assert.equal(vm.loading.value, false);
        assert.equal(vm.arRows.value.length, 0);
        assert.equal(vm.tongPhaiThu.value, 0);
        mock.restoreAll();
    });

    it('mount — nạp hoá đơn thật, chỉ tính status=OPEN (loại PAID/VOID khỏi công nợ mở)', async () => {
        mock.method(invoiceApi, 'fetchInvoices', async () => [
            invoice({id: 'INV001', customerName: 'Cty CP ABC', amount: 1_000_000, status: 'OPEN'}),
            invoice({id: 'INV002', customerName: 'Cty CP ABC', amount: 2_000_000, status: 'PAID'}),
            invoice({id: 'INV003', customerName: 'Cty CP ABC', amount: 3_000_000, status: 'VOID'}),
        ]);
        mock.method(customerApi, 'fetchCustomers', async () => []);
        const vm = new Apar001A();
        await vm.mount();
        assert.equal(vm.arRows.value.length, 1);
        assert.equal(vm.tongPhaiThu.value, 1_000_000);
        mock.restoreAll();
    });

    it('reload — fetchInvoices lỗi mạng → errorMessage hiển thị, KHÔNG throw, arRows rỗng', async () => {
        mock.method(invoiceApi, 'fetchInvoices', async () => {
            throw new Error('network down');
        });
        mock.method(customerApi, 'fetchCustomers', async () => []);
        const vm = new Apar001A();
        await vm.reload();
        assert.equal(vm.loading.value, false);
        assert.equal(vm.errorMessage.value, 'network down');
        assert.equal(vm.arRows.value.length, 0);
        mock.restoreAll();
    });

    it('reload — fetchCustomers lỗi mạng nhưng fetchInvoices OK → arRows vẫn đúng, hạn mức=0', async () => {
        mock.method(invoiceApi, 'fetchInvoices', async () => [
            invoice({id: 'INV001', customerName: 'Cty CP ABC', amount: 1_000_000}),
        ]);
        mock.method(customerApi, 'fetchCustomers', async () => {
            throw new Error('customer service down');
        });
        const vm = new Apar001A();
        await vm.reload();
        assert.equal(vm.errorMessage.value, 'customer service down');
        assert.equal(vm.arRows.value.length, 1);
        assert.equal(vm.arRows.value[0]?.hanMucTinDung, 0);
        mock.restoreAll();
    });

    it('DSO kỳ hiện tại vẫn 24 tháng chuỗi minh hoạ — T-022/T-025 không đụng tới dso24m', async () => {
        mock.method(invoiceApi, 'fetchInvoices', async () => []);
        mock.method(customerApi, 'fetchCustomers', async () => []);
        const vm = new Apar001A();
        assert.equal(vm.dso24m.value.length, 24);
        mock.restoreAll();
    });

    it('filterOverdue — hoạt động đúng trên dữ liệu thật (loại hoá đơn còn trong hạn)', async () => {
        mock.method(invoiceApi, 'fetchInvoices', async () => [
            invoice({id: 'INV001', issueDate: '2026-01-01', dueDate: '2026-02-01'}), // quá hạn
            invoice({id: 'INV002', issueDate: '2026-08-01', dueDate: '2099-01-01'}), // còn hạn xa
        ]);
        mock.method(customerApi, 'fetchCustomers', async () => []);
        const vm = new Apar001A();
        await vm.mount();
        vm.filterOverdue();
        assert.equal(vm.bucketFilter.value, 'OVERDUE');
        assert.ok(vm.filteredRows.value.every((r) => r.invoiceId !== 'INV002'));
        mock.restoreAll();
    });

    it('exportExcel — không throw kể cả khi arRows rỗng (client-side blob)', () => {
        const vm = new Apar001A();
        assert.doesNotThrow(() => vm.exportExcel());
    });

    it('goToDataSource / goToInvoiceCapture / goToCf02 — điều hướng screenId hợp lệ không throw', async () => {
        const vm = new Apar001A();
        // navigateToScreenId tự bảo vệ SSR-safe khi typeof window === 'undefined' — bỏ window
        // tạm thời để test action không đụng vào hardNavigateToViewPath thật dưới happy-dom.
        const savedWindow = (globalThis as { window?: unknown }).window;
        delete (globalThis as { window?: unknown }).window;
        try {
            assert.doesNotThrow(() => vm.goToDataSource());
            assert.doesNotThrow(() => vm.goToInvoiceCapture());
            await assert.doesNotReject(() => vm.goToCf02());
        } finally {
            (globalThis as { window?: unknown }).window = savedWindow;
        }
    });
});

function customer(overrides: Partial<Customer>): Customer {
    return {
        id: 'CUST001',
        name: 'Cty CP ABC',
        creditLimit: 25_000_000_000,
        paymentTermDays: 30,
        earlyPaymentDiscountPercent: 0,
        alertThresholdPercent: 80,
        updatedAt: '2026-05-15T00:00:00+07:00',
        ...overrides,
    };
}

describe('APAR001_A — AR_INVOICE_SEVERELY_OVERDUE (T-023, cảnh báo thật đầu tiên)', () => {
    it('hoá đơn OPEN quá hạn >90 ngày → publish WARNING, không có nhãn "[Minh hoạ]"', async () => {
        mock.method(invoiceApi, 'fetchInvoices', async () => [
            invoice({id: 'INV-SEVERE', customerName: 'Khach Nghiem Trong', issueDate: '2026-01-01', dueDate: '2026-02-01'}),
        ]);
        mock.method(customerApi, 'fetchCustomers', async () => []);
        const before = notificationServiceState.notifications.length;
        const vm = new Apar001A();
        await vm.mount();
        const created = notificationServiceState.notifications.slice(before)
            .find((n) => n.code === 'AR_INVOICE_SEVERELY_OVERDUE');
        assert.ok(created, 'notification phải được publish');
        assert.equal(created!.severity, 'WARNING');
        assert.ok(!created!.title.includes('Minh hoạ'));
        assert.ok(created!.message.includes('INV-SEVERE'));
        assert.equal(created!.resolved, false);
        mock.restoreAll();
    });

    it('hoá đơn còn trong hạn (bucket CURRENT) → KHÔNG publish', async () => {
        mock.method(invoiceApi, 'fetchInvoices', async () => [
            invoice({id: 'INV-OK', issueDate: '2026-08-01', dueDate: '2099-01-01'}),
        ]);
        mock.method(customerApi, 'fetchCustomers', async () => []);
        const before = notificationServiceState.notifications.length;
        const vm = new Apar001A();
        await vm.mount();
        const created = notificationServiceState.notifications.slice(before)
            .find((n) => n.code === 'AR_INVOICE_SEVERELY_OVERDUE');
        assert.equal(created, undefined);
        mock.restoreAll();
    });

    it('hoá đơn hết quá hạn nghiêm trọng (không còn trong danh sách) → resolveNotification', async () => {
        mock.method(invoiceApi, 'fetchInvoices', async () => [
            invoice({id: 'INV-TEMP', issueDate: '2026-01-01', dueDate: '2026-02-01'}),
        ]);
        mock.method(customerApi, 'fetchCustomers', async () => []);
        const vm = new Apar001A();
        await vm.mount();
        const first = notificationServiceState.notifications.find(
            (n) => n.code === 'AR_INVOICE_SEVERELY_OVERDUE' && n.source.entityId === 'INV-TEMP',
        );
        assert.equal(first?.resolved, false);

        // Gọi thẳng syncSeverelyOverdueNotifications (private, qua cast) thay vì trông cậy vào
        // watch(this.arRows, ...) tự flush đúng lúc trong test harness — đây là hàm mà watch() gọi
        // lại mỗi khi arRows đổi trong app thật (đã verify hành vi đó sống qua MCP/browser), ở đây
        // chỉ cần verify LOGIC resolve đúng khi danh sách hoá đơn không còn dòng đó.
        (vm as unknown as {syncSeverelyOverdueNotifications(rows: unknown[]): void})
            .syncSeverelyOverdueNotifications([]);
        assert.equal(first?.resolved, true);
        mock.restoreAll();
    });

    it('AR_CREDIT_LIMIT_NEAR_THRESHOLD nay WARNING, không nhãn "[Minh hoạ]" khi khớp Customer thật (T-025)', async () => {
        mock.method(invoiceApi, 'fetchInvoices', async () => [
            invoice({id: 'INV-ABC', customerName: 'Cty CP ABC', amount: 24_000_000_000, issueDate: '2026-08-01', dueDate: '2099-01-01'}),
        ]);
        mock.method(customerApi, 'fetchCustomers', async () => [
            customer({id: 'CUST001', name: 'Cty CP ABC', creditLimit: 25_000_000_000, alertThresholdPercent: 80}),
        ]);
        const before = notificationServiceState.notifications.length;
        const vm = new Apar001A();
        await vm.mount();
        const created = notificationServiceState.notifications.slice(before)
            .find((n) => n.code === 'AR_CREDIT_LIMIT_NEAR_THRESHOLD');
        assert.ok(created, 'Cty CP ABC (24 tỷ / hạn mức thật 25 tỷ = 96%) phải vượt ngưỡng 80%');
        assert.equal(created!.severity, 'WARNING');
        assert.ok(!created!.title.includes('Minh hoạ'));
        assert.ok(created!.message.includes('CustomerStore'), 'thông điệp phải nói rõ nguồn dữ liệu thật');
        mock.restoreAll();
    });

    it('AR_CREDIT_LIMIT_NEAR_THRESHOLD KHÔNG publish khi khách hàng không có Customer record thật', async () => {
        mock.method(invoiceApi, 'fetchInvoices', async () => [
            invoice({id: 'INV-X', customerName: 'Khách Chưa Đăng Ký', amount: 999_999_999_999, issueDate: '2026-08-01', dueDate: '2099-01-01'}),
        ]);
        mock.method(customerApi, 'fetchCustomers', async () => []);
        const before = notificationServiceState.notifications.length;
        const vm = new Apar001A();
        await vm.mount();
        const created = notificationServiceState.notifications.slice(before)
            .find((n) => n.code === 'AR_CREDIT_LIMIT_NEAR_THRESHOLD');
        assert.equal(created, undefined, 'không có Customer record → hạn mức=0 → %hạn mức=0 → không thể vượt ngưỡng');
        mock.restoreAll();
    });
});
