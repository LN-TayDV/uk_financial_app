<template>
    <screen-template :title="'Drivers dự báo'" screen-id="DAT005A">
        <div class="dat005">

            <!-- Z-CMD — actions -->
            <div class="cmd-bar">
                <div class="cmd-bar__left">
                    <div class="cmd-tabs">
                        <button
                            v-for="tab in tabs"
                            :key="tab.value"
                            class="tab"
                            :class="{ 'tab--active': activeTab === tab.value }"
                            @click="setTab(tab.value)"
                        >
                            {{ tab.label }}
                        </button>
                    </div>
                </div>
                <div class="cmd-bar__right">
                    <button class="btn btn--outline" @click="downloadTemplate">
                        {{ t('DAT005_3') }}
                    </button>
                    <button class="btn btn--outline" @click="importFile">
                        {{ t('DAT005_4') }}
                    </button>
                    <button class="btn btn--outline" @click="addRow">
                        + {{ t('DAT005_5') }}
                    </button>
                    <button class="btn btn--primary" @click="publishDraft">
                        {{ screenState === 'PUBLISHING' ? '...' : t('DAT005_6') }}
                    </button>
                </div>
            </div>

            <!-- Loading -->
            <div v-if="screenState === 'INITIAL' || screenState === 'LOADING'" class="state-loading">
                ...
            </div>

            <!-- Error -->
            <div v-else-if="screenState === 'ERROR'" class="state-error">
                <button class="btn btn--primary" @click="retry">Thử lại</button>
            </div>

            <div v-else>
                <!-- Z-SUB — KPIs (preview totals) -->
                <div v-if="preview13w" class="kpi-strip">
                    <div class="kpi">
                        <div class="kpi__label">{{ t('DAT005_18') }} (13W)</div>
                        <div class="kpi__value">{{ formatVND(preview13w.totalChiChan) }}</div>
                    </div>
                    <div class="kpi">
                        <div class="kpi__label">{{ t('DAT005_19') }}</div>
                        <div class="kpi__value kpi__value--primary">{{ formatVND(preview13w.tuVay) }}</div>
                    </div>
                    <div class="kpi">
                        <div class="kpi__label">{{ t('DAT005_20') }}</div>
                        <div class="kpi__value kpi__value--green">{{ formatVND(preview13w.tuDinhKy) }}</div>
                    </div>
                </div>

                <!-- Z-WORK — Tab content -->
                <div v-if="activeTab === 'LOAN'" class="card work-card">
                    <div v-if="loans.length === 0" class="empty-state">
                        {{ t('DAT005_21') }}
                    </div>
                    <table v-else class="data-table">
                        <thead>
                            <tr>
                                <th>{{ t('DAT005_7') }}</th>
                                <th>{{ t('DAT005_8') }}</th>
                                <th>{{ t('DAT005_9') }}</th>
                                <th class="text-right">{{ t('DAT005_10') }}</th>
                                <th class="text-right">{{ t('DAT005_11') }}</th>
                                <th>{{ t('DAT005_12') }}</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr v-for="loan in loans" :key="loan.loanId">
                                <td><code>{{ loan.loanId }}</code></td>
                                <td>{{ loan.bankName }}</td>
                                <td>{{ formatDate(loan.dueDate) }}</td>
                                <td class="text-right">{{ formatVND(loan.principal) }}</td>
                                <td class="text-right">{{ formatVND(loan.interest) }}</td>
                                <td>
                                    <button
                                        :class="'badge badge--' + statusColor(loan.status) + ' badge--clickable'"
                                        @click="toggleLoanPaid(loan)"
                                    >
                                        {{ loan.status }}
                                    </button>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <div v-else-if="activeTab === 'RECURRING'" class="card work-card">
                    <div v-if="recurring.length === 0" class="empty-state">
                        {{ t('DAT005_21') }}
                    </div>
                    <table v-else class="data-table">
                        <thead>
                            <tr>
                                <th>{{ t('DAT005_13') }}</th>
                                <th class="text-right">{{ t('DAT005_14') }}</th>
                                <th class="text-right">{{ t('DAT005_15') }}</th>
                                <th>{{ t('DAT005_17') }}</th>
                                <th>{{ t('DAT005_16') }}</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr v-for="item in recurring" :key="item.name">
                                <td>{{ item.name }}</td>
                                <td class="text-right">{{ formatVND(item.amount) }}</td>
                                <td class="text-right">{{ item.dayOfMonth }}</td>
                                <td>VND</td>
                                <td>
                                    <button
                                        :class="'badge badge--' + activeColor(item.active) + ' badge--clickable'"
                                        @click="toggleRecurringActive(item)"
                                    >
                                        {{ item.active ? 'BẬT' : 'TẮT' }}
                                    </button>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <!-- 13W Preview Chart -->
                <div v-if="preview13w" class="card chart-card">
                    <div class="card__title">Preview 13 tuần chi chắc</div>
                    <div class="bar-chart">
                        <div
                            v-for="(w, idx) in preview13w.weeks"
                            :key="idx"
                            class="bar-col"
                        >
                            <div
                                class="bar"
                                :style="{ height: ((w.totalChiChan / maxBarHeight) * 160) + 'px' }"
                                :title="formatVND(w.totalChiChan)"
                            >
                                <div class="bar__seg bar__seg--vay" :style="{height: ((w.tuVay / w.totalChiChan) * 100) + '%'}"></div>
                                <div class="bar__seg bar__seg--rec" :style="{height: ((w.tuDinhKy / w.totalChiChan) * 100) + '%'}"></div>
                            </div>
                            <div class="bar-label">{{ w.week.split(' ')[0] }}</div>
                        </div>
                    </div>
                    <div class="chart-legend">
                        <div class="legend-item">
                            <span class="legend-dot legend-dot--vay"></span> {{ t('DAT005_19') }}
                        </div>
                        <div class="legend-item">
                            <span class="legend-dot legend-dot--rec"></span> {{ t('DAT005_20') }}
                        </div>
                        <button class="btn btn--outline btn--sm" @click="viewOnCf02">
                            Xem trên CF-02 →
                        </button>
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
    addRow,
    activeColor,
    downloadTemplate,
    formatDate,
    formatVND,
    importFile,
    loans,
    loadData,
    maxBarHeight,
    preview13w,
    publishDraft,
    recurring,
    retry,
    screenState,
    setTab,
    statusColor,
    t,
    toggleLoanPaid,
    toggleRecurringActive,
    viewOnCf02,
} from './dat005.vm'

import {onMounted} from 'vue'

const tabs = [
    {value: 'LOAN' as const, label: 'Lịch vay'},
    {value: 'RECURRING' as const, label: 'Chi định kỳ'},
]

onMounted(() => { loadData() })
</script>

<style scoped src="./dat005.style.css"></style>
