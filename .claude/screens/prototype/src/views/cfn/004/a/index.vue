<template>
    <screen-template :title="t('screenName')" screen-id="CFN004A">
        <div class="cfn004">
            <p class="provenance-note">{{ t('note') }}</p>
            <div class="cmd-bar">
                <div class="cmd-bar__title">{{ t('screenName') }}</div>
                <div class="cmd-bar__right">
                    <button class="btn btn--outline" @click="refresh">{{ t('refresh') }}</button>
                    <button class="btn btn--primary" @click="exportExcel">{{ t('export') }}</button>
                </div>
            </div>

            <div class="tabs" role="tablist">
                <button :class="['tab', activeTab === 'wc' ? 'tab--active' : '']" @click="setTab('wc')">{{ t('tabWcWhatif') }}</button>
                <button :class="['tab', activeTab === 'cap' ? 'tab--active' : '']" @click="setTab('cap')">{{ t('tabCapital') }}</button>
            </div>

            <!-- SLIDER PANEL: assumptions -->
            <div class="card">
                <div class="card__header"><div class="card__title">{{ t('tabWcWhatif') }}</div></div>
                <div class="card__body slider-panel">
                    <label class="field"><span>{{ t('baselineDSO') }}</span>
                        <input v-model.number="baselineDSO" type="number" min="0" class="input num" /></label>
                    <label class="field"><span>{{ t('baselineDPO') }}</span>
                        <input v-model.number="baselineDPO" type="number" min="0" class="input num" /></label>
                    <label class="field"><span>{{ t('giaDinhDSO') }}</span>
                        <input v-model.number="giaDinhDSO" type="number" min="0" class="input num" /></label>
                    <label class="field"><span>{{ t('giaDinhDPO') }}</span>
                        <input v-model.number="giaDinhDPO" type="number" min="0" class="input num" /></label>
                    <label class="field"><span>{{ t('giaDinhTyLeVay') }}</span>
                        <input v-model.number="giaDinhTyLeVay" type="number" min="0" max="80" class="input num" /></label>
                    <button class="btn btn--primary btn--block" @click="run">{{ t('run') }}</button>
                </div>
            </div>

            <!-- RESULTS -->
            <div class="card">
                <div class="card__header"><div class="card__title">{{ t('waccMoPhong') }}</div></div>
                <div class="card__body">
                    <div v-if="!hasResult" class="empty-state">{{ t('inputsRequired') }}</div>
                    <template v-else>
                        <div class="kpi-strip">
                            <div class="kpi-card">
                                <div class="kpi-card__label">{{ t('dNwcDays') }}</div>
                                <div class="kpi-card__value">{{ fmtDays(dNwcDays) }}</div>
                            </div>
                            <div class="kpi-card" :class="waccMoPhong !== null ? 'kpi-card--success' : ''">
                                <div class="kpi-card__label">{{ t('waccMoPhong') }}</div>
                                <div class="kpi-card__value">{{ fmtPct(waccMoPhong) }}</div>
                                <div v-if="waccMoPhong === null" class="kpi-card__hint">{{ t('noData') }} WACC params (CFN-101)</div>
                            </div>
                            <div class="kpi-card kpi-card--muted">
                                <div class="kpi-card__label">{{ t('fcfeMoPhong') }}</div>
                                <div class="kpi-card__value">—</div>
                                <div class="kpi-card__hint">{{ t('unresolved') }}</div>
                            </div>
                            <div class="kpi-card kpi-card--muted">
                                <div class="kpi-card__label">{{ t('maxApv') }}</div>
                                <div class="kpi-card__value">—</div>
                                <div class="kpi-card__hint">{{ t('unresolved') }}</div>
                            </div>
                        </div>

                        <div class="badge-row">
                            <span class="badge-label">{{ t('suggestion') }}</span>
                            <span class="badge badge--muted">{{ suggestion }}</span>
                        </div>

                        <div class="heatmap">
                            <h4>{{ t('heatmap') }}</h4>
                            <table class="data-table">
                                <thead>
                                    <tr>
                                        <th>ΔNWC (ngày)</th>
                                        <th v-for="dpo in heatmap.yValues" :key="'y'+dpo" class="num">DPO {{ fmtDays(dpo) }}</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr v-for="(row, i) in heatmap.values" :key="i">
                                        <td>DSO {{ fmtDays(heatmap.xValues[i]) }}</td>
                                        <td v-for="v in row" :key="'c'+i" class="num">{{ v === null ? '—' : v }}</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </template>
                </div>
            </div>

            <div v-if="showToast" :class="'toast--' + toastType" class="toast" role="status">{{ toastMessage }}</div>
        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import {onMounted} from 'vue'
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import {
    activeTab,
    baselineDSO,
    baselineDPO,
    dNwcDays,
    exportExcel,
    fmtDays,
    fmtPct,
    giaDinhDSO,
    giaDinhDPO,
    giaDinhTyLeVay,
    hasResult,
    heatmap,
    refresh,
    run,
    setTab,
    showToast,
    suggestion,
    t,
    toastMessage,
    toastType,
    waccMoPhong,
} from './cfn004.vm'

onMounted(() => {refresh()})
</script>

<style scoped src="./cfn004.style.css"></style>
<style>
.cfn004 .num{font-variant-numeric:tabular-nums;text-align:right}
.cfn004 .kpi-card--muted{opacity:.6}
.cfn004 .kpi-card__hint{font-size:11px;color:#94a3b8;margin-top:2px}
.cfn004 .slider-panel{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:12px}
.cfn004 .heatmap table{margin-top:8px}
</style>
