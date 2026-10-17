<template>
    <screen-template :title="t('ACC001_1')" screen-id="ACC001A">
        <template #actions>
            <button class="btn btn--outline" @click="exportData">
                <span aria-hidden="true">⬇</span>
                {{ t('ACC001_4') }}
            </button>
            <button class="btn btn--outline" @click="refreshData">
                <span aria-hidden="true">🔄</span>
                {{ t('ACC001_REFRESH') }}
            </button>
        </template>

        <div class="acc001">
            <!-- Page Header -->
            <div class="section-header">
                <div>
                    <h1 class="section-header__title">{{ t('ACC001_2') }}</h1>
                    <nav class="breadcrumb">
                        <a href="#" @click.prevent>{{ t('ACC001_26') }}</a>
                        <span class="breadcrumb__sep">/</span>
                        <a href="#" @click.prevent>{{ t('ACC001_27') }}</a>
                        <span class="breadcrumb__sep">/</span>
                        <span class="breadcrumb__current">{{ t('ACC001_2') }}</span>
                    </nav>
                </div>
                <div class="section-header__nav">
                    <label class="sr-only">{{ t('ACC001_3') }}</label>
                    <select v-model="period" class="filter-select">
                        <option value="ACC001_PERIOD_Q3">{{ t('ACC001_PERIOD_Q3') }}</option>
                        <option value="ACC001_PERIOD_Q2">{{ t('ACC001_PERIOD_Q2') }}</option>
                        <option value="ACC001_PERIOD_Q1">{{ t('ACC001_PERIOD_Q1') }}</option>
                    </select>
                </div>
            </div>

            <!-- KPI Strip -->
            <div class="kpi-strip" v-if="movementsData && screenState !== 'LOADING'">
                <div class="kpi-card kpi-card--positive">
                    <div class="kpi-card__label">{{ t('ACC001_5') }}</div>
                    <div class="kpi-card__value">{{ fmtNum(movementsData.totalInflow.value) }} <span class="kpi-card__unit">{{ t('ACC001_91') }}</span></div>
                </div>
                <div class="kpi-card kpi-card--negative">
                    <div class="kpi-card__label">{{ t('ACC001_6') }}</div>
                    <div class="kpi-card__value">{{ fmtNum(movementsData.totalOutflow.value) }} <span class="kpi-card__unit">{{ t('ACC001_91') }}</span></div>
                </div>
                <div class="kpi-card">
                    <div class="kpi-card__label">{{ t('ACC001_7') }}</div>
                    <div class="kpi-card__value">{{ fmtNum(movementsData.netFlow.value) }} <span class="kpi-card__unit">{{ t('ACC001_91') }}</span></div>
                </div>
                <div class="kpi-card">
                    <div class="kpi-card__label">{{ t('ACC001_8') }}</div>
                    <div class="kpi-card__value">{{ fmtNum(movementsData.safetyThreshold.value) }} <span class="kpi-card__unit">{{ t('ACC001_91') }}</span></div>
                    <div class="kpi-card__indicator kpi-card__indicator--positive">
                        <span aria-hidden="true">✓</span>
                        {{ t('ACC001_45') }}
                    </div>
                </div>
            </div>

            <!-- Loading state -->
            <div v-if="screenState === 'LOADING'" class="state-loading">
                {{ t('ACC001_37') }}
            </div>

            <!-- Error state -->
            <div v-if="screenState === 'ERROR'" class="state-error">
                <div class="error-banner">{{ errorMessage || t('ACC001_38') }}</div>
                <button class="btn btn--primary" @click="refreshData">{{ t('ACC001_39') }}</button>
            </div>

            <!-- Tab + Content Area -->
            <div v-if="screenState === 'LOADED' || screenState === 'SELECTED'" class="chart-section">
                <div class="chart-header">
                    <div>
                        <div class="chart-title">{{ t('ACC001_10') }}</div>
                        <div class="chart-caption">{{ t('ACC001_12_caption') }}</div>
                    </div>
                    <div class="tab-list">
                        <button
                            v-for="tab in tabs"
                            :key="tab.id"
                            :class="{ 'tab--active': activeTab === tab.id }"
                            class="tab"
                            @click="switchTab(tab.id as 'list' | 'category' | 'trend')"
                        >{{ t(tab.labelKey) }}</button>
                    </div>
                </div>

                <!-- List Tab -->
                <div class="tab-content" v-if="activeTab === 'list'">
                    <div class="chart-caption">{{ t('ACC001_12_caption_table') }}</div>

                    <!-- Filter bar -->
                    <div class="filter-bar">
                        <div class="filter-group">
                            <label class="filter-label">{{ t('ACC001_13') }}</label>
                            <select v-model="filterCategory" class="filter-select">
                                <option value="">{{ t('ACC001_8') }}</option>
                                <option value="OPERATING">{{ t('ACC001_57') }}</option>
                                <option value="INVESTING">{{ t('ACC001_58') }}</option>
                                <option value="FINANCING">{{ t('ACC001_59') }}</option>
                            </select>
                        </div>
                        <div class="filter-group">
                            <label class="filter-label">{{ t('ACC001_14') }}</label>
                            <select v-model="filterStatus" class="filter-select">
                                <option value="">{{ t('ACC001_8') }}</option>
                                <option value="COMPLETED">{{ t('ACC001_47') }}</option>
                                <option value="PENDING">{{ t('ACC001_48') }}</option>
                                <option value="BREACH">{{ t('ACC001_44') }}</option>
                                <option value="FAILED">{{ t('ACC001_49') }}</option>
                            </select>
                        </div>
                        <div class="filter-group">
                            <label class="filter-label">{{ t('ACC001_15') }}</label>
                            <select v-model="filterType" class="filter-select">
                                <option value="">{{ t('ACC001_8') }}</option>
                                <option value="INFLOW">{{ t('ACC001_24') }}</option>
                                <option value="OUTFLOW">{{ t('ACC001_25') }}</option>
                            </select>
                        </div>
                        <div class="filter-group actions">
                            <button class="btn btn--outline" @click="applyFilters">{{ t('ACC001_29') }}</button>
                            <button class="btn btn--outline" @click="clearFilters">{{ t('ACC001_30') }}</button>
                        </div>
                    </div>

                    <!-- Empty state -->
                    <div v-if="movementsData.statements.length === 0" class="empty-state">
                        {{ t('ACC001_36') }}
                    </div>

                    <!-- Data table -->
                    <div v-else class="data-table-wrap">
                        <table class="data-table">
                            <thead>
                            <tr>
                                <th @click="sortBy('date')" class="sortable">{{ t('ACC001_17') }}</th>
                                <th>{{ t('ACC001_95') }}</th>
                                <th @click="sortBy('type')" class="sortable">{{ t('ACC001_15') }}</th>
                                <th>{{ t('ACC001_13') }}</th>
                                <th @click="sortBy('amount')" class="sortable">{{ t('ACC001_18') }}</th>
                                <th @click="sortBy('netAmount')" class="sortable">{{ t('ACC001_96') }}</th>
                                <th @click="sortBy('cumulative')" class="sortable">{{ t('ACC001_97') }}</th>
                                <th>{{ t('ACC001_14') }}</th>
                                <th>{{ t('ACC001_52') }}</th>
                                <th class="col-actions">{{ t('ACC001_100') }}</th>
                            </tr>
                            </thead>
                            <tbody>
                            <tr
                                v-for="stmt in movementsData.statements"
                                :key="stmt.id"
                                :class="{ 'row--breach': stmt.isBreachDate }"
                                @click="viewStatement(stmt.id)"
                            >
                                <td>{{ stmt.date }}</td>
                                <td class="ref-code">{{ stmt.reference }}</td>
                                <td><span :class="stmt.type === 'INFLOW' ? 'type-badge--inflow' : 'type-badge--outflow'" class="type-badge">{{ t('TRANSACTION_TYPE.' + stmt.type) }}</span></td>
                                <td>{{ t('FLOW_CATEGORY.' + stmt.category) }}</td>
                                <td class="amount">{{ stmt.type === 'INFLOW' ? '+' : '-' }}{{ fmtNum(stmt.amount) }}</td>
                                <td class="amount">{{ stmt.netAmount !== undefined ? (stmt.netAmount >= 0 ? '+' : '') + fmtNum(stmt.netAmount) : '—' }}</td>
                                <td class="amount cum">{{ stmt.cumulative !== undefined ? (stmt.cumulative >= 0 ? '+' : '') + fmtNum(stmt.cumulative) : '—' }}<span v-if="stmt.isBreachDate" class="breach-mark">⚠</span></td>
                                <td><span :class="{
                                    'badge--completed': stmt.status === 'COMPLETED',
                                    'badge--pending': stmt.status === 'PENDING',
                                    'badge--breach': stmt.status === 'BREACH',
                                    'badge--failed': stmt.status === 'FAILED'
                                }" class="badge">{{ t('MOVEMENT_STATUS.' + stmt.status) }}</span></td>
                                <td>{{ stmt.description }}</td>
                                <td class="cell-actions">
                                    <button class="btn btn--outline btn--sm" @click.stop="viewStatement(stmt.id)">{{ t('ACC001_14') }}</button>
                                    <button class="btn btn--danger btn--sm" @click.stop="() => {}">{{ t('ACC001_44') }}</button>
                                </td>
                            </tr>
                            </tbody>
                        </table>
                    </div>

                    <!-- Pagination -->
                    <div class="pagination-bar" v-if="movementsData && movementsData.statements.length > 0">
                        <div class="pagination-info">
                            <span>{{ t('ACC001_35') }}</span>
                            <strong>{{ movementsData.pagination.total }}</strong>
                            <span>{{ t('ACC001_90') }}</span>
                        </div>
                        <div class="pagination-nav">
                            <button class="page-btn" :disabled="currentPage === 1" @click="prevPage">‹</button>
                            <span>{{ currentPage }}</span>
                            <span>/</span>
                            <span>{{ movementsData.pagination.totalPages }}</span>
                            <button class="page-btn" :disabled="currentPage >= movementsData.pagination.totalPages" @click="nextPage">›</button>
                        </div>
                    </div>
                </div>

                <!-- Category Tab -->
                <div class="tab-content" v-else-if="activeTab === 'category'" v-if="categoryData">
                    <div class="chart-split">
                        <div class="summary-panel">
                            <div class="summary-panel__title">{{ t('ACC001_70') }}</div>
                            <div class="summary-row">
                                <span class="summary-row__label">{{ t('ACC001_5') }}</span>
                                <span class="summary-row__value summary-row__value--positive">{{ fmtNum(categoryData.totalInflow.value) }}</span>
                            </div>
                            <div class="summary-row">
                                <span class="summary-row__label">{{ t('ACC001_6') }}</span>
                                <span class="summary-row__value summary-row__value--negative">{{ fmtNum(categoryData.totalOutflow.value) }}</span>
                            </div>
                            <div class="summary-row">
                                <span class="summary-row__label">{{ t('ACC001_7') }}</span>
                                <span class="summary-row__value">{{ fmtNum(categoryData.totalInflow.value - categoryData.totalOutflow.value) }}</span>
                            </div>
                            <div class="summary-row">
                                <span class="summary-row__label">{{ t('ACC001_71') }}</span>
                                <span class="summary-row__value">{{ categoryData.transactionCount }}</span>
                            </div>
                        </div>
                        <div class="chart-area">
                            <div class="chart-area__header">
                                <span class="chart-area__title">{{ t('ACC001_73') }}</span>
                            </div>
                            <div class="chart-echarts" role="img">Chart placeholder</div>
                        </div>
                    </div>
                </div>

                <!-- Trend Tab -->
                <div class="tab-content" v-else-if="activeTab === 'trend'" v-if="trendData">
                    <div class="chart-split">
                        <div class="summary-panel">
                            <div class="summary-panel__title">{{ t('ACC001_74') }}</div>
                            <div class="summary-row">
                                <span class="summary-row__label">{{ t('ACC001_83') }}</span>
                                <span class="summary-row__value">{{ trendData.breachDate || t('ACC001_87') }}</span>
                            </div>
                            <div class="summary-row">
                                <span class="summary-row__label">{{ t('ACC001_75') }}</span>
                                <span class="summary-row__value summary-row__value--positive">{{ fmtNum(trendData.summary.avgDailyInflow.value) }}</span>
                            </div>
                            <div class="summary-row">
                                <span class="summary-row__label">{{ t('ACC001_76') }}</span>
                                <span class="summary-row__value summary-row__value--negative">{{ fmtNum(trendData.summary.avgDailyOutflow.value) }}</span>
                            </div>
                        </div>
                        <div class="chart-area">
                            <div class="chart-area__header">
                                <span class="chart-area__title">{{ t('ACC001_86') }}</span>
                            </div>
                            <div class="chart-echarts" role="img">Chart placeholder</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import {
    activeTab,
    applyFilters,
    clearFilters,
    categoryData,
    currentPage,
    errorMessage,
    exportData,
    filterCategory,
    filterStatus,
    filterType,
    fmtNum,
    movementsData,
    nextPage,
    period,
    prevPage,
    refreshData,
    screenState,
    sortBy,
    switchTab,
    trendData,
    t,
    viewStatement
} from './acc001.vm'

const tabs = [
    {id: 'list', labelKey: 'ACC001_12'},
    {id: 'category', labelKey: 'ACC001_11'},
    {id: 'trend', labelKey: 'ACC001_9'}
]
</script>

<style scoped src="./acc001.style.css"></style>