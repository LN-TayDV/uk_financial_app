/**
 * Nạp PrimitiveValue constraint từ BE → viewContext (session cache + dedupe inflight)
 *
 * `codes` chỉ nhận FQCN (package.Class) — không dùng SimpleName.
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
        console.warn(`[loadPrimitiveConstraints] Cần FQCN (package.Class), nhận: ${code}`);
    }
    return ok;
}

/** Dedupe request đang chạy cho cùng tập FQCN */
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

/** Tương thích writeDynamicConstraint — API hiện đại */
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

/** Reset inflight — dùng cho test / HMR */
export function resetPrimitiveConstraintsLoadState(): void {
    inflightByKey.clear();
}

/** Bề mặt global công khai (window.nts.uk — được registerNtsUkGlobals tham chiếu. Không được xóa) */
export const common_request_load_primitive_constraints = {
    loadPrimitiveConstraints,
    resetPrimitiveConstraintsLoadState,
} as const;
