<script lang="ts" setup>
/** sample/component/sortable/index.xhtml based on */
import {computed, ref} from 'vue';
import CatalogPageLayout from '@view/demo/001/a/pages/_shared/CatalogPageLayout.vue';
import CatalogDemoResult from '@view/demo/001/a/pages/_shared/CatalogDemoResult.vue';

defineOptions({name: 'SortableCatalogPage'});

const items = ref(['FieldA', 'FieldB', 'FieldC', 'FieldD']);
const enabled = ref(true);

const vueUsage = `import { ref } from 'vue';

const items = ref(['FieldA', 'FieldB']);
const enabled = ref(true);

<nts-sortable :options="{ data: items, isEnabled: enabled }">
 <template #default="{ item }">
 <div class="sort-item">{{ item }}</div>
 </template>
</nts-sortable>`;

const resultRows = computed(() => [
    {label: 'items', value: JSON.stringify(items.value)},
    {label: 'enabled', value: String(enabled.value)},
]);
</script>

<template>
    <CatalogPageLayout :vue-usage="vueUsage">
        <template #demo>
            <div class="catalog-ts-api-gallery">
                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Sortable</h3>
                    </header>
                    <div class="catalog-ts-api-card__body">
                        <nts-checkbox v-model="enabled" text="Bật kéo thả"/>
                        <div class="drag-panel">
                            <nts-sortable :options="{ data: items, isEnabled: enabled }">
                                <template #default="{ item }">
                                    <div class="sort-item form-group item-classification">
                                        {{ item }}
                                    </div>
                                </template>
                            </nts-sortable>
                        </div>
                    </div>
                </article>
            </div>
        </template>

        <template #result>
            <CatalogDemoResult :rows="resultRows"/>
        </template>
    </CatalogPageLayout>
</template>
