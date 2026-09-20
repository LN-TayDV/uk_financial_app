import {computed} from 'vue';
import {ajaxRootDir, buildWebApiUrl, location, WEB_APP_NAME, type WebAppId} from '../locator';

/** Vue composable â€” giáº£i locator / URL */
export function useLocation() {
    const currentUrl = computed(() => location.current.serialize());
    const currentAppId = computed(() => location.currentAppId as WebAppId | undefined);
    const appRootUrl = computed(() => location.appRoot.serialize());
    const siteRootUrl = computed(() => location.siteRoot.serialize());
    const webAppName = computed(() =>
        currentAppId.value ? WEB_APP_NAME[currentAppId.value] : undefined,
    );

    function webApiUrl(path: string): string;
    function webApiUrl(appId: WebAppId, path: string): string;
    function webApiUrl(a: WebAppId | string, b?: string): string {
        const id: WebAppId =
            typeof b === 'string' ? (a as WebAppId) : (currentAppId.value ?? 'fn');
        const path = typeof b === 'string' ? b : (a as string);
        return buildWebApiUrl(path, id);
    }

    return {
        ajaxRootDir,
        WEB_APP_NAME,
        location,
        currentUrl,
        currentAppId,
        appRootUrl,
        siteRootUrl,
        webAppName,
        webApiUrl,
    };
}
