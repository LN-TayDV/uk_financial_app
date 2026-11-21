<template>
    <screen-template :title="t('DAT007_1')" screen-id="DAT007A">
        <div class="dat007 dat-root">
            <!-- Z-CMD: Command bar -->
            <div class="z-cmd cmd-bar">
                <div class="cmd-bar__left">
                    <div class="field">
                        <label>{{ t('DAT007_3') }}</label>
                        <select v-model="metricFilter" @change="loadExplorer" class="filter-input">
                            <option value="">{{ t('DAT007_10') }}</option>
                            <option v-for="m in metricOptions" :key="m" :value="m">{{ m }}</option>
                        </select>
                    </div>
                    <div class="field">
                        <label>{{ t('DAT007_4') }}</label>
                        <select v-model="entityFilter" @change="loadExplorer" class="filter-input">
                            <option value="">{{ t('DAT007_10') }}</option>
                            <option v-for="e in entityOptions" :key="e" :value="e">{{ e }}</option>
                        </select>
                    </div>
                    <div class="field">
                        <label>{{ t('DAT007_5') }}</label>
                        <select v-model="periodFilter" @change="loadExplorer" class="filter-input">
                            <option value="">{{ t('DAT007_10') }}</option>
                            <option v-for="p in periodOptions" :key="p" :value="p">{{ p }}</option>
                        </select>
                    </div>
                    <span class="cert-badge" :class="certClass">{{ registryStatus }}</span>
                </div>
                <div class="cmd-bar__right">
                    <button class="btn" @click="activeView = 'matrix'">{{ t('DAT007_30') }}</button>
                    <button class="btn" @click="activeView = 'time-series'">{{ t('DAT007_29') }}</button>
                    <button class="btn" @click="resetFilters">{{ t('DAT007_10') }}</button>
                </div>
            </div>

            <!-- Z-SUB: KPI strip -->
            <div class="z-sub kpi-strip" v-if="state === 'LOADED'">
                <div class="kpi">
                    <div class="kpi__label">{{ t('DAT007_21') }}</div>
                    <div class="kpi__value">{{ observationCount }}</div>
                    <div class="kpi__sub">/ {{ totalObservations }}</div>
                </div>
                <div class="kpi">
                    <div class="kpi__label">{{ t('DAT007_6') }}</div>
                    <div class="kpi__value">{{ sourceRegistry.length }}</div>
                    <div class="kpi__sub">nguồn · {{ ingestedDatasets.length }} dataset</div>
                </div>
                <div class="kpi">
                    <div class="kpi__label">{{ t('DAT007_22') }}</div>
                    <div class="kpi__value">{{ periodOptions.length }}</div>
                    <div class="kpi__sub">kỳ có dữ liệu</div>
                </div>
                <div class="kpi kpi--alert" v-if="failedQualityCount > 0">
                    <div class="kpi__label">{{ t('DAT007_8') }}</div>
                    <div class="kpi__value kpi__value--danger">{{ failedQualityCount }}</div>
                    <div class="kpi__sub">quy tắc chưa đạt</div>
                </div>
            </div>

            <!-- Z-WORK -->
            <div class="z-work" v-if="state === 'LOADED'">

                <!-- Registry (source + dataset) -->
                <div class="work-card card">
                    <div class="card__header">
                        <h3 class="card__title">{{ t('DAT007_6') }}</h3>
                    </div>
                    <div class="card__body pane-body">
                        <div class="table-wrap">
                            <table class="data-table status-matrix">
                                <thead>
                                    <tr>
                                        <th scope="col">{{ t('DAT007_12') }}</th>
                                        <th scope="col">{{ t('DAT007_11') }}</th>
                                        <th scope="col">{{ t('DAT007_19') }}</th>
                                        <th scope="col">{{ t('DAT007_21') }}</th>
                                        <th scope="col">{{ t('DAT007_20') }}</th>
                                        <th scope="col">{{ t('DAT007_15') }}</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr v-for="s in sourceRegistry" :key="s.sourceId" class="item-row">
                                        <td><strong>{{ s.name }}</strong><div class="cell-mono cell-sub">{{ s.artifact }}</div></td>
                                        <td><span class="layer-badge" :class="layerClass(s.layer)">{{ s.layer }}</span></td>
                                        <td><span class="badge" :class="classificationClass(s.classification)">{{ classificationLabel(s.classification) }}</span></td>
                                        <td class="num">{{ s.recordCount }}</td>
                                        <td>
                                            <span class="badge" :class="s.ingested ? 'badge--ok' : 'badge--muted'">
                                                {{ s.ingested ? t('DAT007_27') : t('DAT007_28') }}
                                            </span>
                                        </td>
                                        <td class="cell-mono cell-sub">
                                            <span v-for="(p, i) in s.provenance" :key="i" class="prov">
                                                {{ p.workbook }} / {{ p.sheet }} / {{ p.cell }}
                                            </span>
                                        </td>
                                    </tr>
                                    <tr v-for="d in ingestedDatasets" :key="d.datasetId" class="item-row row--dataset">
                                        <td><strong>{{ d.name }}</strong><div class="cell-mono cell-sub">{{ d.datasetId }}</div></td>
                                        <td><span class="layer-badge" :class="layerClass(d.layer)">{{ d.layer }}</span></td>
                                        <td><span class="badge" :class="classificationClass(d.classification)">{{ classificationLabel(d.classification) }}</span></td>
                                        <td class="num">{{ d.recordCount }}</td>
                                        <td><span class="badge" :class="d.status === 'QUERYABLE' ? 'badge--ok' : 'badge--error'">{{ d.status }}</span></td>
                                        <td class="cell-mono cell-sub">{{ d.columns.length }} cột · {{ d.ingestedAt.slice(0, 10) }}</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>

                <!-- Observations (matrix view) -->
                <div class="work-card card" v-if="activeView === 'matrix'">
                    <div class="card__header">
                        <h3 class="card__title">{{ t('DAT007_9') }}</h3>
                        <span class="card-note">{{ visibleObservations.length }} / {{ observationCount }}</span>
                    </div>
                    <div class="card__body pane-body">
                        <div class="table-wrap">
                            <table class="data-table status-matrix">
                                <thead>
                                    <tr>
                                        <th scope="col">Metric</th>
                                        <th scope="col">{{ t('DAT007_4') }}</th>
                                        <th scope="col">{{ t('DAT007_5') }}</th>
                                        <th scope="col" class="cell-right">Value</th>
                                        <th scope="col">Unit</th>
                                        <th scope="col">{{ t('DAT007_15') }}</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr v-for="o in visibleObservations" :key="o.metricId + o.sourceCell + o.geographicScope" class="item-row">
                                        <td class="cell-mono">{{ o.metricId }}</td>
                                        <td>{{ o.geographicScope }}</td>
                                        <td class="cell-mono">{{ o.period }}</td>
                                        <td class="num cell-right">{{ o.value }}</td>
                                        <td class="cell-mono">{{ o.unit }}</td>
                                        <td class="cell-mono cell-sub">{{ o.provenanceChain.join(' → ') }}</td>
                                    </tr>
                                    <tr v-if="visibleObservations.length === 0">
                                        <td colspan="6" class="empty-state">Không có observation khớp bộ lọc.</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>

                <!-- Time-series view -->
                <div class="work-card card" v-if="activeView === 'time-series'">
                    <div class="card__header">
                        <h3 class="card__title">{{ t('DAT007_29') }}</h3>
                    </div>
                    <div class="card__body pane-body">
                        <div class="table-wrap">
                            <table class="data-table status-matrix">
                                <thead>
                                    <tr>
                                        <th scope="col">{{ t('DAT007_5') }}</th>
                                        <th scope="col" class="cell-right">Giá trị TB</th>
                                        <th scope="col" class="cell-right">Số obs</th>
                                        <th scope="col">{{ t('DAT007_19') }}</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr v-for="p in seriesByPeriod" :key="p.period" class="item-row">
                                        <td class="cell-mono">{{ p.period }}</td>
                                        <td class="num cell-right">{{ p.value.toFixed(4) }}</td>
                                        <td class="num cell-right">{{ p.count }}</td>
                                        <td><span class="badge badge--ok">QUAN_SAT</span></td>
                                    </tr>
                                    <tr v-if="seriesByPeriod.length === 0">
                                        <td colspan="4" class="empty-state">Không có dữ liệu chuỗi.</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>

                <!-- Ingestion history + quality -->
                <div class="work-split">
                    <div class="work-card card">
                        <div class="card__header">
                            <h3 class="card__title">{{ t('DAT007_7') }}</h3>
                        </div>
                        <div class="card__body pane-body">
                            <div class="table-wrap">
                                <table class="data-table status-matrix">
                                    <thead>
                                        <tr>
                                            <th scope="col">Run</th>
                                            <th scope="col">Dataset</th>
                                            <th scope="col">Source</th>
                                            <th scope="col" class="cell-right">Rows</th>
                                            <th scope="col" class="cell-right">Err</th>
                                            <th scope="col">{{ t('DAT007_20') }}</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr v-for="r in ingestionLog" :key="r.runId" class="item-row" :class="{'row--error': r.status !== 'SUCCESS'}">
                                            <td class="cell-mono cell-sub">{{ r.runId }}<div>{{ r.startedAt.slice(0, 16).replace('T', ' ') }}</div></td>
                                            <td class="cell-mono">{{ r.datasetId }}</td>
                                            <td class="cell-mono cell-sub">{{ r.source }}</td>
                                            <td class="num cell-right">{{ r.rowOut }} / {{ r.rowIn }}</td>
                                            <td class="num cell-right">{{ r.errorCount }}</td>
                                            <td><span class="badge" :class="r.status === 'SUCCESS' ? 'badge--ok' : 'badge--error'">{{ r.status }}</span></td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>

                    <div class="work-card card">
                        <div class="card__header">
                            <h3 class="card__title">{{ t('DAT007_8') }}</h3>
                        </div>
                        <div class="card__body pane-body">
                            <div class="table-wrap">
                                <table class="data-table status-matrix">
                                    <thead>
                                        <tr>
                                            <th scope="col">Rule</th>
                                            <th scope="col">Dataset</th>
                                            <th scope="col">{{ t('DAT007_24') }}</th>
                                            <th scope="col">{{ t('DAT007_20') }}</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr v-for="q in qualityRules" :key="q.ruleId" class="item-row" :class="{'row--error': !q.pass}">
                                            <td>{{ q.rule }}<div class="cell-mono cell-sub">{{ q.ruleId }} · {{ q.detail }}</div></td>
                                            <td class="cell-mono cell-sub">{{ q.datasetId }}</td>
                                            <td><span class="badge" :class="q.severity === 'CRITICAL' ? 'badge--error' : q.severity === 'WARNING' ? 'badge--warn' : 'badge--muted'">{{ q.severity }}</span></td>
                                            <td><span class="badge" :class="q.pass ? 'badge--ok' : 'badge--error'">{{ q.pass ? 'PASS' : 'FAIL' }}</span></td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Coverage -->
                <div class="work-card card">
                    <div class="card__header">
                        <h3 class="card__title">{{ t('DAT007_22') }}</h3>
                    </div>
                    <div class="card__body pane-body">
                        <div class="table-wrap">
                            <table class="data-table status-matrix">
                                <thead>
                                    <tr>
                                        <th scope="col">Dataset</th>
                                        <th scope="col">Metric</th>
                                        <th scope="col">{{ t('DAT007_5') }}</th>
                                        <th scope="col" class="cell-right">Count</th>
                                        <th scope="col">{{ t('DAT007_20') }}</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr v-for="(c, i) in coveragePoints" :key="i" class="item-row" :class="{'row--error': !c.present}">
                                        <td class="cell-mono cell-sub">{{ c.datasetId }}</td>
                                        <td class="cell-mono">{{ c.metricId || '—' }}</td>
                                        <td class="cell-mono">{{ c.period }}</td>
                                        <td class="num cell-right">{{ c.count }}</td>
                                        <td><span class="badge" :class="c.present ? 'badge--ok' : 'badge--error'">{{ c.present ? 'COVERED' : 'GAP' }}</span></td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>

            <!-- States -->
            <div v-if="state === 'LOADING'" class="state-loading">
                <div class="skeleton-line skeleton-title"></div>
                <div class="skeleton-line skeleton-short"></div>
                <div class="skeleton-line"></div>
            </div>
            <div v-if="state === 'ERROR'" class="state-error">
                <p>{{ t('DAT007_14') }}</p>
                <button class="btn btn--primary" @click="loadExplorer">Thử lại</button>
            </div>

            <!-- Toast -->
            <div class="toasts" aria-live="polite">
                <div v-for="toast in toastList" :key="toast.id" class="toast" :class="'toast--' + (toast.isError ? 'error' : 'success')">
                    {{ toast.message }}
                </div>
            </div>
        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import {onMounted} from 'vue'
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import {
    activeView, classificationClass, classificationLabel,
    certClass, coveragePoints, entityFilter, entityOptions,
    failedQualityCount, ingestedDatasets, ingestionLog, layerClass,
    loadExplorer, metricFilter, metricOptions, observationCount,
    periodFilter, periodOptions, qualityRules, registryStatus, resetFilters,
    seriesByPeriod, sourceRegistry, state, t, toastList, totalObservations, visibleObservations,
} from './dat007.vm'

onMounted(() => { void loadExplorer() })

void ScreenTemplate
</script>

<style scoped src="./dat007.style.css"></style>
