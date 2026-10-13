<template>
    <screen-template :title="i18n.vi.screenName" screen-id="CFN004A">
        <div class="cfn004">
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
                <div class="kpi-card">
                    <div class="kpi-card__label">DT {{ i18n.vi.budget }}</div>
                    <div class="kpi-card__value">{{ fmtMoney(kpiData.totalBudgetInflow) }}</div>
                </div>
                <div class="kpi-card">
                    <div class="kpi-card__label">DT {{ i18n.vi.actual }}</div>
                    <div class="kpi-card__value">{{ fmtMoney(kpiData.totalActualInflow) }}</div>
                </div>
                <div class="kpi-card">
                    <div class="kpi-card__label">Chi {{ i18n.vi.budget }}</div>
                    <div class="kpi-card__value">{{ fmtMoney(kpiData.totalBudgetOutflow) }}</div>
                </div>
                <div class="kpi-card">
                    <div class="kpi-card__label">Chi {{ i18n.vi.actual }}</div>
                    <div class="kpi-card__value">{{ fmtMoney(kpiData.totalActualOutflow) }}</div>
                </div>
                <div class="kpi-card kpi-card--success">
                    <div class="kpi-card__label">Net {{ i18n.vi.budget }}</div>
                    <div class="kpi-card__value">{{ fmtMoney(kpiData.netBudget) }}</div>
                </div>
                <div class="kpi-card kpi-card--success">
                    <div class="kpi-card__label">Net {{ i18n.vi.actual }}</div>
                    <div class="kpi-card__value">{{ fmtMoney(kpiData.netActual) }}</div>
                </div>
            </div>

            <!-- Data Table -->
            <div class="card">
                <div class="card__header">
                    <div class="card__title">{{ i18n.vi.budget }} vs {{ i18n.vi.actual }}</div>
                </div>
                <div class="card__body">
                    <table class="data-table">
                        <thead>
                        <tr>
                            <th>Danh mục</th>
                            <th class="num">{{ i18n.vi.budget }}</th>
                            <th class="num">{{ i18n.vi.actual }}</th>
                            <th class="num">{{ i18n.vi.variance }}</th>
                            <th class="num">{{ i18n.vi.variancePct }}</th>
                        </tr>
                        </thead>
                        <tbody>
                        <tr v-for="row in budgetVsActualData" :key="row.category">
                            <td>{{ row.category }}</td>
                            <td :class="row.budget >= 0 ? 'positive' : 'negative'" class="num">{{
                                    fmtMoney(row.budget)
                                }}
                            </td>
                            <td :class="row.actual >= 0 ? 'positive' : 'negative'" class="num">{{
                                    fmtMoney(row.actual)
                                }}
                            </td>
                            <td :class="(row.actual - row.budget) >= 0 ? 'positive' : 'negative'" class="num">
                                {{ fmtMoney(row.actual - row.budget) }}
                            </td>
                            <td :class="(row.actual - row.budget) >= 0 ? 'positive' : 'negative'" class="num">
                                {{ fmtPct(((row.actual - row.budget) / Math.abs(row.budget)) * 100) }}
                            </td>
                        </tr>
                        <tr class="total-row">
                            <td><strong>{{ i18n.vi.inflow }}</strong></td>
                            <td class="num positive"><strong>{{ fmtMoney(15000000000) }}</strong></td>
                            <td class="num positive"><strong>{{ fmtMoney(14250000000) }}</strong></td>
                            <td class="num negative"><strong>{{ fmtMoney(-750000000) }}</strong></td>
                            <td class="num negative"><strong>-5.0%</strong></td>
                        </tr>
                        <tr class="total-row">
                            <td><strong>{{ i18n.vi.outflow }}</strong></td>
                            <td class="num negative"><strong>{{ fmtMoney(-12000000000) }}</strong></td>
                            <td class="num negative"><strong>{{ fmtMoney(-11500000000) }}</strong></td>
                            <td class="num positive"><strong>{{ fmtMoney(500000000) }}</strong></td>
                            <td class="num positive"><strong>+4.2%</strong></td>
                        </tr>
                        <tr class="total-row">
                            <td><strong>{{ i18n.vi.netCashFlow }}</strong></td>
                            <td class="num"><strong>{{ fmtMoney(kpiData.netBudget) }}</strong></td>
                            <td class="num"><strong>{{ fmtMoney(kpiData.netActual) }}</strong></td>
                            <td class="num negative"><strong>{{
                                    fmtMoney(kpiData.netActual - kpiData.netBudget)
                                }}</strong></td>
                            <td class="num negative"><strong>-8.3%</strong></td>
                        </tr>
                        </tbody>
                    </table>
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
    budgetVsActualData,
    exportExcel,
    fmtMoney,
    fmtPct,
    i18n,
    kpiData,
    loadData,
    showToast,
    toastMessage,
    toastType
} from './cfn004.vm'

onMounted(() => {
    loadData()
})
</script>

<style scoped src="./cfn004.style.css"></style>
