<script lang="ts" setup>
/** sample/functionwrap/dialog/dialog.xhtml based on */
import {computed, ref, watch} from 'vue';
import {getDialogService, getErrors} from 'nts.uk.vue.web';
import CatalogPageLayout from '@view/demo/001/a/pages/_shared/CatalogPageLayout.vue';
import CatalogDemoResult from '@view/demo/001/a/pages/_shared/CatalogDemoResult.vue';
import {DIALOG_CATALOG_USAGE} from '@view/demo/001/a/catalog/shared/catalog-modal-usage';

defineOptions({name: 'DialogCatalogPage'});

const dialogOpen = ref(false);
const infoOpen = ref(false);
const cautionOpen = ref(false);
const errorStyleOpen = ref(false);
const confirmOpen = ref(false);
const confirmResult = ref('—');
const apiLog = ref('—');

const errorDialogOpen = ref(false);
const errorVm = getErrors();

const openSampleErrorDialog = (): void => {
    errorVm.clearAll();
    errorVm.addError({
        message: 'SampleError',
        messageText: 'Hiển thị hộp thoại cho SampleError.',
        errorCode: 'DEMO_DLG_01',
    });
    errorDialogOpen.value = true;
};

watch(
    () => errorVm.showDialog.value,
    (open) => {
        errorDialogOpen.value = open;
    },
);
watch(errorDialogOpen, (open) => {
    if (open) {
        errorVm.open();
    } else {
        errorVm.hide();
    }
});

const onConfirmYes = (): void => {
    confirmResult.value = 'Yes';
    confirmOpen.value = false;
};

const onConfirmNo = (): void => {
    confirmResult.value = 'No';
    confirmOpen.value = false;
};

const runDialogInfo = async (): Promise<void> => {
    await getDialogService().info({message: 'Hộp thoại general-info (getDialogService)'});
    apiLog.value = 'đã đóng general-info';
};

const runDialogCaution = async (): Promise<void> => {
    await getDialogService().caution({message: 'Cảnh báo: Hành động này không thể hoàn tác.'});
    apiLog.value = 'đã đóng caution';
};

const runDialogError = async (): Promise<void> => {
    await getDialogService().error({message: 'ErrorDialog', messageParams: ['X', 'Y']});
    apiLog.value = 'đã đóng error';
};

const runDialogConfirm = async (): Promise<void> => {
    const ok = await getDialogService().confirm({message: 'Run ？'});
    apiLog.value = ok ? 'confirm → Yes' : 'confirm → No';
};

const vueUsage = DIALOG_CATALOG_USAGE;

const resultRows = computed(() => [
    {label: 'dialogOpen', value: String(dialogOpen.value)},
    {label: 'confirmResult', value: confirmResult.value},
    {label: 'apiLog', value: apiLog.value},
    {label: 'errorDialogOpen', value: String(errorDialogOpen.value)},
]);
</script>

<template>
    <CatalogPageLayout :vue-usage="vueUsage">
        <template #demo>
            <p class="catalog-ts-api-lead">
                <code>nts-dialog</code> / <code>nts-error-dialog</code> và
                <code>getDialogService()</code> (info / caution / error / confirm) — demo trực tiếp.
            </p>

            <div class="catalog-ts-api-gallery">
                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Modal chung</h3>
                    </header>
                    <div class="catalog-ts-api-card__body">
                        <button class="demo-btn proceed" type="button" @click="dialogOpen = true">nts-dialog</button>
                        <nts-dialog v-model="dialogOpen" :close-on-overlay-click="false" title="Dialog">
                            <p>Mẫu hộp thoại modal.</p>
                            <template #footer>
                                <button class="no large" type="button" @click="dialogOpen = false">đóng</button>
                            </template>
                        </nts-dialog>
                    </div>
                </article>

                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">info / warning / Error</h3>
                        <span class="catalog-i18n-card__desc">Kiểu info / caution / error</span>
                    </header>
                    <div class="catalog-ts-api-card__body catalog-ts-api-card__body--stack">
                        <div class="catalog-demo-actions">
                            <button class="demo-btn" type="button" @click="infoOpen = true">Kiểu Info</button>
                            <button class="demo-btn" type="button" @click="cautionOpen = true">Kiểu Caution</button>
                            <button class="demo-btn" type="button" @click="errorStyleOpen = true">Kiểu Error</button>
                        </div>
                        <nts-dialog v-model="infoOpen" :width="360" title="info">
                            <p>Xử lý hoàn tất?</p>
                            <template #footer>
                                <button class="no large" type="button" @click="infoOpen = false">OK</button>
                            </template>
                        </nts-dialog>
                        <nts-dialog v-model="cautionOpen" :width="400" dialog-class="ui-dialog-caution" title="warning">
                            <p>Hành động này không thể hoàn tác. Tiếp tục?</p>
                            <template #footer>
                                <button class="no large" type="button" @click="cautionOpen = false">OK</button>
                            </template>
                        </nts-dialog>
                        <nts-dialog v-model="errorStyleOpen" :width="400" error title="Error">
                            <p>Nội dung nhập có lỗi.</p>
                            <template #footer>
                                <button class="no large" type="button" @click="errorStyleOpen = false">OK</button>
                            </template>
                        </nts-dialog>
                    </div>
                </article>

                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Xác nhận (Có / Không)</h3>
                    </header>
                    <div class="catalog-ts-api-card__body catalog-ts-api-card__body--stack">
                        <button class="demo-btn proceed" type="button" @click="confirmOpen = true">confirm</button>
                        <code class="catalog-ts-api-code">Kết quả: {{ confirmResult }}</code>
                        <nts-dialog v-model="confirmOpen" :width="400" title="check">
                            <p>Thực thi?</p>
                            <template #footer>
                                <button class="yes large" type="button" @click="onConfirmYes">Có</button>
                                <button class="no large" type="button" @click="onConfirmNo">Không</button>
                            </template>
                        </nts-dialog>
                    </div>
                </article>

                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">getDialogService API</h3>
                        <span class="catalog-i18n-card__desc">registerDemoDialogService — alert / confirm</span>
                    </header>
                    <div class="catalog-ts-api-card__body catalog-ts-api-card__body--stack">
                        <div class="catalog-demo-actions">
                            <button class="demo-btn" type="button" @click="runDialogInfo">info()</button>
                            <button class="demo-btn" type="button" @click="runDialogCaution">caution()</button>
                            <button class="demo-btn" type="button" @click="runDialogError">error()</button>
                            <button class="demo-btn proceed" type="button" @click="runDialogConfirm">confirm()</button>
                        </div>
                        <code class="catalog-ts-api-code">{{ apiLog }}</code>
                    </div>
                </article>

                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">nts-error-dialog</h3>
                        <span class="catalog-i18n-card__desc">errors VM — hiển thị danh sách</span>
                    </header>
                    <div class="catalog-ts-api-card__body">
                        <button class="demo-btn" type="button" @click="openSampleErrorDialog">nts-error-dialog</button>
                        <nts-error-dialog
                            v-model="errorDialogOpen"
                            :errors="errorVm.displayErrors.value as any"
                        />
                    </div>
                </article>
            </div>
        </template>

        <template #result>
            <CatalogDemoResult :rows="resultRows"/>
        </template>
    </CatalogPageLayout>
</template>
