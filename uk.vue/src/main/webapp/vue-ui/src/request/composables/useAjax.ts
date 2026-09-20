import {ref, shallowRef} from 'vue';
import {ajax, type AjaxOptions} from '../ajax';
import type {WebAppId} from '../locator';

/** Vue composable â€” ajax fetch (tÆ°Æ¡ng Ä‘Æ°Æ¡ng nts.uk.request.ajax) */
export function useAjax<T = unknown>() {
    const loading = ref(false);
    const error = shallowRef<unknown>(null);
    const data = shallowRef<T | null>(null);

    async function post(path: string, body?: unknown, options?: AjaxOptions): Promise<T> {
        return execute(path, body, options);
    }

    async function execute(
        path: string,
        body?: unknown,
        options?: AjaxOptions,
    ): Promise<T>;
    async function execute(
        webAppId: WebAppId,
        path: string,
        body?: unknown,
        options?: AjaxOptions,
    ): Promise<T>;
    async function execute(
        a: WebAppId | string,
        b?: unknown,
        c?: unknown,
        d?: AjaxOptions,
    ): Promise<T> {
        loading.value = true;
        error.value = null;
        try {
            const promise =
                typeof b === 'string'
                    ? ajax(a as WebAppId, b, c, d as AjaxOptions | undefined)
                    : ajax(a as string, b, c as AjaxOptions | undefined);
            const result = (await promise) as T;
            data.value = result;
            return result;
        } catch (e) {
            error.value = e;
            throw e;
        } finally {
            loading.value = false;
        }
    }

    function reset(): void {
        loading.value = false;
        error.value = null;
        data.value = null;
    }

    return {loading, error, data, execute, post, reset};
}

/** Helper POST má»™t láº§n */
export async function ajaxPost<T = unknown>(
    path: string,
    body?: unknown,
    options?: AjaxOptions,
): Promise<T> {
    return (await ajax(path, body, options)) as T;
}

export type AjaxRequest = {
    webId: string;
    path: string;
    data?: unknown;
    method?: 'get' | 'post';
};

/** TÆ°Æ¡ng thÃ­ch legacy window.nts.uk â€” webId + path (luÃ´n POST) */
export function ajaxRequest<T = unknown>(req: AjaxRequest): Promise<T> {
    const fullPath = req.path.startsWith('/') ? req.path : `/${req.path}`;
    return ajaxPost<T>(fullPath, req.data);
}

/** Bá» máº·t global (registerNtsUkGlobals) â€” khÃ´ng xÃ³a key legacy */
export const common_ui_composables_useAjax = {
    ajaxRequest,
    ukAjax: ajaxRequest,
    ajaxPost,
    useAjax,
} as const;
