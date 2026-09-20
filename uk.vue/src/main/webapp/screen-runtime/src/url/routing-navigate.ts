/**
 * Điều hướng theo program / screenId — tra screenRoutingCatalog rồi delegate view-path.
 */
import type { WebAppId } from './view-routing';
import { location, resolveWebAppId } from './view-routing';
import { navigateToApp } from '../../../vue-ui/src/request/navigate';
import { dispatchNavigateToViewPath } from '../navigation/view-path-navigate';
import { screenRoutingCatalog } from './screen-routing-catalog';

/** Chuyển màn theo screenId (vd. FFR001_A) */
export function navigateToScreenId(screenId: string): void {
    const entry = screenRoutingCatalog.getByScreenId(screenId);
    if (!entry) {
        console.warn(`[routing] unknown screenId: ${screenId}`);
        return;
    }
    try {
        screenRoutingCatalog.requireNavigable(entry.path);
    } catch (error) {
        console.warn(error instanceof Error ? error.message : error);
        return;
    }
    dispatchNavigateToViewPath(entry.path);
}

/** Chuyển màn theo programId — đổi webApp nếu khác app hiện tại */
export function navigateToProgramId(programId: string): void {
    const routing = screenRoutingCatalog.getByProgramId(programId);
    if (!routing?.programId) {
        console.warn(`[routing] unknown programId: ${programId}`);
        return;
    }
    const currentApp = resolveWebAppId(location.currentAppId ?? undefined);
    if (routing.webAppId !== currentApp) {
        navigateToApp(routing.webAppId as WebAppId, `view/${routing.path}`);
        return;
    }
    dispatchNavigateToViewPath(routing.path);
}

/** Program.getPPath() / NavigationLinkDto.path */
export function navigateToProgramPath(programPath: string): void {
    const routing = screenRoutingCatalog.getByProgramPath(programPath);
    if (!routing?.programId) {
        console.warn(`[routing] unknown programPath: ${programPath}`);
        return;
    }
    navigateToProgramId(routing.programId);
}

/** Menu navigation tree — ưu tiên programId */
export function navigateProgramLink(link: { id: string; path?: string }): void {
    if (link.id) {
        const routing = screenRoutingCatalog.getByProgramId(link.id);
        if (routing?.programId) {
            navigateToProgramId(routing.programId);
            return;
        }
        console.warn(`[routing] unknown menu programId: ${link.id}`);
        return;
    }
    if (link.path) {
        navigateToProgramPath(link.path);
        return;
    }
    console.warn('[routing] navigateProgramLink — missing id/path', link);
}
