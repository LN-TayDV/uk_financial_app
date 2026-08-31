<script lang="ts" setup>
/** Placeholder for items not yet migrated — links to implemented common demos */
import {computed} from 'vue';
import {catalogPageComponents} from '@view/demo/001/a/pages/catalog-page-registry';
import {flattenCatalogNavItems} from './catalog-nav-config';

defineOptions({name: 'CatalogPlaceholderPage'});

const props = defineProps<{
    label: string;
    ukPath?: string;
}>();

/** Sample menu entries that already have a catalog page */
const implementedSamples = computed(() => {
    const ids = new Set(Object.keys(catalogPageComponents));
    return flattenCatalogNavItems().filter((item) => ids.has(item.pageId)).slice(0, 12);
});
</script>

<template>
    <section class="catalog-placeholder catalog-page-body">
        <h2>{{ label }}</h2>
        <p class="catalog-placeholder-lead">
            This item is not implemented as a uk.fn business screen yet. A shared Vue demo is not available.
        </p>
        <note v-if="ukPath">
            <b>See UK documentation:</b><br/>
            <code>view/{{ ukPath }}</code>
        </note>

        <div class="catalog-placeholder-implemented">
            <h3>Implemented common demos</h3>
            <p class="hint">Pick one from the side menu below.</p>
            <ul class="catalog-placeholder-links">
                <li v-for="item in implementedSamples" :key="item.id">
                    <code>{{ item.pageId }}</code> — {{ item.label }}
                </li>
            </ul>
        </div>
    </section>
</template>
