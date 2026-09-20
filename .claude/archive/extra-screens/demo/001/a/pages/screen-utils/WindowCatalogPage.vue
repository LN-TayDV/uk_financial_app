<script lang="ts" setup>
/** sample/functionwrap/window/window.xhtml based on */
import {computed, onMounted, ref} from 'vue';
import {navigateTo, readTransferData, STORAGE_KEY_TRANSFER_DATA} from 'nts.uk.vue.web';
import CatalogPageLayout from '@view/demo/001/a/pages/_shared/CatalogPageLayout.vue';
import CatalogDemoResult from '@view/demo/001/a/pages/_shared/CatalogDemoResult.vue';

defineOptions({name: 'WindowCatalogPage'});

const DEMO_SHARED_KEY = 'demo.catalog.window.shared';
const sharedKey = ref('companyId');
const sharedValue = ref('000000000000-0001');
const readResult = ref('—');
const transferPayload = ref<string>('—');
const log = ref('—');

/** 画面間の値受け渡し（sessionStorage） */
const loadBag = (): Record<string, string> => {
    try {
        return JSON.parse(sessionStorage.getItem(DEMO_SHARED_KEY) ?? '{}') as Record<string, string>;
    } catch {
        return {};
    }
};

const runStore = (): void => {
    const bag = loadBag();
    bag[sharedKey.value] = sharedValue.value;
    sessionStorage.setItem(DEMO_SHARED_KEY, JSON.stringify(bag));
    log.value = `store("${sharedKey.value}", "${sharedValue.value}")`;
};

const runRead = (): void => {
    const bag = loadBag();
    const val = bag[sharedKey.value];
    readResult.value = val === undefined ? '(undefined)' : val;
    log.value = `read("${sharedKey.value}")`;
};

const runNavigateWithData = (): void => {
    const path = `${window.location.pathname}${window.location.search}`;
    navigateTo(path, {catalogDemo: 'window-jump', at: new Date().toISOString()});
};

const runOpenNewTab = (): void => {
    const payload = {catalogDemo: 'new-window', at: new Date().toISOString()};
    sessionStorage.setItem(STORAGE_KEY_TRANSFER_DATA, JSON.stringify(payload));
    window.open(`${window.location.pathname}?nav=window`, '_blank');
    log.value = 'New tab + transfer data (Vue navigate API)';
};

onMounted(() => {
    const data = readTransferData<{ catalogDemo?: string; at?: string }>();
    transferPayload.value = data ? JSON.stringify(data) : '(none)';
});

const vueUsage = `<button type="button" class="demo-btn proceed" @click="onOpen">Mở màn con</button>`;

const resultRows = computed(() => [
    {label: 'sharedKey', value: String(sharedKey.value ?? '—')},
    {label: 'sharedValue', value: String(sharedValue.value ?? '—')},
    {label: 'readResult', value: String(readResult.value ?? '—')},
    {label: 'transferPayload', value: String(transferPayload.value ?? '—')},
    {label: 'log', value: String(log.value ?? '—')},
]);

</script>

<template>
    <CatalogPageLayout :vue-usage="vueUsage">
        <template #demo>
            <div class="catalog-ts-api-gallery">
                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Demo</h3>
                    </header>
                    <div class="catalog-ts-api-card__body">
                        <p class="hint">
                            Truyền dữ liệu giữa các màn bằng Vue <code>navigateTo</code> / <code>readTransferData</code>.
                            Legacy <code>nts.uk.ui.windows</code> mô phỏng bằng <code>store</code> / <code>read</code>
                            trên
                            sessionStorage.
                        </p>
                    </div>
                </article>

                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Giá trị dùng chung (demo)</h3>
                    </header>
                    <div class="catalog-ts-api-card__body">
                        <div class="demo-block">
                            <h3>Giá trị dùng chung (demo)</h3>
                            <nts-form-label text="key"/>
                            <nts-text-editor v-model="sharedKey"/>
                            <nts-form-label text="value"/>
                            <nts-text-editor v-model="sharedValue"/>
                            <div class="demo-row">
                                <button class="demo-btn" type="button" @click="runStore">store</button>
                                <button class="demo-btn" type="button" @click="runRead">read</button>
                            </div>
                            <code>kết quả read: {{ readResult }}</code>
                        </div>
                    </div>
                </article>

                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">screennavigate + truyền dữ liệu</h3>
                    </header>
                    <div class="catalog-ts-api-card__body">
                        <div class="demo-block">
                            <h3>screennavigate + truyền dữ liệu</h3>
                            <code>readTransferData(): {{ transferPayload }}</code>
                            <div class="demo-row">
                                <button class="demo-btn proceed" type="button" @click="runNavigateWithData">navigateTo
                                    (cùng màn)
                                </button>
                                <button class="demo-btn" type="button" @click="runOpenNewTab">Mở tab mới</button>
                            </div>
                        </div>

                        <code>log: {{ log }}</code>
                    </div>
                </article>
            </div>
        </template>

        <template #result>
            <CatalogDemoResult :rows="resultRows"/>
        </template>
    </CatalogPageLayout>
</template>
