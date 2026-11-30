<script lang="ts" setup>
import {onMounted, onUnmounted} from 'vue';
import {getModel} from '@common/screen';
import {t} from './acc102.a.vm';

const vm = getModel('ACC102_A');
vm.setupView();

function money(n: number): string {
    return n?.toLocaleString('vi-VN') ?? '0';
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
    <app-page-layout :title="t('ACC102A_1')" subtitle="Chi tiết các khoản giao dịch" align="start">
        <div v-if="vm.state === 'ERROR'" class="acc-error">
            <div class="error-icon">!</div>
            <div class="error-message">{{ vm.errorMessage }}</div>
            <NtsButton variant="transparent" @click="onRetry">{{ t('ACC102A_13') }}</NtsButton>
        </div>

        <div v-if="vm.state === 'LOADING'" class="acc-loading">
            <div class="spinner"></div>
            <span>{{ t('ACC102A_11') }}</span>
        </div>

        <div v-if="vm.state === 'LOADED' || vm.state === 'ERROR'" class="acc-section">
            <div class="acc-section-title">{{ t('ACC102A_2') }}: {{ vm.transactionId }}</div>
            <div v-if="vm.empty">{{ t('ACC102A_14') }}</div>
            <NtsFixedTable height="320" v-else>
                <thead>
                    <tr>
                        <th>{{ t('ACC102A_3') }}</th><th>{{ t('ACC102A_4') }}</th><th>{{ t('ACC102A_5') }}</th>
                        <th>{{ t('ACC102A_6') }}</th><th>{{ t('ACC102A_7') }}</th><th>{{ t('ACC102A_8') }}</th>
                        <th>{{ t('ACC102A_9') }}</th><th>{{ t('ACC102A_10') }}</th>
                    </tr>
                </thead>
                <tbody>
                    <tr v-for="tx in vm.transactions" :key="tx.id">
                        <td>{{ tx.createdAt }}</td><td>{{ tx.type }}</td><td>{{ money(tx.amount) }}</td>
                        <td>{{ money(tx.fee) }}</td><td>{{ money(tx.netAmount) }}</td><td>{{ tx.reference }}</td>
                        <td>{{ tx.description }}</td><td>{{ tx.status }}</td>
                    </tr>
                </tbody>
            </NtsFixedTable>
        </div>

        <template #actions>
            <NtsButton variant="transparent" @click="onRetry">{{ t('ACC102A_13') }}</NtsButton>
        </template>
    </app-page-layout>
</template>
