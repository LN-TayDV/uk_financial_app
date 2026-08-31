<script lang="ts" setup>
/** app-workspace-layout — Sidebar + MainshellDemo */
import {computed, ref} from 'vue';
import CatalogPageLayout from '@view/demo/001/a/pages/_shared/CatalogPageLayout.vue';
import CatalogDemoResult from '@view/demo/001/a/pages/_shared/CatalogDemoResult.vue';

defineOptions({name: 'AppWorkspaceLayoutCatalogPage'});

const activeSection = ref('intro');
const sidebarWidth = ref(220);
const workspaceRef = ref<{
    scrollMainTo: (id: string) => void;
    scrollMainToTop: (behavior?: ScrollBehavior) => void;
} | null>(null);

const vueUsage = `<app-workspace-layout ref="workspaceRef" :sidebar-width="260">
 <template #sidebar>
 <nav>menu</nav>
 </template>

 <section id="main-panel">Content</section>
</app-workspace-layout>`;

const jumpTo = (id: string): void => {
    activeSection.value = id;
    workspaceRef.value?.scrollMainTo(id, 8);
};

const resultRows = computed(() => [
    {label: 'activeSection', value: activeSection.value},
    {label: 'sidebarWidth', value: String(sidebarWidth.value)},
]);
</script>

<template>
    <CatalogPageLayout :vue-usage="vueUsage">
        <template #demo>
            <div id="app-workspace-layout" class="catalog-ts-api-gallery">
                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Menu + vùng làm việc</h3>
                        <span class="catalog-i18n-card__desc">Menu module trái + panel chính cuộn được</span>
                    </header>
                    <div class="catalog-ts-api-card__body" style="min-height: 280px">
                        <app-workspace-layout
                            ref="workspaceRef"
                            :sidebar-width="sidebarWidth"
                            class="catalog-workspace-demo"
                        >
                            <template #sidebar>
                                <nav class="catalog-workspace-demo__nav">
                                    <button type="button" @click="jumpTo('ws-intro')">Giới thiệu</button>
                                    <button type="button" @click="jumpTo('ws-detail')">Chi tiết</button>
                                </nav>
                            </template>

                            <section id="ws-intro" class="catalog-workspace-demo__section">
                                <h4>Giới thiệu</h4>
                                <p>Chỉ vùng chính cuộn dọc.</p>
                            </section>
                            <section id="ws-detail" class="catalog-workspace-demo__section">
                                <h4>Chi tiết</h4>
                                <p>scrollMainTo có thể cuộn tới anchor.</p>
                            </section>
                        </app-workspace-layout>
                    </div>
                </article>
            </div>
        </template>

        <template #options>
            <label>
                sidebarWidth
                <input v-model.number="sidebarWidth" max="360" min="160" step="20" type="number"/>
            </label>
            <button class="demo-btn" type="button" @click="workspaceRef?.scrollMainToTop('smooth')">
                Cuộn lên đầu vùng chính
            </button>
        </template>

        <template #result>
            <CatalogDemoResult :rows="resultRows"/>
        </template>
    </CatalogPageLayout>
</template>
