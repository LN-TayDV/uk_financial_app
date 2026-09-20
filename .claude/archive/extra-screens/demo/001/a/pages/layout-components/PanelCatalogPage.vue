<script lang="ts" setup>
import {computed} from 'vue';
import CatalogPageLayout from '@view/demo/001/a/pages/_shared/CatalogPageLayout.vue';
import CatalogDemoResult from '@view/demo/001/a/pages/_shared/CatalogDemoResult.vue';

/** sample/component/panel/panel.xhtml based on */
defineOptions({name: 'PanelCatalogPage'});

const vueUsage = `<div class="demo-panel-wrap">
 <nts-panel direction="right" :width="220">
 <p>Panel content</p>
 </nts-panel>
</div>`;

const resultRows = computed(() => [{label: 'status', value: '—'}]);

</script>

<template>
    <CatalogPageLayout :vue-usage="vueUsage">
        <template #demo>
            <div class="catalog-ts-api-gallery">
                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Panel</h3>
                    </header>
                    <div class="catalog-ts-api-card__body">
                        <p class="hint">Panel bên có thể thu gọn (direction: right)</p>
                        <div class="demo-panel-wrap">
                            <nts-panel :width="220" direction="right">
                                <p>Nội dung panel — hiển thị chi tiết master và thông tin bổ sung.</p>
                            </nts-panel>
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
