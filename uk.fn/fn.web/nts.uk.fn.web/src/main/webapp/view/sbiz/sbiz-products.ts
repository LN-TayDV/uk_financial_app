/**
 * SBIZ — product cost master data, shared between sbiz/001/a (entry) and sbiz/009/a (break-even
 * display) and any later SBIZ screen needing the same rows (Optimization/Scenario phases, per
 * SMALL_BUSINESS_IMPLEMENTATION_PLAN.md).
 *
 * No backend/DB exists yet for this module (SMALL_BUSINESS_MICROECONOMICS_ARCHITECTURE.md §8) —
 * localStorage-backed, following the cbm/101/a precedent (cbm-assumptions-bridge.ts), per the
 * Implementation Plan's explicit "start localStorage-backed, flag the DB migration as a named
 * follow-up" guidance rather than blocking this slice on a new Django model.
 *
 * Provenance is per-field, not per-row/per-screen (SMALL_BUSINESS_DATA_PROVENANCE.md's explicit
 * granularity rule): every product ships with its 4 editable fields tagged SEED_DEMO; editing a
 * field flips just that field's tag to USER_OBSERVED. No ESTIMATED/ASSUMPTION/etc. yet — this slice
 * only needs the two states the brief's zero-fake-data rule requires (ship demo data, mark it
 * honestly, distinguish it the moment a real number replaces it).
 */

export type SbizFieldProvenance = 'SEED_DEMO' | 'USER_OBSERVED';

export type SbizProduct = {
    id: string;
    name: string;
    fixedCost: number; // VND, per business period
    price: number; // VND, per unit
    variableCost: number; // VND, per unit
    provenance: {
        name: SbizFieldProvenance;
        fixedCost: SbizFieldProvenance;
        price: SbizFieldProvenance;
        variableCost: SbizFieldProvenance;
    };
};

const STORAGE_KEY = 'sbiz001.products.v1';

const EDITABLE_FIELDS = ['name', 'fixedCost', 'price', 'variableCost'] as const;
export type SbizProductField = (typeof EDITABLE_FIELDS)[number];

function seedProducts(): SbizProduct[] {
    return [
        {
            id: 'p1',
            name: 'Bún chả cá',
            fixedCost: 8_000_000,
            price: 35_000,
            variableCost: 18_000,
            provenance: {name: 'SEED_DEMO', fixedCost: 'SEED_DEMO', price: 'SEED_DEMO', variableCost: 'SEED_DEMO'},
        },
    ];
}

function isValidProduct(p: unknown): p is SbizProduct {
    if (!p || typeof p !== 'object') return false;
    const o = p as Record<string, unknown>;
    return (
        typeof o.id === 'string'
        && typeof o.name === 'string'
        && typeof o.fixedCost === 'number'
        && typeof o.price === 'number'
        && typeof o.variableCost === 'number'
        && !!o.provenance
        && typeof o.provenance === 'object'
    );
}

export function loadProducts(): SbizProduct[] {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return seedProducts();
        const data = JSON.parse(raw) as unknown;
        if (!Array.isArray(data) || data.length === 0 || !data.every(isValidProduct)) return seedProducts();
        return data;
    } catch {
        return seedProducts();
    }
}

export function saveProducts(products: SbizProduct[]): void {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
    } catch {
        // No-op — e.g. no `localStorage` global (server/test environment) or quota exceeded.
        // Matches loadProducts()'s own defensive fallback rather than crashing the edit flow.
    }
}

export function newProduct(): SbizProduct {
    return {
        id: `p-${Date.now()}`,
        name: '',
        fixedCost: 0,
        price: 0,
        variableCost: 0,
        provenance: {name: 'USER_OBSERVED', fixedCost: 'USER_OBSERVED', price: 'USER_OBSERVED', variableCost: 'USER_OBSERVED'},
    };
}

/** A product is still "demo" only while every editable field is untouched. */
export function isSeedDemo(p: SbizProduct): boolean {
    return EDITABLE_FIELDS.every((f) => p.provenance[f] === 'SEED_DEMO');
}
