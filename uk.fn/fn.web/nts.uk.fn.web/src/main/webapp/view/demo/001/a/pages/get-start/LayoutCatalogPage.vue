<script lang="ts" setup>
/** sample catalog page — LayoutCatalogPage */
import {computed, onMounted, onUnmounted, ref, watch} from 'vue';
import {useDemoCatalogState} from '@view/demo/001/a/catalog/bootstrap/catalog-state';
import CatalogPageLayout from '@view/demo/001/a/pages/_shared/CatalogPageLayout.vue';
import CatalogDemoResult from '@view/demo/001/a/pages/_shared/CatalogDemoResult.vue';

defineOptions({name: 'LayoutCatalogPage'});

const state = useDemoCatalogState();

/** FoundationErrorDialog — page-local (shared state overlaps preview) */
const kibanErrorOpen = ref(false);
const kibanSampleErrors = [{message: 'FoundationErrorDialog e.g.'}] as any;

const BODY_LAYOUT_ERROR_CLASS = 'catalog-layout-error-demo';

const openKibanError = (): void => {
    document.body.classList.add(BODY_LAYOUT_ERROR_CLASS);
    kibanErrorOpen.value = true;
};

watch(kibanErrorOpen, (open) => {
    if (!open) {
        document.body.classList.remove(BODY_LAYOUT_ERROR_CLASS);
    }
});

onMounted(() => {
    kibanErrorOpen.value = false;
    document.body.classList.remove(BODY_LAYOUT_ERROR_CLASS);
});

onUnmounted(() => {
    kibanErrorOpen.value = false;
    document.body.classList.remove(BODY_LAYOUT_ERROR_CLASS);
});

const masterNotifMessage = ref('Thông báo master mẫu — slot #operation-general-info.');
const masterNotifKey = 'catalog-master-notification';
const pgNameBackLog = ref('—');

const onPgNameBack = (): void => {
    pgNameBackLog.value = 'pg-name đã emit @back';
};

const vueUsage = `<ui-master-layout preview>
 <template #header>
 <ui-header preview user-name="User" company-name="Company" pg-name="Screen title" />
 </template>
 <ui-master-notification :message="msg" preview storage-key="key" />
 <ui-function-bar preview button-group>
 <button type="button" class="proceed">Save</button>
 </ui-function-bar>
 <ui-contents preview>Content</ui-contents>
</ui-master-layout>

<pg-name name="Screen title" back @back="onBack" />`;

const resultRows = computed(() => [
    {label: 'kibanErrorOpen', value: String(kibanErrorOpen.value)},
    {label: 'floatingOn', value: String(state.floatingOn)},
    {label: 'pgNameBack', value: pgNameBackLog.value},
]);
</script>

<template>
    <CatalogPageLayout :vue-usage="vueUsage">
        <template #demo>
            <div class="catalog-ts-api-gallery">
                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Master Layout</h3>
                        <span class="catalog-i18n-card__desc">ui-master-layout + header + function-bar + contents</span>
                    </header>
                    <div class="catalog-ts-api-card__body">
                        <ui-master-layout preview>
                            <template #header>
                                <ui-header
                                    company-name="Công ty mẫu"
                                    pg-name="Màn hình mẫu"
                                    preview
                                    user-name="Người dùng demo"
                                />
                            </template>
                            <div class="one-panel">
                                <ui-function-bar :show-error-button="false" button-group preview title="Demo component">
                                    <button type="button">Mới</button>
                                    <button class="proceed" type="button">Lưu</button>
                                </ui-function-bar>
                                <ui-contents :fixed-height="false" preview>
                                    <p>Vùng nội dung bên trong master layout (.one-panel / #contents-area).</p>
                                </ui-contents>
                                <ui-function-bar :show-error-button="false" :title="false" button-group
                                                 position="bottom"
                                                 preview>
                                    <button class="proceed" type="button">Thực thi</button>
                                    <button type="button">Hủy</button>
                                </ui-function-bar>
                            </div>
                        </ui-master-layout>
                    </div>
                </article>

                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Kiban Layout</h3>
                        <span class="catalog-i18n-card__desc">kb + ntsErrorDialog</span>
                    </header>
                    <div class="catalog-ts-api-card__body">
                        <ui-kiban-layout class="demo-kiban" preview>
                            <p class="hint">base.xhtml: <code>data-bind="kb: kiban"</code> bên trong
                                <code>ntsErrorDialog</code></p>
                            <button class="demo-btn" type="button" @click="openKibanError">Hiển thị lỗi</button>
                        </ui-kiban-layout>
                    </div>
                </article>

                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Thông báo master</h3>
                        <span class="catalog-i18n-card__desc">ui-master-notification — #operation-info</span>
                    </header>
                    <div class="catalog-ts-api-card__body">
                        <div class="demo-operation-info-host">
                            <ui-master-notification
                                :message="masterNotifMessage"
                                :storage-key="masterNotifKey"
                                preview
                            />
                        </div>
                        <nts-form-label text="Nội dung thông báo"/>
                        <nts-text-editor v-model="masterNotifMessage" :constraint="{ max: 80 }"/>
                    </div>
                </article>

                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Page name (pg-name)</h3>
                        <span class="catalog-i18n-card__desc">ui-pg-name — tiêu đề màn hình + điều hướng quay lại</span>
                    </header>
                    <div class="catalog-ts-api-card__body">
                        <pg-name back name="Màn hình mẫu" @back="onPgNameBack"/>
                        <code class="catalog-ts-api-code">{{ pgNameBackLog }}</code>
                    </div>
                </article>

                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Nút floating</h3>
                        <span class="catalog-i18n-card__desc">ui-floating — #functions-area trong vùng absolute</span>
                    </header>
                    <div class="catalog-ts-api-card__body demo-floating-host">
                        <div class="demo-floating-preview">
                            <ui-master-layout class="demo-floating-shell" preview>
                                <div class="one-panel">
                                    <ui-function-bar :show-error-button="false" preview title="Mẫu floating">
                                        <template #floating>
                                            <ui-floating v-model="state.floatingOn" :bottom="8" :left="12">
                                                <button class="proceed" type="button">floating Solid</button>
                                                <button type="button">floating Outline</button>
                                            </ui-floating>
                                        </template>
                                        <div class="demo-floating-static-row">
                                            <button class="proceed" type="button">Thực thi</button>
                                            <button type="button">Hủy</button>
                                            <button class="proceed" type="button">Xác nhận</button>
                                            <button type="button">Đóng</button>
                                        </div>
                                    </ui-function-bar>
                                    <ui-contents :fixed-height="false" class="demo-floating-contents" preview>
                                        <p>
                                            Trên production, dùng <code>left:100</code> / <code>bottom:-15</code> (neo
                                            vào
                                            cạnh dưới function bar).
                                            Catalog dùng <code>left:12</code> / <code>bottom:8</code> để tránh chồng
                                            lấn.
                                        </p>
                                    </ui-contents>
                                </div>
                            </ui-master-layout>
                        </div>
                        <nts-checkbox v-model="state.floatingOn" text="Hiển thị floating"/>
                    </div>
                </article>
            </div>

            <nts-error-dialog v-model="kibanErrorOpen" :errors="kibanSampleErrors"/>
        </template>

        <template #result>
            <CatalogDemoResult :rows="resultRows"/>
        </template>
    </CatalogPageLayout>
</template>
