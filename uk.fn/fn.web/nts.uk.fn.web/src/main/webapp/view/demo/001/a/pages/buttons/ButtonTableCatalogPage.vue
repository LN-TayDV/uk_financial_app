<script lang="ts" setup>
/** sample/functionwrap/buttontable/buttontable.xhtml based on */
import {computed, ref} from 'vue';
import CatalogPageLayout from '@view/demo/001/a/pages/_shared/CatalogPageLayout.vue';
import CatalogDemoResult from '@view/demo/001/a/pages/_shared/CatalogDemoResult.vue';

defineOptions({name: 'ButtonTableCatalogPage'});

const selected = ref('c4');
const cells = [
    {id: 'c1', label: '1Mon', row: 0, col: 0},
    {id: 'c2', label: '2Mon', row: 0, col: 1},
    {id: 'c3', label: '3Mon', row: 0, col: 2},
    {id: 'c4', label: '4Mon', row: 1, col: 0},
];

const vueUsage = `<nts-button-table v-model="value" :items="items" value-key="code" text-key="name" />`;

const resultRows = computed(() => [
    {label: 'selected', value: String(selected.value ?? '—')},
]);

</script>

<template>
    <CatalogPageLayout :vue-usage="vueUsage">
        <template #demo>
            <div class="catalog-ts-api-gallery">
                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Button Table</h3>
                    </header>
                    <div class="catalog-ts-api-card__body">
                        <p class="hint"><code>_buttontable.scss</code> — chọn ma trận T2–T6, v.v.</p>
                        <nts-table-button
                            v-model="selected"
                            :cells="cells"
                            :cols="3"
                            :rows="2"
                            :width="300"
                        />
                        <code>selected: {{ selected }}</code>
                    </div>
                </article>
            </div>
        </template>

        <template #result>
            <CatalogDemoResult :rows="resultRows"/>
        </template>
    </CatalogPageLayout>
</template>
