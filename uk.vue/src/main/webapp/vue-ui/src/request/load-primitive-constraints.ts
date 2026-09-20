/**
 * Náº¡p PrimitiveValue constraint tá»« BE â†’ viewContext (session cache + dedupe inflight)
 *
 * `codes` chá»‰ nháº­n FQCN (package.Class) â€” khÃ´ng dÃ¹ng SimpleName.
 */
import {ajax} from './ajax';
import {DEFAULT_WEB_APP_ID, location, type WebAppId} from './locator';

import {
    writeConstraints,
    getViewContext,
    type PrimitiveValueConstraint,
} from '../view-context';

import {
    hydrateConstraintsFromSessionCache,
    isConstraintCached,
    persistConstraintsToSessionCache,
} from '../resource/platform-session-cache';

function assertFqcn(code: string): boolean {
    const ok = code.includes('.') && !code.startsWith('.') && !code.endsWith('.');
    if (!ok && typeof console !== 'undefined') {
        console.warn(`[loadPrimitiveConstraints] Cáº§n FQCN (package.Class), nháº­n: ${code}`);
    }
    return ok;
}

/** Dedupe request Ä‘ang cháº¡y cho cÃ¹ng táº­p FQCN */
const inflightByKey = new Map<string, Promise<PrimitiveValueConstraint[]>>();

function cacheKey(fqcnList: readonly string[]): string {
    return fqcnList.slice().sort().join('\0');
}

function collectCached(fqcnList: readonly string[]): PrimitiveValueConstraint[] {
    const ctx = getViewContext().primitiveValueConstraints;
    const out: PrimitiveValueConstraint[] = [];
    for (const fqcn of fqcnList) {
        const hit = ctx[fqcn];
        if (hit) {
            out.push(hit);
        }
    }
    return out;
}

/** TÆ°Æ¡ng thÃ­ch writeDynamicConstraint â€” API hiá»‡n Ä‘áº¡i */
export async function loadPrimitiveConstraints(
    codes: string[],
    webAppId?: WebAppId,
): Promise<PrimitiveValueConstraint[]> {
    const fqcnList = codes.filter(assertFqcn);
    if (!fqcnList.length) {
        return [];
    }

    hydrateConstraintsFromSessionCache();
    const missing = fqcnList.filter((fqcn) => !isConstraintCached(fqcn));
    if (!missing.length) {
        return collectCached(fqcnList);
    }

    const key = cacheKey(missing);
    let inflight = inflightByKey.get(key);
    if (!inflight) {
        inflight = (async () => {
            const resolvedAppId = webAppId ?? location.currentAppId ?? DEFAULT_WEB_APP_ID;
            const data = (await ajax(
                resolvedAppId,
                'constraint/getlist',
                missing,
            )) as PrimitiveValueConstraint[];

            if (!Array.isArray(data)) {
                return [];
            }
            writeConstraints(data);
            persistConstraintsToSessionCache(data);
            return data;
        })().finally(() => {
            inflightByKey.delete(key);
        });
        inflightByKey.set(key, inflight);
    }

    await inflight;
    return collectCached(fqcnList);
}

/** Reset inflight â€” dÃ¹ng cho test / HMR */
export function resetPrimitiveConstraintsLoadState(): void {
    inflightByKey.clear();
}

/** Bá» máº·t global cÃ´ng khai (window.nts.uk â€” Ä‘Æ°á»£c registerNtsUkGlobals tham chiáº¿u. KhÃ´ng Ä‘Æ°á»£c xÃ³a) */
export const common_request_load_primitive_constraints = {
    loadPrimitiveConstraints,
    resetPrimitiveConstraintsLoadState,
} as const;
