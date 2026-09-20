<script lang="ts" setup>
import {computed} from 'vue';
import CatalogPageLayout from '@view/demo/001/a/pages/_shared/CatalogPageLayout.vue';
import CatalogDemoResult from '@view/demo/001/a/pages/_shared/CatalogDemoResult.vue';

/** sample/component/legendbutton/legendbutton.xhtml based on */
defineOptions({name: 'LegendbuttonCatalogPage'});

const items = [
    {color: '#4a90d9', label: 'Đã commit'},
    {color: '#e8a838', label: 'Chưa commit'},
    {color: '#ccc', label: 'Ngoài phạm vi'},
];

const vueUsage = `<nts-legend-button :enable="enable">legendText</nts-legend-button>`;

const resultRows = computed(() => [{label: 'status', value: '—'}]);

</script>

<template>
    <CatalogPageLayout :vue-usage="vueUsage">
        <template #demo>
            <div class="catalog-ts-api-gallery">
                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Legendbutton</h3>
                    </header>
                    <div class="catalog-ts-api-card__body">
                        <p class="hint"><code>_legendbutton.scss</code> — popup chú thích</p>
                        <nts-legend-button :items="items"/>
                    </div>
                </article>
            </div>
        </template>

        <template #result>
            <CatalogDemoResult :rows="resultRows"/>
        </template>
    </CatalogPageLayout>
</template>
