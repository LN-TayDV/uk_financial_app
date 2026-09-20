/**
 * AJAX fetch â€” tÆ°Æ¡ng Ä‘Æ°Æ¡ng nts.uk.request.ajax (khÃ´ng phá»¥ thuá»™c jQuery)
 */
import {buildWebApiUrl, DEFAULT_WEB_APP_ID, location, type WebAppId} from './locator';

const STORAGE_KEY_CSRF = 'nts.uk.request.csrf.STORAGE_KEY_CSRF_TOKEN';

export interface AjaxOptions {
    method?: string;
    contentType?: string | false;
    processData?: boolean;
    dataType?: string;
    headers?: Record<string, string>;
}

export interface AjaxDeferred<T> {
    done(fn: (data: T) => void): AjaxDeferred<T>;

    fail(fn: (err: any) => void): AjaxDeferred<T>;

    always(fn: () => void): AjaxDeferred<T>;

    then<TResult>(fn: (data: T) => TResult): Promise<TResult>;
}

function createDeferred<T>(): {
    promise: AjaxDeferred<T> & Promise<T>;
    resolve: (v: T) => void;
    reject: (e: any) => void;
} {
    let resolve!: (v: T) => void;
    let reject!: (e: any) => void;
    const p = new Promise<T>((res, rej) => {
        resolve = res;
        reject = rej;
    }) as AjaxDeferred<T> & Promise<T>;
    const handlers = {
        done: [] as Array<(d: T) => void>,
        fail: [] as Array<(e: any) => void>,
        always: [] as Array<() => void>
    };
    p.done = (fn) => {
        handlers.done.push(fn);
        p.then(fn);
        return p;
    };
    p.fail = (fn) => {
        handlers.fail.push(fn);
        p.catch(fn);
        return p;
    };
    p.always = (fn) => {
        handlers.always.push(fn);
        p.finally(fn);
        return p;
    };
    return {promise: p, resolve, reject};
}

export function getCsrfToken(): string {
    try {
        return sessionStorage.getItem(STORAGE_KEY_CSRF) ?? '';
    } catch {
        return '';
    }
}

export function setCsrfToken(token: string): void {
    try {
        sessionStorage.setItem(STORAGE_KEY_CSRF, token);
    } catch {
        /* ignore */
    }
}

export function ajax(path: string, data?: any, options?: AjaxOptions): AjaxDeferred<unknown>;
export function ajax(
    webAppId: WebAppId,
    path: string,
    data?: any,
    options?: AjaxOptions,
): AjaxDeferred<unknown>;
export function ajax(
    a: WebAppId | string,
    b?: any,
    c?: any,
    d?: AjaxOptions,
): AjaxDeferred<unknown> {
    let webAppId: WebAppId;
    let path: string;
    let data: any;
    let options: AjaxOptions | undefined;
    if (typeof b === 'string') {
        webAppId = a as WebAppId;
        path = b;
        data = c;
        options = d;
    } else {
        webAppId = location.currentAppId ?? DEFAULT_WEB_APP_ID;
        path = a as string;
        data = b;
        options = c as AjaxOptions | undefined;
    }

    const {promise, resolve, reject} = createDeferred<unknown>();
    const opts = options ?? {};
    const isFormData = typeof FormData !== 'undefined' && data instanceof FormData;
    const body = isFormData
        ? data
        : typeof data === 'object' && data !== null
            ? JSON.stringify(data)
            : data;
    const url = buildWebApiUrl(path, webAppId);

    const subSessionId =
        (window as Window & { nts?: { uk?: { request?: { subSession?: { currentId?: string } } } } })
            .nts?.uk?.request?.subSession?.currentId ?? '';

    const headers: Record<string, string> = {
        'PG-Path': location.current.serialize(),
        'X-CSRF-TOKEN': getCsrfToken(),
        'X-SubSessionId': subSessionId,
        ...(opts.headers ?? {}),
    };
    if (!isFormData && opts.contentType !== false) {
        headers['Content-Type'] = (opts.contentType as string | undefined) ?? 'application/json';
    }

    fetch(url, {
        method: 'POST',
        headers,
        body: body as BodyInit | undefined,
        credentials: 'same-origin',
    })
        .then(async (res) => {
            if (!res.ok) throw {status: res.status, statusText: res.statusText};
            const ct = res.headers.get('content-type') ?? '';
            if (ct.includes('json')) return res.json();
            return res.text();
        })
        .then(resolve)
        .catch(reject);

    return promise;
}

/** TÆ°Æ¡ng Ä‘Æ°Æ¡ng Ä‘á»“ng bá»™ khÃ´ng khuyáº¿n nghá»‹ â€” báº£n async */
export async function syncAjax(
    webAppId: WebAppId,
    path: string,
): Promise<any> {
    return ajax(webAppId, path);
}

/** Bá» máº·t global cÃ´ng khai (window.nts.uk â€” Ä‘Æ°á»£c registerNtsUkGlobals tham chiáº¿u. KhÃ´ng Ä‘Æ°á»£c xÃ³a) */
export const common_request_ajax = {
    ajax,
    getCsrfToken,
    setCsrfToken,
    syncAjax,
} as const;
