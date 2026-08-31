/**
 * Shared bridge: SET-CBM-01 (cbm/101) → MAIN-CBM-01 (cbm/001).
 * Persists assumption values; maps live rows → pilot editableInput ids.
 */
export const CBM_ASSUMPTIONS_STORAGE_KEY = 'cbm101.assumptions.v1';

export type BridgeAssumption = {
    id: string;
    status: 'live' | 'frozen' | 'excluded' | string;
    liveInputId?: string | null;
    value: number;
};

/** Read saved assumption id → value map from localStorage. */
export function loadAssumptionValues(): Record<string, number> {
    try {
        const raw = localStorage.getItem(CBM_ASSUMPTIONS_STORAGE_KEY);
        if (!raw) return {};
        const data = JSON.parse(raw) as Record<string, number>;
        const out: Record<string, number> = {};
        for (const [k, v] of Object.entries(data)) {
            if (typeof v === 'number' && Number.isFinite(v)) out[k] = v;
        }
        return out;
    } catch {
        return {};
    }
}

export function saveAssumptionValues(payload: Record<string, number>): void {
    localStorage.setItem(CBM_ASSUMPTIONS_STORAGE_KEY, JSON.stringify(payload));
}

export function clearAssumptionValues(): void {
    localStorage.removeItem(CBM_ASSUMPTIONS_STORAGE_KEY);
}

/**
 * Build pilot engine input patch from assumptions + saved values.
 * Only `live` rows with `liveInputId` affect the DAG.
 */
export function liveInputPatchFromAssumptions(
    assumptions: BridgeAssumption[],
    values: Record<string, number>,
): Record<string, number> {
    const patch: Record<string, number> = {};
    for (const a of assumptions) {
        if (a.status !== 'live' || !a.liveInputId) continue;
        const n = values[a.id];
        if (typeof n === 'number' && Number.isFinite(n)) patch[a.liveInputId] = n;
    }
    return patch;
}
