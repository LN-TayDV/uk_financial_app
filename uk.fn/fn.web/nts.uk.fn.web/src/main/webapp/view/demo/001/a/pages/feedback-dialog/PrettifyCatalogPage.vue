<script lang="ts" setup>
import {computed} from 'vue';
import CatalogPageLayout from '@view/demo/001/a/pages/_shared/CatalogPageLayout.vue';
import CatalogDemoResult from '@view/demo/001/a/pages/_shared/CatalogDemoResult.vue';

/** prettify / markdown — NtsPrettify.vue */
defineOptions({name: 'PrettifyCatalogPage'});

const vueUsage = `<nts-prettify code="const x = 1;" lang="js" />

<nts-prettify markdown content="# Title&#10;**Bold** text" />`;

const resultRows = computed(() => [{label: 'status', value: '—'}]);

</script>

<template>
    <CatalogPageLayout :vue-usage="vueUsage">
        <template #demo>
            <div class="catalog-ts-api-gallery">
                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Prettify</h3>
                    </header>
                    <div class="catalog-ts-api-card__body">
                        <p class="hint"><code>nts-prettify</code> — hiển thị code / Markdown đơn giản</p>
                        <nts-prettify code="const x = 1;&#10;console.log(x);" lang="js"/>
                        <nts-prettify content="# Heading &#10;**Bold** markdownstyle display" markdown/>
                    </div>
                </article>
            </div>
        </template>

        <template #result>
            <CatalogDemoResult :rows="resultRows"/>
        </template>
    </CatalogPageLayout>
</template>
