/**
 * Catalog SPA context — propagate active menu item to child pages
 */
import {inject, type InjectionKey, provide, type Ref} from 'vue';
import type {CatalogNavItem} from './catalog-types';

export interface CatalogContext {
    activeNavItem: Ref<CatalogNavItem | null>;
    activePageId: Ref<string>;
}

const CATALOG_CONTEXT_KEY: InjectionKey<CatalogContext> = Symbol('catalogContext');

export function provideCatalogContext(ctx: CatalogContext): void {
    provide(CATALOG_CONTEXT_KEY, ctx);
}

export function useCatalogContext(): CatalogContext {
    const ctx = inject(CATALOG_CONTEXT_KEY);
    if (!ctx) {
        throw new Error('useCatalogContext: provideCatalogContext() was not called');
    }
    return ctx;
}
