<template>
    <screen-template
        screen-id="ORD002"
        :title="order.orderId + ' — ' + headerSubtitle"
        :subtitle="t('ORD002_1')"
    >
        <div class="ord002" role="main" :aria-label="t('ORD002_ARIA_APP')">
            <!-- Header: back + order id/side + actions -->
            <header class="header" role="banner">
                <div class="header__left">
                    <button class="back-btn" type="button" @click="goBack">{{ t('ORD002_2') }}</button>
                    <div class="header__info">
                        <span class="header__title">{{ order.orderId }}</span>
                        <span class="header__subtitle" :class="sideClass">{{ headerSubtitle }}</span>
                    </div>
                </div>
                <div class="header__actions" :aria-label="t('ORD002_ARIA_TOOLBAR')">
                    <button class="btn btn--primary" type="button" @click="newOrder()">{{ t('ORD002_5') }}</button>
                    <button class="btn btn--danger" type="button" @click="cancelOrder()">{{ t('ORD002_6') }}</button>
                </div>
            </header>

            <!-- Status card with progress (ALGO-ORD06) -->
            <section class="status-card">
                <div class="status-card__header">
                    <span class="status-card__label">{{ t('ORD002_7') }}</span>
                    <span class="badge" :class="statusBadgeClass">{{ statusText }}</span>
                </div>
                <div class="status-card__progress">
                    <div class="progress-bar">
                        <div
                            class="progress-bar__fill"
                            :class="{ 'progress-bar__fill--partial': progressPct < 100 }"
                            :style="{ width: progressPct + '%' }"
                        ></div>
                    </div>
                    <span class="progress-text">{{ progressText }}</span>
                </div>
            </section>

            <!-- Detail cards -->
            <div class="detail-grid">
                <div class="detail-card">
                    <div class="detail-card__title">{{ t('ORD002_10') }}</div>
                    <div class="detail-row">
                        <span class="detail-row__label">{{ t('ORD002_11') }}</span>
                        <span class="detail-row__value">{{ order.orderId }}</span>
                    </div>
                    <div class="detail-row">
                        <span class="detail-row__label">{{ t('ORD002_12') }}</span>
                        <span class="detail-row__value" :class="sideClass">{{ sideText }}</span>
                    </div>
                    <div class="detail-row">
                        <span class="detail-row__label">{{ t('ORD002_13') }}</span>
                        <span class="detail-row__value">{{ orderTypeText }}</span>
                    </div>
                    <div class="detail-row">
                        <span class="detail-row__label">{{ t('ORD002_14') }}</span>
                        <span class="detail-row__value">{{ order.date }}</span>
                    </div>
                </div>

                <div class="detail-card">
                    <div class="detail-card__title">{{ t('ORD002_15') }}</div>
                    <div class="detail-row">
                        <span class="detail-row__label">{{ t('ORD002_16') }}</span>
                        <span class="detail-row__value detail-row__value--link">{{ order.symbol }}</span>
                    </div>
                    <div class="detail-row">
                        <span class="detail-row__label">{{ t('ORD002_17') }}</span>
                        <span class="detail-row__value">{{ order.symbolName }}</span>
                    </div>
                    <div class="detail-row">
                        <span class="detail-row__label">{{ t('ORD002_18') }}</span>
                        <span class="detail-row__value">{{ fmtNum(order.price) }} đ</span>
                    </div>
                </div>

                <div class="detail-card">
                    <div class="detail-card__title">{{ t('ORD002_19') }}</div>
                    <div class="detail-row">
                        <span class="detail-row__label">{{ t('ORD002_20') }}</span>
                        <span class="detail-row__value">{{ order.quantity }}</span>
                    </div>
                    <div class="detail-row">
                        <span class="detail-row__label">{{ t('ORD002_21') }}</span>
                        <span class="detail-row__value detail-row__value--success">{{ order.filledQty }}</span>
                    </div>
                    <div class="detail-row">
                        <span class="detail-row__label">{{ t('ORD002_22') }}</span>
                        <span class="detail-row__value">{{ remainingQty }}</span>
                    </div>
                    <div class="detail-row">
                        <span class="detail-row__label">{{ t('ORD002_23') }}</span>
                        <span class="detail-row__value">{{ fmtNum(order.filledTotal) }} đ</span>
                    </div>
                </div>
            </div>

            <!-- Tabs: Details / Fills -->
            <div class="tabs" role="tablist" :aria-label="t('ORD002_ARIA_TABS')">
                <button
                    class="tab"
                    :class="{ active: activeTab === 'details' }"
                    role="tab"
                    type="button"
                    :aria-selected="activeTab === 'details'"
                    @click="switchTab('details')"
                >{{ t('ORD002_24') }}</button>
                <button
                    class="tab"
                    :class="{ active: activeTab === 'fills' }"
                    role="tab"
                    type="button"
                    :aria-selected="activeTab === 'fills'"
                    @click="switchTab('fills')"
                >{{ t('ORD002_25') }}</button>
            </div>

            <!-- Details tab -->
            <div v-if="activeTab === 'details'" role="tabpanel">
                <div class="card">
                    <div class="card__header">
                        <h2 class="card__title">{{ t('ORD002_26') }}</h2>
                    </div>
                    <div class="card__body">
                        <div class="detail-grid detail-grid--flush">
                            <div class="detail-row">
                                <span class="detail-row__label">{{ t('ORD002_27') }}</span>
                                <span class="detail-row__value">{{ order.portfolio }}</span>
                            </div>
                            <div class="detail-row">
                                <span class="detail-row__label">{{ t('ORD002_28') }}</span>
                                <span class="detail-row__value">{{ fmtNum(order.price) }} đ</span>
                            </div>
                            <div class="detail-row">
                                <span class="detail-row__label">{{ t('ORD002_29') }}</span>
                                <span class="detail-row__value">{{ fmtNum(order.total) }} đ</span>
                            </div>
                            <div class="detail-row">
                                <span class="detail-row__label">{{ t('ORD002_30') }}</span>
                                <span class="detail-row__value">{{ fmtNum(order.fee) }} đ</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Fills tab (ALGO-ORD05) -->
            <div v-if="activeTab === 'fills'" role="tabpanel">
                <div class="card">
                    <div class="card__header">
                        <h2 class="card__title">{{ t('ORD002_31') }}</h2>
                    </div>
                    <div class="card__body">
                        <table class="data-table">
                            <thead>
                                <tr>
                                    <th>{{ t('ORD002_32') }}</th>
                                    <th>{{ t('ORD002_33') }}</th>
                                    <th>{{ t('ORD002_34') }}</th>
                                    <th>{{ t('ORD002_35') }}</th>
                                    <th>{{ t('ORD002_36') }}</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr v-for="f in fills" :key="f.time">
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
        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import { useRouter } from 'vue-router'
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import {
    t,
    order,
    fills,
    sideText,
    sideClass,
    headerSubtitle,
    orderTypeText,
    statusText,
    statusBadgeClass,
    progressPct,
    progressText,
    remainingQty,
    activeTab,
    switchTab,
    newOrder,
    cancelOrder,
    fmtNum
} from './ord002.vm'
import './ord002.style.css'

const router = useRouter()

function goBack() {
    router.push({ name: 'ORD001' })
}
</script>
