<template>
    <screen-template :title="t('screenName')" screen-id="TSX003A">
        <div class="tsx003a">

            <!-- Z-CMD: Action bar -->
            <div class="cmd-bar">
                <button class="btn btn--primary" @click="exportExcel">
                    {{ t('messages.export') }}
                </button>
                <button class="btn btn--outline" @click="backToWorkspace">
                    ← TSX-001
                </button>
                <div class="cmd-bar__divider"></div>
                <span class="cmd-label">Pack:</span>
                <select v-model="mode" class="cmd-select">
                    <option v-for="m in modeOptions" :key="m.value" :value="m.value">{{ m.label }}</option>
                </select>
                <span class="cmd-label">Kỳ A:</span>
                <select :value="periodA" class="cmd-select"
                        @change="setPeriodA(($event.target as HTMLSelectElement).value)">
                    <option
                        v-for="p in ['2024-Q1', '2024-Q2', '2024-Q3', '2024-Q4', '2025-Q1', '2025-Q2', '2025-Q3', '2025-Q4', '2026-Q1', '2026-Q2']"
                        :key="p" :value="p">{{ p }}
                    </option>
                </select>
                <span class="cmd-label">Kỳ B:</span>
                <select :value="periodB" class="cmd-select"
                        @change="setPeriodB(($event.target as HTMLSelectElement).value)">
                    <option
                        v-for="p in ['2024-Q1', '2024-Q2', '2024-Q3', '2024-Q4', '2025-Q1', '2025-Q2', '2025-Q3', '2025-Q4', '2026-Q1', '2026-Q2']"
                        :key="p" :value="p">{{ p }}
                    </option>
                </select>
            </div>

            <!-- Loading -->
            <div v-if="screenState === 'LOADING'" class="state-loading">
                {{ t('messages.loading') }}
            </div>

            <!-- Error -->
            <div v-else-if="screenState === 'ERROR'" class="state-error">
                <p>{{ errorMessage }}</p>
                <button class="btn btn--primary" @click="retry">{{ t('messages.refresh') }}</button>
            </div>

            <!-- No data -->
            <div v-else-if="!hasResults" class="state-empty">
                {{ t('messages.noData') }}
            </div>

            <!-- Main content -->
            <div v-else class="tsx003a__content">

                <!-- Z-WORK: Comparison table -->
                <div class="card work-card">
                    <h3 class="section-header">{{ t('screenName') }}</h3>
                    <div class="matrix-scroll">
                        <table class="data-table">
                            <thead>
                            <tr>
                                <th>Chỉ tiêu</th>
                                <th class="text-right">{{ periodA }}</th>
                                <th class="text-right">{{ periodB }}</th>
                                <th class="text-right">Δ</th>
                                <th class="text-right">Δ%</th>
                                <th v-if="mode === 'CAGR'" class="text-right">CAGR 3Y</th>
                                <th v-if="mode === 'TTM'" class="text-right">TTM</th>
                                <th>Trạng thái</th>
                            </tr>
                            </thead>
                            <tbody>
                            <tr v-for="r in results" :key="r.metricId">
                                <td class="link-cell">{{ r.metricLabel }}</td>
                                <td class="text-right">{{ formatValue(r.valueA) }}</td>
                                <td class="text-right">{{ formatValue(r.valueB) }}</td>
                                <td :class="deltaColor(r.delta)" class="text-right">
                                    {{ r.delta > 0 ? '+' : '' }}{{ formatValue(r.delta) }}
                                </td>
                                <td :class="deltaColor(r.deltaPct)" class="text-right">
                                    {{ formatPct(r.deltaPct) }}
                                </td>
                                <td v-if="mode === 'CAGR'" class="text-right">
                                    <span v-if="r.cagr !== undefined" :class="deltaColor(r.cagr)">{{
                                            formatPct(r.cagr)
                                        }}</span>
                                    <span v-else class="text-muted">—</span>
                                </td>
                                <td v-if="mode === 'TTM'" class="text-right">
                                    <span v-if="r.ttm !== undefined">{{ formatValue(r.ttm) }}</span>
                                    <span v-else class="text-muted">—</span>
                                </td>
                                <td>
                                        <span :class="badgeClass(r.delta)">
                                            {{ badgeText(r.delta) }}
                                        </span>
                                </td>
                            </tr>
                            </tbody>
                        </table>
                    </div>

                    <!-- Formula legend -->
                    <div class="formula-legend">
                        <div v-if="mode === 'CAGR'">CAGR 3Y = (({{ periodB }} / {{ periodA }})^(1/3) − 1) × 100</div>
                        <div v-else-if="mode === 'YOY'">YoY% = (current − same prior year) / |prior year| × 100</div>
                        <div v-else-if="mode === 'TTM'">TTM = trailing 12 months</div>
                        <div v-else>QoQ% = (current − prev quarter) / |prev| × 100</div>
                    </div>

                    <div class="delta-legend">
                        🔴 = decline · 🟡 = marginal change (0-2%) · ✅ = improvement (&gt; 2%)
                    </div>
                </div>
            </div>
        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import {onMounted} from 'vue'
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import {
    backToWorkspace,
    badgeClass,
    badgeText,
    deltaColor,
    errorMessage,
    exportExcel,
    formatPct,
    formatValue,
    hasResults,
    loadData,
    mode,
    modeOptions,
    periodA,
    periodB,
    results,
    retry,
    screenState,
    setPeriodA,
    setPeriodB,
    t
} from './tsx003a.vm'

onMounted(() => {
    loadData()
})
</script>

<style scoped src="./tsx003a.style.css"></style>
