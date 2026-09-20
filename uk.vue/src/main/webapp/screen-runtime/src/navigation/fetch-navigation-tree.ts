import { ajax } from '@/request/ajax';
import { DEFAULT_WEB_APP_ID, location, type WebAppId } from '@/request/locator';
import type { ScreenNavigationTree } from './screen-navigation.types';

const EMPTY_TREE: ScreenNavigationTree = {
    masters: [],
    groups: [],
    subGroups: [],
    links: [],
    linksBySubGroup: {},
};

/**
 * Mega menu group order — NAV-001 / HOME-NAV-SIMPLICITY-P0 / N2
 * HOME → CF → APAR → CFO → DATA → GOV → SYS → FORM → FUNC → SIIF
 */
const GROUP_ORDER: readonly string[] = [
    'Trang chủ',
    'Dòng tiền',
    'Công nợ',
    'Phân tích CFO',
    'Nguồn dữ liệu',
    'Chốt số & tuân thủ',
    'Mô hình CBM',
    'Doanh nghiệp nhỏ',
    'Hệ thống',
    'Công thức',
    'Máy tính công thức',
    'Rủi ro Đầu tư Quốc gia (thăm dò)',
];

/**
 * Navigation tree webapp resolution:
 * - Primary: FN (`location.currentAppId` → usually `fn`) — SSOT Django
 * - Fallback: COM path for multi-webapp WAR stacks
 */
const NAV_FALLBACK_WEBAPP_ID: WebAppId = 'com';

let cachedTree: ScreenNavigationTree | null = null;
let inflightRequest: Promise<ScreenNavigationTree> | null = null;

function resolvePrimaryNavWebAppId(): WebAppId {
    return location.currentAppId ?? DEFAULT_WEB_APP_ID;
}

async function fetchTreeFromWebApp(webAppId: WebAppId): Promise<ScreenNavigationTree> {
    return (await ajax(webAppId, 'navigation/tree')) as ScreenNavigationTree;
}

/** Reorder / rename groups for mega menu (never trust DB registration order). */
export function normalizeNavigationTree(raw: ScreenNavigationTree): ScreenNavigationTree {
    const renamedGroups = raw.groups.map((g) => {
        if (g.title === 'Công thức tài chính') {
            return {...g, title: 'Máy tính công thức'};
        }
        return g;
    });

    const byTitle = new Map<string, (typeof renamedGroups)[number]>();
    for (const g of renamedGroups) {
        if (!byTitle.has(g.title)) {
            byTitle.set(g.title, g);
        }
    }

    const orderIndex = (title: string): number => {
        const i = GROUP_ORDER.indexOf(title);
        return i >= 0 ? i : GROUP_ORDER.length + 1;
    };

    const groups = [...byTitle.values()].sort(
        (a, b) => orderIndex(a.title) - orderIndex(b.title) || a.title.localeCompare(b.title),
    );
    const groupIds = new Set(groups.map((g) => g.id));

    const subGroups = raw.subGroups.filter((sg) => groupIds.has(sg.groupId));
    const subGroupIds = new Set(subGroups.map((sg) => sg.id));

    const linksBySubGroup: Record<string, string[]> = {};
    for (const [sgId, linkIds] of Object.entries(raw.linksBySubGroup ?? {})) {
        if (subGroupIds.has(sgId)) {
            linksBySubGroup[sgId] = linkIds;
        }
    }

    return {
        masters: raw.masters,
        groups,
        subGroups,
        links: raw.links,
        linksBySubGroup,
    };
}

/** POST …/webapi/navigation/tree — FN Django SSOT; COM fallback for legacy. */
export async function fetchNavigationTree(): Promise<ScreenNavigationTree> {
    if (cachedTree) {
        return cachedTree;
    }

    if (inflightRequest) {
        return inflightRequest;
    }

    if (typeof globalThis === 'undefined' || !('fetch' in globalThis)) {
        return EMPTY_TREE;
    }

    inflightRequest = (async () => {
        const primary = resolvePrimaryNavWebAppId();
        const candidates: WebAppId[] =
            primary === NAV_FALLBACK_WEBAPP_ID
                ? [primary]
                : [primary, NAV_FALLBACK_WEBAPP_ID];

        for (const webAppId of candidates) {
            try {
                const raw = await fetchTreeFromWebApp(webAppId);
                if (raw?.masters?.length) {
                    const tree = normalizeNavigationTree(raw);
                    cachedTree = tree;
                    return tree;
                }
            } catch {
                /* try next webapp */
            }
        }

        return EMPTY_TREE;
    })().finally(() => {
        inflightRequest = null;
    });

    return inflightRequest;
}

export function clearNavigationTreeCache(): void {
    cachedTree = null;
    inflightRequest = null;
}
