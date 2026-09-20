<script lang="ts" setup>
/**
 * Vue catalog page shell — nội dung phẳng (không lồng panel DEMO/Code)
 */
import {computed, toRef} from 'vue';
import {catalogI18nVi} from '@view/demo/001/a/catalog/i18n/catalog-i18n-vi';
import CatalogCodeBlock from '@view/demo/001/a/catalog/shared/CatalogCodeBlock.vue';
import {useFinLayoutModalUsage} from '@view/demo/001/a/catalog/shared/catalog-fin-layout-modal-context';
import {provideCatalogPageSupplement} from '@view/demo/001/a/catalog/shared/catalog-page-supplement';

defineOptions({name: 'CatalogPageLayout'});

const t = catalogI18nVi.layout;

const props = withDefaults(
    defineProps<{
        vueUsage?: string;
        modalUsage?: string;
        builtInDocsOnly?: boolean;
        showReload?: boolean;
    }>(),
    {builtInDocsOnly: false, showReload: false},
);

const emit = defineEmits<{
    reload: [];
}>();

const injectedModalUsage = useFinLayoutModalUsage();

const modalUsageText = computed(
    () => props.modalUsage?.trim() || injectedModalUsage?.value?.trim() || '',
);

provideCatalogPageSupplement({
    vueUsage: toRef(() => props.vueUsage),
    builtInDocsOnly: computed(() => props.builtInDocsOnly),
});
</script>

<template>
    <div class="catalog-page-layout">
        <div class="catalog-page-layout__main">
            <slot name="demo"/>
        </div>

        <section v-if="vueUsage?.trim()" class="catalog-section catalog-section--code">
            <h3 class="catalog-section__title">{{ t.codeSnippet }}</h3>
            <CatalogCodeBlock :code="vueUsage.trim()" :label="t.snippetLabel" lang="vue"/>
        </section>

        <section v-if="modalUsageText" class="catalog-section catalog-section--code">
            <h3 class="catalog-section__title">{{ t.modalUsage }}</h3>
            <CatalogCodeBlock :code="modalUsageText" label="nts-modal" lang="vue"/>
        </section>

        <section v-if="$slots.result" class="catalog-section catalog-section--result">
            <h3 class="catalog-section__title">{{ t.result }}</h3>
            <slot name="result"/>
        </section>

        <section v-if="$slots.options" class="catalog-section catalog-section--options">
            <h3 class="catalog-section__title">{{ t.options }}</h3>
            <slot name="options"/>
            <button
                v-if="showReload"
                class="large demo-btn proceed catalog-reload-btn"
                type="button"
                @click="emit('reload')"
            >
                {{ t.reloadComponent }}
            </button>
        </section>
    </div>
</template>
