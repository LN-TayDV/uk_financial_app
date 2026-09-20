import type { ScreenNavigationTree } from './screen-navigation.types';

/** Gá»™p navigation/tree tá»« nhiá»u webapp */
export function mergeNavigationTrees(trees: ScreenNavigationTree[]): ScreenNavigationTree {
    const masters = [];
    const groups = [];
    const subGroups = [];
    const links = [];
    const linksBySubGroup: Record<string, string[]> = {};

    for (const tree of trees) {
        if (!tree) {
            continue;
        }
        masters.push(...(tree.masters ?? []));
        groups.push(...(tree.groups ?? []));
        subGroups.push(...(tree.subGroups ?? []));
        links.push(...(tree.links ?? []));
        for (const [sgId, linkIds] of Object.entries(tree.linksBySubGroup ?? {})) {
            if (!linksBySubGroup[sgId]) {
                linksBySubGroup[sgId] = [];
            }
            linksBySubGroup[sgId].push(...linkIds);
        }
    }

    return { masters, groups, subGroups, links, linksBySubGroup };
}
