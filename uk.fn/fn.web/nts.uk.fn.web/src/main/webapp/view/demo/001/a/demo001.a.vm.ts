/**
 * demo/001/a — UK Vue Component Catalog
 */
import {Bean, ScreenModel} from '@common/screen';
import {computed, nextTick, ref, watch} from 'vue';
import {getErrors, resetModalErrorsScope} from 'nts.uk.vue.web';

import './demo001.a.style.scss';

import {initDemoCatalogRuntime} from '@view/demo/001/a/catalog/bootstrap/demo-catalog-runtime';
import {isFinLayoutNavItem} from '@view/demo/001/a/catalog/shared/catalog-fin-layout-preview';
import {
    type DemoCatalogState,
    provideDemoCatalogState,
    reprovideDemoCatalogState
} from '@view/demo/001/a/catalog/bootstrap/catalog-state';
import {provideCatalogNavigate} from '@view/demo/001/a/catalog/bootstrap/use-catalog-navigate';
import {provideCatalogContext} from '@view/demo/001/a/catalog/shared/use-catalog-context';
import {catalogPageComponents} from '@view/demo/001/a/pages/catalog-page-registry';
import {
    catalogNavDefaultExpanded,
    catalogNavGroups,
    type CatalogNavItem,
    findCatalogNavGroupByItemId,
    findCatalogNavItemById,
    flattenCatalogNavItems,
} from '@view/demo/001/a/catalog/shared/catalog-nav-config';

@Bean({
    screenId: 'DEMO001_A',
    path: 'demo/001/a',
    /** index.vue 自前 shell（mega menu 付き）— ScreenLayout で二重 header になるため無効 */
    layout: false,
})
export class Demo001A extends ScreenModel {
    // ── ナビ ─────────────────────────────────────────────────

    readonly catalogNavGroups = catalogNavGroups;

    readonly activeNavId = ref('catalog');
    readonly activePageId = ref('overview');
    readonly activeNavItem = ref<CatalogNavItem | null>(findCatalogNavItemById('catalog') ?? null);
    readonly expandedGroupIds = ref<Set<string>>(new Set(catalogNavDefaultExpanded));
    readonly navFlash = ref(false);
    readonly finLayoutModalOpen = ref(false);
    readonly finLayoutModalNavId = ref<string | null>(null);

    readonly workspaceRef = ref<{
        scrollMainTo: (id: string) => void;
        scrollMainToTop: (b?: ScrollBehavior) => void;
    } | null>(null);
    readonly catalogActiveComponent = computed(
        () => catalogPageComponents[this.activePageId.value] ?? null,
    );
    readonly catalogShowShell = computed(() => !!this.catalogActiveComponent.value);
    readonly errorDialogErrors = computed(() => getErrors().displayErrors.value);
    /** Khởi tạo sẵn — bindProviders gán ref catalogState; vmModel không gặp undefined */
    errorDialogOpen = ref(false);
    private catalogState!: DemoCatalogState;

    // ── コンテンツ ───────────────────────────────────────────
    private catalogLifecycleBound = false;

    toggleNavGroup(groupId: string): void {
        const next = new Set(this.expandedGroupIds.value);
        if (next.has(groupId)) {
            next.delete(groupId);
        } else {
            next.add(groupId);
        }
        this.expandedGroupIds.value = next;
    }

    // ── エラー dialog ─────────────────────────────────────────

    expandAllNavGroups(): void {
        this.expandedGroupIds.value = new Set(catalogNavGroups.map((g) => g.id));
    }

    collapseAllNavGroups(): void {
        this.expandedGroupIds.value = new Set<string>();
    }

    onNavSelect(item: CatalogNavItem): void {
        if (this.finLayoutModalOpen.value) {
            return;
        }

        if (isFinLayoutNavItem(item)) {
            this.activeNavId.value = item.id;
            this.activeNavItem.value = item;
            const group = findCatalogNavGroupByItemId(item.id);
            if (group) {
                this.expandedGroupIds.value = new Set([...this.expandedGroupIds.value, group.id]);
            }
            this.finLayoutModalNavId.value = item.id;
            this.finLayoutModalOpen.value = true;
            return;
        }

        this.finLayoutModalOpen.value = false;
        this.finLayoutModalNavId.value = null;

        this.activeNavId.value = item.id;
        this.activeNavItem.value = item;
        this.activePageId.value = item.pageId;

        const group = findCatalogNavGroupByItemId(item.id);
        if (group) {
            this.expandedGroupIds.value = new Set([...this.expandedGroupIds.value, group.id]);
        }

        this.navFlash.value = true;
        void nextTick(() => {
            this.workspaceRef.value?.scrollMainToTop('auto');
            // Chỉ scroll anchor trong cùng trang — đổi page không gọi scroll (tránh layout nhảy)
            if (item.anchorId && item.anchorId !== item.pageId) {
                this.scrollMainTo(item.anchorId);
            }
            window.setTimeout(() => {
                this.navFlash.value = false;
            }, 1200);
        });
    }

    // ── lifecycle ────────────────────────────────────────────

    scrollTo(targetId: string): void {
        const item = findCatalogNavItemById(targetId);
        if (item) {
            this.onNavSelect(item);
            return;
        }
        const sectionItem = flattenCatalogNavItems().find((entry) => entry.pageId === targetId);
        if (sectionItem) {
            this.onNavSelect(sectionItem);
            return;
        }
        this.scrollMainTo(targetId);
    }

    setupView(): void {
        this.bindProviders();
    }

    async init(): Promise<void> {
        await initDemoCatalogRuntime();
    }

    mount(): void {
        resetModalErrorsScope();
        this.restoreNavFromQuery();
    }

    // ── 内部処理 ─────────────────────────────────────────────

    destroy(): void {
    }

    /** provide / inject — Vue setup 内で毎回 provide、lifecycle は 1 回だけ */
    private bindProviders(): void {
        if (!this.catalogState) {
            this.catalogState = provideDemoCatalogState();
            this.errorDialogOpen = this.catalogState.errorDialogOpen;
        } else {
            reprovideDemoCatalogState(this.catalogState);
            this.errorDialogOpen = this.catalogState.errorDialogOpen;
        }

        provideCatalogContext({
            activeNavItem: this.activeNavItem,
            activePageId: this.activePageId,
        });
        provideCatalogNavigate((targetId) => this.scrollTo(targetId));

        if (this.catalogLifecycleBound) {
            return;
        }
        this.catalogLifecycleBound = true;

        // サイドメニュー切替 — 前ページのエラーを除去（現ページで validate した分のみ再表示）
        watch(this.activePageId, () => {
            this.catalogState.resetErrorsForNavChange();
        });

        // fin-layout モーダル — 親 function-bar の c-error が前ページ分を拾わないよう
        watch(this.finLayoutModalOpen, (open) => {
            if (open) {
                this.catalogState.resetErrorsForNavChange();
            }
        });
    }

    private restoreNavFromQuery(): void {
        const navId = new URLSearchParams(window.location.search).get('nav');
        if (!navId) {
            return;
        }
        const item = findCatalogNavItemById(navId);
        if (item) {
            this.onNavSelect(item);
        }
    }

    private scrollMainTo(targetId: string): void {
        void nextTick(() => {
            this.workspaceRef.value?.scrollMainTo(targetId);
        });
    }
}
