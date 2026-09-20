/**
 * Dùng cho jquery-request.ts — cookie / uk / __viewContext v.v. được cung cấp ngầm trong bundle base.web
 */
/* eslint-disable @typescript-eslint/no-explicit-any */

import {randomId} from '@/util/browser';
import {getViewContext} from '@/view-context';

export interface LegacyOptional<T> {
    ifPresent(consumer: (value: T) => void): LegacyOptional<T>;

    ifEmpty(action: () => void): LegacyOptional<T>;

    get(): T;

    orElse(defaultValue: T): T;

    isPresent(): boolean;

    map<M>(mapper: (value: T) => M): LegacyOptional<M>;
}

function emptyOptional<T>(): LegacyOptional<T> {
    return {
        ifPresent() {
            return this;
        },
        ifEmpty(action) {
            action();
            return this;
        },
        get() {
            throw new Error('not present');
        },
        orElse(defaultValue) {
            return defaultValue;
        },
        isPresent() {
            return false;
        },
        map() {
            return emptyOptional();
        },
    };
}

function ofOptional<T>(value: T | null | undefined): LegacyOptional<T> {
    if (value === null || value === undefined || value === ('undefined' as unknown)) {
        return emptyOptional();
    }
    return {
        ifPresent(consumer) {
            consumer(value as T);
            return this;
        },
        ifEmpty() {
            return this;
        },
        get() {
            return value as T;
        },
        orElse(defaultValue) {
            return (value as T) ?? defaultValue;
        },
        isPresent() {
            return true;
        },
        map<M>(mapper: (v: T) => M) {
            return ofOptional(mapper(value as T));
        },
    };
}

function parseCookieMap(): Record<string, string> {
    const map: Record<string, string> = {};
    if (typeof document === 'undefined') return map;
    document.cookie.split(';').forEach((item) => {
        const idx = item.indexOf('=');
        if (idx < 0) return;
        map[item.slice(0, idx).trim()] = item.slice(idx + 1);
    });
    return map;
}

function createCookieApi() {
    return {
        get(name: string): LegacyOptional<string> {
            const value = parseCookieMap()[name];
            return value === undefined ? emptyOptional<string>() : ofOptional(value);
        },
        remove(name: string, attr: { path?: string }) {
            document.cookie = `${name}=; path=${attr.path ?? '/'}; max-age=0`;
        },
        asMap() {
            return parseCookieMap();
        },
    };
}

function createWebStorageWrapper(native: Storage) {
    return {
        nativeStorage: native,
        setItem(key: string, value: string) {
            if (value !== undefined) native.setItem(key, value);
        },
        setItemAsJson(key: string, value: any) {
            this.setItem(key, JSON.stringify(value));
        },
        containsKey(key: string) {
            return this.getItem(key).isPresent();
        },
        getItem(key: string): LegacyOptional<string> {
            const value = native.getItem(key);
            if (value === null || value === undefined || value === 'undefined') {
                return emptyOptional<string>();
            }
            return ofOptional(value);
        },
        getItemAsJson(key: string): LegacyOptional<unknown> {
            return this.getItem(key).map((v) => JSON.parse(v));
        },
        getItemAsJsonAndRemove(key: string): LegacyOptional<unknown> {
            const item = this.getItem(key);
            this.removeItem(key);
            return item.map((v) => JSON.parse(v));
        },
        getItemAndRemove(key: string) {
            const item = this.getItem(key);
            this.removeItem(key);
            return item;
        },
        removeItem(key: string) {
            native.removeItem(key);
        },
        clear() {
            native.clear();
        },
        key(index: number) {
            return native.key(index);
        },
    };
}

function createUkApi() {
    const util = {
        randomId,
        isNullOrUndefined(value: any) {
            return value === null || value === undefined;
        },
        isInFrame() {
            try {
                return window.self !== window.top;
            } catch {
                return true;
            }
        },
        exception: {
            isBusinessError(res: any) {
                return res != null && typeof res === 'object' && Boolean((res as {
                    businessException?: boolean
                }).businessException);
            },
            isErrorToReject(res: any) {
                if (res == null || typeof res !== 'object') return false;
                const r = res as Record<string, any>;
                return Boolean(
                    r.businessException ||
                    r.optimisticLock ||
                    r.sessionTimeout ||
                    r.csrfError ||
                    r.manipulationRejected ||
                    r.targetNotFound ||
                    r.identifiedSystemError ||
                    r.apiError,
                );
            },
        },
    };

    return {
        util,
        sessionStorage: createWebStorageWrapper(window.sessionStorage),
        localStorage: createWebStorageWrapper(window.localStorage),
        request: {} as Record<string, any>,
        ui: {
            block: {
                invisible() {
                },
                /** Làm xám màn hình — tương đương blockUI (cho demo / PDF preview) */
                grayout() {
                    let el = document.getElementById('nts-uk-block-overlay') as HTMLElement | null;
                    if (!el) {
                        el = document.createElement('div');
                        el.id = 'nts-uk-block-overlay';
                        el.className = 'blockUI blockOverlay';
                        el.style.cssText =
                            'position:fixed;inset:0;background:rgba(0,0,0,0.35);z-index:10000;cursor:wait;';
                        document.body.appendChild(el);
                    }
                    el.style.display = 'block';
                },
                clear() {
                    const el = document.getElementById('nts-uk-block-overlay') as HTMLElement | null;
                    if (el) {
                        el.style.display = 'none';
                    }
                },
            },
        },
    };
}

/** lodash tối thiểu — chỉ API dùng khi khởi tạo legacy-request.ts */
function createLodashShim() {
    const w = globalThis as typeof globalThis & { _?: any };
    if (w._?.takeRight) return w._;

    return {
        takeRight<T>(arr: T[], n: number) {
            return arr.slice(Math.max(0, arr.length - n));
        },
        forEach<T>(collection: T[] | Record<string, T>, iteratee: (item: T, key?: string | number) => void) {
            if (Array.isArray(collection)) {
                collection.forEach((item, index) => iteratee(item, index));
            } else {
                Object.keys(collection).forEach((key) => iteratee(collection[key], key));
            }
        },
        concat<T>(...args: T[][]) {
            return args.reduce<T[]>((acc, cur) => acc.concat(cur ?? []), []);
        },
        isArray(value: any): value is any[] {
            return Array.isArray(value);
        },
        map<T, R>(collection: T[], iteratee: (item: T, index: number) => R) {
            return collection.map(iteratee);
        },
        max(values: number[]) {
            return values.length ? Math.max(...values) : undefined;
        },
    };
}

function createJQueryShim() {
    const w = globalThis as typeof globalThis & { jQuery?: any; $?: any };
    const jq = w.jQuery ?? w.$;
    if (jq?.ajax && jq?.Deferred) return jq;

    return {
        ajax() {
            throw new Error('jQuery is not loaded — load jQuery before legacy-request ajax');
        },
        Deferred() {
            let doneCb: ((data: any) => void) | undefined;
            let failCb: ((err: any) => void) | undefined;
            let resolved: any;
            let rejected: any;
            let settled = false;
            const promise = {
                done(fn: (data: any) => void) {
                    if (settled && rejected === undefined) fn(resolved);
                    else doneCb = fn;
                    return promise;
                },
                fail(fn: (err: any) => void) {
                    if (settled && rejected !== undefined) fn(rejected);
                    else failCb = fn;
                    return promise;
                },
            };
            return {
                resolve(value?: any) {
                    resolved = value;
                    settled = true;
                    doneCb?.(value);
                },
                reject(value?: any) {
                    rejected = value;
                    settled = true;
                    failCb?.(value);
                },
                promise: () => promise,
            };
        },
        getScript() {
            return {
                done(fn: () => void) {
                    fn();
                    return this;
                },
                fail() {
                    return this;
                },
            };
        },
    };
}

function createNtsApi(ukApi: ReturnType<typeof createUkApi>) {
    const w = globalThis as typeof globalThis & { nts?: { uk?: any } };
    if (w.nts?.uk?.request?.location) return w.nts;

    return {
        uk: {
            ...ukApi,
            util: {
                ...ukApi.util,
                isNullOrEmpty(target: any) {
                    return target == null || (typeof target === 'string' && target === '') || (Array.isArray(target) && target.length === 0);
                },
            },
            resource: w.nts?.uk?.resource ?? {
                getMessage(id: string, params?: any[]) {
                    return params?.length ? `${id}(${params.join(', ')})` : id;
                },
                getText(id: string) {
                    return id;
                },
            },
            request: w.nts?.uk?.request ?? {},
            sessionStorage: ukApi.sessionStorage,
        },
    };
}

export function resolveLegacyCookie() {
    const w = globalThis as any;
    return w.cookie?.get ? w.cookie : w.nts?.uk?.util?.cookie ?? createCookieApi();
}

export function resolveLegacyUk() {
    const w = globalThis as any;
    if (w.uk?.sessionStorage?.getItem) return w.uk;
    if (w.nts?.uk?.sessionStorage?.getItem) return w.nts.uk;
    return createUkApi();
}

export function resolveLegacyLocalStorage(ukApi: ReturnType<typeof createUkApi>) {
    const w = globalThis as any;
    if (w.nts?.uk?.localStorage?.getItem) return w.nts.uk.localStorage;
    return ukApi.localStorage;
}

export function resolveLegacyViewContext() {
    const w = globalThis as any;
    return w.__viewContext ?? getViewContext();
}

export function resolveLegacyLodash() {
    return createLodashShim();
}

export function resolveLegacyJQuery() {
    return createJQueryShim();
}

export function resolveLegacyNts(ukApi: ReturnType<typeof createUkApi>) {
    return createNtsApi(ukApi);
}

/** Gọi 1 lần ở đầu legacy-request.ts */
export function bindLegacyRequestRuntimeGlobals(): void {
    const w = globalThis as any;
    if (w.__legacyRequestGlobalsBound) return;
    w.__legacyRequestGlobalsBound = true;

    const ukApi = resolveLegacyUk();
    if (!w.cookie?.get) w.cookie = resolveLegacyCookie();
    if (!w.uk?.sessionStorage?.getItem) w.uk = ukApi;
    if (!w.__viewContext) w.__viewContext = getViewContext();
    if (!w._?.takeRight) w._ = resolveLegacyLodash();
    // window.$ chỉ dành cho jQuery thật — AJAX shim chỉ qua resolveLegacyJQuery()
    if (!w.nts?.uk) w.nts = {...(w.nts ?? {}), uk: {...(w.nts?.uk ?? {}), ...ukApi}};
}

/** Bề mặt global công khai (window.nts.uk — được registerNtsUkGlobals tham chiếu. Không được xóa) */
export const common_request_legacy_request_globals = {
    bindLegacyRequestRuntimeGlobals,
    resolveLegacyCookie,
    resolveLegacyUk,
} as const;
