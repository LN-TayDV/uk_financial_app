<script lang="ts" setup>
/** nts-accordion — Vue CatalogDemo */
import {computed, ref} from 'vue';
import CatalogPageLayout from '@view/demo/001/a/pages/_shared/CatalogPageLayout.vue';
import CatalogDemoResult from '@view/demo/001/a/pages/_shared/CatalogDemoResult.vue';

defineOptions({name: 'AccordionCatalogPage'});

const accordionEnable = ref(true);
const accordionActiveBasic = ref<number | false>(false);
const accordionActiveWithActions = ref<number | false>(false);
const accordionGroup = ref<number | false>(0);
const demoKey = ref(0);

const vueUsage = `<nts-accordion v-model:active="active" :enable="enable" :collapsible="true">
 <h3><span class="nts-accordion-header-label">Tra cứu chi tiết</span></h3>
 <div>Panel nội dung đầu tiên</div>
</nts-accordion>

<!-- status + close (UK markup compatible) -->
<h3>
 <span class="nts-accordion-header-label">Tra cứu chi tiết</span>
 <span class="status">Đã chọn tất cả</span>
 <span class="close-button ui-icon ui-icon-closethick" />
</h3>`;

const resultRows = computed(() => [
    {label: 'active (basic)', value: String(accordionActiveBasic.value)},
    {label: 'active (actions)', value: String(accordionActiveWithActions.value)},
    {label: 'active (group)', value: String(accordionGroup.value)},
    {label: 'enable', value: String(accordionEnable.value)},
]);

const reloadDemo = (): void => {
    demoKey.value += 1;
    accordionActiveBasic.value = false;
    accordionActiveWithActions.value = false;
    accordionGroup.value = 0;
};
</script>

<template>
    <CatalogPageLayout :vue-usage="vueUsage" show-reload @reload="reloadDemo">
        <template #demo>
            <div class="catalog-ts-api-gallery">
                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Đơn</h3>
                    </header>
                    <div class="catalog-ts-api-card__body">
                        <nts-accordion
                            :key="`basic-${demoKey}`"
                            v-model:active="accordionActiveBasic"
                            :enable="accordionEnable"
                        >
                            <h3><span class="nts-accordion-header-label">Tra cứu chi tiết</span></h3>
                            <div>Panel nội dung đầu tiên</div>
                        </nts-accordion>

                        <nts-accordion
                            :key="`actions-${demoKey}`"
                            v-model:active="accordionActiveWithActions"
                            :enable="accordionEnable"
                            :tabindex="-1"
                        >
                            <h3>
                                <span class="nts-accordion-header-label">Tra cứu chi tiết</span>
                                <span class="status">Đã chọn tất cả</span>
                                <span class="close-button ui-icon ui-icon-closethick"/>
                            </h3>
                            <div>Panel nội dung đầu tiên</div>
                        </nts-accordion>
                    </div>
                </article>

                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Nhóm</h3>
                    </header>
                    <div class="catalog-ts-api-card__body">
                        <nts-accordion
                            :key="`group-${demoKey}`"
                            v-model:active="accordionGroup"
                            :enable="accordionEnable"
                            :tabindex="3"
                            class="accordion"
                        >
                            <h3><span class="nts-accordion-header-label">Mục 1</span></h3>
                            <div>Nội dung accordion 1</div>
                            <h3><span class="nts-accordion-header-label">Mục 2</span></h3>
                            <div>Nội dung accordion 2</div>
                        </nts-accordion>
                    </div>
                </article>
            </div>
        </template>

        <template #result>
            <CatalogDemoResult :rows="resultRows"/>
        </template>

        <template #options>
            <nts-checkbox v-model="accordionEnable" text="bật"/>
        </template>

        <template #note>
            <b>Lưu ý:</b><br/>
            Giữ markup UK: header <code>&lt;h3&gt;</code> + <code>nts-accordion-header-label</code>.
            <code>v-model:active</code> là index panel đang mở (<code>false</code> đóng tất cả).
            Sự kiện <code>activate</code> / <code>create</code> — xem tab Cách dùng / API.
        </template>
    </CatalogPageLayout>
</template>
