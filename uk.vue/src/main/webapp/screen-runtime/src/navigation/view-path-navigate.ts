/**

 * View-path navigation contract â€” soft-nav registers handler; default = hard reload.

 */

import { navigateToApp } from '../../../vue-ui/src/request/navigate';

import type { WebAppId } from '../url/view-routing';

import { location, resolveWebAppId } from '../url/view-routing';

import { screenRoutingCatalog } from '../url/screen-routing-catalog';

import { normalizeViewPath } from '../url/screen-paths';

import { viewScreenUrl } from '../url/view-url';



type ViewPathNavigator = (viewPath: string) => void;



let inAppNavigator: ViewPathNavigator | null = null;



/** Soft-navigation Ä‘Äƒng kÃ½ handler â€” gá»i má»™t láº§n tá»« wireSoftNavigation */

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



/** Chuyá»ƒn mÃ n theo view path â€” cross-app hoáº·c soft/hard trong cÃ¹ng webApp */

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



/** Test â€” reset registered navigator */

export function resetInAppViewPathNavigatorForTests(): void {

    inAppNavigator = null;

}

