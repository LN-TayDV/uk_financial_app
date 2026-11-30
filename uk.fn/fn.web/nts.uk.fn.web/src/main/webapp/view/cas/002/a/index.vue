<script lang="ts" setup>
import {onMounted, onUnmounted} from 'vue';
import {getModel} from '@common/screen';
import {t} from './cas002.a.vm';

const vm = getModel('CAS002_A');
vm.setupView();

function money(n: number): string {
    return n?.toLocaleString('vi-VN') ?? '0';
}

function onRun() {
    void vm.run();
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
    <app-page-layout :title="t('CAS002A_1')" subtitle="Dự báo dòng tiền ngắn hạn" align="start">
        <div v-if="vm.state === 'ERROR'" class="cas-error">
            <div class="error-icon">!</div>
            <div class="error-message">{{ vm.errorMessage }}</div>
            <NtsButton variant="transparent" @click="onRetry">{{ t('CAS002A_10') }}</NtsButton>
        </div>

        <div v-if="vm.state === 'LOADING'" class="cas-loading">
            <div class="spinner"></div>
            <span>{{ t('CAS002A_8') }}</span>
        </div>

        <div v-if="vm.state === 'LOADED' || vm.state === 'SAVING'" class="cas-section">
            <div class="cas-form">
                <label>{{ t('CAS002A_2') }}</label>
                <select v-model="vm.query.scenarioId">
                    <option value="BASE">Cơ sở</option><option value="OPTIMISTIC">Lạc quan</option><option value="PESSIMISTIC">Bi quan</option>
                </select>
                <label>{{ t('CAS002A_3') }}</label>
                <input v-model.number="vm.query.horizonDays" type="number" min="1" max="365" />
                <NtsButton variant="primary" @click="onRun">{{ t('CAS002A_7') }}</NtsButton>
            </div>
            <div v-if="vm.forecast" class="cas-grid">
                <div class="cas-card"><div class="cas-label">{{ t('CAS002A_4') }}</div><div class="cas-big">{{ money(vm.forecast.totalInflow) }}</div></div>
                <div class="cas-card"><div class="cas-label">{{ t('CAS002A_5') }}</div><div class="cas-big">{{ money(vm.forecast.totalOutflow) }}</div></div>
                <div class="cas-card"><div class="cas-label">{{ t('CAS002A_6') }}</div><div class="cas-big">{{ money(vm.forecast.netCashFlow) }}</div></div>
            </div>
            <div v-if="vm.state === 'SAVING'" class="cas-saving">
                <div class="spinner small"></div>
                <span>Đang chạy dự báo…</span>
            </div>
            <div v-if="vm.state === 'SUCCESS'" class="cas-success">✅ {{ t('CAS002A_11') }}</div>
        </div>

        <template #actions>
            <NtsButton variant="transparent" @click="onRetry">{{ t('CAS002A_10') }}</NtsButton>
        </template>
    </app-page-layout>
</template>
