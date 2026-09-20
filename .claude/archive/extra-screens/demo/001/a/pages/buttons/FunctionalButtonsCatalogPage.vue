<script lang="ts" setup>
/** btn-functional / btn-schedule / dropdown-content */
import {computed, ref} from 'vue';
import CatalogPageLayout from '@view/demo/001/a/pages/_shared/CatalogPageLayout.vue';
import CatalogDemoResult from '@view/demo/001/a/pages/_shared/CatalogDemoResult.vue';

defineOptions({name: 'FunctionalButtonsCatalogPage'});

const scheduleVal = ref(false);
const fnLog = ref('—');
const dropdownIdx = ref(-1);

const onFnSelect = (key: string): void => {
    fnLog.value = `btn-functional: ${key}`;
};

const onDropdownSelect = (key: string): void => {
    fnLog.value = `dropdown-content: ${key}`;
};

const vueUsage = `<btn-functional :items="['Com_Save', 'Com_Delete']" @select="onSelect" />

<btn-schedule v-model="scheduleOn" label="Lịch trình" />

<dropdown-content :items="['Com_Save', 'Com_Delete']" @select="onSelect" />`;

const resultRows = computed(() => [
    {label: 'scheduleVal', value: String(scheduleVal.value ?? '—')},
    {label: 'fnLog', value: String(fnLog.value ?? '—')},
    {label: 'dropdownIdx', value: String(dropdownIdx.value ?? '—')},
]);

</script>

<template>
    <CatalogPageLayout :vue-usage="vueUsage">
        <template #demo>
            <div class="catalog-ts-api-gallery">
                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">btn-functional</h3>
                    </header>
                    <div class="catalog-ts-api-card__body">
                        <div class="demo-block">
                            <h3>btn-functional</h3>
                            <btn-functional :items="['Com_Save', 'Com_Delete', 'Com_Export']" @select="onFnSelect"/>
                        </div>
                    </div>
                </article>

                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">btn-schedule</h3>
                    </header>
                    <div class="catalog-ts-api-card__body">
                        <div class="demo-block">
                            <h3>btn-schedule</h3>
                            <btn-schedule v-model="scheduleVal" label="Lịch trình"/>
                            <code>selected: {{ scheduleVal }}</code>
                        </div>
                    </div>
                </article>

                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">dropdown-content</h3>
                    </header>
                    <div class="catalog-ts-api-card__body">
                        <div class="demo-block">
                            <h3>dropdown-content</h3>
                            <dropdown-content
                                :items="['Com_Save', 'Com_Delete']"
                                :selected-index="dropdownIdx"
                                @select="onDropdownSelect"
                            />
                        </div>
                        <code>{{ fnLog }}</code>
                    </div>
                </article>
            </div>
        </template>

        <template #result>
            <CatalogDemoResult :rows="resultRows"/>
        </template>
    </CatalogPageLayout>
</template>
