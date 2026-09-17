/**
 * APAR004_B — test ViewModel không DOM (T-021). `validate()` is pure and covers every case T-020's
 * own Invoice.__post_init__ enforces server-side (empty customer, invalid/missing dates, dueDate <
 * issueDate, amount <= 0) — client-side and server-side invariants are meant to match exactly, see
 * apar004.b.vm.ts's own comment. `onModalViewSetup` is exercised by mocking `getParam` directly
 * (node:test's `mock.method` works on any object method, including a class instance's own public
 * method) rather than through Vue's real inject() — that provide/inject wiring itself was verified
 * live via MCP (see T-021 final report; also documents the mount()-vs-setupView() timing bug this
 * screen works around).
 */
import assert from 'node:assert/strict';
import {describe, it, mock} from 'node:test';

import {Apar004B} from './apar004.b.vm';
import {invoiceApi, type Invoice} from '../../invoice-api';

const SAMPLE_INVOICE: Invoice = {
    id: 'INV001',
    customerName: 'Cty CP ABC',
    issueDate: '2026-09-01',
    dueDate: '2026-10-01',
    amount: 1_250_000.5,
    currency: 'VND',
    status: 'OPEN',
    updatedAt: '2026-09-01T00:00:00+07:00',
};

function validForm(vm: Apar004B): void {
    vm.form.customerName = 'Cty CP ABC';
    vm.form.issueDate = '2026-09-01';
    vm.form.dueDate = '2026-10-01';
    vm.form.amount = 1000;
    vm.form.currency = 'VND';
    vm.form.status = 'OPEN';
}

describe('APAR004_B — validate() mirrors T-020 Invoice invariants exactly', () => {
    it('form hợp lệ → không có lỗi', () => {
        const vm = new Apar004B();
        validForm(vm);
        assert.equal(vm.validate(), null);
    });

    it('khách hàng rỗng → chặn', () => {
        const vm = new Apar004B();
        validForm(vm);
        vm.form.customerName = '   ';
        assert.match(vm.validate() ?? '', /Khách hàng/);
    });

    it('ngày phát hành thiếu/không hợp lệ → chặn', () => {
        const vm = new Apar004B();
        validForm(vm);
        vm.form.issueDate = null;
        assert.match(vm.validate() ?? '', /Ngày phát hành/);
    });

    it('hạn thanh toán thiếu/không hợp lệ → chặn', () => {
        const vm = new Apar004B();
        validForm(vm);
        vm.form.dueDate = 'not-a-date';
        assert.match(vm.validate() ?? '', /Hạn thanh toán/);
    });

    it('hạn thanh toán trước ngày phát hành → chặn', () => {
        const vm = new Apar004B();
        validForm(vm);
        vm.form.issueDate = '2026-09-10';
        vm.form.dueDate = '2026-09-01';
        assert.match(vm.validate() ?? '', /không được trước/);
    });

    it('số tiền = 0 → chặn', () => {
        const vm = new Apar004B();
        validForm(vm);
        vm.form.amount = 0;
        assert.match(vm.validate() ?? '', /số dương/);
    });

    it('số tiền âm → chặn', () => {
        const vm = new Apar004B();
        validForm(vm);
        vm.form.amount = -1;
        assert.match(vm.validate() ?? '', /số dương/);
    });

    it('đơn vị tiền tệ rỗng → chặn', () => {
        const vm = new Apar004B();
        validForm(vm);
        vm.form.currency = '  ';
        assert.match(vm.validate() ?? '', /tiền tệ/);
    });
});

describe('APAR004_B — onModalViewSetup (prefill từ params)', () => {
    it('mode=create (mặc định) — form giữ nguyên giá trị khởi tạo, isEdit=false', () => {
        const vm = new Apar004B();
        mock.method(vm, 'getParam', ((key: string) =>
            key === 'mode' ? 'create' : undefined) as typeof vm.getParam);
        (vm as unknown as {onModalViewSetup(): void}).onModalViewSetup();
        assert.equal(vm.mode.value, 'create');
        assert.equal(vm.isEdit.value, false);
        assert.equal(vm.dialogTitle.value, 'Hoá đơn mới');
        assert.equal(vm.form.customerName, '');
        mock.restoreAll();
    });

    it('mode=edit + invoice — form nạp đúng dữ liệu hoá đơn thật, title đổi theo', () => {
        const vm = new Apar004B();
        mock.method(vm, 'getParam', ((key: string) =>
            key === 'mode' ? 'edit' : key === 'invoice' ? SAMPLE_INVOICE : undefined) as typeof vm.getParam);
        (vm as unknown as {onModalViewSetup(): void}).onModalViewSetup();
        assert.equal(vm.mode.value, 'edit');
        assert.equal(vm.isEdit.value, true);
        assert.equal(vm.dialogTitle.value, 'Sửa hoá đơn INV001');
        assert.equal(vm.form.customerName, 'Cty CP ABC');
        assert.equal(vm.form.issueDate, '2026-09-01');
        assert.equal(vm.form.dueDate, '2026-10-01');
        assert.equal(vm.form.amount, 1_250_000.5);
        mock.restoreAll();
    });
});

describe('APAR004_B — submit()', () => {
    it('form không hợp lệ → không gọi API, errorMessage hiển thị', async () => {
        const saveInvoice = mock.method(invoiceApi, 'saveInvoice', async () => SAMPLE_INVOICE);
        const vm = new Apar004B();
        vm.setupView();
        await vm.submit();
        assert.equal(saveInvoice.mock.callCount(), 0);
        assert.match(vm.errorMessage.value, /Khách hàng/);
        mock.restoreAll();
    });

    it('mode=create, form hợp lệ → gọi invoiceApi.saveInvoice với payload đúng, đóng dialog kèm kết quả', async () => {
        const saveInvoice = mock.method(invoiceApi, 'saveInvoice', async () => SAMPLE_INVOICE);
        const vm = new Apar004B();
        vm.setupView();
        // closeWith (protected) — not modalApi.close directly: useScreenModal()'s inject() falls
        // back to its default outside a real Vue component tree, but shadowing the instance's own
        // closeWith is a more direct, framework-agnostic way to assert "submit() finished by
        // closing with this result" without depending on how ScreenModal wires its close callback.
        const closeWith = mock.method(
            vm as unknown as {closeWith(data?: unknown): void},
            'closeWith',
        );
        validForm(vm);
        await vm.submit();
        assert.equal(saveInvoice.mock.callCount(), 1);
        assert.deepEqual(saveInvoice.mock.calls[0]?.arguments[0], {
            customerName: 'Cty CP ABC',
            issueDate: '2026-09-01',
            dueDate: '2026-10-01',
            amount: 1000,
            currency: 'VND',
            status: 'OPEN',
        });
        assert.equal(closeWith.mock.callCount(), 1);
        assert.deepEqual(closeWith.mock.calls[0]?.arguments[0], {invoice: SAMPLE_INVOICE});
        assert.equal(vm.saving.value, false);
        mock.restoreAll();
    });

    it('mode=edit, form hợp lệ → gọi invoiceApi.updateInvoice với id đúng', async () => {
        const updateInvoice = mock.method(invoiceApi, 'updateInvoice', async () => SAMPLE_INVOICE);
        const vm = new Apar004B();
        vm.setupView();
        mock.method(vm, 'getParam', ((key: string) =>
            key === 'mode' ? 'edit' : key === 'invoice' ? SAMPLE_INVOICE : undefined) as typeof vm.getParam);
        (vm as unknown as {onModalViewSetup(): void}).onModalViewSetup();
        vm.form.amount = 2_000_000;
        await vm.submit();
        assert.equal(updateInvoice.mock.callCount(), 1);
        const arg = updateInvoice.mock.calls[0]?.arguments[0] as {id: string; amount: number};
        assert.equal(arg.id, 'INV001');
        assert.equal(arg.amount, 2_000_000);
        mock.restoreAll();
    });

    it('backend từ chối (400) → errorMessage hiển thị thông báo có thể đọc được, dialog không đóng', async () => {
        mock.method(invoiceApi, 'saveInvoice', async () => {
            throw {status: 400, statusText: 'Bad Request'};
        });
        const vm = new Apar004B();
        vm.setupView();
        const closeWith = mock.method(
            vm as unknown as {closeWith(data?: unknown): void},
            'closeWith',
        );
        validForm(vm);
        await vm.submit();
        assert.equal(closeWith.mock.callCount(), 0);
        assert.match(vm.errorMessage.value, /HTTP 400/);
        assert.equal(vm.saving.value, false);
        mock.restoreAll();
    });
});
