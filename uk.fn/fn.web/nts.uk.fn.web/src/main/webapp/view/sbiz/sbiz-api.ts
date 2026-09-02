/**
 * fn-sbiz backend API — cross-webapp qua ajax() (cùng pattern finance-formula-api.ts).
 * Real HTTP round-trip tới func.ws.sbiz (SbizStore, JSON-file persisted) — KHÔNG localStorage.
 */
import {ajax, type WebAppId} from 'nts.uk.vue.web';

export const SBIZ_WEB_APP: WebAppId = 'fn';
const SBIZ_API = 'ctx/func/sbiz';

async function sbizAjax<T>(path: string, body?: unknown): Promise<T> {
    return (await ajax(SBIZ_WEB_APP, `${SBIZ_API}/${path}`, body)) as T;
}

export type SbizProvenance = 'SEED_DEMO' | 'USER_OBSERVED';

export interface SbizBusiness {
    name: string;
    type: string;
    currency: string;
    openedDate: string;
    provenance: SbizProvenance;
    updatedAt: string;
}

export interface SbizMaterial {
    id: string;
    name: string;
    unitCode: string;
    unitCost: number;
    supplier: string;
    active: boolean;
    provenance: SbizProvenance;
    updatedAt: string;
}

export interface SbizUnit {
    id: string;
    code: string;
    label: string;
    category: string;
    factorToBase: number;
    provenance: SbizProvenance;
    updatedAt: string;
}

export interface SbizCategory {
    id: string;
    code: string;
    label: string;
    provenance: SbizProvenance;
    updatedAt: string;
}

export interface SbizSupplier {
    id: string;
    name: string;
    paymentTerms: string;
    leadTimeDays: number;
    provenance: SbizProvenance;
    updatedAt: string;
}

export interface SbizChannel {
    id: string;
    name: string;
    type: string;
    provenance: SbizProvenance;
    updatedAt: string;
}

export async function fetchBusiness(): Promise<SbizBusiness> {
    return sbizAjax('business');
}

export async function saveBusiness(patch: Partial<SbizBusiness>): Promise<SbizBusiness> {
    return sbizAjax('business/save', patch);
}

export async function fetchMaterials(): Promise<SbizMaterial[]> {
    return sbizAjax('materials');
}

export async function saveMaterial(row: Partial<SbizMaterial>): Promise<SbizMaterial> {
    return sbizAjax('materials/save', row);
}

export async function deleteMaterial(id: string): Promise<{deleted: boolean}> {
    return sbizAjax('materials/delete', {id});
}

export async function fetchUnits(): Promise<SbizUnit[]> {
    return sbizAjax('units');
}

export async function saveUnit(row: Partial<SbizUnit>): Promise<SbizUnit> {
    return sbizAjax('units/save', row);
}

export async function deleteUnit(id: string): Promise<{deleted: boolean}> {
    return sbizAjax('units/delete', {id});
}

export async function fetchCategories(): Promise<SbizCategory[]> {
    return sbizAjax('categories');
}

export async function saveCategory(row: Partial<SbizCategory>): Promise<SbizCategory> {
    return sbizAjax('categories/save', row);
}

export async function deleteCategory(id: string): Promise<{deleted: boolean}> {
    return sbizAjax('categories/delete', {id});
}

export async function fetchSuppliers(): Promise<SbizSupplier[]> {
    return sbizAjax('suppliers');
}

export async function saveSupplier(row: Partial<SbizSupplier>): Promise<SbizSupplier> {
    return sbizAjax('suppliers/save', row);
}

export async function deleteSupplier(id: string): Promise<{deleted: boolean}> {
    return sbizAjax('suppliers/delete', {id});
}

export async function fetchChannels(): Promise<SbizChannel[]> {
    return sbizAjax('channels');
}

export async function saveChannel(row: Partial<SbizChannel>): Promise<SbizChannel> {
    return sbizAjax('channels/save', row);
}

export async function deleteChannel(id: string): Promise<{deleted: boolean}> {
    return sbizAjax('channels/delete', {id});
}

/** Chuyển lỗi ajax/fetch thành chuỗi hiển thị — cùng shape formatRequestError (finance-formula-api.ts) */
export function formatSbizError(e: unknown): string {
    if (e instanceof Error) return e.message;
    if (typeof e === 'string') return e;
    if (e && typeof e === 'object') {
        const o = e as Record<string, unknown>;
        if (typeof o.message === 'string' && o.message) return o.message;
        const status = o.status != null ? String(o.status) : '';
        if (status) return `HTTP ${status}`;
    }
    return 'Lỗi không xác định khi gọi API doanh nghiệp nhỏ.';
}
