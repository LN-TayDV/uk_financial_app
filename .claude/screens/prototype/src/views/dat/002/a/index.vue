<template>
    <screen-template :title="t('DAT002_1')" screen-id="DAT002A">
        <template #actions>
            <button :disabled="importing" class="btn btn--outline" @click="handleImport()">
                <span v-if="importing" class="spinner"></span>
                {{ importing ? t('DAT002_46') : t('DAT002_8') }}
            </button>
            <button :disabled="publishing" class="btn btn--success" @click="handlePublish()">
                {{ publishing ? t('DAT002_47') : t('DAT002_9') }}
            </button>
        </template>

        <div class="dat002">
            <!-- Period Selector -->
            <div class="cmd-bar">
                <div class="cmd-bar__left">
                    <span class="cmd-bar__title">{{ t('DAT002_2') }}</span>
                    <div class="period-selector">
                        <span class="period-selector__label">{{ t('DAT002_3') }}</span>
                        <button
                            v-for="period in periods"
                            :key="period.id"
                            :class="{ active: selectedPeriod.id === period.id }"
                            class="period-chip"
                            @click="selectPeriod(period)"
                        >
                            {{ period.label }}
                        </button>
                    </div>
                </div>
                <div class="cmd-bar__actions">
                    <button class="btn btn--outline" @click="exportExcel()">{{ t('DAT002_38') }}</button>
                    <button class="btn btn--outline" @click="refresh()">{{ t('DAT002_39') }}</button>
                </div>
            </div>

            <!-- KPI Strip -->
            <div class="kpi-strip">
                <div class="kpi-card">
                    <div class="kpi-card__label">{{ t('DAT002_22') }}</div>
                    <div class="kpi-card__value">{{ fmtMoney(156000000000) }}</div>
                </div>
                <div class="kpi-card">
                    <div class="kpi-card__label">{{ t('DAT002_26') }}</div>
                    <div class="kpi-card__value kpi-card__value--success">{{ fmtMoney(27360000000) }}</div>
                </div>
                <div class="kpi-card">
                    <div class="kpi-card__label">{{ t('DAT002_27') }}</div>
                    <div class="kpi-card__value">{{ fmtMoney(312000000000) }}</div>
                </div>
                <div class="kpi-card">
                    <div class="kpi-card__label">{{ t('DAT002_29') }}</div>
                    <div class="kpi-card__value">{{ fmtMoney(186000000000) }}</div>
                </div>
            </div>

            <!-- Tabs -->
            <div class="tabs" role="tablist">
                <button
                    v-for="tab in tabDefs"
                    :key="tab.id"
                    :class="{ active: activeTab === tab.id }"
                    class="tab"
                    role="tab"
                    @click="setTab(tab.id)"
                >
                    {{ t(tab.key) }}
                </button>
            </div>

            <!-- Loading State -->
            <div v-if="loading" class="loading-state">
                {{ t('DAT002_30') }}
            </div>

            <!-- Statement Tables -->
            <template v-else>
                <!-- B01, B02, B03 Tabs -->
                <div v-if="activeTab !== 'flat' && activeTab !== 'history'" class="card">
                    <div class="card__header">
                        <h2 class="card__title">{{ t(tabDefs.find(t => t.id === activeTab)?.key || '') }} —
                            {{ selectedPeriod.label }}</h2>
                    </div>
                    <div class="card__body">
                        <table class="data-table">
                            <thead>
                            <tr>
                                <th class="cell-code">{{ t('DAT002_17') }}</th>
                                <th>{{ t('DAT002_18') }}</th>
                                <th class="cell-right">{{ t('DAT002_19') }}</th>
                                <th class="cell-right">{{ t('DAT002_20') }}</th>
                                <th class="cell-right">{{ t('DAT002_16') }}</th>
                            </tr>
                            </thead>
                            <tbody>
                            <tr v-for="(row, idx) in getCurrentData()" :key="idx"
                                :class="{ 'total-row': row.code === '' && row.label.includes('TỔNG') }">
                                <td class="cell-code">{{ row.code }}</td>
                                <td>{{ row.label }}</td>
                                <td class="cell-right cell-value">{{ fmtMoney(row.value) }}</td>
                                <td class="cell-right">{{ row.unit }}</td>
                                <td :class="getComparisonClass(row.periodComparison)"
                                    class="cell-right cell-comparison">
                                    {{ fmtPct(row.periodComparison) }}
                                </td>
                            </tr>
                            </tbody>
                        </table>
                    </div>
                </div>

                <!-- Flat Indicators Tab -->
                <div v-else-if="activeTab === 'flat'" class="card">
                    <div class="card__header">
                        <h2 class="card__title">{{ t('DAT002_15') }}</h2>
                    </div>
                    <div class="card__body">
                        <div class="search-bar">
                            <input v-model="searchQuery" :placeholder="t('DAT002_40')" class="search-input"
                                   type="text"/>
                        </div>
                        <table class="data-table">
                            <thead>
                            <tr>
                                <th class="cell-code">{{ t('DAT002_17') }}</th>
                                <th>{{ t('DAT002_18') }}</th>
                                <th class="cell-right">{{ t('DAT002_19') }}</th>
                                <th class="cell-right">{{ t('DAT002_20') }}</th>
                                <th class="cell-right">{{ t('DAT002_16') }}</th>
                            </tr>
                            </thead>
                            <tbody>
                            <tr v-for="(row, idx) in flatData" :key="idx">
                                <td class="cell-code">{{ row.code }}</td>
                                <td>{{ row.label }}</td>
                                <td class="cell-right cell-value">{{ fmtMoney(row.value) }}</td>
                                <td class="cell-right">{{ row.unit }}</td>
                                <td :class="getComparisonClass(row.periodComparison)"
                                    class="cell-right cell-comparison">
                                    {{ fmtPct(row.periodComparison) }}
                                </td>
                            </tr>
                            </tbody>
                        </table>
                    </div>
                </div>

                <!-- History Tab -->
                <div v-else-if="activeTab === 'history'" class="card">
                    <div class="card__header">
                        <h2 class="card__title">{{ t('DAT002_14') }}</h2>
                    </div>
                    <div class="card__body">
                        <div class="history-list">
                            <div v-for="(item, idx) in historyData" :key="idx" class="history-item">
                                <div class="history-item__date">{{ item.date }}</div>
                                <div class="history-item__action">{{ item.action }}</div>
                                <div class="history-item__user">{{ item.user }}</div>
                                <span class="badge badge--complete">{{ item.status }}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </template>
        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import {onMounted} from 'vue'
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import {
    activeTab,
    exportExcel,
    flatData,
    fmtMoney,
    fmtPct,
    getComparisonClass,
    getCurrentData,
    handleImport,
    handlePublish,
    historyData,
    importing,
    loadData,
    loading,
    periods,
    publishing,
    refresh,
    searchQuery,
    selectedPeriod,
    selectPeriod,
    setTab,
    t,
    tabDefs,
} from './dat002.vm'

onMounted(() => {
    loadData()
})
</script>

<style scoped src="./dat002.style.css"></style>
