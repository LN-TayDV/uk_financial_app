<script lang="ts" setup>
import {onMounted, onUnmounted} from 'vue';
import {getModel} from '@common/screen';
import {t} from './cas001.a.vm';

const vm = getModel('CAS001_A');
vm.setupView();

function money(n: number): string {
    return n?.toLocaleString('vi-VN') ?? '0';
}

function onRefresh() {
    void vm.refresh();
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
    <app-page-layout :title="t('CAS001A_1')" subtitle="Tổng quan vị thế tiền mặt theo tài khoản" align="start">
        <div v-if="vm.state === 'ERROR'" class="cas-error">
            <div class="error-icon">!</div>
            <div class="error-message">{{ vm.errorMessage }}</div>
            <NtsButton variant="transparent" @click="onRetry">{{ t('CAS001A_10') }}</NtsButton>
        </div>

        <div v-if="vm.state === 'LOADING'" class="cas-loading">
            <div class="spinner"></div>
            <span>{{ t('CAS001A_8') }}</span>
        </div>

        <div v-if="vm.state === 'LOADED' || vm.state === 'SAVING'" class="cas-section">
            <div class="cas-grid">
                <div v-for="p in vm.positions" :key="p.accountId" class="cas-card">
                    <div class="cas-name">{{ p.accountName }}</div>
                    <div class="cas-number">{{ p.accountNumber }}</div>
                    <div class="cas-balance">{{ money(p.balance) }} {{ p.currency }}</div>
                    <div class="cas-date">{{ t('CAS001A_5') }}: {{ p.asOf }}</div>
                </div>
            </div>
            <div class="cas-total">
                <div class="cas-label">{{ t('CAS001A_6') }}</div>
                <div class="cas-big">{{ money(vm.total) }}</div>
            </div>
            <div class="cas-actions">
                <NtsButton variant="primary" @click="onRefresh">{{ t('CAS001A_7') }}</NtsButton>
            </div>
            <div v-if="vm.state === 'SAVING'" class="cas-saving">
                <div class="spinner small"></div>
                <span>Đang làm mới…</span>
            </div>
            <div v-if="vm.state === 'SUCCESS'" class="cas-success">✅ {{ t('CAS001A_11') }}</div>
        </div>

        <template #actions>
            <NtsButton variant="transparent" @click="onRetry">{{ t('CAS001A_10') }}</NtsButton>
        </template>
    </app-page-layout>
</template>
