<script lang="ts" setup>
/** sample/component/charsetsetting/charset-setting.xhtml based on */
import {computed, ref} from 'vue';
import CatalogPageLayout from '@view/demo/001/a/pages/_shared/CatalogPageLayout.vue';
import CatalogDemoResult from '@view/demo/001/a/pages/_shared/CatalogDemoResult.vue';

defineOptions({name: 'CharsetSettingCatalogPage'});

const charset = ref(1);
const enable = ref(true);

const vueUsage = `<nts-charset-setting v-model="charset" />`;

const resultRows = computed(() => [
    {label: 'charset', value: String(charset.value ?? '—')},
    {label: 'enable', value: String(enable.value ?? '—')},
]);

</script>

<template>
    <CatalogPageLayout :vue-usage="vueUsage">
        <template #demo>
            <div class="catalog-ts-api-gallery">
                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Bảng mã ký tự</h3>
                        <span class="catalog-i18n-card__desc">UTF-8 · UTF-8 BOM · Shift-JIS</span>
                    </header>
                    <div class="catalog-ts-api-card__body catalog-ts-api-card__body--stack">
                        <nts-checkbox v-model="enable" text="Bật"/>
                        <nts-form-label text="Mã hóa ký tự"/>
                        <nts-charset-setting v-model="charset" :enable="enable"/>
                        <code class="catalog-ts-api-code">charset: {{ charset }} (1=UTF-8, 2=UTF-8 BOM,
                            3=Shift-JIS)</code>
                    </div>
                </article>
            </div>
        </template>

        <template #result>
            <CatalogDemoResult :rows="resultRows"/>
        </template>
        <template #options>
            <div class="catalog-options-grid">
                <nts-checkbox v-model="enable" text="Bật (enable)"/>
            </div>
        </template>
    </CatalogPageLayout>
</template>
