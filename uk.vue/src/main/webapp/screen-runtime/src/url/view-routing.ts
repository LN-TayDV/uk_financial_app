/**
 * View / API URL â€” tuÃ¢n theo locator.ts (WEB_APP_NAME, location).
 * Má»i WebApp (fn, com, at, â€¦) dÃ¹ng resolveWebAppId + WEB_APP_NAME â€” khÃ´ng hardcode path.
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

/** Runtime: location.currentAppId â†’ náº¿u khÃ´ng phÃ¡t hiá»‡n thÃ¬ DEFAULT_WEB_APP_ID */
export function resolveWebAppId(appId?: WebAppId): WebAppId {
    if (appId) {
        return appId;
    }
    if (typeof globalThis !== 'undefined' && 'window' in globalThis) {
        return location.currentAppId ?? DEFAULT_WEB_APP_ID;
    }
    return DEFAULT_WEB_APP_ID;
}

/** TÃªn WebApp â€” vÃ­ dá»¥: fn â†’ nts.uk.fn.web */
export function webAppName(appId?: WebAppId): string {
    return WEB_APP_NAME[resolveWebAppId(appId)];
}

/** modulePath â†’ view base â€” vÃ­ dá»¥: ffr/001 â†’ /nts.uk.fn.web/view/ffr/001/ */
export function viewBaseFor(modulePath: string, appId?: WebAppId): string {
    const normalized = modulePath.replace(/\\/g, '/').replace(/^\/+|\/+$/g, '');
    return `/${webAppName(appId)}/view/${normalized}/`;
}

/** REST API prefix â€” giá»‘ng ajax.ts: webapi/ */
export function webApiBaseFor(appId?: WebAppId): string {
    const root = ajaxRootDir.endsWith('/') ? ajaxRootDir.slice(0, -1) : ajaxRootDir;
    return `/${webAppName(appId)}/${root}`;
}
