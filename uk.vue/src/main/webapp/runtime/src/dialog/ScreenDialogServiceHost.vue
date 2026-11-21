<script setup lang="ts">
/**
 * Host cho DialogService thật (general-info/caution/error/alertError/confirm) — dùng NtsDialog thật
 * (import trực tiếp, KHÔNG qua tag global <nts-dialog> vì mount-screen alias tag đó thành
 * ScreenDialog — component khác, dùng để mở 1 màn con làm modal, không phải message box).
 */
import {computed} from 'vue';
// eslint-disable-next-line import/no-relative-packages
import NtsDialog from '../../../vue-ui/src/vue/dialog/NtsDialog.vue';
import {closeScreenServiceDialog, screenDialogServiceState} from './screen-dialog-service-state';

const TITLE_BY_LEVEL: Record<string, string> = {
    info: 'Thông báo',
    caution: 'Chú ý',
    error: 'Lỗi',
    alert: 'Lỗi',
    confirm: 'Xác nhận',
};

const title = computed(() => TITLE_BY_LEVEL[screenDialogServiceState.level] ?? 'Thông báo');
const isConfirm = computed(() => screenDialogServiceState.level === 'confirm');
const isError = computed(() => screenDialogServiceState.level === 'error' || screenDialogServiceState.level === 'alert');

function onUpdateModelValue(open: boolean) {
    if (!open) {
        closeScreenServiceDialog(false);
    }
}
</script>

<template>
    <NtsDialog
        :model-value="screenDialogServiceState.open"
        :title="title"
        :error="isError"
        width="420"
        @update:model-value="onUpdateModelValue"
    >
        <p class="screen-dialog-service__text">{{ screenDialogServiceState.text }}</p>
        <template #footer>
            <button
                v-if="isConfirm"
                class="screen-dialog-service__btn"
                type="button"
                @click="closeScreenServiceDialog(false)"
            >
                Hủy
            </button>
            <button
                class="screen-dialog-service__btn screen-dialog-service__btn--primary"
                type="button"
                @click="closeScreenServiceDialog(true)"
            >
                OK
            </button>
        </template>
    </NtsDialog>
</template>

<style scoped>
.screen-dialog-service__text {
    margin: 0;
    white-space: pre-wrap;
    color: var(--uk-app-text, #1f2937);
}

.screen-dialog-service__btn {
    padding: 6px 16px;
    border-radius: var(--uk-app-radius, 6px);
    border: 1px solid var(--uk-app-border, #d0d5dd);
    background: var(--uk-app-surface, #fff);
    cursor: pointer;
}

.screen-dialog-service__btn--primary {
    background: var(--uk-app-primary, #007c58);
    border-color: var(--uk-app-primary, #007c58);
    color: #fff;
}
</style>
