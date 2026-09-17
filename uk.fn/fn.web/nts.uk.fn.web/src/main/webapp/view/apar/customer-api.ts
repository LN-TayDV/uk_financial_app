/**
 * fn-customer backend API — real HTTP round-trip to func.ws.customer (CustomerStore, JSON-file
 * persisted via T-025) — same ajax()/error-shape convention as invoice-api.ts. No localStorage.
 *
 * Placed at the apar module root (matching invoice-api.ts's own placement) — the dev-server's
 * screen loader could only resolve files at this exact depth for a file shared across screen pairs
 * (discovered during T-021; see invoice-api.ts's own header comment for the concrete 404 evidence).
 */
import {ajax, type WebAppId} from 'nts.uk.vue.web';

export const CUSTOMER_WEB_APP: WebAppId = 'fn';
const CUSTOMER_API = 'ctx/func/customer';

async function customerAjax<T>(path: string, body?: unknown): Promise<T> {
    return (await ajax(CUSTOMER_WEB_APP, `${CUSTOMER_API}/${path}`, body)) as T;
}

export interface Customer {
    id: string;
    name: string;
    creditLimit: number;
    paymentTermDays: number;
    earlyPaymentDiscountPercent: number;
    alertThresholdPercent: number;
    updatedAt: string;
}

export interface CustomerCreateInput {
    name: string;
    creditLimit: number;
    paymentTermDays?: number;
    earlyPaymentDiscountPercent?: number;
    alertThresholdPercent?: number;
}

export type CustomerUpdateInput = Partial<CustomerCreateInput> & {id: string};

export async function fetchCustomers(): Promise<Customer[]> {
    return customerAjax('list');
}

export async function saveCustomer(input: CustomerCreateInput): Promise<Customer> {
    return customerAjax('save', input);
}

export async function updateCustomer(input: CustomerUpdateInput): Promise<Customer> {
    return customerAjax('update', input);
}

export async function deleteCustomer(id: string): Promise<{deleted: boolean}> {
    return customerAjax('delete', {id});
}

/** Same ajax()-swallows-error-body limitation as invoice-api.ts's formatInvoiceError — see there. */
export function formatCustomerError(e: unknown): string {
    if (e instanceof Error) return e.message;
    if (typeof e === 'string') return e;
    if (e && typeof e === 'object') {
        const o = e as Record<string, unknown>;
        if (typeof o.message === 'string' && o.message) return o.message;
        const status = o.status != null ? String(o.status) : '';
        if (status === '404') return 'Không tìm thấy đối tác (có thể đã bị xoá).';
        if (status) return `Lỗi máy chủ (HTTP ${status}) — vui lòng thử lại.`;
    }
    return 'Lỗi không xác định khi gọi API đối tác.';
}

export const customerApi = {fetchCustomers, saveCustomer, updateCustomer, deleteCustomer, formatCustomerError};
