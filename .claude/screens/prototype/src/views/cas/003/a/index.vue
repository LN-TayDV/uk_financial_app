<template>
    <screen-template screen-id="CAS003A" :title="t('CAS003_11')">
        <div class="cas003">
            <!-- Command Bar -->
            <div class="cmd-bar">
                <div class="cmd-bar__title">{{ t('CAS003_11') }}</div>
                <div class="cmd-bar__right">
                    <select class="select" v-model="selectedPeriod">
                        <option v-for="p in periodOptions" :key="p" :value="p">{{ p }}</option>
                    </select>
                    <select class="select" v-model="selectedMethod">
                        <option value="direct">{{ t('CAS003_18') }}</option>
                        <option value="indirect">{{ t('CAS003_19') }}</option>
                    </select>
                    <button class="btn btn--primary" @click="generateReport">
                        {{ t('CAS003_9') }}
                    </button>
                    <button class="btn btn--outline" @click="exportPDF">{{ t('CAS003_8') }}</button>
                </div>
            </div>

            <!-- Options -->
            <div class="card">
                <div class="card__body">
                    <div class="checkbox-group">
                        <label class="checkbox-label">
                            <input type="checkbox" v-model="show5Year" />
                            {{ t('CAS003_4') }}
                        </label>
                        <label class="checkbox-label">
                            <input type="checkbox" v-model="dualAnchor" />
                            {{ t('CAS003_5') }}
                        </label>
                    </div>
                </div>
            </div>

            <!-- Report Tabs -->
            <div class="card">
                <div class="card__header">
                    <div class="tabs">
                        <button class="tab" :class="{ 'tab--active': activeReportTab === 'reconciliation' }" @click="setReportTab('reconciliation')">{{ t('CAS003_10') }}</button>
                        <button class="tab" :class="{ 'tab--active': activeReportTab === 'statement' }" @click="setReportTab('statement')">{{ t('CAS003_11') }}</button>
                        <button class="tab" :class="{ 'tab--active': activeReportTab === 'b03' }" @click="setReportTab('b03')">{{ t('CAS003_12') }}</button>
                    </div>
                </div>
                <div class="card__body">
                    <!-- Reconciliation Tab -->
                    <div v-if="activeReportTab === 'reconciliation'">
                        <table class="data-table">
                            <thead>
                                <tr>
                                    <th>{{ t('CAS003_25') }}</th>
                                    <th class="num">{{ t('CAS003_6') }}</th>
                                    <th v-if="dualAnchor" class="num">{{ t('CAS003_7') }}</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr class="group-header">
                                    <td colspan="3">{{ t('CAS003_13') }}: {{ t('CAS003_16') }}</td>
                                </tr>
                                <tr v-for="item in cashFlowData.groupI.items.slice(0, 2)" :key="item.code">
                                    <td>{{ item.code }}. {{ item.name }}</td>
                                    <td class="num" :class="item.current >= 0 ? 'positive' : 'negative'">{{ fmtMoney(item.current) }}</td>
                                    <td v-if="dualAnchor" class="num" :class="item.previous >= 0 ? 'positive' : 'negative'">{{ fmtMoney(item.previous) }}</td>
                                </tr>
                                <tr class="subtotal">
                                    <td>{{ t('CAS003_13') }} {{ t('CAS003_43') || 'Tổng' }}</td>
                                    <td class="num" :class="cashFlowData.groupI.totalCurrent >= 0 ? 'positive' : 'negative'">{{ fmtMoney(cashFlowData.groupI.totalCurrent) }}</td>
                                    <td v-if="dualAnchor" class="num" :class="cashFlowData.groupI.totalPrevious >= 0 ? 'positive' : 'negative'">{{ fmtMoney(cashFlowData.groupI.totalPrevious) }}</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                    <!-- Statement Tab -->
                    <div v-if="activeReportTab === 'statement'">
                        <!-- Group I -->
                        <div class="group-section">
                            <div class="group-title">{{ t('CAS003_13') }}: Lưu chuyển tiền từ hoạt động kinh doanh ({{ t('CAS003_18') }})</div>
                            <table class="data-table">
                                <thead>
                                    <tr>
                                        <th>{{ t('CAS003_25') }}</th>
                                        <th class="num">{{ t('CAS003_6') }}</th>
                                        <th v-if="dualAnchor" class="num">{{ t('CAS003_7') }}</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr v-for="item in cashFlowData.groupI.items" :key="item.code">
                                        <td>{{ item.code }}. {{ item.name }}</td>
                                        <td class="num" :class="item.current >= 0 ? 'positive' : 'negative'">{{ fmtMoney(item.current) }}</td>
                                        <td v-if="dualAnchor" class="num" :class="item.previous >= 0 ? 'positive' : 'negative'">{{ fmtMoney(item.previous) }}</td>
                                    </tr>
                                    <tr class="subtotal">
                                        <td>Lưu chuyển tiền thuần từ HĐKD</td>
                                        <td class="num positive">{{ fmtMoney(cashFlowData.groupI.totalCurrent) }}</td>
                                        <td v-if="dualAnchor" class="num positive">{{ fmtMoney(cashFlowData.groupI.totalPrevious) }}</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>

                        <!-- Group II -->
                        <div class="group-section">
                            <div class="group-title">{{ t('CAS003_14') }}: Lưu chuyển tiền từ hoạt động đầu tư</div>
                            <table class="data-table">
                                <thead>
                                    <tr>
                                        <th>{{ t('CAS003_25') }}</th>
                                        <th class="num">{{ t('CAS003_6') }}</th>
                                        <th v-if="dualAnchor" class="num">{{ t('CAS003_7') }}</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr v-for="item in cashFlowData.groupII.items" :key="item.code">
                                        <td>{{ item.code }}. {{ item.name }}</td>
                                        <td class="num" :class="item.current >= 0 ? 'positive' : 'negative'">{{ fmtMoney(item.current) }}</td>
                                        <td v-if="dualAnchor" class="num" :class="item.previous >= 0 ? 'positive' : 'negative'">{{ fmtMoney(item.previous) }}</td>
                                    </tr>
                                    <tr class="subtotal">
                                        <td>Lưu chuyển tiền thuần từ HĐĐT</td>
                                        <td class="num" :class="cashFlowData.groupII.totalCurrent >= 0 ? 'positive' : 'negative'">{{ fmtMoney(cashFlowData.groupII.totalCurrent) }}</td>
                                        <td v-if="dualAnchor" class="num" :class="cashFlowData.groupII.totalPrevious >= 0 ? 'positive' : 'negative'">{{ fmtMoney(cashFlowData.groupII.totalPrevious) }}</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>

                        <!-- Group III -->
                        <div class="group-section">
                            <div class="group-title">{{ t('CAS003_15') }}: Lưu chuyển tiền từ hoạt động tài chính</div>
                            <table class="data-table">
                                <thead>
                                    <tr>
                                        <th>{{ t('CAS003_25') }}</th>
                                        <th class="num">{{ t('CAS003_6') }}</th>
                                        <th v-if="dualAnchor" class="num">{{ t('CAS003_7') }}</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr v-for="item in cashFlowData.groupIII.items" :key="item.code">
                                        <td>{{ item.code }}. {{ item.name }}</td>
                                        <td class="num" :class="item.current >= 0 ? 'positive' : 'negative'">{{ fmtMoney(item.current) }}</td>
                                        <td v-if="dualAnchor" class="num" :class="item.previous >= 0 ? 'positive' : 'negative'">{{ fmtMoney(item.previous) }}</td>
                                    </tr>
                                    <tr class="subtotal">
                                        <td>Lưu chuyển tiền thuần từ HĐTC</td>
                                        <td class="num" :class="cashFlowData.groupIII.totalCurrent >= 0 ? 'positive' : 'negative'">{{ fmtMoney(cashFlowData.groupIII.totalCurrent) }}</td>
                                        <td v-if="dualAnchor" class="num" :class="cashFlowData.groupIII.totalPrevious >= 0 ? 'positive' : 'negative'">{{ fmtMoney(cashFlowData.groupIII.totalPrevious) }}</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>

                        <!-- Summary KPIs -->
                        <div class="summary-kpi">
                            <div class="summary-kpi__item">
                                <div class="summary-kpi__label">{{ t('CAS003_16') }}</div>
                                <div class="summary-kpi__value">{{ fmtMoney(1420000000) }}</div>
                            </div>
                            <div class="summary-kpi__item">
                                <div class="summary-kpi__label">LCTT thuần</div>
                                <div class="summary-kpi__value positive">{{ fmtMoney(cashFlowData.groupI.totalCurrent + cashFlowData.groupII.totalCurrent + cashFlowData.groupIII.totalCurrent) }}</div>
                            </div>
                            <div class="summary-kpi__item">
                                <div class="summary-kpi__label">{{ t('CAS003_17') }}</div>
                                <div class="summary-kpi__value positive">{{ fmtMoney(1720000000) }}</div>
                            </div>
                        </div>
                    </div>

                    <!-- B03 Tab -->
                    <div v-if="activeReportTab === 'b03'">
                        <div v-if="show5Year">
                            <div class="group-title">{{ t('CAS003_20') }}</div>
                            <table class="data-table">
                                <thead>
                                    <tr>
                                        <th>Năm</th>
                                        <th class="num">{{ t('CAS003_16') }}</th>
                                        <th class="num">{{ t('CAS003_17') }}</th>
                                        <th class="num">Net</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr v-for="row in fiveYearData" :key="row.year">
                                        <td>{{ row.year }}</td>
                                        <td class="num">{{ fmtMoney(row.opening) }}</td>
                                        <td class="num">{{ fmtMoney(row.closing) }}</td>
                                        <td class="num" :class="row.net >= 0 ? 'positive' : 'negative'">{{ fmtMoney(row.net) }}</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                        <div v-else class="group-title">{{ t('CAS003_22') }}</div>
                    </div>
                </div>
            </div>

            <!-- Toast -->
            <div v-if="showToast" class="toast" :class="'toast--' + toastType">{{ toastMessage }}</div>
        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import { onMounted } from 'vue'
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import {
    t,
    screenState,
    showToast,
    toastMessage,
    toastType,
    activeTab,
    activeReportTab,
    selectedPeriod,
    selectedMethod,
    show5Year,
    dualAnchor,
    periodOptions,
    cashFlowData,
    fiveYearData,
    showToastMsg,
    fmtMoney,
    setActiveTab,
    setReportTab,
    generateReport,
    exportPDF,
    loadData
} from './cas003.vm'
onMounted(() => { loadData() })
</script>

<style scoped src="./cas003.style.css"></style>
