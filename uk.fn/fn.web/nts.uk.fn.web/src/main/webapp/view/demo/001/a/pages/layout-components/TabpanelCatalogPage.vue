<script lang="ts" setup>
/** sample/component/tabpanel/tabpanel.xhtml based on */
import {computed, ref} from 'vue';
import CatalogPageLayout from '@view/demo/001/a/pages/_shared/CatalogPageLayout.vue';
import CatalogDemoResult from '@view/demo/001/a/pages/_shared/CatalogDemoResult.vue';

defineOptions({name: 'TabpanelCatalogPage'});

const activeTab = ref('t1');
const tabs = [
    {id: 't1', title: 'tabs1'},
    {id: 't2', title: 'tabs2'},
    {id: 't3', title: 'tabs3'},
];

const vueUsage = `<nts-tab-panel v-model="activeTab" :data-source="tabs" direction="horizontal">
  <div v-show="activeTab === 't1'">Tab 1 content</div>
  <div v-show="activeTab === 't2'">Tab 2 content</div>
</nts-tab-panel>

<nts-tab-panel v-model="activeTab" :data-source="tabs" direction="vertical">...</nts-tab-panel>`;

const resultRows = computed(() => [
    {label: 'activeTab', value: String(activeTab.value ?? '—')},
]);

</script>

<template>
    <CatalogPageLayout :vue-usage="vueUsage">
        <template #demo>
            <div class="catalog-ts-api-gallery">
                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Ngang</h3>
                    </header>
                    <div class="catalog-ts-api-card__body">
                        <nts-tab-panel v-model="activeTab" :data-source="tabs" direction="horizontal">
                            <div v-show="activeTab === 't1'">Nội dung tab 1</div>
                            <div v-show="activeTab === 't2'">Nội dung tab 2</div>
                            <div v-show="activeTab === 't3'">Nội dung tab 3</div>
                        </nts-tab-panel>
                        <code>active: {{ activeTab }}</code>
                    </div>
                </article>

                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Dọc</h3>
                    </header>
                    <div class="catalog-ts-api-card__body">
                        <nts-tab-panel v-model="activeTab" :data-source="tabs" direction="vertical">
                            <div v-show="activeTab === 't1'">Tab dọc 1</div>
                            <div v-show="activeTab === 't2'">Tab dọc 2</div>
                            <div v-show="activeTab === 't3'">Tab dọc 3</div>
                        </nts-tab-panel>
                    </div>
                </article>
            </div>
        </template>

        <template #result>
            <CatalogDemoResult :rows="resultRows"/>
        </template>
    </CatalogPageLayout>
</template>
