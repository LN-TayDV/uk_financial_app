<script lang="ts" setup>
/** sample/component/functionpanel/functionpanel.xhtml based on */
import {computed, ref} from 'vue';
import CatalogPageLayout from '@view/demo/001/a/pages/_shared/CatalogPageLayout.vue';
import CatalogDemoResult from '@view/demo/001/a/pages/_shared/CatalogDemoResult.vue';

defineOptions({name: 'FunctionpanelCatalogPage'});

const readonly = ref(false);
const items = [
    {
        text: 'Đăng ký', icon: '', action: () => {
        }
    },
    {
        text: 'Sửa', icon: '', action: () => {
        }
    },
    {
        text: 'Xóa', icon: '', action: () => {
        }
    },
    {
        text: 'Xuất', icon: '', action: () => {
        }
    },
];

const vueUsage = `<nts-function-panel>
 <button type="button" class="demo-btn proceed">Register</button>
 <button type="button" class="demo-btn">cancel</button>
</nts-function-panel>`;

const resultRows = computed(() => [
    {label: 'readonly', value: String(readonly.value ?? '—')},
]);

</script>

<template>
    <CatalogPageLayout :vue-usage="vueUsage">
        <template #demo>
            <div class="catalog-ts-api-gallery">
                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Functionpanel</h3>
                    </header>
                    <div class="catalog-ts-api-card__body">
                        <label class="checkbox-wrapper nts-input">
                            <input v-model="readonly" type="checkbox"/>
                            <span>Chỉ đọc</span>
                        </label>

                        <nts-function-panel
                            :items="items"
                            :readonly="readonly"
                            :width="200"
                            header-text="menu chức năng"
                        />
                    </div>
                </article>
            </div>
        </template>

        <template #result>
            <CatalogDemoResult :rows="resultRows"/>
        </template>
        <template #options>
            <div class="catalog-options-grid">
                <nts-checkbox v-model="readonly" text="chỉ đọc"/>
            </div>
        </template>
    </CatalogPageLayout>
</template>
