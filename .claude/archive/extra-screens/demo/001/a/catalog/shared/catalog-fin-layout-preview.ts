/**
 * Financial Layouts — catalog モーダル用プレビュー定義（demo/001/b〜o と同型）
 */
import type {Component} from 'vue';
import AppPageLayoutCatalogPage from '@view/demo/001/a/pages/financial-layouts/AppPageLayoutCatalogPage.vue';
import AppWorkspaceLayoutCatalogPage from '@view/demo/001/a/pages/financial-layouts/AppWorkspaceLayoutCatalogPage.vue';
import LayoutPatternsCatalogPage from '@view/demo/001/a/pages/financial-layouts/LayoutPatternsCatalogPage.vue';
import ScreenLayoutCatalogPage from '@view/demo/001/a/pages/financial-layouts/ScreenLayoutCatalogPage.vue';
import type {CatalogNavItem} from './catalog-types';

export type FinLayoutPreviewEntry = {
    component: Component;
    section?: string;
};

/** nav item id → プレビューコンポーネント */
const FIN_LAYOUT_PREVIEW_BY_NAV_ID: Record<string, FinLayoutPreviewEntry> = {
    'fin-screen-layout': {component: ScreenLayoutCatalogPage},
    'fin-app-page-layout': {component: AppPageLayoutCatalogPage},
    'fin-app-workspace-layout': {component: AppWorkspaceLayoutCatalogPage},
    'fin-layout-guide': {component: LayoutPatternsCatalogPage, section: 'layout-patterns'},
    'fin-inquiry-layout': {component: LayoutPatternsCatalogPage, section: 'layout-inquiry'},
    'fin-list-detail': {component: LayoutPatternsCatalogPage, section: 'layout-list-detail'},
    'fin-tabbed-detail': {component: LayoutPatternsCatalogPage, section: 'layout-tabbed-detail'},
    'fin-summary-board': {component: LayoutPatternsCatalogPage, section: 'layout-summary'},
    'fin-report-viewer': {component: LayoutPatternsCatalogPage, section: 'layout-report'},
    'fin-master-entry': {component: LayoutPatternsCatalogPage, section: 'layout-form'},
    'fin-work-page': {component: LayoutPatternsCatalogPage, section: 'layout-work'},
    'fin-approval': {component: LayoutPatternsCatalogPage, section: 'layout-approval'},
    'fin-compare': {component: LayoutPatternsCatalogPage, section: 'layout-compare'},
    'fin-metric-strip': {component: LayoutPatternsCatalogPage, section: 'layout-metric-strip'},
};

export function isFinLayoutNavItem(item: CatalogNavItem): boolean {
    return !!item.linkedScreenId && !!FIN_LAYOUT_PREVIEW_BY_NAV_ID[item.id];
}

export function resolveFinLayoutPreview(navItemId: string): FinLayoutPreviewEntry | null {
    return FIN_LAYOUT_PREVIEW_BY_NAV_ID[navItemId] ?? null;
}
