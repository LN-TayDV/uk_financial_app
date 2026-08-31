<script lang="ts" setup>
/** tab-rounded — NtsTabRounded.vue */
import {computed, ref} from 'vue';
import CatalogPageLayout from '@view/demo/001/a/pages/_shared/CatalogPageLayout.vue';
import CatalogDemoResult from '@view/demo/001/a/pages/_shared/CatalogDemoResult.vue';

defineOptions({name: 'TabRoundedCatalogPage'});

const active = ref('rt1');

const tabs = [
    {id: 'rt1', title: 'Tab bo tròn 1'},
    {id: 'rt2', title: 'Tab bo tròn 2'},
    {id: 'rt3', title: 'Tab bo tròn 3'},
];

const activeTitle = computed(
    () => tabs.find((tab) => tab.id === active.value)?.title ?? '—',
);

const resultRows = computed(() => [
    {label: 'active id', value: active.value},
    {label: 'active title', value: activeTitle.value},
]);

const vueUsage = `<tab-rounded v-model="active" :tabs="tabs">
 <div v-show="active === 'rt1'">tab 1 content</div>
 <div v-show="active === 'rt2'">tab 2 content</div>
</tab-rounded>`;
</script>

<template>
    <CatalogPageLayout :vue-usage="vueUsage">
        <template #demo>
            <p class="catalog-ts-api-lead">
                <code>tab-rounded</code> (<code>NtsTabRounded</code>) — tab bo tròn để chuyển panel.
            </p>

            <div class="catalog-ts-api-gallery">
                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Demo cơ bản</h3>
                        <span class="catalog-i18n-card__desc">v-model tab active — bind hai chiều</span>
                    </header>
                    <div class="catalog-ts-api-card__body catalog-playground">
                        <tab-rounded v-model="active" :tabs="tabs">
                            <div v-show="active === 'rt1'" class="catalog-tab-panel">
                                <strong>Tab bo tròn 1</strong>
                                <p>Chưa có nội dung panel ban đầu — bấm tab để kiểm tra chuyển.</p>
                            </div>
                            <div v-show="active === 'rt2'" class="catalog-tab-panel">
                                <strong>Tab bo tròn 2</strong>
                                <p>Panel thứ 2 — trạng thái active và panel kết quả được áp dụng.</p>
                            </div>
                            <div v-show="active === 'rt3'" class="catalog-tab-panel">
                                <strong>Tab bo tròn 3</strong>
                                <p>Tab thứ 3 — ví dụ truyền id / title qua mảng tabs.</p>
                            </div>
                        </tab-rounded>
                    </div>
                </article>
            </div>
        </template>

        <template #result>
            <CatalogDemoResult :rows="resultRows"/>
        </template>

        <template #note>
            Slot bên trong <code>v-show</code> hoặc <code>v-if</code> — tách nội dung theo id tab.
        </template>
    </CatalogPageLayout>
</template>
