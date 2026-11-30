<script lang="ts" setup>
import {onMounted, onUnmounted} from 'vue';
import {getModel} from '@common/screen';
import {t} from './acc001.a.vm';

const vm = getModel('ACC001_A');
vm.setupView();

function money(n: number): string {
    return n?.toLocaleString('vi-VN') ?? '0';
}

function onDeposit() {
    const amt = Number((document.getElementById('depositAmt') as HTMLInputElement)?.value || 0);
    if (amt > 0) void vm.deposit(amt);
}

function onWithdraw() {
    const amt = Number((document.getElementById('withdrawAmt') as HTMLInputElement)?.value || 0);
    if (amt > 0) void vm.withdraw(amt);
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
    <app-page-layout :title="t('ACC001A_1')" subtitle="Số dư và giao dịch gần đây của tài khoản" align="start">
        <div v-if="vm.state === 'ERROR'" class="acc-error">
            <div class="error-icon">!</div>
            <div class="error-message">{{ vm.errorMessage }}</div>
            <NtsButton variant="transparent" @click="onRetry">{{ t('ACC001A_21') }}</NtsButton>
        </div>

        <div v-if="vm.state === 'LOADING'" class="acc-loading">
            <div class="spinner"></div>
            <span>{{ t('ACC001A_19') }}</span>
        </div>

        <form v-if="vm.state === 'LOADED' || vm.state === 'SAVING'" class="acc-form" @submit.prevent>
            <div class="acc-summary">
                <div class="acc-card">
                    <div class="acc-label">{{ t('ACC001A_4') }}</div>
                    <div class="acc-value">{{ vm.account?.accountName }}</div>
                    <div class="acc-sub">{{ t('ACC001A_3') }}: {{ vm.account?.accountNumber }} · {{ t('ACC001A_5') }}: {{ vm.account?.currency }}</div>
                </div>
                <div class="acc-balance">
                    <div class="acc-label">{{ t('ACC001A_6') }}</div>
                    <div class="acc-big">{{ money(vm.account?.balance) }} {{ vm.account?.currency }}</div>
                    <div class="acc-badge" :class="{ active: vm.isActive }">{{ vm.isActive ? t('ACC001A_9') : t('ACC001A_11') }}</div>
                </div>
            </div>

            <div class="acc-actions">
                <NtsButton variant="primary" @click="onDeposit">{{ t('ACC001A_22') }}</NtsButton>
                <NtsButton variant="transparent" @click="onWithdraw">{{ t('ACC001A_23') }}</NtsButton>
                <input id="depositAmt" type="number" placeholder="Số tiền" min="0" step="1000" />
            </div>

            <div class="acc-section">
                <div class="acc-section-title">{{ t('ACC001A_12') }}</div>
                <NtsFixedTable height="260">
                    <thead>
                        <tr><th>{{ t('ACC001A_13') }}</th><th>{{ t('ACC001A_14') }}</th><th>{{ t('ACC001A_15') }}</th><th>{{ t('ACC001A_16') }}</th><th>{{ t('ACC001A_17') }}</th><th>{{ t('ACC001A_18') }}</th></tr>
                    </thead>
                    <tbody>
                        <tr v-for="tx in vm.transactions" :key="tx.id">
                            <td>{{ tx.createdAt }}</td><td>{{ tx.type }}</td><td>{{ money(tx.amount) }}</td><td>{{ money(tx.fee) }}</td><td>{{ money(tx.netAmount) }}</td><td>{{ tx.status }}</td>
                        </tr>
                    </tbody>
                </NtsFixedTable>
            </div>

            <div v-if="vm.state === 'SAVING'" class="acc-saving">
                <div class="spinner small"></div>
                <span>Đang xử lý…</span>
            </div>
            <div v-if="vm.state === 'SUCCESS'" class="acc-success">✅ Giao dịch thành công</div>
        </form>

        <template #actions>
            <NtsButton variant="primary" @click="onRetry">{{ t('ACC001A_21') }}</NtsButton>
        </template>
    </app-page-layout>
</template>
