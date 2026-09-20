/**
 * Kiá»ƒu ref Vue SFC â€EIntelliJ / Volar (resolve defineExpose)
 * Khá»›p import path (@/ alias)
 */
import type {DefineComponent} from 'vue';
import type {NtsGridListExpose} from '@/vue/grid/grid-list-api';
import type {NtsTGridExpose} from '@/vue/tgrid/api/tGridApi';
import type {NtsGridOptions} from '@/vue/tgrid/adapter/types';

type ExposedComponent<TExpose extends object> = DefineComponent<object, object, unknown> & TExpose;

declare module '@/vue/grid/NtsGridList.vue' {
    const component: ExposedComponent<NtsGridListExpose>;
    export default component;
}

declare module './NtsGridList.vue' {
    const component: ExposedComponent<NtsGridListExpose>;
    export default component;
}

declare module '../grid/NtsGridList.vue' {
    const component: ExposedComponent<NtsGridListExpose>;
    export default component;
}

declare module '../../grid/NtsGridList.vue' {
    const component: ExposedComponent<NtsGridListExpose>;
    export default component;
}

declare module '@/vue/tgrid/NtsTGrid.vue' {
    const component: ExposedComponent<NtsTGridExpose>;
    export default component;
}

declare module '@/vue/grid/NtsGrid.vue' {
    const component: DefineComponent<{ options: NtsGridOptions }, object, unknown>;
    export default component;
}

export {};
