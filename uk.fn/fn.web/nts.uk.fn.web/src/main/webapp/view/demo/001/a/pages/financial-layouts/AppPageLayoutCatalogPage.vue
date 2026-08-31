<script lang="ts" setup>
/** app-page-layout — default content layout for financial screens */
import {computed, ref} from 'vue';
import CatalogPageLayout from '@view/demo/001/a/pages/_shared/CatalogPageLayout.vue';
import CatalogDemoResult from '@view/demo/001/a/pages/_shared/CatalogDemoResult.vue';

defineOptions({name: 'AppPageLayoutCatalogPage'});

const name = ref('Mẫu');
const maxWidth = ref(960);

const vueUsage = `<app-page-layout
 title="Account inquiry"
 subtitle="One title + one form or grid"
 eyebrow="Inquiry"
 :max-width="960"
>
 <section class="uk-app-form-section">
   <nts-form-label text="Parameter name" />
   <nts-text-editor v-model="name" />
 </section>
</app-page-layout>`;

const resultRows = computed(() => [
    {label: 'name', value: name.value},
    {label: 'maxWidth', value: String(maxWidth.value)},
]);
</script>

<template>
    <CatalogPageLayout :vue-usage="vueUsage">
        <template #demo>
            <div id="app-page-layout" class="catalog-ts-api-gallery">
                <article class="catalog-ts-api-card catalog-ts-api-card--layout-live">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Trang chuẩn</h3>
                        <span class="catalog-i18n-card__desc">Mặc định cho màn tra cứu và bảo trì</span>
                    </header>
                    <div class="catalog-ts-api-card__body catalog-ts-api-card__body--layout-live">
                        <app-page-layout
                            :max-width="maxWidth"
                            eyebrow="Master data"
                            scroll-host
                            subtitle="Tiêu đề màn + một form hoặc grid"
                            title="Bảo trì tham số"
                        >
                            <section class="uk-app-form-section">
                                <nts-form-label text="Tên tham số"/>
                                <nts-text-editor v-model="name"/>
                                <p class="uk-app-hint">
                                    Ví dụ production:
                                    <code>view/ffr/001/a/index.vue</code>
                                </p>
                            </section>
                        </app-page-layout>
                    </div>
                </article>
            </div>
        </template>

        <template #options>
            <label>
                maxWidth
                <input v-model.number="maxWidth" max="1200" min="640" step="40" type="number"/>
            </label>
        </template>

        <template #result>
            <CatalogDemoResult :rows="resultRows"/>
        </template>
    </CatalogPageLayout>
</template>
