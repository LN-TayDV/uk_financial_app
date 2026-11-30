<script lang="ts" setup>
import {onMounted, onUnmounted} from 'vue';
import {getModel} from '@common/screen';
import {t} from './cas003.a.vm';

const vm = getModel('CAS003_A');
vm.setupView();

function money(n: number): string {
    return n?.toLocaleString('vi-VN') ?? '0';
}

function onGenerate() {
    void vm.generate();
}

function onExportPdf() {
    void vm.exportPdf();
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
    <app-page-layout :title="t('CAS003A_1')" subtitle="Báo cáo B03 theo kỳ báo cáo" align="start">
        <div v-if="vm.state === 'ERROR'" class="cas-error">
            <div class="error-icon">!</div>
            <div class="error-message">{{ vm.errorMessage }}</div>
            <NtsButton variant="transparent" @click="onRetry">{{ t('CAS003A_11') }}</NtsButton>
        </div>

        <div v-if="vm.state === 'LOADING'" class="cas-loading">
            <div class="spinner"></div>
            <span>{{ t('CAS003A_9') }}</span>
        </div>

        <div v-if="vm.state === 'LOADED' || vm.state === 'SAVING'" class="cas-section">
            <div class="cas-form">
                <label>{{ t('CAS003A_2') }}</label>
                <input v-model="vm.query.periodId" type="text" />
                <label>{{ t('CAS003A_3') }}</label>
                <select v-model="vm.query.method">
                    <option value="DIRECT">Trực tiếp</option><option value="INDIRECT">Gián tiếp</option>
                </select>
                <div class="cas-actions">
                    <NtsButton variant="primary" @click="onGenerate">{{ t('CAS003A_7') }}</NtsButton>
                    <NtsButton variant="transparent" @click="onExportPdf">{{ t('CAS003A_8') }}</NtsButton>
                </div>
            </div>
            <div v-if="vm.filing" class="cas-grid">
                <div class="cas-card"><div class="cas-label">{{ t('CAS003A_2') }}</div><div>{{ vm.filing.periodId }}</div></div>
                <div class="cas-card"><div class="cas-label">{{ t('CAS003A_3') }}</div><div>{{ vm.filing.method }}</div></div>
                <div class="cas-card"><div class="cas-label">{{ t('CAS003A_4') }}</div><div>{{ vm.filing.status }}</div></div>
                <div class="cas-card"><div class="cas-label">{{ t('CAS003A_5') }}</div><div class="cas-big">{{ money(vm.filing.amount) }}</div></div>
                <div class="cas-card"><div class="cas-label">{{ t('CAS003A_6') }}</div><div>{{ vm.filing.filedAt || '—' }}</div></div>
            </div>
            <div v-if="vm.state === 'SAVING'" class="cas-saving">
                <div class="spinner small"></div>
                <span>Đang tạo báo cáo…</span>
            </div>
            <div v-if="vm.state === 'SUCCESS'" class="cas-success">✅ {{ t('CAS003A_12') }}</div>
        </div>

        <template #actions>
            <NtsButton variant="transparent" @click="onRetry">{{ t('CAS003A_11') }}</NtsButton>
        </template>
    </app-page-layout>
</template>
