<script lang="ts" setup>
/**
 * Usage / API tabs — Vue only (catalog/docs-vue)
 */
import {computed} from 'vue';
import CatalogDocTabs from './CatalogDocTabs.vue';
import {useCatalogContext} from './use-catalog-context';
import {useCatalogPageSupplement} from './catalog-page-supplement';

defineOptions({name: 'CatalogUkDocTabs'});

const vueDocModules = import.meta.glob('../docs-vue/*.json', {
    eager: true,
    import: 'default',
}) as Record<string, { usageHtml?: string; apiHtml?: string }>;

const {activePageId} = useCatalogContext();
const supplement = useCatalogPageSupplement();

const doc = computed(() => {
    const pageId = activePageId.value;
    const key = Object.keys(vueDocModules).find((k) => k.replace(/\\/g, '/').endsWith(`/${pageId}.json`));
    return key ? vueDocModules[key] : null;
});

const usageHtml = computed(() => {
    const parts: string[] = [];
    const inline = supplement?.vueUsage?.value?.trim();
    if (inline) {
        parts.push('<h2>Vue Usage</h2>');
        parts.push(`<pre class="catalog-code-block">${escapeHtml(inline)}</pre>`);
    }
    if (doc.value?.usageHtml) {
        parts.push(doc.value.usageHtml);
    }
    return parts.join('\n');
});

const apiHtml = computed(() => {
    const inline = supplement?.vueApi?.value?.trim();
    if (inline) return inline;
    return doc.value?.apiHtml ?? '';
});

const hasDocs = computed(() => !!(usageHtml.value || apiHtml.value));

function escapeHtml(text: string): string {
    return text
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');
}
</script>

<template>
    <div v-if="hasDocs" class="catalog-uk-docs">
        <CatalogDocTabs>
            <template #usage>
                <div v-if="usageHtml" class="catalog-uk-doc-html" v-html="usageHtml"/>
                <p v-else class="hint">No usage document</p>
            </template>
            <template #api>
                <div v-if="apiHtml" class="catalog-uk-doc-html" v-html="apiHtml"/>
                <p v-else class="hint">No API document</p>
            </template>
        </CatalogDocTabs>
    </div>
</template>
