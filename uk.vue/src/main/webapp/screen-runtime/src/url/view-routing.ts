/**
 * View / API URL — tuân theo locator.ts (WEB_APP_NAME, location).
 * Mọi WebApp (fn, com, at, …) dùng resolveWebAppId + WEB_APP_NAME — không hardcode path.
 */
import {
    ajaxRootDir,
    location,
    WEB_APP_NAME,
    type WebAppId,
} from '../../../vue-ui/src/request/locator';
import { DEFAULT_WEB_APP_ID } from './app-config';

export { DEFAULT_WEB_APP_ID };
export { ajaxRootDir, location, WEB_APP_NAME, type WebAppId };

/** Runtime: location.currentAppId → nếu không phát hiện thì DEFAULT_WEB_APP_ID */
export function resolveWebAppId(appId?: WebAppId): WebAppId {
    if (appId) {
        return appId;
    }
    if (typeof globalThis !== 'undefined' && 'window' in globalThis) {
        return location.currentAppId ?? DEFAULT_WEB_APP_ID;
    }
    return DEFAULT_WEB_APP_ID;
}

/** Tên WebApp — ví dụ: fn → nts.uk.fn.web */
export function webAppName(appId?: WebAppId): string {
    return WEB_APP_NAME[resolveWebAppId(appId)];
}

/** modulePath → view base — ví dụ: ffr/001 → /nts.uk.fn.web/view/ffr/001/ */
export function viewBaseFor(modulePath: string, appId?: WebAppId): string {
    const normalized = modulePath.replace(/\\/g, '/').replace(/^\/+|\/+$/g, '');
    return `/${webAppName(appId)}/view/${normalized}/`;
}

/** REST API prefix — giống ajax.ts: webapi/ */
export function webApiBaseFor(appId?: WebAppId): string {
    const root = ajaxRootDir.endsWith('/') ? ajaxRootDir.slice(0, -1) : ajaxRootDir;
    return `/${webAppName(appId)}/${root}`;
}
