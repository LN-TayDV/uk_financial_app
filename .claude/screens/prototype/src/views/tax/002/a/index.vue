<template>
    <screen-template screen-id="TAX002A" :title="t('TAX002_1')">
        <template #actions>
            <button class="btn btn--outline" @click="exportExcel()">{{ t('TAX002_6') }}</button>
            <button class="btn btn--primary" @click="exportPDF()">{{ t('TAX002_7') }}</button>
        </template>

        <div class="tax002">
            <!-- Year Selector -->
            <div class="cmd-bar">
                <div>
                    <span class="cmd-bar__title">{{ t('TAX002_2') }} {{ selectedYear }}</span>
                    <div class="year-selector" style="margin-top: 8px;">
                        <button
                            v-for="year in years"
                            :key="year"
                            class="year-chip"
                            :class="{ active: selectedYear === year }"
                            @click="selectYear(year)"
                        >
                            {{ year }}
                        </button>
                    </div>
                </div>
                <div class="cmd-bar__actions">
                    <button class="btn btn--outline" @click="exportExcel()">{{ t('TAX002_6') }}</button>
                    <button class="btn btn--primary" @click="exportPDF()">{{ t('TAX002_7') }}</button>
                </div>
            </div>

            <!-- KPI Strip -->
            <div class="kpi-strip">
                <div class="kpi-card">
                    <div class="kpi-card__label">{{ t('TAX002_8') }}</div>
                    <div class="kpi-card__value">{{ fmtMoney(totalGrossIncome) }}</div>
                </div>
                <div class="kpi-card">
                    <div class="kpi-card__label">{{ t('TAX002_10') }}</div>
                    <div class="kpi-card__value kpi-card__value--danger">{{ fmtMoney(totalTaxPayable) }}</div>
                </div>
                <div class="kpi-card">
                    <div class="kpi-card__label">{{ t('TAX002_14') }}</div>
                    <div class="kpi-card__value kpi-card__value--success">{{ fmtMoney(totalTaxPaid) }}</div>
                </div>
                <div class="kpi-card">
                    <div class="kpi-card__label">{{ t('TAX002_15') }}</div>
                    <div class="kpi-card__value kpi-card__value--danger">{{ fmtMoney(remainingTax) }} đ</div>
                </div>
            </div>

            <!-- Income Summary -->
            <div class="card">
                <div class="card__header">
                    <h2 class="card__title">{{ t('TAX002_16') }}</h2>
                </div>
                <div class="card__body">
                    <table class="data-table">
                        <thead>
                            <tr>
                                <th>{{ t('TAX002_17') }}</th>
                                <th class="cell-right">{{ t('TAX002_18') }}</th>
                                <th class="cell-right">{{ t('TAX002_19') }}</th>
                                <th class="cell-right">{{ t('TAX002_20') }}</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr v-for="(item, idx) in incomeSummary" :key="idx">
                                <td>{{ item.type }}</td>
                                <td class="cell-right cell-mono">{{ fmtMoney(item.grossAmount) }}</td>
                                <td class="cell-right cell-mono negative">{{ fmtMoney(item.taxAmount) }}</td>
                                <td class="cell-right cell-mono positive">{{ fmtMoney(item.netAmount) }}</td>
                            </tr>
                            <tr class="total-row">
                                <td>{{ t('TAX002_23') }}</td>
                                <td class="cell-right cell-mono">{{ fmtMoney(totalGrossIncome) }}</td>
                                <td class="cell-right cell-mono negative">{{ fmtMoney(totalTaxPayable) }}</td>
                                <td class="cell-right cell-mono positive">{{ fmtMoney(totalGrossIncome - totalTaxPayable) }}</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>

            <!-- Securities Details -->
            <div class="card">
                <div class="card__header">
                    <h2 class="card__title">{{ t('TAX002_24') }}</h2>
                </div>
                <div class="card__body">
                    <table class="data-table">
                        <thead>
                            <tr>
                                <th>{{ t('TAX002_25') }}</th>
                                <th>{{ t('TAX002_26') }}</th>
                                <th class="cell-right">{{ t('TAX002_27') }}</th>
                                <th>{{ t('TAX002_28') }}</th>
                                <th class="cell-right">{{ t('TAX002_29') }}</th>
                                <th class="cell-right">{{ t('TAX002_30') }}</th>
                                <th class="cell-right">{{ t('TAX002_31') }}</th>
                                <th>{{ t('TAX002_32') }}</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr v-for="(lot, idx) in lotDetails" :key="idx">
                                <td class="cell-code">{{ lot.symbol }}</td>
                                <td class="cell-mono">{{ lot.buyDate }}</td>
                                <td class="cell-right cell-mono">{{ fmtMoney(lot.buyPrice) }}</td>
                                <td class="cell-mono">{{ lot.sellDate }}</td>
                                <td class="cell-right cell-mono">{{ fmtMoney(lot.sellPrice) }}</td>
                                <td class="cell-right cell-mono positive">{{ fmtMoney(lot.gainLoss) }}</td>
                                <td class="cell-right cell-mono negative">{{ fmtMoney(lot.tax) }}</td>
                                <td><span class="badge badge--paid">{{ lot.status }}</span></td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>

            <!-- Dividends -->
            <div class="card">
                <div class="card__header">
                    <h2 class="card__title">{{ t('TAX002_35') }}</h2>
                </div>
                <div class="card__body">
                    <table class="data-table">
                        <thead>
                            <tr>
                                <th>{{ t('TAX002_25') }}</th>
                                <th>{{ t('TAX002_36') }}</th>
                                <th class="cell-right">{{ t('TAX002_37') }}</th>
                                <th class="cell-right">{{ t('TAX002_38') }}</th>
                                <th class="cell-right">{{ t('TAX002_39') }}</th>
                                <th class="cell-right">{{ t('TAX002_40') }}</th>
                                <th class="cell-right">{{ t('TAX002_41') }}</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr v-for="(div, idx) in dividends" :key="idx">
                                <td class="cell-code">{{ div.symbol }}</td>
                                <td class="cell-mono">{{ div.recordDate }}</td>
                                <td class="cell-right cell-mono">{{ div.shares }}</td>
                                <td class="cell-right cell-mono">{{ fmtMoney(div.dividendPerShare) }}</td>
                                <td class="cell-right cell-mono positive">{{ fmtMoney(div.totalDividend) }}</td>
                                <td class="cell-right cell-mono negative">{{ fmtMoney(div.tax) }}</td>
                                <td class="cell-right cell-mono positive">{{ fmtMoney(div.netReceived) }}</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import { onMounted } from 'vue'
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import {
    t,
    years,
    selectedYear,
    incomeSummary,
    lotDetails,
    dividends,
    totalGrossIncome,
    totalTaxPayable,
    totalTaxPaid,
    remainingTax,
    loadData,
    selectYear,
    exportExcel,
    exportPDF,
    fmtMoney
} from './tax002.vm'

onMounted(() => {
    loadData()
})
</script>

<style scoped src="./tax002.style.css"></style>
