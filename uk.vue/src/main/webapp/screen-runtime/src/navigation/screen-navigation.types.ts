/**
 * Header mega menu — master (☰) → group (tab) → subGroup (column) → program link
 */
export type ScreenNavigationMasterDef = {
    id: string;
    title: string;
};

export type ScreenNavigationGroupDef = {
    id: string;
    masterId: string;
    title: string;
};

export type ScreenNavigationSubGroupDef = {
    id: string;
    groupId: string;
    title: string;
};

export type ScreenNavigationLink = {
    id: string;
    label: string;
    path?: string;
    badge?: string;
};

export type ScreenNavigationTree = {
    masters: ScreenNavigationMasterDef[];
    groups: ScreenNavigationGroupDef[];
    subGroups: ScreenNavigationSubGroupDef[];
    links: ScreenNavigationLink[];
    linksBySubGroup: Record<string, string[]>;
};
