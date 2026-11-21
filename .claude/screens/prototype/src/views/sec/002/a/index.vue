<template>
    <screen-template>
        <div :aria-label="t('SEC002A_ARIA_APP')" class="sec002" role="main">
            <!-- Header -->
            <header class="screen-header">
                <div class="screen-header__left">
                    <button class="btn btn--outline" type="button" @click="goBack">{{ t('SEC002A_2') }}</button>
                    <div class="header__info">
                        <span class="header__symbol">{{ security.symbol }}</span>
                        <span class="header__name">{{ security.name }}</span>
                    </div>
                </div>
                <div class="screen-actions">
                    <button
                        :aria-label="t('SEC002A_ARIA_WATCHLIST')"
                        :class="{ active: inWatchlist }"
                        :title="t('SEC002A_ARIA_WATCHLIST')"
                        class="watchlist-btn"
                        type="button"
                        @click="toggleWatchlist"
                    >
                        <span class="watchlist-icon" :class="{ filled: inWatchlist }" aria-hidden="true">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                            </svg>
                        </span>
                        <span class="sr-only">{{ inWatchlist ? t('SEC002A_31') : t('SEC002A_30') }}</span>
                    </button>
                    <button class="btn btn--success" type="button" @click="buy">{{ t('SEC002A_3') }}</button>
                    <button class="btn btn--danger" type="button" @click="sell">{{ t('SEC002A_4') }}</button>
                    <button class="btn btn--outline" type="button" @click="retry">{{ t('SEC002A_32') }}</button>
                </div>
            </header>

            <!-- Price header (anchor) -->
            <section :aria-label="t('SEC002A_ARIA_PRICE')" class="price-header" role="region">
                <div class="price-header__main">
                    <span class="price-header__price">{{ fmtNum(security.price) }} đ</span>
                    <span :class="changeClass" class="price-header__change">{{ changeText }}</span>
                </div>
                <div class="price-header__meta">
                    <span v-for="m in priceMetaItems" :key="m.label">{{ m.label }}: {{ m.value }}</span>
                </div>
            </section>

            <!-- Tabs -->
            <div :aria-label="t('SEC002A_ARIA_TABS')" class="tabs" role="tablist">
                <button
                    v-for="def in tabDefs"
                    :key="def.id"
                    :aria-selected="activeTab === def.id"
                    :class="{ active: activeTab === def.id }"
                    class="tab"
                    role="tab"
                    type="button"
                    @click="setTab(def.id)"
                >{{ t(def.key) }}</button>
            </div>

            <!-- Overview tab -->
            <div v-if="activeTab === 'overview'" :aria-label="t('SEC002A_ARIA_OVERVIEW')" role="tabpanel">
                <div class="card">
                    <div class="card__header">
                        <h2 class="card__title">{{ t('SEC002A_14') }}</h2>
                    </div>
                    <div class="card__body">
                        <div class="stats-grid">
                            <div v-for="s in statsItems" :key="s.label" class="stat-item">
                                <span class="stat-item__label">{{ s.label }}</span>
                                <span class="stat-item__value">{{ s.value }}</span>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="card">
                    <div class="card__header">
                        <h2 class="card__title">{{ t('SEC002A_16') }}</h2>
                    </div>
                    <div class="card__body">
                        <p class="about-text">{{ t('SEC002A_17') }}</p>
                    </div>
                </div>
            </div>

            <!-- Chart tab -->
            <div v-if="activeTab === 'chart'" :aria-label="t('SEC002A_ARIA_CHART')" role="tabpanel">
                <div class="card">
                    <div class="card__header">
                        <h2 class="card__title">{{ t('SEC002A_18') }}</h2>
                        <div class="period-selector">
                            <button
                                v-for="p in periodDefs"
                                :key="p"
                                :class="{ active: activePeriod === p }"
                                class="period-btn"
                                type="button"
                                @click="setPeriod(p)"
                            >{{ p }}</button>
                        </div>
                    </div>
                    <div class="card__body">
                        <FinoraChart :option="priceChartOption" />
                    </div>
                </div>
            </div>

            <!-- Statistics tab -->
            <div v-if="activeTab === 'statistics'" :aria-label="t('SEC002A_ARIA_STATS')" role="tabpanel">
                <div class="card">
                    <div class="card__header">
                        <h2 class="card__title">{{ t('SEC002A_12') }}</h2>
                    </div>
                    <div class="card__body">
                        <div class="metrics-grid">
                            <div v-for="card in statisticsCards" :key="card.titleKey" class="metric-card">
                                <div class="metric-card__title">{{ t(card.titleKey) }}</div>
                                <div v-for="row in card.rows" :key="row.label" class="metric-card__row">
                                    <span class="metric-card__label">{{ row.label }}</span>
                                    <span class="metric-card__value">{{ row.value }}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Corporate Actions tab -->
            <div v-if="activeTab === 'corporate'" :aria-label="t('SEC002A_ARIA_CORP')" role="tabpanel">
                <div class="card">
                    <div class="card__header">
                        <h2 class="card__title">{{ t('SEC002A_25') }}</h2>
                    </div>
                    <div class="card__body card__body--flush">
                        <table class="corp-table">
                            <thead>
                            <tr>
                                <th class="corp-table__th">{{ t('SEC002A_26') }}</th>
                                <th class="corp-table__th">{{ t('SEC002A_27') }}</th>
                                <th class="corp-table__th corp-table__th--right">{{ t('SEC002A_28') }}</th>
                            </tr>
                            </thead>
                            <tbody>
                            <tr v-for="a in corporateActions" :key="a.date" class="corp-table__row">
                                <td class="corp-table__td">{{ a.date }}</td>
                                <td class="corp-table__td">{{ t(a.typeKey) }}</td>
                                <td class="corp-table__td corp-table__td--right">+{{ fmtNum(a.amount) }} đ</td>
                            </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            <!-- Toast container -->
            <div class="sec002__toasts" aria-live="polite">
                <div
                    v-for="toast in toastList"
                    :key="toast.id"
                    :class="'sec002__toast sec002__toast--' + (toast.isError ? 'error' : 'success')"
                >
                    {{ toast.message }}
                </div>
            </div>
        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import {useRouter} from 'vue-router'
import {computed} from 'vue'
import type {EChartsOption} from 'echarts'
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import FinoraChart from '@/components/ui/FinoraChart.vue'
import {
    activePeriod,
    activeTab,
    buy,
    changeClass,
    changeText,
    corporateActions,
    fmtNum,
    inWatchlist,
    periodDefs,
    priceHistory,
    priceMetaItems,
    retry,
    security,
    sell,
    setPeriod,
    setTab,
    statisticsCards,
    statsItems,
    t,
    tabDefs,
    toggleWatchlist,
    toastList
} from './sec002.vm'
import './sec002.style.css'

const router = useRouter()

function goBack() {
    router.push({name: 'SEC001A'})
}

// Price chart: close price line over history
const priceChartOption = computed<EChartsOption>(() => ({
    tooltip: { trigger: 'axis' },
    grid: { left: 60, right: 40, bottom: 70, top: 40 },
    xAxis: {
        type: 'category',
        data: priceHistory.value.map(p => p.date),
        axisLabel: { fontSize: 11 },
    },
    yAxis: {
        type: 'value',
        axisLabel: { formatter: (v: number) => v.toLocaleString('vi-VN'), fontSize: 11 },
    },
    series: [
        {
            name: 'Giá đóng cửa',
            type: 'line',
            smooth: true,
            data: priceHistory.value.map(p => p.close),
            itemStyle: { color: '#2563eb' },
            lineStyle: { width: 2 },
        },
    ],
}))
</script>