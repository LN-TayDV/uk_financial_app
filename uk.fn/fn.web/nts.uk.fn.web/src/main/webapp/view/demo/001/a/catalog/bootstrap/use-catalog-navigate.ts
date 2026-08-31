/**
 * Catalog ページ内クロスリンク遷移（misc → jquery-ext など）
 */
import {inject, type InjectionKey, provide} from 'vue';

export type CatalogNavigateFn = (targetId: string) => void;

const CATALOG_NAVIGATE_KEY: InjectionKey<CatalogNavigateFn> = Symbol('catalogNavigate');

export function provideCatalogNavigate(fn: CatalogNavigateFn): void {
    provide(CATALOG_NAVIGATE_KEY, fn);
}

export function useCatalogNavigate(): CatalogNavigateFn {
    const fn = inject(CATALOG_NAVIGATE_KEY);
    if (!fn) {
        return () => {
            /* noop — root 未 provide 時 */
        };
    }
    return fn;
}
