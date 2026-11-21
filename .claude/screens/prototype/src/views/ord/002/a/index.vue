<template>
    <screen-template>
        <div :aria-label="t('ORD002A_35')" class="ord002" role="main">
            <!-- Toast -->
            <div v-if="toast" :class="'toast--' + toast.type" class="toast">{{ toast.message }}</div>

            <!-- Header -->
            <header class="screen-header">
                <div class="screen-header__left">
                    <button class="btn btn--outline" type="button" @click="goBack()">← {{ t('ORD002A_2') }}</button>
                    <h1 class="screen-title">{{ order?.orderId ?? t('ORD002A_1') }}</h1>
                    <p class="screen-subtitle">{{ headerSubtitle }}</p>
                </div>
                <div :aria-label="t('ORD002A_36')" class="screen-actions" role="group">
                    <button class="btn btn--primary" type="button" @click="newOrder()">{{ t('ORD002A_31') }}</button>
                    <button
                        v-if="canModify"
                        class="btn btn--outline"
                        type="button"
                        @click="modifyOrder()"
                    >
                        {{ t('ORD002A_33') }}
                    </button>
                    <button
                        class="btn btn--danger"
                        :disabled="!canCancel"
                        :title="cancelDisabledReason"
                        type="button"
                        @click="openCancelConfirm()"
                    >
                        {{ t('ORD002A_32') }}
                    </button>
                    <button class="btn btn--outline" type="button" @click="exportCsv()">{{ t('ORD002A_34') }}</button>
                </div>
            </header>

            <!-- LOADING -->
            <div v-if="screenState === 'LOADING' || screenState === 'INITIAL'" class="state-box">
                <p class="state-box__text">{{ t('ORD002A_38') }}</p>
            </div>

            <!-- NOT_FOUND / ERROR -->
            <div v-else-if="screenState === 'NOT_FOUND' || screenState === 'ERROR'" class="state-box">
                <p class="state-box__text">{{ errorMessage }}</p>
                <div class="state-box__actions">
                    <button class="btn btn--primary" type="button" @click="retry()">{{ t('ORD002A_41') }}</button>
                    <button class="btn btn--outline" type="button" @click="goBack()">{{ t('ORD002A_2') }}</button>
                </div>
            </div>

            <!-- LOADED -->
            <template v-else-if="order">
                <!-- Status card with progress (ALGO-ORD06) -->
                <section class="status-card">
                    <div class="status-card__header">
                        <span class="status-card__label">{{ t('ORD002A_4') }}</span>
                        <span :class="statusBadgeClass" class="badge">{{ statusText }}</span>
                    </div>
                    <div class="status-card__progress">
                        <span class="progress-label">{{ t('ORD002A_58') }}</span>
                        <div class="progress-bar">
                            <div
                                :class="{ 'progress-bar__fill--partial': progressPct < 100 }"
                                :style="{ width: progressPct + '%' }"
                                class="progress-bar__fill"
                            ></div>
                        </div>
                        <span class="progress-text">{{ progressText }}</span>
                    </div>
                </section>

                <!-- Detail cards -->
                <div class="detail-grid">
                    <div class="detail-card">
                        <div class="detail-card__title">{{ t('ORD002A_19') }}</div>
                        <div class="detail-row">
                            <span class="detail-row__label">{{ t('ORD002A_3') }}</span>
                            <span class="detail-row__value">{{ order.orderId }}</span>
                        </div>
                        <div class="detail-row">
                            <span class="detail-row__label">{{ t('ORD002A_5') }}</span>
                            <span :class="sideClass" class="detail-row__value">{{ sideText }}</span>
                        </div>
                        <div class="detail-row">
                            <span class="detail-row__label">{{ t('ORD002A_6') }}</span>
                            <span class="detail-row__value">{{ orderTypeText }}</span>
                        </div>
                        <div class="detail-row">
                            <span class="detail-row__label">{{ t('ORD002A_7') }}</span>
                            <span class="detail-row__value">{{ order.date }}</span>
                        </div>
                        <div v-if="order.status === 'CANCELLED' && order.cancelReason" class="detail-row">
                            <span class="detail-row__label">{{ t('ORD002A_55') }}</span>
                            <span class="detail-row__value detail-row__value--danger">{{ order.cancelReason }}</span>
                        </div>
                    </div>

                    <div class="detail-card">
                        <div class="detail-card__title">{{ t('ORD002A_8') }}</div>
                        <div class="detail-row">
                            <span class="detail-row__label">{{ t('ORD002A_9') }}</span>
                            <span class="detail-row__value detail-row__value--link">{{ order.symbol }}</span>
                        </div>
                        <div class="detail-row">
                            <span class="detail-row__label">{{ t('ORD002A_10') }}</span>
                            <span class="detail-row__value">{{ order.symbolName }}</span>
                        </div>
                        <div class="detail-row">
                            <span class="detail-row__label">{{ t('ORD002A_11') }}</span>
                            <span class="detail-row__value">{{ fmtNum(order.price) }} đ</span>
                        </div>
                    </div>

                    <div class="detail-card">
                        <div class="detail-card__title">{{ t('ORD002A_12') }}</div>
                        <div class="detail-row">
                            <span class="detail-row__label">{{ t('ORD002A_12') }}</span>
                            <span class="detail-row__value">{{ order.quantity }}</span>
                        </div>
                        <div class="detail-row">
                            <span class="detail-row__label">{{ t('ORD002A_13') }}</span>
                            <span class="detail-row__value detail-row__value--success">{{ order.filledQty }}</span>
                        </div>
                        <div class="detail-row">
                            <span class="detail-row__label">{{ t('ORD002A_14') }}</span>
                            <span class="detail-row__value">{{ remainingQty }}</span>
                        </div>
                        <div class="detail-row">
                            <span class="detail-row__label">{{ t('ORD002A_15') }}</span>
                            <span class="detail-row__value">{{ fmtNum(order.total) }} đ</span>
                        </div>
                    </div>
                </div>

                <!-- Tabs: Details / Fills -->
                <div :aria-label="t('ORD002A_37')" class="tabs" role="tablist">
                    <button
                        :aria-selected="activeTab === 'details'"
                        :class="{ active: activeTab === 'details' }"
                        class="tab"
                        role="tab"
                        type="button"
                        @click="switchTab('details')"
                    >
                        {{ t('ORD002A_20') }}
                    </button>
                    <button
                        :aria-selected="activeTab === 'fills'"
                        :class="{ active: activeTab === 'fills' }"
                        class="tab"
                        role="tab"
                        type="button"
                        @click="switchTab('fills')"
                    >
                        {{ t('ORD002A_21') }}
                    </button>
                </div>

                <!-- Details tab -->
                <div v-if="activeTab === 'details'" role="tabpanel">
                    <div class="card">
                        <div class="card__header">
                            <h2 class="card__title">{{ t('ORD002A_22') }}</h2>
                        </div>
                        <div class="card__body">
                            <div class="detail-grid detail-grid--flush">
                                <div class="detail-row">
                                    <span class="detail-row__label">{{ t('ORD002A_17') }}</span>
                                    <span class="detail-row__value">{{ order.portfolio }}</span>
                                </div>
                                <div class="detail-row">
                                    <span class="detail-row__label">{{ t('ORD002A_18') }}</span>
                                    <span class="detail-row__value">{{ fmtNum(avgFillPrice) }} đ</span>
                                </div>
                                <div class="detail-row">
                                    <span class="detail-row__label">{{ t('ORD002A_57') }}</span>
                                    <span class="detail-row__value">{{ fmtNum(filledTotal) }} đ</span>
                                </div>
                                <div class="detail-row">
                                    <span class="detail-row__label">{{ t('ORD002A_16') }}</span>
                                    <span class="detail-row__value">{{ fmtNum(totalFee) }} đ</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Fills tab (ALGO-ORD05) -->
                <div v-if="activeTab === 'fills'" role="tabpanel">
                    <div class="card">
                        <div class="card__header">
                            <h2 class="card__title">{{ t('ORD002A_21') }}</h2>
                        </div>
                        <div class="card__body">
                            <!-- AF-1: lệnh PENDING chưa có khớp -->
                            <p v-if="fills.length === 0" class="state-empty">{{ t('ORD002A_42') }}</p>
                            <table v-else class="data-table">
                                <thead>
                                <tr>
                                    <th>{{ t('ORD002A_50') }}</th>
                                    <th>{{ t('ORD002A_51') }}</th>
                                    <th>{{ t('ORD002A_52') }}</th>
                                    <th>{{ t('ORD002A_53') }}</th>
                                    <th>{{ t('ORD002A_54') }}</th>
                                </tr>
                                </thead>
                                <tbody>
                                <tr v-for="f in fills" :key="f.id">
                                    <td>{{ f.time }}</td>
                                    <td>{{ fmtNum(f.price) }} đ</td>
                                    <td>{{ f.quantity }}</td>
                                    <td>{{ fmtNum(f.total) }} đ</td>
                                    <td>{{ fmtNum(f.fee) }} đ</td>
                                </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </template>

            <!-- Z-DLG: cancel confirmation -->
            <div v-if="cancelConfirmOpen" class="modal-backdrop" role="dialog" aria-modal="true"
                 :aria-label="t('ORD002A_43')">
                <div class="modal">
                    <h2 class="modal__title">{{ t('ORD002A_43') }}</h2>
                    <p class="modal__body">{{ t('ORD002A_44') }}</p>
                    <p class="modal__body modal__body--strong">{{ order?.orderId }}</p>
                    <div class="modal__actions">
                        <button class="btn btn--danger" type="button" @click="confirmCancel()">
                            {{ t('ORD002A_45') }}
                        </button>
                        <button class="btn btn--outline" type="button" @click="closeCancelConfirm()">
                            {{ t('ORD002A_46') }}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import {onMounted} from 'vue'
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import {useNavigation} from '@/composables/useNavigation'
import {
    activeTab,
    avgFillPrice,
    cancelConfirmOpen,
    canCancel,
    canModify,
    cancelDisabledReason,
    closeCancelConfirm,
    confirmCancel,
    errorMessage,
    exportCsv,
    filledTotal,
    fills,
    fmtNum,
    headerSubtitle,
    loadOrder,
    modifyOrder,
    newOrder,
    openCancelConfirm,
    order,
    orderTypeText,
    progressPct,
    progressText,
    remainingQty,
    retry,
    sideClass,
    sideText,
    screenState,
    statusBadgeClass,
    statusText,
    switchTab,
    t,
    toast,
    totalFee,
    DEFAULT_ORDER_ID
} from './ord002.vm'
import {useRoute} from 'vue-router'
import './ord002.style.css'

const route = useRoute()
const {goBack: navigateBack} = useNavigation()

/** Back to the parent list (ORD-001A) — Parent contract. */
function goBack() {
    navigateBack('/view/ord/001/a')
}

onMounted(() => {
    // Context contract: orderId (canonical) — `id` accepted as legacy alias
    const orderId = (route.query.orderId ?? route.query.id) as string | undefined
    void loadOrder(orderId || DEFAULT_ORDER_ID)
})
</script>
