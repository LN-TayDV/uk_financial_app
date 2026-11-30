<script lang="ts" setup>
import {onMounted, onUnmounted} from 'vue';
import {getModel} from '@common/screen';
import {t} from './acc101.a.vm';

const vm = getModel('ACC101_A');
vm.setupView();

function onToggle(key: string) {
    const s = vm.settings.value.find((x) => x.key === key);
    if (!s) return;
    void vm.save(key, !(s.value === true || s.value === 'true' || s.value === 1));
}

function onRetry() {
    void vm.retry();
}

onMounted(() => {
    document.addEventListener('keydown', onKeyDown);
});
onUnmounted(() => {
    document.removeEventListener('keydown', onKeyDown);
});

function onKeyDown(e: KeyboardEvent) {
    if (e.key === 'Escape') void vm.retry();
}
</script>

<template>
    <app-page-layout :title="t('ACC101A_1')" subtitle="Cấu hình tài khoản và hạn mức giao dịch" align="start">
        <div v-if="vm.state === 'ERROR'" class="acc-error">
            <div class="error-icon">!</div>
            <div class="error-message">{{ vm.errorMessage }}</div>
            <NtsButton variant="transparent" @click="onRetry">{{ t('ACC101A_11') }}</NtsButton>
        </div>

        <div v-if="vm.state === 'LOADING'" class="acc-loading">
            <div class="spinner"></div>
            <span>{{ t('ACC101A_9') }}</span>
        </div>

        <form v-if="vm.state === 'LOADED' || vm.state === 'SAVING'" class="acc-form" @submit.prevent>
            <div class="acc-section">
                <div class="acc-section-title">{{ t('ACC101A_2') }}</div>
                <div class="acc-setting" v-for="s in vm.settings" :key="s.key">
                    <div class="acc-setting-left">{{ s.label }}</div>
                    <NtsSwitch
                        :model-value="s.value === true || s.value === 'true' || s.value === 1"
                        @update:model-value="v => vm.save(s.key, v ? 'true' : 'false')"
                    />
                </div>
            </div>
            <div v-if="vm.state === 'SAVING'" class="acc-saving">
                <div class="spinner small"></div>
                <span>{{ t('ACC101A_13') }}</span>
            </div>
            <div v-if="vm.state === 'SUCCESS'" class="acc-success">✅ {{ t('ACC101A_13') }}</div>
        </form>

        <template #actions>
            <NtsButton variant="transparent" @click="onRetry">{{ t('ACC101A_11') }}</NtsButton>
        </template>
    </app-page-layout>
</template>
