/**
 * Chọn master menu (FN / COM / AT) theo màn hình đang mở — không mặc định masters[0].
 */
import type { ScreenNavigationTree } from './screen-navigation.types';
import { viewPathFromPathname } from '../url/screen-paths';
import { screenRoutingCatalog } from '../url/screen-routing-catalog';

function resolveMasterIdForProgram(
    tree: ScreenNavigationTree,
    programId: string,
): string | undefined {
    for (const [subGroupId, linkIds] of Object.entries(tree.linksBySubGroup)) {
        if (!linkIds.includes(programId)) {
            continue;
        }
        const subGroup = tree.subGroups.find((sg) => sg.id === subGroupId);
        const group = subGroup
            ? tree.groups.find((g) => g.id === subGroup.groupId)
            : undefined;
        if (group?.masterId) {
            return group.masterId;
        }
    }
    return undefined;
}

function resolveProgramIdFromLocation(): string | undefined {
    if (typeof window === 'undefined') {
        return undefined;
    }
    const viewPath = viewPathFromPathname(window.location.pathname);
    if (!viewPath) {
        return undefined;
    }
    return screenRoutingCatalog.getByPath(viewPath)?.programId;
}

/** Master id (m-0 / m-1 / m-2) khớp program đang xem */
export function resolveActiveMasterIdFromLocation(
    tree: ScreenNavigationTree,
): string | undefined {
    const programId = resolveProgramIdFromLocation();
    if (!programId) {
        return undefined;
    }
    const masterId = resolveMasterIdForProgram(tree, programId);
    if (masterId && tree.masters.some((m) => m.id === masterId)) {
        return masterId;
    }
    return undefined;
}
