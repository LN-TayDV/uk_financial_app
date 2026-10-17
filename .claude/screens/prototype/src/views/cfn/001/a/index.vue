<template>
    <screen-template :title="t('screenName')" screen-id="CFN001A">
        <div class="cfn001">
            <!-- Command Bar -->
            <div class="cmd-bar">
                <div class="cmd-bar__title">{{ t('screenName') }}</div>
                <div class="cmd-bar__right">
                    <select v-model="analysisMode" class="select">
                        <option value="standard">{{ t('fields_AnalysisMode') }}: {{ t('mode_Standard') }}</option>
                        <option value="detailed">{{ t('fields_AnalysisMode') }}: {{ t('mode_Detailed') }}</option>
                    </select>
                    <label class="checkbox-label">
                        <input v-model="onlyCertified" type="checkbox"/>
                        {{ t('fields_OnlyCertified') }}
                    </label>
                    <button class="btn btn--outline" @click="exportExcel">{{ t('export') }}</button>
                </div>
            </div>

            <!-- KPI Strip -->
            <div class="kpi-strip">
                <div class="kpi-card kpi-card--success">
                    <div class="kpi-card__label">{{ t('kpi_ROE') }}</div>
                    <div class="kpi-card__value">{{ fmtPct(kpiData.roe) }}</div>
                </div>
                <div class="kpi-card">
                    <div class="kpi-card__label">{{ t('kpi_ROA') }}</div>
                    <div class="kpi-card__value">{{ fmtPct(kpiData.roa) }}</div>
                </div>
                <div class="kpi-card">
                    <div class="kpi-card__label">{{ t('kpi_ProfitMargin') }}</div>
                    <div class="kpi-card__value">{{ fmtPct(kpiData.profitMargin) }}</div>
                </div>
                <div class="kpi-card">
                    <div class="kpi-card__label">{{ t('fields_VongQuayTaiSan') }}</div>
                    <div class="kpi-card__value">{{ kpiData.assetTurnover.toFixed(2) }}x</div>
                </div>
                <div class="kpi-card">
                    <div class="kpi-card__label">{{ t('fields_HeSoDonBay') }}</div>
                    <div class="kpi-card__value">{{ kpiData.financialLeverage.toFixed(2) }}x</div>
                </div>
            </div>

            <!-- Tabs -->
            <div class="card">
                <div class="card__header">
                    <div class="tabs">
                        <button :class="{ 'tab--active': activeTab === 'chart' }" class="tab"
                                @click="setActiveTab('chart')">{{ t('tab_Chart') }}</button>
                        <button :class="{ 'tab--active': activeTab === 'table' }" class="tab"
                                @click="setActiveTab('table')">{{ t('tab_Table') }}</button>
                        <button :class="{ 'tab--active': activeTab === 'formula' }" class="tab"
                                @click="setActiveTab('formula')">{{ t('tab_Formula') }}</button>
                    </div>
                </div>
                <div class="card__body">
                    <!-- Chart Tab -->
                    <div v-if="activeTab === 'chart'">
                        <div class="chart-placeholder">
                            <span>Biểu đồ Dupont - 5 năm</span>
                        </div>
                    </div>

                    <!-- Table Tab -->
                    <div v-if="activeTab === 'table'">
                        <table class="data-table">
                            <thead>
                            <tr>
                                <th>Năm</th>
                                <th class="num">Biên LN</th>
                                <th class="num">Vòng quay TS</th>
                                <th class="num">Đòn bẩy</th>
                                <th class="num">ROE</th>
                            </tr>
                            </thead>
                            <tbody>
                            <tr v-for="row in dupontData" :key="row.year">
                                <td>{{ row.year }}</td>
                                <td class="num">{{ fmtPct(row.profitMargin) }}</td>
                                <td class="num">{{ row.assetTurnover.toFixed(2) }}x</td>
                                <td class="num">{{ row.leverage.toFixed(2) }}x</td>
                                <td class="num positive">{{ fmtPct(row.roe) }}</td>
                            </tr>
                            </tbody>
                        </table>
                    </div>

                    <!-- Formula Tab -->
                    <div v-if="activeTab === 'formula'">
                        <div class="dupont-formula">
                            <span>ROE</span>
                            <span class="op">=</span>
                            <span>Biên LN</span>
                            <span class="op">x</span>
                            <span>Vòng quay TS</span>
                            <span class="op">x</span>
                            <span>Đòn bẩy</span>
                        </div>
                        <div style="margin-top: 16px;">
                            <table class="data-table">
                                <thead>
                                <tr>
                                    <th>Chỉ tiêu</th>
                                    <th class="num">Giá trị</th>
                                    <th class="num">Thay đổi</th>
                                </tr>
                                </thead>
                                <tbody>
                                <tr v-for="row in metricsTable" :key="row.indicator">
                                    <td>{{ row.indicator }}</td>
                                    <td class="num">{{ fmtMoney(row.value) }}</td>
                                    <td class="num positive">{{ row.change }}</td>
                                </tr>
                                </tbody>
                            </table>
                        </div>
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
    analysisMode,
    dupontData,
    exportExcel,
    fmtMoney,
    fmtPct,
    i18n,
    kpiData,
    loadData,
    metricsTable,
    onlyCertified,
    setActiveTab,
    showToast,
    toastMessage,
    toastType
} from './cfn001.vm'

onMounted(() => {
    loadData()
})
</script>

<style scoped src="./cfn001.style.css"></style>
