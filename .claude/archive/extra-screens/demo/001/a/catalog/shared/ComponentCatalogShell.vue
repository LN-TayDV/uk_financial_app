<script lang="ts" setup>
/**
 * Vue Catalogsharedlayout
 * Demo + Vue Usage + Usage/API
 */
import {computed} from 'vue';
import {catalogI18nVi, catalogPageSubtitleVi} from '@view/demo/001/a/catalog/i18n/catalog-i18n-vi';
import CatalogVueGuide from './CatalogVueGuide.vue';
import {useCatalogContext} from './use-catalog-context';
import {catalogPageMeta} from './catalog-nav-config';

defineOptions({name: 'ComponentCatalogShell'});

const props = withDefaults(
    defineProps<{
        titleEn?: string;
    }>(),
    {},
);

const {activeNavItem} = useCatalogContext();

/** Trang có hướng dẫn riêng trong layout — ẩn CatalogVueGuide ở shell */
const BUILT_IN_DOCS_PAGE_IDS = new Set(['overview', 'fin-formula-calculator']);

const hideUkDocs = computed(() => {
    const pageId = activeNavItem.value?.pageId;
    return pageId != null && BUILT_IN_DOCS_PAGE_IDS.has(pageId);
});

const SCREEN_DOC_PAGE_IDS = new Set([
    'required-files',
    'screen-bean',
    'mvvm-dev-guide',
    'primitive-constraint',
    'screen-layout',
    'app-page-layout',
    'app-workspace-layout',
    'layout-patterns',
]);
const STYLE_DOC_PAGE_IDS = new Set(['style-stack', 'workspace-layout', 'uk-app-theme']);

const packageChip = computed(() => {
    const pageId = activeNavItem.value?.pageId;
    if (!pageId) return 'vue-ui';
    if (SCREEN_DOC_PAGE_IDS.has(pageId)) return '@common/screen';
    if (STYLE_DOC_PAGE_IDS.has(pageId)) return 'vue-ui/style';
    return 'vue-ui';
});

const pageId = computed(() => activeNavItem.value?.pageId ?? '');

const title = computed(() => {
    const item = activeNavItem.value;
    if (!item) return catalogI18nVi.shell.commonComponent;
    if (item.anchorId && item.anchorId !== item.pageId) {
        return item.label;
    }
    const meta = catalogPageMeta[item.pageId];
    return meta?.title ?? props.titleEn ?? item.label;
});

const subtitle = computed(() => {
    const meta = catalogPageMeta[pageId.value];
    return meta?.subtitleVi ?? catalogPageSubtitleVi(pageId.value) ?? catalogI18nVi.shell.subtitle;
});
</script>

<template>
    <div class="component-catalog-shell catalog-page-body">
        <div class="component-catalog-shell__head">
            <header class="catalog-page-header catalog-page-header--modern">
                <div class="catalog-page-header__row">
                    <span class="catalog-page-eyebrow">{{ catalogI18nVi.shell.eyebrow }}</span>
                    <span class="catalog-page-chip">{{ packageChip }}</span>
                </div>
                <h1 class="component-catalog-title">{{ title }}</h1>
                <p class="catalog-page-subtitle">{{ subtitle }}</p>
            </header>
        </div>
        <div class="component-catalog-shell__body app-workspace__scroll-host">
            <div class="component-catalog-demo">
                <slot/>
            </div>
            <CatalogVueGuide v-if="!hideUkDocs" :key="pageId"/>
        </div>
    </div>
</template>
