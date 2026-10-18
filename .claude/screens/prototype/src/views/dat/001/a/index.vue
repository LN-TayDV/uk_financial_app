<template>
    <screen-template :title="t('DAT001_3')" screen-id="DAT001A">
        <template #actions>
            <button class="btn btn--outline" @click="downloadTemplate()">{{ t('DAT001_14') }}</button>
            <button class="btn btn--primary" @click="publishDraft()">{{ t('DAT001_12') }}</button>
        </template>

        <div class="dat001">
            <!-- KPI Strip -->
            <div class="kpi-strip">
                <div class="kpi-card">
                    <div class="kpi-card__label">{{ t('DAT001_1') }}</div>
                    <div class="kpi-card__value">{{ periods.filter(p => p.isCurrent)[0]?.label }}</div>
                </div>
                <div class="kpi-card">
                    <div class="kpi-card__label">{{ t('DAT001_4') }}</div>
                    <div class="kpi-card__value kpi-card__value--success">{{ selectedPeriod.coverage }}%</div>
                </div>
                <div class="kpi-card">
                    <div class="kpi-card__label">{{ t('DAT001_5') }}</div>
                    <div :class="selectedPeriod.todoItems > 0 ? 'kpi-card__value--danger' : 'kpi-card__value--success'"
                         class="kpi-card__value">
                        {{ selectedPeriod.todoItems }}
                    </div>
                </div>
                <div class="kpi-card">
                    <div class="kpi-card__label">{{ t('DAT001_6') }}</div>
                    <div class="kpi-card__value">
                        {{ selectedPeriod.isDraft ? t('DAT001_6').split(' / ')[0] : t('DAT001_6').split(' / ')[1] }}
                    </div>
                </div>
            </div>

            <!-- Period Selector -->
            <div class="period-selector">
                <button
                    v-for="period in periods"
                    :key="period.id"
                    :class="{ active: selectedPeriod.id === period.id, 'is-current': period.isCurrent }"
                    class="period-chip"
                    @click="selectPeriod(period)"
                >
                    {{ period.label }}
                    <span v-if="period.isCurrent"> ({{ t('DAT001_18') }})</span>
                </button>
            </div>

            <!-- Tabs -->
            <div class="tabs">
                <button :class="{ active: activeTab === 'matrix' }" class="tab" @click="setTab('matrix')">
                    {{ t('DAT001_3') }}
                </button>
                <button :class="{ active: activeTab === 'history' }" class="tab" @click="setTab('history')">
                    {{ t('DAT001_8') }}
                </button>
            </div>

            <!-- Loading State -->
            <div v-if="loading" class="loading-state">
                {{ t('DAT001_16') }}
            </div>

            <!-- Matrix Tab -->
            <div v-else-if="activeTab === 'matrix'" class="card">
                <div class="card__header">
                    <h2 class="card__title">{{ t('DAT001_3') }} — {{ selectedPeriod.label }}</h2>
                    <button class="btn btn--outline" @click="refreshMatrix()">{{ t('DAT001_9') }}</button>
                </div>
                <div class="card__body">
                    <table class="matrix-table">
                        <thead>
                        <tr>
                            <th>{{ t('DAT001_3').split('×')[0] }}</th>
                            <th v-for="source in sources" :key="source.id" class="source-name">{{ source.name }}</th>
                        </tr>
                        </thead>
                        <tbody>
                        <tr v-for="row in matrixRows" :key="row.packId">
                            <td class="pack-name">{{ row.packName }}</td>
                            <td v-for="cell in row.cells" :key="cell.sourceId">
                                    <span
                                        :class="'matrix-cell--' + cell.status"
                                        :title="getStatusLabel(cell.status) + ': ' + cell.coveragePct + '%'"
                                        class="matrix-cell"
                                    >
                                        {{ cell.coveragePct }}%
                                    </span>
                            </td>
                        </tr>
                        </tbody>
                    </table>
                </div>
            </div>

            <!-- History Tab -->
            <div v-else-if="activeTab === 'history'" class="card">
                <div class="card__header">
                    <h2 class="card__title">{{ t('DAT001_8') }}</h2>
                    <button class="btn btn--outline" @click="loadHistory()">{{ t('DAT001_11') }}</button>
                </div>
                <div class="card__body">
                    <div class="history-list">
                        <div v-for="(item, idx) in historyItems" :key="idx" class="history-item">
                            <div>
                                <div class="history-item__date">{{ item.date }}</div>
                                <div class="history-item__action">{{ item.action }}</div>
                            </div>
                            <span :class="'badge--' + item.status" class="badge">{{ item.status }}</span>
                        </div>
                    </div>
                </div>
            </div>

            <!-- To-Do Section -->
            <div v-if="selectedPeriod.todoItems > 0" class="card">
                <div class="card__header">
                    <h2 class="card__title">{{ t('DAT001_5') }} ({{ selectedPeriod.todoItems }})</h2>
                    <button class="btn btn--outline" @click="openSource()">{{ t('DAT001_10') }}</button>
                </div>
                <div class="card__body">
                    <div class="todo-list">
                        <div v-for="(todo, idx) in todoItems" :key="idx" class="todo-item">
                            <div class="todo-item__icon"></div>
                            <div class="todo-item__text">{{ todo }}</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </screen-template>

    <!-- Data Workspace Quick Links -->
    <div class="card" style="margin-top: 16px;">
        <div class="card__header">
            <h2 class="card__title">{{ t('DAT001_19') || 'Data Workspace' }}</h2>
        </div>
        <div class="card__body" style="display: flex; gap: 8px; flex-wrap: wrap;">
            <button class="btn btn--outline" @click="goToMetrics()">{{ t('DAT001_20') || 'FKB Metrics' }}</button>
            <button class="btn btn--outline" @click="goToReference()">{{ t('DAT001_21') || 'FKB Reference' }}</button>
            <button class="btn btn--outline" @click="goToFormulas()">{{ t('DAT001_22') || 'FKB Formulas' }}</button>
            <button class="btn btn--outline" @click="goToDataSources()">{{ t('DAT001_23') || 'Data Sources' }}</button>
            <button class="btn btn--outline" @click="goToDataMapping()">{{ t('DAT001_24') || 'Data Mapping' }}</button>
            <button class="btn btn--outline" @click="goToStaleData()">{{ t('DAT001_25') || 'Stale Data' }}</button>
        </div>
    </div>

    <!-- Multi-period import link -->
    <div class="card" style="margin-top: 16px;">
        <div class="card__header">
            <h2 class="card__title">{{ t('DAT001_26') || 'Historical Data Import' }}</h2>
        </div>
        <div class="card__body">
            <router-link class="btn btn--outline" to="/view/dat/006/a">{{ t('DAT001_27') || 'Open Multi-period Import (DAT-006)' }}</router-link>
        </div>
    </div>

    <!-- Quick access to BCTC & History Import -->
    <div class="card" style="margin-top: 16px;">
        <div class="card__header"><h2 class="card__title">Data Flows</h2></div>
        <div class="card__body" style="display: flex; gap: 8px; flex-wrap: wrap;">
            <router-link class="btn btn--outline" to="/view/dat/002/a">BCTC (DAT-002)</router-link>
            <button class="btn btn--outline" @click="goToHistoryImport()">Multi-period Import (DAT-006)</button>
        </div>
    </div>

</template>

<script lang="ts" setup>
import {onMounted, ref} from 'vue'
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import {
    activeTab,
    downloadTemplate,
    getStatusLabel,
    loadData,
    loadHistory,
    loading,
    matrixRows,
    openSource,
    periods,
    publishDraft,
    refreshMatrix,
    selectedPeriod,
    selectPeriod,
    setTab,
    sources,
    t,
    goToMetrics,
    goToReference,
    goToFormulas,
    goToDataSources,
    goToDataMapping,
    goToStaleData,
    goToHistoryImport
} from './dat001.vm'

// History items (mock)
onMounted(() => {
    loadData()
})

const historyItems = ref([
    {date: '2026-09-19', action: 'Nạp dữ liệu B01-CDKT từ Excel', status: 'complete'},
    {date: '2026-09-18', action: 'Nạp Bank Feed Vietcombank', status: 'complete'},
    {date: '2026-09-17', action: 'Chốt số Q1 2026', status: 'complete'},
    {date: '2026-09-16', action: 'Cảnh báo: B03-LCTT stale', status: 'stale'}
])

// Todo items (mock)
const todoItems = ref([
    'Bổ sung dữ liệu B03-LCTT tháng 6',
    'Kiểm tra Bank Feed BID',
    'Cập nhật tỷ giá cuối kỳ'
])
</script>

<style scoped src="./dat001.style.css"></style>
