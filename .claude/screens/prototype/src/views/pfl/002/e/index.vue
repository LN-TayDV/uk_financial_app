<template>
    <screen-template :title="t('PFL002E_1')" screen-id="PFL002E">
        <div class="pfl002e pfl-root">
            <!-- Toast -->
            <div v-if="toast" :class="['toast', 'toast--' + toast.type]" role="alert" aria-live="polite">
                {{ toast.message }}
            </div>

        <!-- Back to positions -->
        <div class="pfl002e__header">
            <button class="btn btn--outline btn--sm" @click="() => goBack()">{{ t('PFL002E_2') }}</button>
            <h1 class="pfl002e__title">{{ position?.symbol }} — {{ position?.name }}</h1>
        </div>

        <!-- Loading state -->
        <div v-if="screenState === 'LOADING'" class="state-loading">
            <div class="spinner"></div>
            <p>{{ t('PFL002E_24') }}</p>
        </div>

        <!-- Error state -->
        <div v-else-if="screenState === 'ERROR'" class="state-error">
            <p>{{ errorMessage }}</p>
        </div>

        <!-- Position detail cards -->
        <div v-if="position" class="pfl002e__grid">
            <div class="card pfl002e__card--main">
                <div class="card__header">
                    <h2 class="card__title">{{ t('PFL002E_3') }}</h2>
                </div>
                <div class="card__body">
                    <div class="pfl002e__detail-row">
                        <span class="pfl002e__label">{{ t('PFL002E_4') }}</span>
                        <span class="pfl002e__value">{{ position.symbol }}</span>
                    </div>
                    <div class="pfl002e__detail-row">
                        <span class="pfl002e__label">{{ t('PFL002E_5') }}</span>
                        <span class="pfl002e__value">{{ position.name }}</span>
                    </div>
                    <div class="pfl002e__detail-row">
                        <span class="pfl002e__label">{{ t('PFL002E_6') }}</span>
                        <span class="pfl002e__value cell-right">{{ formatQuantity(position.quantity) }}</span>
                    </div>
                    <div class="pfl002e__detail-row">
                        <span class="pfl002e__label">{{ t('PFL002E_7') }}</span>
                        <span class="pfl002e__value cell-right">{{ fmtMoney(position.averageCost) }}</span>
                    </div>
                    <div class="pfl002e__detail-row">
                        <span class="pfl002e__label">{{ t('PFL002E_8') }}</span>
                        <span class="pfl002e__value cell-right">{{ fmtMoney(position.costBasis) }}</span>
                    </div>
                    <div class="pfl002e__detail-row">
                        <span class="pfl002e__label">{{ t('PFL002E_9') }}</span>
                        <span class="pfl002e__value cell-right">{{ fmtMoney(position.currentPrice) }}</span>
                    </div>
                    <div class="pfl002e__detail-row">
                        <span class="pfl002e__label">{{ t('PFL002E_10') }}</span>
                        <span class="pfl002e__value cell-right">{{ fmtMoney(position.marketValue) }}</span>
                    </div>
                    <div class="pfl002e__detail-row pfl002e__detail-row--gain">
                        <span class="pfl002e__label">{{ t('PFL002E_11') }}</span>
                        <span :class="position.unrealizedGain >= 0 ? 'gain--positive' : 'gain--negative'" class="pfl002e__value cell-right">
                            {{ position.unrealizedGain >= 0 ? '+' : '' }}{{ fmtMoney(position.unrealizedGain) }}
                        </span>
                    </div>
                    <div class="pfl002e__detail-row pfl002e__detail-row--gain">
                        <span class="pfl002e__label">{{ t('PFL002E_12') }}</span>
                        <span :class="position.unrealizedGainPct >= 0 ? 'gain--positive' : 'gain--negative'" class="pfl002e__value cell-right">
                            {{ position.unrealizedGainPct >= 0 ? '+' : '' }}{{ position.unrealizedGainPct.toFixed(2) }}%
                        </span>
                    </div>
                </div>
            </div>

            <div class="card pfl002e__card--actions">
                <div class="card__header">
                    <h2 class="card__title">{{ t('PFL002E_13') }}</h2>
                </div>
                <div class="card__body">
                    <div class="pfl002e__actions">
                        <button class="btn btn--outline" @click="editPosition">{{ t('PFL002E_14') }}</button>
                        <button class="btn btn--danger" @click="deletePosition">{{ t('PFL002E_15') }}</button>
                    </div>
                </div>
            </div>
        </div>

        <!-- Transaction history for this position -->
        <div v-if="positionTxns.length > 0" class="card">
            <div class="card__header">
                <h2 class="card__title">{{ t('PFL002E_16') }} ({{ positionTxns.length }})</h2>
            </div>
            <div class="card__body">
                <table class="data-table">
                    <thead>
                    <tr>
                        <th>{{ t('PFL002E_17') }}</th>
                        <th>{{ t('PFL002E_18') }}</th>
                        <th class="cell-right">{{ t('PFL002E_19') }}</th>
                        <th class="cell-right">{{ t('PFL002E_20') }}</th>
                        <th class="cell-right">{{ t('PFL002E_21') }}</th>
                        <th>{{ t('PFL002E_22') }}</th>
                    </tr>
                    </thead>
                    <tbody>
                    <tr v-for="tx in positionTxns" :key="tx.id">
                        <td>{{ formatDate(tx.executedAt) }}</td>
                        <td>
                            <span :class="'badge badge--' + tx.type.toLowerCase()">{{ typeLabel(tx.type) }}</span>
                        </td>
                        <td class="cell-right">{{ formatQuantity(tx.quantity ?? 0) }}</td>
                        <td class="cell-right">{{ fmtMoney(tx.executedPrice ?? 0) }}</td>
                        <td class="cell-right">{{ fmtMoney(tx.executedValue ?? 0) }}</td>
                        <td>
                            <span :class="'badge ' + statusBadgeClass(tx.status)">{{ statusLabel(tx.status) }}</span>
                        </td>
                    </tr>
                    </tbody>
                </table>
            </div>
        </div>

        <div v-else-if="screenState === 'LOADED'" class="empty-state">
            <div class="empty-state__title">{{ t('PFL002E_23') }}</div>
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
    screenState, position, positionTxns, errorMessage, toast,
    fmtMoney, formatQuantity, formatDate, typeLabel, statusBadgeClass, statusLabel,
    loadPosition, deletePosition as deletePositionVm, t,
} from './pfl002e.vm'
import './pfl002e.style.css'

const {goBack} = useNavigationContext()
const route = useRoute()
const router = useRouter()

const portfolioId = computed(() => {
    const raw = route.query.portfolioId
    const id = Array.isArray(raw) ? raw[0] : raw
    return id ? String(id) : ''
})

const positionId = computed(() => {
    const raw = route.query.positionId
    const id = Array.isArray(raw) ? raw[0] : raw
    return id ? String(id) : ''
})

function editPosition(): void {
    if (!positionId.value) return
    router.push({name: 'PFL002C', query: {...route.query, editPosition: positionId.value}})
}

function deletePosition(): void {
    if (!position.value?.positionId) return
    if (!confirm(`Xóa vị thế ${position.value.symbol}?`)) return
    // UC-PFL-008: Delete position (thực sự xóa dữ liệu)
    deletePositionVm(position.value.positionId)
    goBack()
}

onMounted(() => {
    loadPosition(positionId.value, portfolioId.value)
})
</script>

<style scoped src="./pfl002e.style.css"></style>