<template>
    <screen-template :title="t('CFN002_1')" screen-id="CFN002A">
        <div class="cfn002">
            <div v-if="showToast" :class="'toast--' + toastType" class="toast" role="status">{{ toastMessage }}</div>
            <p class="provenance-note">{{ t('CFN002_49') }}</p>

            <header class="z-cmd">
                <div class="analysis-tabs" role="tablist" aria-label="CFN-002 tabs">
                    <button class="z-cmd__tab" :class="{ 'z-cmd__tab--active': activeTab === 'zscore' }" @click="setTab('zscore')">{{ t('CFN002_2') }}</button>
                    <button class="z-cmd__tab" :class="{ 'z-cmd__tab--active': activeTab === 'covenant' }" @click="setTab('covenant')">{{ t('CFN002_3') }}</button>
                </div>
                <div class="period-bar">
                    <select v-model="periodRange" class="z-cmd__select" @change="loadData"><option value="12">{{ t('CFN002_5') }}</option><option value="8">{{ t('CFN002_6') }}</option><option value="4">{{ t('CFN002_7') }}</option></select>
                    <span class="period-bar__label">{{ t('CFN002_4') }}</span>
                </div>
                <div class="z-cmd__actions">
                    <select v-model="weightSet" class="z-cmd__select"><option value="original">{{ t('CFN002_28') }}</option><option value="vn">{{ t('CFN002_29') }}</option></select>
                    <button class="z-cmd__btn z-cmd__btn--secondary" @click="exportExcel">{{ t('CFN002_8') }}</button>
                    <button class="z-cmd__btn z-cmd__btn--secondary" @click="explainZ">{{ t('CFN002_9') }}</button>
                    <button class="z-cmd__btn z-cmd__btn--secondary" @click="goTsHub">{{ t('CFN002_10') }}</button>
                    <button class="z-cmd__btn z-cmd__btn--secondary" @click="goSettings">{{ t('CFN002_11') }}</button>
                </div>
            </header>

            <section class="z-sub" aria-label="Z-Score summary">
                <div class="gauge-card">
                    <div class="gauge-display"><div class="gauge-value" id="cfn002-z">{{ fmtNum(currentZScore) }}</div><div class="gauge-label">{{ t('CFN002_2') }} · DERIVED</div></div>
                    <div class="gauge-bar" role="img" aria-label="Z-Score zone gauge">
                        <div class="gauge-band gauge-band--safe"></div><div class="gauge-band gauge-band--grey"></div><div class="gauge-band gauge-band--danger"></div>
                        <div class="gauge-pointer" :style="{ left: gaugePointerLeft }"></div>
                        <div class="gauge-scale"><span>DISTRESS (0)</span><span>GREY (1.81)</span><span>SAFE (2.99)</span></div>
                    </div>
                    <div class="zone-label">{{ zoneText }} · {{ currentZScore >= 2.99 ? t('CFN002_14') : currentZScore >= 1.81 ? t('CFN002_15') : t('CFN002_16') }}</div>
                </div>
            </section>

            <div v-if="screenState === 'LOADING'" class="loading-state"><div class="loading-spinner"></div><span>{{ t('CFN002_39') }}</span></div>
            <div v-else-if="screenState === 'ERROR'" class="error-state" role="alert">{{ errorMessage || t('CFN002_41') }} <button class="z-cmd__btn z-cmd__btn--secondary" @click="loadData">{{ t('CFN002_42') }}</button></div>
            <div v-else-if="screenState === 'EMPTY' || screenState === 'MISSING_INPUT'" class="empty-state">{{ missingInputMessage || t('CFN002_40') }}</div>

            <section v-else-if="screenState === 'LOADED'" class="z-work">
                <div v-if="activeTab === 'zscore'" class="tab-content">
                    <div class="table-card">
                        <div class="table-title">{{ t('CFN002_45') }} · FINANCIAL_REFERENCE</div>
                        <table class="data-table">
                            <thead><tr><th>{{ t('CFN002_18') }}</th><th class="cell-right">{{ t('CFN002_19') }}</th><th class="cell-right">{{ t('CFN002_20') }}</th><th class="cell-right">{{ t('CFN002_21') }}</th></tr></thead>
                            <tbody><tr v-for="c in zComponents" :key="c.code"><td>{{ c.name }}</td><td class="cell-right">{{ fmtNum(c.weight, 3) }}</td><td class="cell-right">{{ fmtNum(c.value, 3) }}</td><td class="cell-right">{{ fmtNum(c.contribution, 3) }}</td></tr></tbody>
                        </table>
                        <div class="zone-legend">Z = Σ(hệ số × thành phần). Ngưỡng minh họa: SAFE &gt; 2.99 · GREY 1.81–2.99 · DISTRESS &lt; 1.81 (UNVERIFIED theo mô hình/doanh nghiệp).</div>
                    </div>

                    <div class="table-card">
                        <table class="data-table">
                            <thead><tr><th>{{ t('CFN002_17') }}</th><th class="cell-right">{{ t('CFN002_12') }}</th><th class="cell-right">X1</th><th class="cell-right">X2</th><th class="cell-right">X3</th><th class="cell-right">X4</th><th class="cell-right">X5</th><th class="cell-center">{{ t('CFN002_13') }}</th><th>{{ t('CFN002_48') }}</th></tr></thead>
                            <tbody>
                                <tr v-for="row in zScoreHistory" :key="row.period" class="row--clickable" @click="selectPeriod(row.period)">
                                    <td>{{ row.period }}</td><td class="cell-right" :class="zoneClass(row.zScore)">{{ fmtNum(row.zScore) }}</td><td class="cell-right">{{ fmtNum(row.x1, 3) }}</td><td class="cell-right">{{ fmtNum(row.x2, 3) }}</td><td class="cell-right">{{ fmtNum(row.x3, 3) }}</td><td class="cell-right">{{ fmtNum(row.x4, 2) }}</td><td class="cell-right">{{ fmtNum(row.x5, 2) }}</td>
                                    <td class="cell-center"><span :class="['zone-badge', zoneBadgeClass(row.zScore)]">{{ zoneShortText(row.zScore) }}</span></td><td>{{ row.source }}</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                    <div class="chart-card"><div class="chart-card__header"><h3 class="chart-card__title">{{ t('CFN002_36') }}</h3></div><div class="chart-card__body"><FinoraChart :option="zScoreChartOption" /></div></div>
                </div>

                <div v-else class="tab-content">
                    <div class="covenant-kpis">
                        <div v-for="(v,k) in debtMetrics" :key="k" class="kpi-tile">
                            <div class="kpi-tile__label">{{ k === 'icr' ? t('CFN002_30') : k === 'debtEbitda' ? t('CFN002_31') : k === 'dscr' ? t('CFN002_32') : t('CFN002_33') }}</div>
                            <div class="kpi-tile__value">{{ fmtNum(v as number) }}x</div>
                            <div class="kpi-tile__sub">{{ t('CFN002_34') }} {{ fmtNum((thresholds as any)[k]) }}x · MOCK/DERIVED</div>
                        </div>
                    </div>
                    <div class="table-card">
                        <table class="data-table">
                            <thead><tr><th>Ngân hàng</th><th>Chỉ tiêu</th><th class="cell-right">{{ t('CFN002_46') }}</th><th class="cell-right">{{ t('CFN002_34') }}</th><th class="cell-right">{{ t('CFN002_35') }}</th><th class="cell-center">{{ t('CFN002_47') }}</th><th>{{ t('CFN002_48') }}</th></tr></thead>
                            <tbody>
                                <tr v-for="r in covenantRows" :key="r.bank + r.metric" :class="'row--' + covenantStatus(r.actual,r.threshold,r.direction as any).toLowerCase()">
                                    <td>{{ r.bank }}</td><td>{{ r.metric }}</td><td class="cell-right">{{ fmtNum(r.actual) }}x</td><td class="cell-right">{{ fmtNum(r.threshold) }}x</td>
                                    <td class="cell-right" :class="covenantHeadroomPct(r.actual,r.threshold,r.direction as any) >= 0 ? 'positive' : 'negative'">{{ fmtNum(covenantHeadroomPct(r.actual,r.threshold,r.direction as any),1) }}%</td>
                                    <td class="cell-center"><span :class="'status-badge status--' + covenantStatus(r.actual,r.threshold,r.direction as any).toLowerCase()">{{ covenantStatus(r.actual,r.threshold,r.direction as any) }}</span></td><td>{{ r.source }}</td>
                                </tr>
                            </tbody>
                        </table>
                        <div class="table-caption">Headroom = dư địa so ngưỡng (DERIVED). OK ≥20% · WARNING &lt;20% · BREACH vi phạm. Ngưỡng covenant là UNVERIFIED/MOCK cho prototype.</div>
                    </div>
                </div>
            </section>
        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import { ref, watch, computed, onMounted } from 'vue'
import type {EChartsOption} from 'echarts'
import { useRoute } from 'vue-router'
import { useNavigationContext } from '@/composables/useNavigationContext'
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import FinoraChart from '@/components/ui/FinoraChart.vue'
import './cfn002.style.css'
import {
    activeTab, covenantHeadroomPct, covenantRows, covenantStatus, currentZScore, debtMetrics, errorMessage, exportExcel, fmtNum,
    gaugePointerLeft, loadData, missingInputMessage, periodRange, screenState, setActiveTab, showToast, showToastMsg,
    thresholds, toastMessage, toastType, weightSet, zoneBadgeClass, zoneClass, zoneShortText, zoneText, zComponents, zScoreHistory, t,
} from './cfn002.vm'

const route = useRoute(); useNavigationContext()
watch(() => route.query, (q) => { if (q.range !== undefined) periodRange.value = String(q.range) }, { immediate: true })
function setTab(tab:'zscore'|'covenant'){ setActiveTab(tab) }
function selectPeriod(period:string){ showToastMsg(`Kỳ ${period} · nguồn MOCK/BCTC (chưa drill-down runtime).`, 'info') }
function explainZ(){ showToastMsg('FINANCIAL_REFERENCE: Z là tổng có trọng số các tỷ số (WC, RE, EBIT, MV/Nợ, Doanh thu)/Tổng TS. Trọng số/vùng trong prototype là minh họa UNVERIFIED.', 'info') }
function goTsHub(){ showToastMsg('TS Hub: drill-down chuỗi kỳ (prototype, chưa route runtime).', 'info') }
function goSettings(){ showToastMsg('SET-CFN-02: cấu hình covenant (prototype).', 'info') }
defineExpose({ activeTab: ref(activeTab), setTab, selectPeriod, explainZ, goTsHub, goSettings, loadData })
const zScoreChartOption = computed<EChartsOption>(() => ({
    tooltip: { trigger: 'axis' }, grid: { left: 56, right: 24, bottom: 56, top: 44 },
    xAxis: { type: 'category', data: zScoreHistory.value.map(h => h.period) },
    yAxis: { type: 'value', min: 0, max: 4, name: 'Z' },
    series: [{ name: 'Z-Score (MOCK)', type: 'line', smooth: true, data: zScoreHistory.value.map(h => h.zScore), itemStyle: { color: '#2563eb' }, markLine: { silent: true, data: [{yAxis:2.99,name:'SAFE'},{yAxis:1.81,name:'GREY'}], lineStyle:{type:'dashed'} } }],
}))
onMounted(() => { loadData() })
</script>

<style scoped src="./cfn002.style.css"></style>
<style>
.provenance-note{font-size:12px;color:#64748b;margin:0 0 8px}
.table-title{font-weight:600;padding:10px 12px 0}
.positive{color:#15803d}.negative{color:#b91c1c}
.status-badge.status--ok{background:#dcfce7;color:#166534}.status-badge.status--warning{background:#fef3c7;color:#92400e}.status-badge.status--breach{background:#fee2e2;color:#991b1b}
.status-badge{padding:2px 8px;border-radius:999px;font-size:11px;font-weight:600}
</style>
