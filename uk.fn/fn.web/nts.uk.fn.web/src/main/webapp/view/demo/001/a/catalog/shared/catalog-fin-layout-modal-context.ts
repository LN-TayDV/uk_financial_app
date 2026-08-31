/**
 * モーダルプレビュー中 — CatalogPageLayout へ snippet を inject
 */
import {inject, type InjectionKey, provide, type Ref, ref} from 'vue';

const CATALOG_FIN_LAYOUT_MODAL_USAGE: InjectionKey<Ref<string | undefined>> = Symbol(
    'catalogFinLayoutModalUsage',
);

export function provideFinLayoutModalUsage(usage: string): void {
    provide(CATALOG_FIN_LAYOUT_MODAL_USAGE, ref(usage));
}

export function useFinLayoutModalUsage(): Ref<string | undefined> | undefined {
    return inject(CATALOG_FIN_LAYOUT_MODAL_USAGE, undefined);
}
