import { buildWebApiUrl, type WebAppId } from '@/request/locator';
import { resolveWebAppId, webAppName } from './view-routing';

/**
 * URL mÃ n hÃ¬nh â€” cÃ¹ng WebApp: `viewScreenUrl('ffr/001/b')` / WebApp khÃ¡c: `viewScreenUrl('at', 'hbm/001/a')`
 */
export function viewScreenUrl(viewPath: string): string;
export function viewScreenUrl(appId: WebAppId, viewPath: string): string;
export function viewScreenUrl(a: string, b?: string): string {
    const raw = (b ?? a).replace(/^\/+|\/+$/g, '');
    const view = raw.startsWith('view/') ? raw : `view/${raw}`;
    const id = resolveWebAppId(b !== undefined ? (a as WebAppId) : undefined);
    const path = `/${webAppName(id)}/${view}/`.replace(/\/{2,}/g, '/');
    return typeof window !== 'undefined' ? `${window.location.origin}${path}` : path;
}

/** REST API â€” giá»‘ng buildWebApiUrl (bá» appId thÃ¬ resolveWebAppId tá»« URL) */
export function webApiUrl(path: string): string;
export function webApiUrl(webAppId: WebAppId, path: string): string;
export function webApiUrl(a: WebAppId | string, b?: string): string {
    const webAppId: WebAppId | undefined =
        typeof b === 'string' ? (a as WebAppId) : undefined;
    const path = typeof b === 'string' ? b : (a as string);
    return buildWebApiUrl(path, resolveWebAppId(webAppId));
}
