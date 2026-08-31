/**

 * View-path navigation contract — soft-nav registers handler; default = hard reload.

 */

import { navigateToApp } from '../../../vue-ui/src/request/navigate';

import type { WebAppId } from '../url/view-routing';

import { location, resolveWebAppId } from '../url/view-routing';

import { screenRoutingCatalog } from '../url/screen-routing-catalog';

import { normalizeViewPath } from '../url/screen-paths';

import { viewScreenUrl } from '../url/view-url';



type ViewPathNavigator = (viewPath: string) => void;



let inAppNavigator: ViewPathNavigator | null = null;



/** Soft-navigation đăng ký handler — gọi một lần từ wireSoftNavigation */

export function registerInAppViewPathNavigator(navigator: ViewPathNavigator | null): void {

    inAppNavigator = navigator;

}



export function isCurrentViewPath(viewPath: string): boolean {

    if (typeof window === 'undefined') {

        return false;

    }

    const normalized = normalizeViewPath(viewPath);

    const routing = screenRoutingCatalog.getByPath(normalized);

    const target = new URL(

        routing?.webAppId

            ? viewScreenUrl(routing.webAppId as WebAppId, normalized)

            : viewScreenUrl(normalized),

        window.location.origin,

    ).pathname.replace(/\/+$/, '');

    const current = window.location.pathname.replace(/\/+$/, '');

    return current === target;

}



function hardNavigateToViewPath(viewPath: string): void {

    const normalized = normalizeViewPath(viewPath);

    const routing = screenRoutingCatalog.getByPath(normalized);

    const url = routing?.webAppId

        ? viewScreenUrl(routing.webAppId as WebAppId, normalized)

        : viewScreenUrl(normalized);

    window.location.assign(url);

}



/** Chuyển màn theo view path — cross-app hoặc soft/hard trong cùng webApp */

export function dispatchNavigateToViewPath(viewPath: string): void {

    const normalized = normalizeViewPath(viewPath);

    if (!normalized || typeof window === 'undefined' || isCurrentViewPath(normalized)) {

        return;

    }

    let routing;

    try {

        routing = screenRoutingCatalog.requireNavigable(normalized);

    } catch (error) {

        console.warn(error instanceof Error ? error.message : error);

        return;

    }

    const currentApp = resolveWebAppId(location.currentAppId ?? undefined);

    if (routing.webAppId !== currentApp) {

        navigateToApp(routing.webAppId as WebAppId, `view/${routing.path}`);

        return;

    }

    if (inAppNavigator) {

        inAppNavigator(normalized);

        return;

    }

    hardNavigateToViewPath(normalized);

}



/** Test — reset registered navigator */

export function resetInAppViewPathNavigatorForTests(): void {

    inAppNavigator = null;

}

