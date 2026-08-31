<script lang="ts" setup>
/** sample/component/radioboxgroup/radioboxgroup.xhtml based on */
import {computed, ref} from 'vue';
import CatalogPageLayout from '@view/demo/001/a/pages/_shared/CatalogPageLayout.vue';
import CatalogDemoResult from '@view/demo/001/a/pages/_shared/CatalogDemoResult.vue';

defineOptions({name: 'RadioBoxGroupCatalogPage'});

const selected = ref('g1');
const options = [
    {id: 'g1', title: 'groupA'},
    {id: 'g2', title: 'groupB'},
    {id: 'g3', title: 'groupC'},
];

const vueUsage = `<nts-radio-box-group
 v-model="selected"
 :options="rows"
 options-value="code"
 options-text="name"
 :enable="enable"
/>`;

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
                        <h3 class="catalog-ts-api-card__title">Radio Box Group</h3>
                    </header>
                    <div class="catalog-ts-api-card__body">
                        <h3>Ngang</h3>
                        <nts-radio-box-group
                            v-model="selected"
                            :options="options"
                            direction="horizontal"
                        />
                        <code>value: {{ selected }}</code>

                        <h3>Dọc</h3>
                        <nts-radio-box-group
                            v-model="selected"
                            :options="options"
                            direction="vertical"
                        />
                    </div>
                </article>
            </div>
        </template>

        <template #result>
            <CatalogDemoResult :rows="resultRows"/>
        </template>
    </CatalogPageLayout>
</template>
