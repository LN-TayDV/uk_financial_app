<script lang="ts" setup>
/** sample/component/imageeditor/imageeditor.xhtml based on */
import {computed, ref} from 'vue';
import CatalogPageLayout from '@view/demo/001/a/pages/_shared/CatalogPageLayout.vue';
import CatalogDemoResult from '@view/demo/001/a/pages/_shared/CatalogDemoResult.vue';

defineOptions({name: 'ImageeditorCatalogPage'});

const imageUrl = ref('');

const vueUsage = `<nts-image-editor v-model="imageData" :enable="true" />`;

const resultRows = computed(() => [
    {label: 'imageUrl', value: String(imageUrl.value ?? '—')},
]);

</script>

<template>
    <CatalogPageLayout :vue-usage="vueUsage">
        <template #demo>
            <div class="catalog-ts-api-gallery">
                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Trình chỉnh sửa ảnh</h3>
                        <span class="catalog-i18n-card__desc">Tải ảnh · cắt · chỉnh sửa</span>
                    </header>
                    <div class="catalog-ts-api-card__body">
                        <p class="catalog-ts-api-card__hint">
                            Chọn ảnh từ máy, kéo thả vào vùng xem trước, hoặc dùng công cụ cắt khi bật
                            <code>editable</code>.
                        </p>
                        <nts-image-editor v-model="imageUrl" :height="220" :width="360"/>
                        <code v-if="imageUrl">độ dài url: {{ imageUrl.length }}</code>
                    </div>
                </article>
            </div>
        </template>

        <template #result>
            <CatalogDemoResult :rows="resultRows"/>
        </template>
    </CatalogPageLayout>
</template>
