<script lang="ts" setup>
/** sample/component/click/index.xhtml — v-uk-click / timeClick based on */
import {computed, ref} from 'vue';
import CatalogPageLayout from '@view/demo/001/a/pages/_shared/CatalogPageLayout.vue';
import CatalogDemoResult from '@view/demo/001/a/pages/_shared/CatalogDemoResult.vue';

defineOptions({name: 'ClickBindingCatalogPage'});

const clickCount = ref(0);
const timeClickMs = ref(800);

const onSafeClick = () => {
    clickCount.value += 1;
};

const vueUsage = `<nts-number-editor v-model="intervalMs" :min="100" :max="5000" />
<button v-uk-click="{ handler: onClick, time: intervalMs }" type="button">
 click ({{ count }})
</button>`;

const resultRows = computed(() => [
    {label: 'clickCount', value: String(clickCount.value ?? '—')},
    {label: 'timeClickMs', value: String(timeClickMs.value ?? '—')},
]);

</script>

<template>
    <CatalogPageLayout :vue-usage="vueUsage">
        <template #demo>
            <div class="catalog-ts-api-gallery">
                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Click Binding</h3>
                    </header>
                    <div class="catalog-ts-api-card__body">
                        <p class="hint">debounce click nhanh — <code>v-uk-click</code> (SafeClick / timeClick)</p>

                        <button
                            v-uk-click="{ handler: onSafeClick, timeClick: timeClickMs }"
                            class="demo-btn proceed"
                            type="button"
                        >
                            Chặn click liên tiếp
                        </button>

                        <nts-form-label text="Thời gian click (ms)"/>
                        <nts-number-editor v-model="timeClickMs" :max="5000" :min="100"/>
                        <code>số lần click: {{ clickCount }}</code>
                    </div>
                </article>
            </div>
        </template>

        <template #result>
            <CatalogDemoResult :rows="resultRows"/>
        </template>
    </CatalogPageLayout>
</template>
