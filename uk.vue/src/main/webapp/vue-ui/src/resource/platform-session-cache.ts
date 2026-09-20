/**
 * Cache session nền tảng — i18n / constraint / warmup sau reload trang
 *
 * Singleton: lần đầu gọi BE, các lần sau hydrate từ sessionStorage.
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

/** i18n — khôi phục window.names / messages từ session */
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

/** i18n — lưu vào session sau khi nạp script BE thành công */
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

/** constraint — merge từ session vào viewContext */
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

/** constraint — ghi thêm từng FQCN vào session */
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

/** viewContext đã có constraint theo FQCN chưa */
export function isConstraintCached(fqcn: string): boolean {
    const ctx = getViewContext().primitiveValueConstraints;
    return !!ctx[fqcn];
}

/** jQuery UI warmup — màn thứ 2+ trọng cùng session có thể bỏ qua */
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

/** Đổi ngôn ngữ / test — xóa cache session */
export function resetPlatformSessionCache(): void {
    removeKey(STORAGE_I18N);
    removeKey(STORAGE_CONSTRAINTS);
    removeKey(STORAGE_WARMUP_DONE);
    removeKey(STORAGE_MANIFEST);
}

/** Bề mặt global công khai (window.nts.uk — được registerNtsUkGlobals tham chiếu. Không được xóa) */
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
