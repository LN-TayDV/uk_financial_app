<script lang="ts" setup>
/** Catalog overview — vue-ui Vue Usage guide */
import {computed} from 'vue';
import {useDemoCatalogState} from '@view/demo/001/a/catalog/bootstrap/catalog-state';
import {implementedCatalogPageIds} from '@view/demo/001/a/pages/catalog-page-registry';
import CatalogPageLayout from '@view/demo/001/a/pages/_shared/CatalogPageLayout.vue';
import CatalogDemoResult from '@view/demo/001/a/pages/_shared/CatalogDemoResult.vue';

defineOptions({name: 'OverviewCatalogPage'});

const state = useDemoCatalogState();

const steps = [
    {badge: '1', title: 'Demo', desc: 'Thử component trực tiếp bên dưới'},
    {badge: '2', title: 'Kết quả', desc: 'Hiển thị v-model và event trong bảng'},
    {badge: '3', title: 'Tùy chọn', desc: 'Bật/tắt prop để so sánh hành vi'},
    {badge: '4', title: 'Hướng dẫn sử dụng', desc: '2 tab Usage (Code) và tham chiếu API'},
];

const vueUsage = `<!-- side menu from component pick, — demo → Code → Result → Options → Usage guide in ordercheck -->`;

const resultRows = computed(() => [
    {label: 'components', value: String(state.componentNames.length)},
    {label: 'demo pages', value: String(implementedCatalogPageIds.length)},
]);
</script>

<template>
    <CatalogPageLayout :built-in-docs-only="true" :vue-usage="vueUsage">
        <template #demo>
            <div class="catalog-overview-page">
                <p class="demo-catalog-lead catalog-ts-api-lead">
 <span class="catalog-overview-stats">
 Đã đăng ký <strong>{{ state.componentNames.length }}</strong> component ·
 <strong>{{ implementedCatalogPageIds.length }}</strong> trang demo
 </span><br/>
                    Hướng dẫn sử dụng component và API <code>vue-ui</code>.
                    Chọn component từ menu và làm theo các bước bên dưới.
                </p>

                <div class="catalog-ts-api-gallery">
                    <article class="catalog-ts-api-card">
                        <header class="catalog-ts-api-card__head">
                            <h3 class="catalog-ts-api-card__title">Luồng học</h3>
                        </header>
                        <div class="catalog-ts-api-card__body">
                            <div class="catalog-overview-steps">
                                <article v-for="step in steps" :key="step.badge" class="catalog-overview-step">
                                    <span class="catalog-overview-step__num">{{ step.badge }}</span>
                                    <div>
                                        <h3 class="catalog-overview-step__title">{{ step.title }}</h3>
                                        <p class="catalog-overview-step__desc">{{ step.desc }}</p>
                                    </div>
                                </article>
                            </div>
                        </div>
                    </article>

                    <article class="catalog-ts-api-card">
                        <header class="catalog-ts-api-card__head">
                            <h3 class="catalog-ts-api-card__title">Nhóm component</h3>
                        </header>
                        <div class="catalog-ts-api-card__body">
                            <div class="demo-catalog-overview-grid">
                                <article class="demo-catalog-overview-card demo-catalog-overview-card--layout">
                                    <h3 class="header">Layout</h3>
                                    <p class="content">ui-master-layout / ui-header / ui-function-bar</p>
                                </article>
                                <article class="demo-catalog-overview-card demo-catalog-overview-card--form">
                                    <h3 class="header">Form &amp; lựa chọn</h3>
                                    <p class="content">CheckBox, ComboBox, ListBox, GridList, ColorPicker</p>
                                </article>
                                <article class="demo-catalog-overview-card demo-catalog-overview-card--editor">
                                    <h3 class="header">Trình nhập liệu</h3>
                                    <p class="content">Text, Number, DatePicker, DateTime, Time</p>
                                </article>
                                <article class="demo-catalog-overview-card demo-catalog-overview-card--dialog">
                                    <h3 class="header">Dialog &amp; grid</h3>
                                    <p class="content">Dialog, Popup, Errors, TGrid, TreeGrid</p>
                                </article>
                            </div>
                        </div>
                    </article>
                </div>
            </div>
        </template>

        <template #result>
            <CatalogDemoResult :rows="resultRows"/>
        </template>
    </CatalogPageLayout>
</template>
