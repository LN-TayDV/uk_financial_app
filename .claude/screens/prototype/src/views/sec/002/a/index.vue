<template>
    <screen-template
        screen-id="SEC002"
        :title="security.symbol + ' — ' + security.name"
        :subtitle="t('SEC002_1')"
    >
        <div class="sec002" role="main" :aria-label="t('SEC002_ARIA_APP')">
            <!-- Header: back + symbol + watchlist + Buy/Sell -->
            <header class="header" role="banner">
                <div class="header__left">
                    <button class="back-btn" type="button" @click="goBack">{{ t('SEC002_2') }}</button>
                    <div class="header__info">
                        <span class="header__symbol">{{ security.symbol }}</span>
                        <span class="header__name">{{ security.name }}</span>
                    </div>
                </div>
                <div class="header__actions">
                    <button
                        class="watchlist-btn"
                        :class="{ active: inWatchlist }"
                        type="button"
                        :aria-label="t('SEC002_ARIA_WATCHLIST')"
                        :title="t('SEC002_ARIA_WATCHLIST')"
                        @click="toggleWatchlist()"
                    >{{ inWatchlist ? '★' : '☆' }}</button>
                    <button class="btn btn--success" type="button" @click="buy()">{{ t('SEC002_3') }}</button>
                    <button class="btn btn--danger" type="button" @click="sell()">{{ t('SEC002_4') }}</button>
                </div>
            </header>

            <!-- Price header (anchor) -->
            <section class="price-header" role="region" :aria-label="t('SEC002_ARIA_PRICE')">
                <div class="price-header__main">
                    <span class="price-header__price">{{ fmtNum(security.price) }} đ</span>
                    <span class="price-header__change" :class="changeClass">{{ changeText }}</span>
                </div>
                <div class="price-header__meta">
                    <span v-for="m in priceMetaItems" :key="m.label">{{ m.label }}: {{ m.value }}</span>
                </div>
            </section>

            <!-- Tabs -->
            <div class="tabs" role="tablist" :aria-label="t('SEC002_ARIA_TABS')">
                <button
                    v-for="def in tabDefs"
                    :key="def.id"
                    class="tab"
                    :class="{ active: activeTab === def.id }"
                    role="tab"
                    type="button"
                    :aria-selected="activeTab === def.id"
                    @click="setTab(def.id)"
                >{{ t(def.key) }}</button>
            </div>

            <!-- Overview tab -->
            <div v-if="activeTab === 'overview'" role="tabpanel" :aria-label="t('SEC002_ARIA_OVERVIEW')">
                <div class="card">
                    <div class="card__header">
                        <h2 class="card__title">{{ t('SEC002_14') }}</h2>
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
                        <h2 class="card__title">{{ t('SEC002_16') }}</h2>
                    </div>
                    <div class="card__body">
                        <p class="about-text">{{ t('SEC002_17') }}</p>
                    </div>
                </div>
            </div>

            <!-- Chart tab -->
            <div v-if="activeTab === 'chart'" role="tabpanel" :aria-label="t('SEC002_ARIA_CHART')">
                <div class="card">
                    <div class="card__header">
                        <h2 class="card__title">{{ t('SEC002_18') }}</h2>
                        <div class="period-selector">
                            <button
                                v-for="p in periodDefs"
                                :key="p"
                                class="period-btn"
                                :class="{ active: activePeriod === p }"
                                type="button"
                                @click="setPeriod(p)"
                            >{{ p }}</button>
                        </div>
                    </div>
                    <div class="card__body">
                        <div class="chart-placeholder">
                            <span class="chart-placeholder__icon" aria-hidden="true">📈</span>
                            <span>{{ t('SEC002_19') }}</span>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Statistics tab -->
            <div v-if="activeTab === 'statistics'" role="tabpanel" :aria-label="t('SEC002_ARIA_STATS')">
                <div class="card">
                    <div class="card__header">
                        <h2 class="card__title">{{ t('SEC002_12') }}</h2>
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
            <div v-if="activeTab === 'corporate'" role="tabpanel" :aria-label="t('SEC002_ARIA_CORP')">
                <div class="card">
                    <div class="card__header">
                        <h2 class="card__title">{{ t('SEC002_25') }}</h2>
                    </div>
                    <div class="card__body card__body--flush">
                        <table class="corp-table">
                            <thead>
                                <tr>
                                    <th class="corp-table__th">{{ t('SEC002_26') }}</th>
                                    <th class="corp-table__th">{{ t('SEC002_27') }}</th>
                                    <th class="corp-table__th corp-table__th--right">{{ t('SEC002_28') }}</th>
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
        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import { useRouter } from 'vue-router'
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import {
    t,
    security,
    statisticsCards,
    corporateActions,
    priceMetaItems,
    statsItems,
    changeText,
    changeClass,
    tabDefs,
    periodDefs,
    activeTab,
    activePeriod,
    inWatchlist,
    setTab,
    setPeriod,
    toggleWatchlist,
    buy,
    sell,
    fmtNum
} from './sec002.vm'
import './sec002.style.css'

const router = useRouter()

function goBack() {
    router.push({ name: 'SEC001' })
}
</script>
