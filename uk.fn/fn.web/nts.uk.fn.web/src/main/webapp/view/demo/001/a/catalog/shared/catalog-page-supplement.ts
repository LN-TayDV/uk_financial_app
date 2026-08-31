/**
 * Catalog page supplement — UK docs rendered in shell before Vue Usage
 */
import {inject, type InjectionKey, provide, type Ref} from 'vue';

export type CatalogPageSupplement = {
    /** Vue template e.g. (shown in Usage tab) */
    vueUsage?: Ref<string | undefined>;
    /** Props / Events etc. (API tab; HTML allowed) */
    vueApi?: Ref<string | undefined>;
    /** When true, hide shell tabs (use in-page #docs) */
    builtInDocsOnly?: Ref<boolean>;
};

const CATALOG_PAGE_SUPPLEMENT: InjectionKey<CatalogPageSupplement> = Symbol('catalogPageSupplement');

export function provideCatalogPageSupplement(supplement: CatalogPageSupplement): void {
    provide(CATALOG_PAGE_SUPPLEMENT, supplement);
}

export function useCatalogPageSupplement(): CatalogPageSupplement | undefined {
    return inject(CATALOG_PAGE_SUPPLEMENT, undefined);
}
