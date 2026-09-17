/**
 * APAR101_A — test ViewModel không DOM (T-025). Dòng KH (khách hàng) nay đọc/ghi Customer THẬT qua
 * customerApi (mocked ở đây, node:test's built-in mock.method — cùng pattern apar001/apar004's
 * test suites). Dòng NCC (nhà cung cấp) KHÔNG đổi — vẫn PARTNERS_NCC_MOCK cục bộ, test y hệt trước.
 */
import assert from 'node:assert/strict';
import {describe, it, mock} from 'node:test';

import {runScreenModelLifecycle} from '@common/screen';
import {setDialogService} from 'nts.uk.vue.web';

import {Apar101A} from './apar101.a.vm';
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

const FIVE_MOCK_CUSTOMERS: Customer[] = [
    customer({id: 'CUST001', name: 'Cty CP ABC', creditLimit: 25_000_000_000}),
    customer({id: 'CUST002', name: 'Cty TNHH XYZ', creditLimit: 30_000_000_000}),
    customer({id: 'CUST003', name: 'Cty CP Đại Nam', creditLimit: 8_500_000_000}),
    customer({id: 'CUST004', name: 'Cty TNHH Miền Đông', creditLimit: 6_000_000_000}),
    customer({id: 'CUST005', name: 'Cty CP Sao Mai', creditLimit: 10_000_000_000}),
];

describe('APAR101_A — Hạn mức tín dụng & kỳ hạn (T-025)', () => {
    it('lifecycle init/mount/destroy không throw — Customer rỗng từ backend', async () => {
        mock.method(customerApi, 'fetchCustomers', async () => []);
        const vm = new Apar101A();
        const log = await runScreenModelLifecycle(vm);
        assert.deepEqual(log, ['init', 'mount', 'unmounted', 'destroy']);
        assert.equal(vm.loading.value, false);
        mock.restoreAll();
    });

    it('mount — nạp KH thật (Customer) + NCC mock (PARTNERS_NCC_MOCK), tổng 9 đối tác', async () => {
        mock.method(customerApi, 'fetchCustomers', async () => FIVE_MOCK_CUSTOMERS);
        const vm = new Apar101A();
        await vm.mount();
        assert.equal(vm.partners.value.length, 9);
        assert.equal(vm.partners.value.filter((p) => p.loaiDoiTac === 'KH').length, 5);
        assert.equal(vm.partners.value.filter((p) => p.loaiDoiTac === 'NCC').length, 4);
        assert.ok(vm.partners.value.some((p) => p.doiTac === 'Cty CP ABC' && p.loaiDoiTac === 'KH'));
        assert.ok(vm.partners.value.some((p) => p.doiTac === 'NCC Vật tư Miền Bắc' && p.loaiDoiTac === 'NCC'));
        mock.restoreAll();
    });

    it('chuẩn aging cố định — 5 bucket readonly (SSOT G3) — không đổi ở T-025', () => {
        const vm = new Apar101A();
        assert.equal(vm.agingStandard.length, 5);
        assert.equal(vm.agingStandard[0]?.bucketId, 'CURRENT');
    });

    it('addNew / cancelEdit — không throw, reset form đúng trạng thái', () => {
        const vm = new Apar101A();
        vm.addNew();
        assert.equal(vm.isNew.value, true);
        assert.equal(vm.selectedId.value, null);
        vm.cancelEdit();
        assert.equal(vm.isNew.value, false);
        assert.equal(vm.form.value.doiTac, '');
    });

    it('savePartner — validate hạn mức <= 0 thì báo lỗi, không gọi API', async () => {
        mock.method(customerApi, 'fetchCustomers', async () => []);
        const saveMock = mock.method(customerApi, 'saveCustomer', async () => {
            throw new Error('should not be called');
        });
        const vm = new Apar101A();
        await vm.mount();
        vm.addNew();
        vm.form.value = {...vm.form.value, doiTac: 'Test Co', loaiDoiTac: 'KH', hanMucTinDung: 0};
        await vm.savePartner();
        assert.ok(vm.errorMessage.value);
        assert.equal(saveMock.mock.callCount(), 0);
        mock.restoreAll();
    });

    it('savePartner — KH mới → gọi customerApi.saveCustomer thật, thêm vào danh sách', async () => {
        mock.method(customerApi, 'fetchCustomers', async () => []);
        mock.method(customerApi, 'saveCustomer', async (input) =>
            customer({id: 'CUST099', name: input.name, creditLimit: input.creditLimit}));
        const vm = new Apar101A();
        await vm.mount();
        vm.addNew();
        vm.form.value = {...vm.form.value, doiTac: 'Cty Mới', loaiDoiTac: 'KH', hanMucTinDung: 5_000_000_000};
        await vm.savePartner();
        assert.equal(vm.errorMessage.value, null);
        assert.ok(vm.partners.value.some((p) => p.doiTac === 'Cty Mới' && p.hanMucTinDung === 5_000_000_000));
        mock.restoreAll();
    });

    it('savePartner — sửa KH hiện có → gọi customerApi.updateCustomer thật', async () => {
        mock.method(customerApi, 'fetchCustomers', async () => [customer({id: 'CUST001', name: 'Cty CP ABC', creditLimit: 25_000_000_000})]);
        mock.method(customerApi, 'updateCustomer', async (input) =>
            customer({id: input.id, name: 'Cty CP ABC', creditLimit: input.creditLimit as number}));
        const vm = new Apar101A();
        await vm.mount();
        vm.editPartner('CUST001');
        vm.form.value = {...vm.form.value, hanMucTinDung: 26_000_000_000};
        await vm.savePartner();
        const updated = vm.partners.value.find((p) => p.id === 'CUST001');
        assert.equal(updated?.hanMucTinDung, 26_000_000_000);
        assert.equal(vm.errorMessage.value, null);
        mock.restoreAll();
    });

    it('savePartner — customerApi lỗi → errorMessage hiển thị, KHÔNG throw', async () => {
        mock.method(customerApi, 'fetchCustomers', async () => []);
        mock.method(customerApi, 'saveCustomer', async () => {
            throw new Error('customer name already exists: Cty Trùng');
        });
        const vm = new Apar101A();
        await vm.mount();
        vm.addNew();
        vm.form.value = {...vm.form.value, doiTac: 'Cty Trùng', loaiDoiTac: 'KH', hanMucTinDung: 1000};
        await assert.doesNotReject(() => vm.savePartner());
        assert.ok(vm.errorMessage.value?.includes('Cty Trùng'));
        mock.restoreAll();
    });

    it('savePartner — sửa NCC vẫn hành vi mock cục bộ cũ (không gọi customerApi)', async () => {
        mock.method(customerApi, 'fetchCustomers', async () => []);
        const saveMock = mock.method(customerApi, 'saveCustomer', async () => {
            throw new Error('should not be called for NCC');
        });
        const vm = new Apar101A();
        await vm.mount();
        vm.editPartner('ncc-1');
        vm.form.value = {...vm.form.value, hanMucTinDung: 41_000_000_000};
        await vm.savePartner();
        const updated = vm.partners.value.find((p) => p.id === 'ncc-1');
        assert.equal(updated?.hanMucTinDung, 41_000_000_000);
        assert.equal(saveMock.mock.callCount(), 0);
        mock.restoreAll();
    });

    it('importMaster — không throw (P1, chưa có bulk import thật)', async () => {
        const vm = new Apar101A();
        await assert.doesNotReject(() => vm.importMaster());
    });
});
