<script setup lang="ts">
/**
 * Host cho DialogService tháº­t (info/caution/error/alertError/confirm) â€” dÃ¹ng NtsDialog tháº­t
 * (import trá»±c tiáº¿p, KHÃ”NG qua tag global <nts-dialog> vÃ¬ mount-screen alias tag Ä‘Ã³ thÃ nh
 * ScreenDialog â€” component khÃ¡c, dÃ¹ng Ä‘á»ƒ má»Ÿ 1 mÃ n con lÃ m modal, khÃ´ng pháº£i message box).
 */
import {computed} from 'vue';
// eslint-disable-next-line import/no-relative-packages
import NtsDialog from '../../../vue-ui/src/vue/dialog/NtsDialog.vue';
import {closeScreenServiceDialog, screenDialogServiceState} from './screen-dialog-service-state';

const TITLE_BY_LEVEL: Record<string, string> = {
    info: 'ThÃ´ng bÃ¡o',
    caution: 'ChÃº Ã½',
    error: 'Lá»—i',
    alert: 'Lá»—i',
    confirm: 'XÃ¡c nháº­n',
};

const title = computed(() => TITLE_BY_LEVEL[screenDialogServiceState.level] ?? 'ThÃ´ng bÃ¡o');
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
                Há»§y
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
