<template>
    <screen-template :title="t('screenName')" screen-id="CFN003A">
        <div class="cfn003">
            <p class="provenance-note">{{ t('note') }}</p>
            <div class="cmd-bar">
                <div class="cmd-bar__title">{{ t('screenName') }}</div>
                <div class="cmd-bar__right">
                    <button class="btn btn--outline" @click="refresh">{{ t('refresh') }}</button>
                    <button class="btn btn--primary" @click="saveProject">{{ t('saveProject') }}</button>
                </div>
            </div>

            <div class="cfn003__grid">
                <!-- INPUT PANE: assumptions -->
                <div class="card">
                    <div class="card__header"><div class="card__title">{{ t('cashFlowGrid') }}</div></div>
                    <div class="card__body">
                        <label class="field">
                            <span>{{ t('projectName') }}</span>
                            <input v-model="projectName" class="input" :placeholder="t('projectName')" />
                        </label>
                        <div class="field-row">
                            <label class="field">
                                <span>{{ t('initialInvestment') }}</span>
                                <input v-model.number="initialInvestment" type="number" min="0" class="input num" />
                            </label>
                            <label class="field">
                                <span>{{ t('discountRate') }}</span>
                                <input v-model.number="discountRate" type="number" min="0.1" max="50" step="0.1" class="input num" />
                            </label>
                        </div>

                        <table class="data-table">
                            <thead>
                                <tr>
                                    <th>{{ t('year') }}</th>
                                    <th class="num">{{ t('cashFlow') }}</th>
                                    <th class="num">PV</th>
                                    <th class="num">{{ t('paybackPeriod') }} ∑</th>
                                    <th></th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr v-for="(row, i) in cashFlowRows" :key="i">
                                    <td>{{ row.year }}</td>
                                    <td class="num"><input v-model.number="row.cashFlow" type="number" class="input num num--cell" /></td>
                                    <td class="num">{{ fmtMoney(schedule[i]?.presentValue ?? null) }}</td>
                                    <td class="num">{{ fmtMoney(schedule[i]?.cumulative ?? null) }}</td>
                                    <td><button class="btn btn--ghost" @click="removeYear(i)" :disabled="cashFlowRows.length <= 1">{{ t('removeYear') }}</button></td>
                                </tr>
                            </tbody>
                        </table>
                        <button class="btn btn--outline" @click="addYear">{{ t('addYear') }}</button>
                    </div>
                </div>

                <!-- OUTPUT PANE: results -->
                <div class="card">
                    <div class="card__header"><div class="card__title">{{ t('npv') }} / {{ t('irr') }}</div>
                        <button class="btn btn--ghost" @click="activeTab = activeTab === 'explain' ? 'appraise' : 'explain'">{{ t('explain') }}</button>
                    </div>
                    <div class="card__body">
                        <button class="btn btn--primary btn--block" :disabled="!hasResult" @click="calculate">{{ t('calculate') }}</button>

                        <div v-if="!hasResult" class="empty-state">{{ t('inputsRequired') }}</div>

                        <template v-else>
                            <div class="kpi-strip">
                                <div class="kpi-card" :class="npvResult!.status === 'OK' ? (npvResult!.value! >= 0 ? 'kpi-card--success' : 'kpi-card--danger') : ''">
                                    <div class="kpi-card__label">{{ t('npv') }}</div>
                                    <div class="kpi-card__value">{{ npvResult!.status === 'OK' ? fmtMoney(npvResult!.value) : '—' }}</div>
                                </div>
                                <div class="kpi-card" :class="irrResult!.status === 'OK' ? 'kpi-card--success' : 'kpi-card--warn'">
                                    <div class="kpi-card__label">{{ t('irr') }}</div>
                                    <div class="kpi-card__value">{{ irrResult!.status === 'OK' ? fmtPct(irrResult!.value) : '—' }}</div>
                                    <div v-if="irrResult!.status === 'NO_RESULT'" class="kpi-card__hint">{{ t('irrNoConverge') }}</div>
                                </div>
                                <div class="kpi-card">
                                    <div class="kpi-card__label">{{ t('paybackPeriod') }}</div>
                                    <div class="kpi-card__value">{{ paybackResult!.status === 'OK' ? (paybackResult!.value! ?? 0).toFixed(1) + ' ' + t('years') : '—' }}</div>
                                </div>
                            </div>

                            <div class="badge-row">
                                <span class="badge-label">{{ t('recommendation') }}</span>
                                <span class="badge" :class="badgeClass(recommendation)">{{ recommendationLabel(recommendation) }}</span>
                            </div>

                            <div v-if="activeTab === 'explain'" class="lineage">
                                <h4>{{ t('explain') }}</h4>
                                <ul>
                                    <li v-for="node in lineage" :key="node.calculationId">
                                        <strong>{{ node.label }}</strong> — {{ node.formula }}
                                        <small>{{ node.provenance.evidenceId ? ('EVIDENCE ' + node.provenance.evidenceId) : node.provenance.source }}</small>
                                    </li>
                                </ul>
                            </div>
                        </template>
                    </div>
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
    addYear,
    activeTab,
    calculate,
    cashFlowRows,
    discountRate,
    fmtMoney,
    fmtPct,
    hasResult,
    initialInvestment,
    lineage,
    npvResult,
    paybackResult,
    irrResult,
    projectName,
    refresh,
    recommendation,
    recommendationLabel,
    removeYear,
    saveProject,
    schedule,
    showToast,
    t,
    toastMessage,
    toastType,
} from './cfn003.vm'

const badgeClass = (code: string | null): string => {
    if (code === 'NEN_DAU_TU') return 'badge--success'
    if (code === 'KHONG_NEN') return 'badge--danger'
    if (code === 'CAN_NHAC') return 'badge--warn'
    return 'badge--muted'
}

onMounted(() => {refresh()})
</script>

<style scoped src="./cfn003.style.css"></style>
<style>
.cfn003 .provenance-note{font-size:12px;color:#64748b;margin:0 0 8px}
.cfn003 .num{font-variant-numeric:tabular-nums;text-align:right}
.cfn003 .num--cell{width:120px}
.cfn003 .kpi-card--warn{border-color:#f59e0b}
.cfn003 .kpi-card__hint{font-size:11px;color:#b45309;margin-top:2px}
.cfn003 .badge{padding:2px 8px;border-radius:10px;font-size:12px;font-weight:600}
.cfn003 .badge--success{background:#dcfce7;color:#166534}
.cfn003 .badge--danger{background:#fee2e2;color:#991b1b}
.cfn003 .badge--warn{background:#fef3c7;color:#92400e}
.cfn003 .badge--muted{background:#e2e8f0;color:#475569}
.cfn003 .lineage li{margin:4px 0;font-size:13px}
.cfn003 .lineage small{color:#64748b}
</style>
