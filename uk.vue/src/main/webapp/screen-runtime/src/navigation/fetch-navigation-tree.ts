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
 * Mega menu group order â€” NAV-001 / HOME-NAV-SIMPLICITY-P0 / N2
 * HOME â†’ CF â†’ APAR â†’ CFO â†’ DATA â†’ GOV â†’ SYS â†’ FORM â†’ FUNC â†’ SIIF
 */
const GROUP_ORDER: readonly string[] = [
    'Trang chá»§',
    'DÃ²ng tiá»n',
    'CÃ´ng ná»£',
    'PhÃ¢n tÃ­ch CFO',
    'Nguá»“n dá»¯ liá»‡u',
    'Chá»‘t sá»‘ & tuÃ¢n thá»§',
    'MÃ´ hÃ¬nh CBM',
    'Doanh nghiá»‡p nhá»',
    'Há»‡ thá»‘ng',
    'CÃ´ng thá»©c',
    'MÃ¡y tÃ­nh cÃ´ng thá»©c',
    'Rá»§i ro Äáº§u tÆ° Quá»‘c gia (thÄƒm dÃ²)',
];

/**
 * Navigation tree webapp resolution:
 * - Primary: FN (`location.currentAppId` â†’ usually `fn`) â€” SSOT Django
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
        if (g.title === 'CÃ´ng thá»©c tÃ i chÃ­nh') {
            return {...g, title: 'MÃ¡y tÃ­nh cÃ´ng thá»©c'};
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

/** POST â€¦/webapi/navigation/tree â€” FN Django SSOT; COM fallback for legacy. */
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
