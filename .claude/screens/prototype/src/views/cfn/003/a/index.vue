<template>
    <screen-template :title="i18n.vi.screenName" screen-id="CFN003A">
        <div class="cfn003">
            <!-- Command Bar -->
            <div class="cmd-bar">
                <div class="cmd-bar__title">{{ i18n.vi.screenName }}</div>
                <div class="cmd-bar__right">
                    <button class="btn btn--outline" @click="loadData">{{ i18n.vi.refresh }}</button>
                    <button class="btn btn--primary" @click="exportExcel">{{ i18n.vi.export }}</button>
                </div>
            </div>

            <!-- KPI Strip -->
            <div class="kpi-strip">
                <div class="kpi-card kpi-card--success">
                    <div class="kpi-card__label">{{ i18n.vi.inflow }}</div>
                    <div class="kpi-card__value">{{ fmtMoney(kpiData.totalInflow) }}</div>
                </div>
                <div class="kpi-card kpi-card--danger">
                    <div class="kpi-card__label">{{ i18n.vi.outflow }}</div>
                    <div class="kpi-card__value">{{ fmtMoney(kpiData.totalOutflow) }}</div>
                </div>
                <div :class="kpiData.netCashFlow >= 0 ? 'kpi-card--success' : 'kpi-card--danger'" class="kpi-card">
                    <div class="kpi-card__label">{{ i18n.vi.netCashFlow }}</div>
                    <div class="kpi-card__value">{{ fmtMoney(kpiData.netCashFlow) }}</div>
                </div>
                <div class="kpi-card">
                    <div class="kpi-card__label">Số dư cuối kỳ</div>
                    <div class="kpi-card__value">{{ fmtMoney(kpiData.endingBalance) }}</div>
                </div>
            </div>

            <!-- Tabs -->
            <div class="card">
                <div class="card__header">
                    <div class="tabs">
                        <button :class="{ 'tab--active': activeTab === 'summary' }" class="tab"
                                @click="setActiveTab('summary')">Tổng hợp
                        </button>
                        <button :class="{ 'tab--active': activeTab === 'bytype' }" class="tab"
                                @click="setActiveTab('bytype')">Theo loại hoạt động
                        </button>
                        <button :class="{ 'tab--active': activeTab === 'history' }" class="tab"
                                @click="setActiveTab('history')">Lịch sử
                        </button>
                    </div>
                </div>
                <div class="card__body">
                    <!-- Summary Tab -->
                    <div v-if="activeTab === 'summary'">
                        <div class="chart-placeholder">
                            <span>Biểu đồ Dòng tiền - 4 quý gần nhất</span>
                        </div>
                        <table class="data-table" style="margin-top: 16px;">
                            <thead>
                            <tr>
                                <th>Kỳ</th>
                                <th class="num">HĐKD</th>
                                <th class="num">HĐĐT</th>
                                <th class="num">HĐTC</th>
                                <th class="num">Net</th>
                            </tr>
                            </thead>
                            <tbody>
                            <tr v-for="row in cashFlowHistory" :key="row.period">
                                <td>{{ row.period }}</td>
                                <td class="num positive">{{ fmtMoney(row.operating) }}</td>
                                <td :class="row.investing >= 0 ? 'positive' : 'negative'" class="num">
                                    {{ fmtMoney(row.investing) }}
                                </td>
                                <td :class="row.financing >= 0 ? 'positive' : 'negative'" class="num">
                                    {{ fmtMoney(row.financing) }}
                                </td>
                                <td :class="row.net >= 0 ? 'positive' : 'negative'" class="num">{{
                                        fmtMoney(row.net)
                                    }}
                                </td>
                            </tr>
                            </tbody>
                        </table>
                    </div>

                    <!-- By Type Tab -->
                    <div v-if="activeTab === 'bytype'">
                        <div class="type-breakdown">
                            <div class="type-card">
                                <div class="type-card__title">{{ i18n.vi.operating }}</div>
                                <div class="type-card__row">
                                    <span>{{ i18n.vi.inflow }}</span>
                                    <span class="positive">{{ fmtMoney(cashFlowByType.operating.inflow) }}</span>
                                </div>
                                <div class="type-card__row">
                                    <span>{{ i18n.vi.outflow }}</span>
                                    <span class="negative">{{ fmtMoney(cashFlowByType.operating.outflow) }}</span>
                                </div>
                                <div class="type-card__row">
                                    <span>{{ i18n.vi.netCashFlow }}</span>
                                    <span class="positive">{{ fmtMoney(cashFlowByType.operating.net) }}</span>
                                </div>
                            </div>
                            <div class="type-card">
                                <div class="type-card__title">{{ i18n.vi.investing }}</div>
                                <div class="type-card__row">
                                    <span>{{ i18n.vi.inflow }}</span>
                                    <span class="positive">{{ fmtMoney(cashFlowByType.investing.inflow) }}</span>
                                </div>
                                <div class="type-card__row">
                                    <span>{{ i18n.vi.outflow }}</span>
                                    <span class="negative">{{ fmtMoney(cashFlowByType.investing.outflow) }}</span>
                                </div>
                                <div class="type-card__row">
                                    <span>{{ i18n.vi.netCashFlow }}</span>
                                    <span class="negative">{{ fmtMoney(cashFlowByType.investing.net) }}</span>
                                </div>
                            </div>
                            <div class="type-card">
                                <div class="type-card__title">{{ i18n.vi.financing }}</div>
                                <div class="type-card__row">
                                    <span>{{ i18n.vi.inflow }}</span>
                                    <span class="positive">{{ fmtMoney(cashFlowByType.financing.inflow) }}</span>
                                </div>
                                <div class="type-card__row">
                                    <span>{{ i18n.vi.outflow }}</span>
                                    <span class="negative">{{ fmtMoney(cashFlowByType.financing.outflow) }}</span>
                                </div>
                                <div class="type-card__row">
                                    <span>{{ i18n.vi.netCashFlow }}</span>
                                    <span class="positive">{{ fmtMoney(cashFlowByType.financing.net) }}</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- History Tab -->
                    <div v-if="activeTab === 'history'">
                        <table class="data-table">
                            <thead>
                            <tr>
                                <th>Kỳ</th>
                                <th class="num">{{ i18n.vi.operating }}</th>
                                <th class="num">{{ i18n.vi.investing }}</th>
                                <th class="num">{{ i18n.vi.financing }}</th>
                                <th class="num">{{ i18n.vi.netCashFlow }}</th>
                            </tr>
                            </thead>
                            <tbody>
                            <tr v-for="row in cashFlowHistory" :key="row.period">
                                <td>{{ row.period }}</td>
                                <td class="num positive">{{ fmtMoney(row.operating) }}</td>
                                <td :class="row.investing >= 0 ? 'positive' : 'negative'" class="num">
                                    {{ fmtMoney(row.investing) }}
                                </td>
                                <td :class="row.financing >= 0 ? 'positive' : 'negative'" class="num">
                                    {{ fmtMoney(row.financing) }}
                                </td>
                                <td :class="row.net >= 0 ? 'positive' : 'negative'" class="num">{{
                                        fmtMoney(row.net)
                                    }}
                                </td>
                            </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            <!-- Toast -->
            <div v-if="showToast" :class="'toast--' + toastType" class="toast">{{ toastMessage }}</div>
        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import {onMounted} from 'vue'
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import {
    activeTab,
    cashFlowByType,
    cashFlowHistory,
    exportExcel,
    fmtMoney,
    i18n,
    kpiData,
    loadData,
    setActiveTab,
    showToast,
    toastMessage,
    toastType
} from './cfn003.vm'

onMounted(() => {
    loadData()
})
</script>

<style scoped src="./cfn003.style.css"></style>
