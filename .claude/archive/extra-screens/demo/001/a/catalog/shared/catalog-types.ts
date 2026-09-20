/** Vue Catalog nav and page meta types */
export type CatalogNavBadge = 'new' | 'update' | 'error';

export interface CatalogNavItem {
    /** Unique slug (nav selection key) */
    id: string;
    label: string;
    /** Vue page id to render (catalog-page-registry) */
    pageId: string;
    anchorId?: string;
    badge?: CatalogNavBadge;
    /** UK doc reference path */
    ukPath?: string;
    /** UK screenId có trong sync catalog — resolve URL qua catalogScreenUrl() */
    linkedScreenId?: string;
}

export interface CatalogNavSubGroup {
    id: string;
    title: string;
    items: CatalogNavItem[];
}

export interface CatalogNavGroup {
    id: string;
    title: string;
    /** subGroup cột trong popup sidebar — không khai báo thì 1 cột = title group */
    subGroups?: CatalogNavSubGroup[];
    /** flat items — dùng khi không có subGroups */
    items?: CatalogNavItem[];
}

/** Gom items của group (flat hoặc từ subGroups) */
export function catalogGroupItems(group: CatalogNavGroup): CatalogNavItem[] {
    if (group.subGroups?.length) {
        return group.subGroups.flatMap((sub) => sub.items);
    }
    return group.items ?? [];
}

export interface CatalogPageMeta {
    title: string;
    titleJa?: string;
    titleEn?: string;
    /** Mô tả ngắn tiếng Việt — hiển thị dưới tên component */
    subtitleVi?: string;
    ukPath?: string;
}

export interface CatalogDocTab {
    id: string;
    label: string;
}
