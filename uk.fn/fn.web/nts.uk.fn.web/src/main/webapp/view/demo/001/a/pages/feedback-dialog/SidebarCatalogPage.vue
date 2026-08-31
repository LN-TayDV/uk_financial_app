<script lang="ts" setup>
/** sample/functionwrap/sidebar/sidebar.xhtml based on */
import {computed, reactive, ref} from 'vue';
import CatalogPageLayout from '@view/demo/001/a/pages/_shared/CatalogPageLayout.vue';
import CatalogDemoResult from '@view/demo/001/a/pages/_shared/CatalogDemoResult.vue';

defineOptions({name: 'SidebarCatalogPage'});

const sidebarRef = ref<any>(null);
const active = ref(0);
const tabs = reactive([
    {id: 'sb-tab-1', label: 'Cơ bản'},
    {id: 'sb-tab-2', label: 'Chi tiết'},
]);
const log = ref('—');

const vueUsage = `<button type="button" class="demo-btn" @click="open = !open">Sidebar</button>
<nts-sidebar v-model:open="open" direction="right">
 <p>Sidebar content</p>
</nts-sidebar>`;

const resultRows = computed(() => [
    {label: 'sidebarRef', value: String(sidebarRef.value ?? '—')},
    {label: 'active', value: String(active.value ?? '—')},
    {label: 'log', value: String(log.value ?? '—')},
]);

</script>

<template>
    <CatalogPageLayout :vue-usage="vueUsage">
        <template #demo>
            <div class="catalog-ts-api-gallery">
                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Sidebar</h3>
                    </header>
                    <div class="catalog-ts-api-card__body">
                        <div class="demo-sidebar-host">
                            <nts-sidebar ref="sidebarRef" v-model:active="active" :tabs="tabs">
                                <template #sb-tab-1-header><span class="title">Cài đặt cơ bản</span></template>
                                <template #sb-tab-1><p>Nội dung tab sidebar 1</p></template>
                                <template #sb-tab-2-header><span class="title">Cài đặt chi tiết</span></template>
                                <template #sb-tab-2><p>Nội dung tab sidebar 2</p></template>
                            </nts-sidebar>
                        </div>
                        <div class="demo-sidebar-controls">
                            <code>active: {{ active }}</code>
                            <button class="demo-btn" type="button" @click="sidebarRef?.active(1); log = 'active(1)'">
                                Chuyển
                                tab 2
                            </button>
                            <button class="demo-btn" type="button" @click="sidebarRef?.disable(1); log = 'disable(1)'">
                                vô hiệu tab 2
                            </button>
                            <button class="demo-btn" type="button" @click="sidebarRef?.enable(1); log = 'enable(1)'">
                                bật tab 2
                            </button>
                        </div>
                        <code>{{ log }}</code>
                    </div>
                </article>
            </div>
        </template>

        <template #result>
            <CatalogDemoResult :rows="resultRows"/>
        </template>
    </CatalogPageLayout>
</template>
