/**
 * Cache session ná»n táº£ng â€” i18n / constraint / warmup sau reload trang
 *
 * Singleton: láº§n Ä‘áº§u gá»i BE, cÃ¡c láº§n sau hydrate tá»« sessionStorage.
 */
import type {WebAppId} from '../request/locator';
import type {PrimitiveValueConstraint} from '../view-context';
import {getViewContext, writeConstraints} from '../view-context';

const STORAGE_I18N = 'nts.uk.platform.cache.i18n.v1';
const STORAGE_CONSTRAINTS = 'nts.uk.platform.cache.constraints.v1';
const STORAGE_WARMUP_DONE = 'nts.uk.platform.cache.warmupDone.v1';
const STORAGE_MANIFEST = 'nts.uk.platform.cache.manifest.v1';

function readJson(key: string): unknown {
    if (typeof sessionStorage === 'undefined') {
        return null;
    }
    try {
        const raw = sessionStorage.getItem(key);
        if (!raw) {
            return null;
        }
        return JSON.parse(raw);
    } catch {
        return null;
    }
}

function writeJson(key: string, value: unknown): void {
    if (typeof sessionStorage === 'undefined') {
        return;
    }
    try {
        sessionStorage.setItem(key, JSON.stringify(value));
    } catch {
        /* quota / private mode */
    }
}

function removeKey(key: string): void {
    if (typeof sessionStorage === 'undefined') {
        return;
    }
    try {
        sessionStorage.removeItem(key);
    } catch {
        /* ignore */
    }
}

/** i18n â€” khÃ´i phá»¥c window.names / messages tá»« session */
export function hydrateI18nFromSessionCache(appId: WebAppId): boolean {
    if (typeof window === 'undefined') {
        return false;
    }
    const cached = readJson(STORAGE_I18N) as {
        appId?: WebAppId;
        names?: Record<string, string>;
        messages?: Record<string, string>;
        systemLanguage?: string;
    } | null;
    if (!cached || cached.appId !== appId || !cached.names || !cached.messages) {
        return false;
    }
    const w = window as Window & {
        names?: Record<string, string>;
        messages?: Record<string, string>;
        systemLanguage?: string;
        __i18nScreenLoaded?: boolean;
    };
    w.names = {...cached.names};
    w.messages = {...cached.messages};
    if (cached.systemLanguage) {
        w.systemLanguage = cached.systemLanguage;
    }
    w.__i18nScreenLoaded = true;
    return true;
}

/** i18n â€” lÆ°u vÃ o session sau khi náº¡p script BE thÃ nh cÃ´ng */
export function persistI18nToSessionCache(appId: WebAppId): void {
    if (typeof window === 'undefined') {
        return;
    }
    const w = window as Window & {
        names?: Record<string, string>;
        messages?: Record<string, string>;
        systemLanguage?: string;
    };
    if (!w.names || !w.messages) {
        return;
    }
    writeJson(STORAGE_I18N, {
        appId,
        names: w.names,
        messages: w.messages,
        systemLanguage: w.systemLanguage,
    });
}

/** constraint â€” merge tá»« session vÃ o viewContext */
export function hydrateConstraintsFromSessionCache(): number {
    const cached = readJson(STORAGE_CONSTRAINTS) as Record<string, PrimitiveValueConstraint> | null;
    if (!cached) {
        return 0;
    }
    const list = Object.values(cached).filter((c) => c?.itemCode);
    if (!list.length) {
        return 0;
    }
    writeConstraints(list);
    return list.length;
}

function readConstraintSessionMap(): Record<string, PrimitiveValueConstraint> {
    return (readJson(STORAGE_CONSTRAINTS) as Record<string, PrimitiveValueConstraint>) ?? {};
}

/** constraint â€” ghi thÃªm tá»«ng FQCN vÃ o session */
export function persistConstraintsToSessionCache(constraints: PrimitiveValueConstraint[]): void {
    if (!constraints.length) {
        return;
    }
    const map = readConstraintSessionMap();
    for (const c of constraints) {
        if (!c.itemCode) {
            continue;
        }
        map[c.itemCode] = c;
    }
    writeJson(STORAGE_CONSTRAINTS, map);
}

/** viewContext Ä‘Ã£ cÃ³ constraint theo FQCN chÆ°a */
export function isConstraintCached(fqcn: string): boolean {
    const ctx = getViewContext().primitiveValueConstraints;
    return !!ctx[fqcn];
}

/** jQuery UI warmup â€” mÃ n thá»© 2+ trong cÃ¹ng session cÃ³ thá»ƒ bá» qua */
export function isPlatformWarmupDoneInSession(): boolean {
    if (typeof sessionStorage === 'undefined') {
        return false;
    }
    try {
        return sessionStorage.getItem(STORAGE_WARMUP_DONE) === 'true';
    } catch {
        return false;
    }
}

export function markPlatformWarmupDoneInSession(): void {
    if (typeof sessionStorage === 'undefined') {
        return;
    }
    try {
        sessionStorage.setItem(STORAGE_WARMUP_DONE, 'true');
    } catch {
        /* ignore */
    }
}

/** Äá»•i ngÃ´n ngá»¯ / test â€” xÃ³a cache session */
export function resetPlatformSessionCache(): void {
    removeKey(STORAGE_I18N);
    removeKey(STORAGE_CONSTRAINTS);
    removeKey(STORAGE_WARMUP_DONE);
    removeKey(STORAGE_MANIFEST);
}

/** Bá» máº·t global cÃ´ng khai (window.nts.uk â€” Ä‘Æ°á»£c registerNtsUkGlobals tham chiáº¿u. KhÃ´ng Ä‘Æ°á»£c xÃ³a) */
export const common_resource_platform_session_cache = {
    hydrateI18nFromSessionCache,
    persistI18nToSessionCache,
    hydrateConstraintsFromSessionCache,
    persistConstraintsToSessionCache,
    isConstraintCached,
    isPlatformWarmupDoneInSession,
    markPlatformWarmupDoneInSession,
    resetPlatformSessionCache,
} as const;
