/**
 * fn-invoice backend API — real HTTP round-trip to func.ws.invoice (InvoiceStore, JSON-file
 * persisted via T-020) — same ajax()/error-shape convention as sbiz-api.ts. No localStorage.
 *
 * Shared by apar/004/a (list) and apar/004/b (create/edit dialog) — placed at the apar module
 * root (matching sbiz-api.ts's exact depth under view/sbiz/), the only proven-working location
 * for a file the dev-server's screen loader can resolve; a sibling file placed one level deeper
 * (view/apar/004/invoice-api.ts) 404'd through the dev proxy, so this depth is load-bearing, not
 * stylistic. Invoice itself remains a cross-module concern (T-020's own design), not an apar-only
 * settings API — this file's location is a dev-tooling constraint, not a claim of AR ownership.
 */
import {ajax, type WebAppId} from 'nts.uk.vue.web';

export const INVOICE_WEB_APP: WebAppId = 'fn';
const INVOICE_API = 'ctx/func/invoice';

async function invoiceAjax<T>(path: string, body?: unknown): Promise<T> {
    return (await ajax(INVOICE_WEB_APP, `${INVOICE_API}/${path}`, body)) as T;
}

export type InvoiceStatus = 'OPEN' | 'PAID' | 'VOID';

export interface Invoice {
    id: string;
    customerName: string;
    issueDate: string;
    dueDate: string;
    amount: number;
    currency: string;
    status: InvoiceStatus;
    updatedAt: string;
}

export interface InvoiceCreateInput {
    customerName: string;
    issueDate: string;
    dueDate: string;
    amount: number;
    currency?: string;
    status?: InvoiceStatus;
}

export type InvoiceUpdateInput = Partial<Omit<InvoiceCreateInput, never>> & {id: string};

export async function fetchInvoices(): Promise<Invoice[]> {
    return invoiceAjax('list');
}

export async function saveInvoice(input: InvoiceCreateInput): Promise<Invoice> {
    return invoiceAjax('save', input);
}

export async function updateInvoice(input: InvoiceUpdateInput): Promise<Invoice> {
    return invoiceAjax('update', input);
}

export async function deleteInvoice(id: string): Promise<{deleted: boolean}> {
    return invoiceAjax('delete', {id});
}

/**
 * Namespace object wrapping the same functions above — exists so *.vm.test.ts can
 * `mock.method(invoiceApi, 'fetchInvoices', ...)` (node:test's built-in mocking only works on
 * object properties, not standalone ES module function bindings). Matches governance-api.ts's
 * `governanceApi` object, the established precedent for a real-API client that has VM tests.
 */
export const invoiceApi = {fetchInvoices, saveInvoice, updateInvoice, deleteInvoice};

/**
 * ajax() (request/ajax.ts) rejects non-2xx responses with only `{status, statusText}` — it never
 * reads the response body, so the backend's real `{code, message}` validation payload (T-020,
 * func/ws/invoice/invoice_web_service.py) never reaches the FE through this shared helper. Every
 * existing screen using ajax() (sbiz-api.ts's formatSbizError included) has this same limitation —
 * not something introduced here. Client-side validation (see apar004.b.vm.ts) mirrors T-020's
 * invariants exactly so this generic fallback is the rare path, not the primary error surface.
 */
export function formatInvoiceError(e: unknown): string {
    if (e instanceof Error) return e.message;
    if (typeof e === 'string') return e;
    if (e && typeof e === 'object') {
        const o = e as Record<string, unknown>;
        if (typeof o.message === 'string' && o.message) return o.message;
        const status = o.status != null ? String(o.status) : '';
        if (status === '404') return 'Không tìm thấy hoá đơn (có thể đã bị xoá).';
        if (status) return `Lỗi máy chủ (HTTP ${status}) — vui lòng thử lại.`;
    }
    return 'Lỗi không xác định khi gọi API hoá đơn.';
}
