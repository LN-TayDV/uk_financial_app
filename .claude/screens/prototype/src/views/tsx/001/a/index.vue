<template>
    <screen-template :title="t('TSX001A_1')" screen-id="TSX001A">
        <div class="tsx001">
            <div class="container">
                <header class="cmd-bar">
                    <h1 class="cmd-bar__title">{{ t('TSX001A_2') }}</h1>
                    <div class="cmd-bar__right">
                        <button class="btn btn--outline" @click="onAddSeries">{{ t('TSX001A_13') }}</button>
                        <button class="btn btn--outline" @click="onSaveView">{{ t('TSX001A_14') }}</button>
                        <button class="btn btn--outline" @click="onSendToCFO">{{ t('TSX001A_15') }}</button>
                        <button class="btn btn--primary" @click="onExport">{{ t('TSX001A_16') }}</button>
                    </div>
                </header>

                <div class="filter-bar">
                    <div class="filter-group">
                        <span class="filter-label">{{ t('TSX001A_6') }}:</span>
                        <select v-model="fromPeriod" class="filter-select">
                            <option v-for="p in periods" :key="p.id" :value="p.id">{{ p.label }}</option>
                        </select>
                    </div>
                    <div class="filter-group">
                        <span class="filter-label">{{ t('TSX001A_7') }}:</span>
                        <select v-model="toPeriod" class="filter-select">
                            <option v-for="p in periods" :key="p.id" :value="p.id">{{ p.label }}</option>
                        </select>
                    </div>
                    <div class="filter-group">
                        <span class="filter-label">{{ t('TSX001A_8') }}:</span>
                        <select v-model="analysisMode" class="filter-select">
                            <option value="YTD">{{ t('TSX001A_10') }}</option>
                            <option value="QTD">{{ t('TSX001A_11') }}</option>
                            <option value="CAGR">{{ t('TSX001A_12') }}</option>
                        </select>
                    </div>
                    <div class="scenario-tabs">
                        <button :class="{ active: activeScenario === 'ACTUAL' }" class="scenario-tab"
                                @click="activeScenario = 'ACTUAL'">{{ t('TSX001A_19') }}
                        </button>
                        <button :class="{ active: activeScenario === 'BUDGET' }" class="scenario-tab"
                                @click="activeScenario = 'BUDGET'">{{ t('TSX001A_20') }}
                        </button>
                        <button :class="{ active: activeScenario === 'FORECAST' }" class="scenario-tab"
                                @click="activeScenario = 'FORECAST'">{{ t('TSX001A_21') }}
                        </button>
                    </div>
                </div>

                <div class="card">
                    <div class="card__header">
                        <h2 class="card__title">{{ t('TSX001A_28') }}</h2>
                        <div class="view-toggle">
                            <button :class="{ active: activeView === 'table' }" class="view-btn"
                                    @click="activeView = 'table'">{{ t('TSX001A_28') }}
                            </button>
                            <button :class="{ active: activeView === 'chart' }" class="view-btn"
                                    @click="activeView = 'chart'">{{ t('TSX001A_51') }}
                            </button>
                        </div>
                    </div>
                    <div class="card__body">
                        <table class="data-table">
                            <thead>
                            <tr>
                                <th>{{ t('TSX001A_29') }}</th>
                                <th v-for="row in dataRows" :key="row.period">{{ row.period }}</th>
                            </tr>
                            </thead>
                            <tbody>
                            <tr>
                                <td>Doanh thu (Tỷ)</td>
                                <td class="num" v-for="row in dataRows" :key="row.period">{{ row.revenue }}</td>
                            </tr>
                            <tr>
                                <td>Lợi nhuận (Tỷ)</td>
                                <td class="num" v-for="row in dataRows" :key="row.period">{{ row.profit }}</td>
                            </tr>
                            <tr>
                                <td>Biên lợi nhuận (%)</td>
                                <td class="num" v-for="row in dataRows" :key="row.period">{{ row.margin.toFixed(1) }}%</td>
                            </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            <div v-if="showToast" :class="'toast--' + toastType" class="toast" role="status">{{ toastMessage }}</div>
        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import {onMounted} from 'vue'
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import {
    activeScenario,
    activeView,
    analysisMode,
    dataRows,
    fromPeriod,
    loadData,
    onAddSeries,
    onExport,
    onSaveView,
    onSendToCFO,
    periods,
    showToast,
    t,
    toastMessage,
    toastType,
    toPeriod
} from './tsx001.vm'

onMounted(() => {
    loadData()
})
</script>
<style scoped src="./tsx001.style.css"></style>
