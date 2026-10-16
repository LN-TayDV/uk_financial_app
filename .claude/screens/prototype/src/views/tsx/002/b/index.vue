<template>
    <screen-template :title="t('TSX002B_1')" screen-id="TSX002B">
        <div class="tsx002b">

            <!-- Z-CMD: Controls -->
            <div class="cmd-bar">
                <div class="control-group">
                    <span class="control-label">{{ t('TSX002B_2') }}:</span>
                    <input
                        v-model.number="thresholdInput"
                        class="control-input"
                        step="0.5"
                        type="number"
                    />
                    <span class="control-suffix">%</span>
                    <button class="btn btn--primary btn--sm" @click="applyThreshold">
                        {{ t('TSX002B_7') }}
                    </button>
                </div>
                <div class="control-group">
                    <span class="control-label">{{ t('TSX002B_3') }}:</span>
                    <select
                        :value="colorSchemeInput"
                        class="control-input"
                        @change="setColorScheme(($event.target as HTMLSelectElement).value as any)"
                    >
                        <option v-for="s in colorSchemeOptions" :key="s" :value="s">{{ s }}</option>
                    </select>
                </div>
                <button class="btn btn--outline" @click="refreshColors">
                    {{ t('TSX002B_6') }}
                </button>
            </div>

            <!-- Loading -->
            <div v-if="screenState === 'LOADING'" class="state-loading">
                {{ t('TSX002B_11') }}
            </div>

            <!-- Error -->
            <div v-else-if="screenState === 'ERROR'" class="state-error">
                <p>{{ errorMessage }}</p>
                <button class="btn btn--primary" @click="retry">{{ t('TSX002B_12') }}</button>
            </div>

            <!-- Main content -->
            <div v-else-if="matrix" class="tsx002b__content">

                <!-- Z-WORK: Legend -->
                <div class="card legend-card">
                    <h3 class="section-header">Chú giải</h3>
                    <div class="legend-bands">
                        <div
                            v-for="band in legendBands"
                            :key="band.label"
                            class="legend-band"
                        >
                            <span :style="{ background: band.color }" class="legend-swatch"></span>
                            <span class="legend-label">{{ band.label }}</span>
                        </div>
                    </div>
                </div>

                <!-- Z-WORK: Variance matrix -->
                <div class="card work-card">
                    <h3 class="section-header">{{ t('TSX002B_4') }} ({{ t('TSX002B_13') }})</h3>
                    <div class="matrix-scroll">
                        <table class="variance-table">
                            <thead>
                            <tr>
                                <th class="sticky-col">Metric</th>
                                <th
                                    v-for="(p, idx) in matrix.periods"
                                    :key="p"
                                    :class="{ 'col--first': idx === 0 }"
                                    class="text-right"
                                >{{ p }}
                                </th>
                            </tr>
                            </thead>
                            <tbody>
                            <tr v-for="(metric, mIdx) in matrix.metrics" :key="metric.id">
                                <td class="sticky-col metric-label">{{ metric.label }}</td>
                                <td
                                    v-for="(v, pIdx) in matrix.varianceCells[mIdx]"
                                    :key="pIdx"
                                    :class="{ 'col--first': pIdx === 0 }"
                                    :style="{
                                            background: (matrix.colorCache[mIdx]?.[pIdx])?.hexColor,
                                            color: (matrix.colorCache[mIdx]?.[pIdx])?.intensity >= 3 ? '#fff' : '#1f2937'
                                        }"
                                    :title="`${metric.label} ${matrix.periods[pIdx]}: ${formatPct(v.percentageChange)}`"
                                    class="text-right variance-cell"
                                    @click="drilldown(metric.id, pIdx)"
                                >
                                    <span v-if="v.isNull" class="cell-na">N/A</span>
                                    <span v-else>{{ formatPct(v.percentageChange) }}</span>
                                </td>
                            </tr>
                            </tbody>
                        </table>
                    </div>
                </div>

                <!-- Z-WORK: Drill-down panel -->
                <div v-if="drilldownCell" class="card drilldown-card">
                    <div class="drilldown-header">
                        <h3>{{ t('TSX002B_5') }} — {{ drilldownCell.metricId.toUpperCase() }} /
                            {{ drilldownCell.periodLabel }}</h3>
                        <button class="btn btn--outline btn--sm" @click="closeDrilldown">✕</button>
                    </div>
                    <div class="drilldown-body">
                        <div class="info-row">
                            <span class="info-label">Current value:</span>
                            <span class="info-value">{{ formatValue(drilldownCell.variance.currentValue) }}</span>
                        </div>
                        <div class="info-row">
                            <span class="info-label">Prior value:</span>
                            <span class="info-value">{{ formatValue(drilldownCell.variance.priorValue) }}</span>
                        </div>
                        <div class="info-row">
                            <span class="info-label">Absolute change:</span>
                            <span class="info-value">
                                {{
                                    drilldownCell.variance.absoluteChange > 0 ? '+' : ''
                                }}{{ formatValue(drilldownCell.variance.absoluteChange) }}
                            </span>
                        </div>
                        <div class="info-row">
                            <span class="info-label">% Change:</span>
                            <span class="info-value">{{ formatPct(drilldownCell.variance.percentageChange) }}</span>
                        </div>
                        <div class="info-row">
                            <span class="info-label">Intensity:</span>
                            <span class="info-value">{{ drilldownCell.color.intensity }}/5</span>
                        </div>
                    </div>
                </div>

                <!-- Z-FB: Threshold recalc note (BR-TSX-002b-13) -->
                <div v-if="screenState === 'VARIANCE_FILTERED'" class="fb-note">
                    ✓ Recolor-only: variance values không thay đổi, chỉ màu sắc cập nhật
                </div>
            </div>
        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import {onMounted} from 'vue'
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import {
    applyThreshold,
    closeDrilldown,
    colorSchemeInput,
    colorSchemeOptions,
    drilldown,
    drilldownCell,
    errorMessage,
    formatPct,
    formatValue,
    legendBands,
    loadData,
    matrix,
    refreshColors,
    retry,
    screenState,
    setColorScheme,
    t,
    thresholdInput
} from './tsx002b.vm'

onMounted(() => {
    loadData()
})
</script>

<style scoped src="./tsx002b.style.css"></style>
