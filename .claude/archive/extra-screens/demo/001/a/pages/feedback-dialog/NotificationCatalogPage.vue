<script lang="ts" setup>
/** ui-notification — NtsNotification.vue */
import {computed, ref} from 'vue';
import CatalogPageLayout from '@view/demo/001/a/pages/_shared/CatalogPageLayout.vue';
import CatalogDemoResult from '@view/demo/001/a/pages/_shared/CatalogDemoResult.vue';

defineOptions({name: 'NotificationCatalogPage'});

const message = ref('Mẫu nội dung thanh thông báo.');
const notifKey = 'catalog-demo-notification';

const vueUsage = `<ui-notification
  :message="message"
  storage-key="my-screen-notification"
/>`;

const resultRows = computed(() => [
    {label: 'message', value: String(message.value ?? '—')},
]);

</script>

<template>
    <CatalogPageLayout :vue-usage="vueUsage">
        <template #demo>
            <div class="catalog-ts-api-gallery">
                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Notification</h3>
                    </header>
                    <div class="catalog-ts-api-card__body">
                        <p class="hint">Thanh thông báo đầu màn (viền trái cam). × đóng được lưu trong
                            sessionStorage.</p>
                        <div class="demo-operation-info-host">
                            <ui-notification ref="notifRef" :message="message" :storage-key="notifKey" preview/>
                        </div>
                        <nts-form-label text="Nội dung thông báo"/>
                        <nts-text-editor v-model="message" :constraint="{ max: 80 }"/>
                    </div>
                </article>
            </div>
        </template>

        <template #result>
            <CatalogDemoResult :rows="resultRows"/>
        </template>
    </CatalogPageLayout>
</template>
