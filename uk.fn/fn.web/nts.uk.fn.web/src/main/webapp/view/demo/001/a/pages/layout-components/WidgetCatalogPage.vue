<script lang="ts" setup>
import {computed, ref} from 'vue';
import {NtsWidgetTitle} from 'nts.uk.vue.web';
import CatalogPageLayout from '@view/demo/001/a/pages/_shared/CatalogPageLayout.vue';
import CatalogDemoResult from '@view/demo/001/a/pages/_shared/CatalogDemoResult.vue';

/** sample/component/widget/index.xhtml based on */
defineOptions({name: 'WidgetCatalogPage'});

const widgetTitle = ref('Tiêu đề mục widget');

const vueUsage = `<widget id="my-widget" title="Widget">
  <widget-content :default-height="140" widget-id="my-widget">...</widget-content>
</widget>

<!-- NtsWidgetTitle — グローバルタグなし、named import -->
<NtsWidgetTitle text="Section title" />`;

const resultRows = computed(() => [{label: 'widgetTitle', value: widgetTitle.value}]);

</script>

<template>
    <CatalogPageLayout :vue-usage="vueUsage">
        <template #demo>
            <div class="catalog-ts-api-gallery">
                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Widget</h3>
                    </header>
                    <div class="catalog-ts-api-card__body">
                        <p class="hint">
                            <code>widget</code> = container / <code>widget-content</code> = phần thân có thể đổi kích
                            thước (mẫu KTG classic)
                        </p>
                        <NtsWidgetTitle :text="widgetTitle"/>
                        <widget id="catalog-widget" class="catalog-widget-demo" title="Widget">
                            <widget-content :default-height="140" widget-id="catalog-widget">
                                <div>
                                    <p>widget / Mẫu nội dung widget-content.</p>
                                    <p>Kéo cạnh dưới để đổi chiều cao.</p>
                                </div>
                            </widget-content>
                        </widget>
                        <nts-form-label text="NtsWidgetTitle text"/>
                        <nts-text-editor v-model="widgetTitle" :constraint="{ max: 40 }"/>
                    </div>
                </article>
            </div>
        </template>

        <template #result>
            <CatalogDemoResult :rows="resultRows"/>
        </template>
    </CatalogPageLayout>
</template>
