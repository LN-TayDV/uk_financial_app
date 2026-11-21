<template>
    <screen-template :title="t('PFL002F_1')" screen-id="PFL002F">
        <div class="pfl002f pfl-root">
            <!-- Toast -->
            <div v-if="toast" :class="['toast', 'toast--' + toast.type]" role="alert" aria-live="polite">
                {{ toast.message }}
            </div>

        <!-- Back to transactions -->
        <div class="pfl002f__header">
            <button class="btn btn--outline btn--sm" @click="() => goBack()">{{ t('PFL002F_2') }}</button>
            <h1 class="pfl002f__title">{{ transaction?.symbol || t('PFL002F_3') }}</h1>
        </div>

        <!-- Loading state -->
        <div v-if="screenState === 'LOADING'" class="state-loading">
            <div class="spinner"></div>
            <p>{{ t('PFL002F_17') }}</p>
        </div>

        <!-- Error state -->
        <div v-else-if="screenState === 'ERROR'" class="state-error">
            <p>{{ errorMessage }}</p>
        </div>

        <!-- Transaction detail cards -->
        <div v-if="transaction" class="pfl002f__grid">
            <div class="card pfl002f__card--main">
                <div class="card__header">
                    <h2 class="card__title">{{ t('PFL002F_4') }}</h2>
                </div>
                <div class="card__body">
                    <div class="pfl002f__detail-row">
                        <span class="pfl002f__label">{{ t('PFL002F_5') }}</span>
                        <span class="pfl002f__value">{{ formatDate(transaction.executedAt) }}</span>
                    </div>
                    <div class="pfl002f__detail-row">
                        <span class="pfl002f__label">{{ t('PFL002F_6') }}</span>
                        <span class="pfl002f__value">
                            <span :class="'badge badge--' + transaction.type.toLowerCase()">{{ typeLabel(transaction.type) }}</span>
                        </span>
                    </div>
                    <div class="pfl002f__detail-row">
                        <span class="pfl002f__label">{{ t('PFL002F_7') }}</span>
                        <span class="pfl002f__value">{{ transaction.symbol || '—' }}</span>
                    </div>
                    <div class="pfl002f__detail-row">
                        <span class="pfl002f__label">{{ t('PFL002F_8') }}</span>
                        <span class="pfl002f__value cell-right">{{ formatQuantity(transaction.quantity ?? 0) }}</span>
                    </div>
                    <div class="pfl002f__detail-row">
                        <span class="pfl002f__label">{{ t('PFL002F_9') }}</span>
                        <span class="pfl002f__value cell-right">{{ fmtMoney(transaction.executedPrice ?? 0) }}</span>
                    </div>
                    <div class="pfl002f__detail-row">
                        <span class="pfl002f__label">{{ t('PFL002F_10') }}</span>
                        <span class="pfl002f__value cell-right">{{ fmtMoney(transaction.executedValue ?? 0) }}</span>
                    </div>
                    <div class="pfl002f__detail-row">
                        <span class="pfl002f__label">{{ t('PFL002F_11') }}</span>
                        <span class="pfl002f__value cell-right">{{ fmtMoney(transaction.brokerFee ?? 0) }}</span>
                    </div>
                    <div class="pfl002f__detail-row pfl002f__detail-row--gain">
                        <span class="pfl002f__label">{{ t('PFL002F_12') }}</span>
                        <span v-if="transaction.realizedGain !== undefined" :class="transaction.realizedGain >= 0 ? 'gain--positive' : 'gain--negative'" class="pfl002f__value cell-right">
                            {{ transaction.realizedGain >= 0 ? '+' : '' }}{{ fmtMoney(transaction.realizedGain) }}
                        </span>
                        <span v-else class="pfl002f__value cell-right text-muted">—</span>
                    </div>
                    <div class="pfl002f__detail-row">
                        <span class="pfl002f__label">{{ t('PFL002F_13') }}</span>
                        <span class="pfl002f__value">
                            <span :class="'badge ' + statusBadgeClass(transaction.status)">{{ statusLabel(transaction.status) }}</span>
                        </span>
                    </div>
                </div>
            </div>

            <div class="card pfl002f__card--actions">
                <div class="card__header">
                    <h2 class="card__title">{{ t('PFL002F_14') }}</h2>
                </div>
                <div class="card__body">
                    <div class="pfl002f__actions">
                        <button class="btn btn--outline" @click="editTransaction">{{ t('PFL002F_15') }}</button>
                        <button class="btn btn--danger" @click="deleteTransaction">{{ t('PFL002F_16') }}</button>
                    </div>
                </div>
            </div>
        </div>

        <div v-else-if="screenState === 'LOADED'" class="empty-state">
            <div class="empty-state__title">{{ t('PFL002F_17') }}</div>
        </div>
        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import {computed, onMounted} from 'vue'
import {useRoute, useRouter} from 'vue-router'
import {useNavigationContext} from '@/composables/useNavigationContext'
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import {
    screenState, transaction, errorMessage, toast,
    fmtMoney, formatQuantity, formatDate, typeLabel, statusBadgeClass, statusLabel,
    loadTransaction, deleteTransaction as deleteTransactionVm, t,
} from './pfl002f.vm'
import './pfl002f.style.css'

const {goBack} = useNavigationContext()
const route = useRoute()
const router = useRouter()

const portfolioId = computed(() => {
    const raw = route.query.portfolioId
    const id = Array.isArray(raw) ? raw[0] : raw
    return id ? String(id) : ''
})

const transactionId = computed(() => {
    const raw = route.query.transactionId
    const id = Array.isArray(raw) ? raw[0] : raw
    return id ? String(id) : ''
})

function editTransaction(): void {
    if (!transactionId.value) return
    router.push({name: 'PFL002D', query: {...route.query, editTransaction: transactionId.value}})
}

function deleteTransaction(): void {
    if (!transaction.value?.id) return
    if (!confirm(`Xóa giao dịch ${transaction.value.id}?`)) return
    // UC-PFL-009: Delete transaction (thực sự xóa dữ liệu)
    deleteTransactionVm(transaction.value.id)
    goBack()
}

onMounted(() => {
    loadTransaction(transactionId.value, portfolioId.value)
})
</script>

<style scoped src="./pfl002f.style.css"></style>