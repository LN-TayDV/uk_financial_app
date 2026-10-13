<template>
    <screen-template :title="t('CAS003_11')" screen-id="CAS003A">
        <div class="cas003">
            <!-- Command Bar -->
            <div class="cmd-bar">
                <div class="cmd-bar__title">{{ t('CAS003_11') }}</div>
                <div class="cmd-bar__right">
                    <select v-model="selectedPeriod" class="select">
                        <option v-for="p in periodOptions" :key="p" :value="p">{{ p }}</option>
                    </select>
                    <select v-model="selectedMethod" class="select">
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
                            <input v-model="show5Year" type="checkbox"/>
                            {{ t('CAS003_4') }}
                        </label>
                        <label class="checkbox-label">
                            <input v-model="dualAnchor" type="checkbox"/>
                            {{ t('CAS003_5') }}
                        </label>
                    </div>
                </div>
            </div>

            <!-- Report Tabs -->
            <div class="card">
                <div class="card__header">
                    <div class="tabs">
                        <button :class="{ 'tab--active': activeReportTab === 'reconciliation' }" class="tab"
                                @click="setReportTab('reconciliation')">{{ t('CAS003_10') }}
                        </button>
                        <button :class="{ 'tab--active': activeReportTab === 'statement' }" class="tab"
                                @click="setReportTab('statement')">{{ t('CAS003_11') }}
                        </button>
                        <button :class="{ 'tab--active': activeReportTab === 'b03' }" class="tab"
                                @click="setReportTab('b03')">{{ t('CAS003_12') }}
                        </button>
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
                                <td :class="item.current >= 0 ? 'positive' : 'negative'" class="num">
                                    {{ fmtMoney(item.current) }}
                                </td>
                                <td v-if="dualAnchor" :class="item.previous >= 0 ? 'positive' : 'negative'" class="num">
                                    {{ fmtMoney(item.previous) }}
                                </td>
                            </tr>
                            <tr class="subtotal">
                                <td>{{ t('CAS003_13') }} Tổng</td>
                                <td :class="cashFlowData.groupI.totalCurrent >= 0 ? 'positive' : 'negative'"
                                    class="num">
                                    {{ fmtMoney(cashFlowData.groupI.totalCurrent) }}
                                </td>
                                <td v-if="dualAnchor"
                                    :class="cashFlowData.groupI.totalPrevious >= 0 ? 'positive' : 'negative'"
                                    class="num">
                                    {{ fmtMoney(cashFlowData.groupI.totalPrevious) }}
                                </td>
                            </tr>
                            </tbody>
                        </table>
                    </div>

                    <!-- Statement Tab -->
                    <div v-if="activeReportTab === 'statement'">
                        <!-- Group I -->
                        <div class="group-section">
                            <div class="group-title">{{ t('CAS003_13') }}: Lưu chuyển tiền từ hoạt động kinh doanh
                                ({{ t('CAS003_18') }})
                            </div>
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
                                    <td :class="item.current >= 0 ? 'positive' : 'negative'" class="num">
                                        {{ fmtMoney(item.current) }}
                                    </td>
                                    <td v-if="dualAnchor" :class="item.previous >= 0 ? 'positive' : 'negative'"
                                        class="num">{{
                                            fmtMoney(item.previous)
                                        }}
                                    </td>
                                </tr>
                                <tr class="subtotal">
                                    <td>Lưu chuyển tiền thuần từ HĐKD</td>
                                    <td class="num positive">{{ fmtMoney(cashFlowData.groupI.totalCurrent) }}</td>
                                    <td v-if="dualAnchor" class="num positive">
                                        {{ fmtMoney(cashFlowData.groupI.totalPrevious) }}
                                    </td>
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
                                    <td :class="item.current >= 0 ? 'positive' : 'negative'" class="num">
                                        {{ fmtMoney(item.current) }}
                                    </td>
                                    <td v-if="dualAnchor" :class="item.previous >= 0 ? 'positive' : 'negative'"
                                        class="num">{{
                                            fmtMoney(item.previous)
                                        }}
                                    </td>
                                </tr>
                                <tr class="subtotal">
                                    <td>Lưu chuyển tiền thuần từ HĐĐT</td>
                                    <td :class="cashFlowData.groupII.totalCurrent >= 0 ? 'positive' : 'negative'"
                                        class="num">
                                        {{ fmtMoney(cashFlowData.groupII.totalCurrent) }}
                                    </td>
                                    <td v-if="dualAnchor"
                                        :class="cashFlowData.groupII.totalPrevious >= 0 ? 'positive' : 'negative'"
                                        class="num">
                                        {{ fmtMoney(cashFlowData.groupII.totalPrevious) }}
                                    </td>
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
                                    <td :class="item.current >= 0 ? 'positive' : 'negative'" class="num">
                                        {{ fmtMoney(item.current) }}
                                    </td>
                                    <td v-if="dualAnchor" :class="item.previous >= 0 ? 'positive' : 'negative'"
                                        class="num">{{
                                            fmtMoney(item.previous)
                                        }}
                                    </td>
                                </tr>
                                <tr class="subtotal">
                                    <td>Lưu chuyển tiền thuần từ HĐTC</td>
                                    <td :class="cashFlowData.groupIII.totalCurrent >= 0 ? 'positive' : 'negative'"
                                        class="num">
                                        {{ fmtMoney(cashFlowData.groupIII.totalCurrent) }}
                                    </td>
                                    <td v-if="dualAnchor"
                                        :class="cashFlowData.groupIII.totalPrevious >= 0 ? 'positive' : 'negative'"
                                        class="num">
                                        {{ fmtMoney(cashFlowData.groupIII.totalPrevious) }}
                                    </td>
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
                                <div class="summary-kpi__value positive">{{
                                        fmtMoney(cashFlowData.groupI.totalCurrent + cashFlowData.groupII.totalCurrent + cashFlowData.groupIII.totalCurrent)
                                    }}
                                </div>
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
                                    <td :class="row.net >= 0 ? 'positive' : 'negative'" class="num">{{
                                            fmtMoney(row.net)
                                        }}
                                    </td>
                                </tr>
                                </tbody>
                            </table>
                        </div>
                        <div v-else class="group-title">{{ t('CAS003_22') }}</div>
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
    activeReportTab,
    cashFlowData,
    dualAnchor,
    exportPDF,
    fiveYearData,
    fmtMoney,
    generateReport,
    loadData,
    periodOptions,
    selectedMethod,
    selectedPeriod,
    setReportTab,
    show5Year,
    showToast,
    t,
    toastMessage,
    toastType
} from './cas003.vm'

onMounted(() => {
    loadData()
})
</script>

<style scoped src="./cas003.style.css"></style>
