<script lang="ts" setup>
/**
 * DAT 007 — A: Historical Data Explorer
 * Template only — mọi logic/binding nằm ở `./dat007.a.vm.ts`.
 */
const vm = getModel('DAT007_A');
</script>

<template>
    <app-page-layout :max-width="1440" align="center" class="dat007-a-page">
        <app-form-layout class="dat007-a-form">
            <ui-notification
                v-if="vm.errorMessage"
                :message="i18n(vm.errorMessage)"
                storage-key="dat007-error"
            />

            <!-- Z-CMD: bộ lọc metric / entity / kỳ + chuyển view -->
            <section class="dat007-cmd">
                <div class="uk-app-form-row">
                    <nts-form-label :text="'DAT007A_23'" />
                    <div class="uk-app-value-cell">
                        <nts-combo-box
                            :model-value="vm.metricFilter"
                            :options="vm.metricOptions"
                            options-text="text"
                            options-value="value"
                            @update:model-value="(v: string | number | boolean | null) => vm.onMetricChange(v)"
                        />
                    </div>
                </div>

                <div class="uk-app-form-row">
                    <nts-form-label :text="'DAT007A_25'" />
                    <div class="uk-app-value-cell">
                        <nts-combo-box
                            :model-value="vm.entityFilter"
                            :options="vm.entityOptions"
                            options-text="text"
                            options-value="value"
                            @update:model-value="(v: string | number | boolean | null) => vm.onEntityChange(v)"
                        />
                    </div>
                </div>

                <div class="uk-app-form-row">
                    <nts-form-label :text="'DAT007A_26'" />
                    <div class="uk-app-value-cell">
                        <nts-combo-box
                            :model-value="vm.periodFilter"
                            :options="vm.periodOptions"
                            options-text="text"
                            options-value="value"
                            @update:model-value="(v: string | number | boolean | null) => vm.onPeriodChange(v)"
                        />
                    </div>
                </div>

                <div class="uk-app-form-row">
                    <nts-form-label />
                    <div class="uk-app-value-cell">
                        <span class="cert-badge" :class="vm.certClass">{{ i18n(vm.registryStatus) }}</span>
                    </div>
                </div>
            </section>

            <!-- Z-SUB: KPI -->
            <section v-if="!vm.isLoading && !vm.isError" class="dat007-kpis">
                <div class="dat007-kpi">
                    <span class="dat007-kpi__label">{{ i18n('DAT007A_14') }}</span>
                    <span class="dat007-kpi__value">
                        {{ vm.observationCount }} / {{ vm.totalObservations }}
                    </span>
                </div>
                <div class="dat007-kpi">
                    <span class="dat007-kpi__label">{{ i18n('DAT007A_4') }}</span>
                    <span class="dat007-kpi__value">
                        {{ vm.sourceRegistry.length }} · {{ vm.ingestedDatasets.length }}
                    </span>
                </div>
                <div class="dat007-kpi">
                    <span class="dat007-kpi__label">{{ i18n('DAT007A_15') }}</span>
                    <span class="dat007-kpi__value">{{ vm.periodOptions.length - 1 }}</span>
                </div>
                <div v-if="vm.failedQualityCount > 0" class="dat007-kpi dat007-kpi--alert">
                    <span class="dat007-kpi__label">{{ i18n('DAT007A_16') }}</span>
                    <span class="dat007-kpi__value dat007-kpi__value--danger">
                        {{ vm.failedQualityCount }}
                    </span>
                </div>
            </section>

            <section v-if="vm.isLoading" class="dat007-state" role="status">
                <p class="dat007-state__text">{{ i18n('DAT007A_14') }}</p>
            </section>

            <section v-else-if="vm.isError" class="dat007-state" role="alert">
                <p class="dat007-state__text">{{ i18n('DAT007A_6') }}</p>
                <nts-button :text="'DAT007A_18'" @click="() => vm.onRetry()" />
            </section>

            <template v-else>
                <!-- Registry nguồn & dataset -->
                <section class="dat007-panel">
                    <header class="dat007-panel__head">
                        <h2 class="dat007-panel__title">{{ i18n('DAT007A_27') }}</h2>
                        <div class="fn-actions fn-actions--halves">
                            <div class="fn-actions__main">
                                <nts-button
                                    :text="'DAT007A_24'"
                                    :variant="vm.isMatrix ? 'primary' : 'default'"
                                    @click="() => vm.setView('matrix')"
                                />
                                <nts-button
                                    :text="'DAT007A_22'"
                                    :variant="vm.isTimeSeries ? 'primary' : 'default'"
                                    @click="() => vm.setView('time-series')"
                                />
                            </div>
                            <div class="fn-actions__support">
                                <nts-button :text="'DAT007A_2'" @click="() => vm.onResetFilters()" />
                            </div>
                        </div>
                    </header>

                    <div class="uk-app-grid-host">
                        <table class="dat007-registry app-fin-table">
                            <thead>
                                <tr>
                                    <th scope="col">{{ i18n('DAT007A_4') }}</th>
                                    <th scope="col">{{ i18n('DAT007A_3') }}</th>
                                    <th scope="col">{{ i18n('DAT007A_11') }}</th>
                                    <th scope="col" class="app-fin-table__num">{{ i18n('DAT007A_14') }}</th>
                                    <th scope="col">{{ i18n('DAT007A_13') }}</th>
                                    <th scope="col">{{ i18n('DAT007A_7') }}</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr v-for="s in vm.sourceRegistry" :key="s.sourceId">
                                    <td>
                                        <strong>{{ s.name }}</strong>
                                        <div class="dat007-sub">{{ s.artifact }}</div>
                                    </td>
                                    <td>
                                        <span :class="['dat007-layer', vm.layerClassOf(s.layer)]">
                                            {{ s.layer }}
                                        </span>
                                    </td>
                                    <td>
                                        <span :class="['dat007-badge', vm.classificationClassOf(s.classification)]">
                                            {{ i18n(vm.classificationLabelOf(s.classification)) }}
                                        </span>
                                    </td>
                                    <td class="app-fin-table__num">{{ s.recordCount }}</td>
                                    <td>
                                        <span
                                            :class="[
                                                'dat007-badge',
                                                s.ingested ? 'dat007-badge--ok' : 'dat007-badge--muted',
                                            ]"
                                        >
                                            {{ s.ingested ? 'DAT007A_20' : 'DAT007A_21' }}
                                        </span>
                                    </td>
                                    <td class="dat007-sub">
                                        <span v-for="(p, i) in s.provenance" :key="i" class="dat007-prov">
                                            {{ p.workbook }} / {{ p.sheet }} / {{ p.cell }}
                                        </span>
                                        <span v-if="s.provenance.length === 0">—</span>
                                    </td>
                                </tr>

                                <tr v-for="d in vm.ingestedDatasets" :key="d.datasetId">
                                    <td>
                                        <strong>{{ d.name }}</strong>
                                        <div class="dat007-sub">{{ d.datasetId }}</div>
                                    </td>
                                    <td>
                                        <span :class="['dat007-layer', vm.layerClassOf(d.layer)]">
                                            {{ d.layer }}
                                        </span>
                                    </td>
                                    <td>
                                        <span :class="['dat007-badge', vm.classificationClassOf(d.classification)]">
                                            {{ i18n(vm.classificationLabelOf(d.classification)) }}
                                        </span>
                                    </td>
                                    <td class="app-fin-table__num">{{ d.recordCount }}</td>
                                    <td>
                                        <span
                                            :class="[
                                                'dat007-badge',
                                                d.status === 'QUERYABLE'
                                                    ? 'dat007-badge--ok'
                                                    : 'dat007-badge--error',
                                            ]"
                                        >
                                            {{ d.status }}
                                        </span>
                                    </td>
                                    <td class="dat007-sub">
                                        {{ d.columns.length }} cột · {{ d.ingestedAt.slice(0, 10) }}
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </section>

                <!-- Danh sách observation (ma trận) -->
                <section v-if="vm.isMatrix" class="dat007-panel">
                    <header class="dat007-panel__head">
                        <h2 class="dat007-panel__title">{{ i18n('DAT007A_30') }}</h2>
                        <span class="dat007-sub">
                            {{ vm.visibleObservations.length }} / {{ vm.observationCount }}
                        </span>
                    </header>

                    <div class="uk-app-grid-host">
                        <table class="dat007-observations app-fin-table">
                            <thead>
                                <tr>
                                    <th scope="col">{{ i18n('DAT007A_23') }}</th>
                                    <th scope="col">{{ i18n('DAT007A_25') }}</th>
                                    <th scope="col">{{ i18n('DAT007A_26') }}</th>
                                    <th scope="col" class="app-fin-table__num">Value</th>
                                    <th scope="col">Unit</th>
                                    <th scope="col">{{ i18n('DAT007A_7') }}</th>
                                    <th scope="col">{{ i18n('DAT007A_11') }}</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr v-for="o in vm.visibleObservations" :key="`${o.metricId}-${o.geographicScope}`">
                                    <td>{{ o.metricId }}</td>
                                    <td>{{ o.geographicScope }}</td>
                                    <td>{{ o.period }}</td>
                                    <td class="app-fin-table__num">{{ vm.formatValue(o) }}</td>
                                    <td>{{ o.unit }}</td>
                                    <td class="dat007-sub">{{ i18n(vm.provenanceLabel(o)) }}</td>
                                    <td>
                                        <span class="dat007-badge dat007-badge--ok">
                                            {{ o.verificationStatus }}
                                        </span>
                                    </td>
                                </tr>
                                <tr v-if="vm.isEmpty">
                                    <td colspan="7" class="dat007-empty">{{ i18n('DAT007A_2') }}</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </section>

                <!-- Chuỗi thời gian -->
                <section v-else class="dat007-panel">
                    <header class="dat007-panel__head">
                        <h2 class="dat007-panel__title">{{ i18n('DAT007A_22') }}</h2>
                    </header>

                    <div class="uk-app-grid-host">
                        <table class="dat007-series app-fin-table">
                            <thead>
                                <tr>
                                    <th scope="col">{{ i18n('DAT007A_26') }}</th>
                                    <th scope="col" class="app-fin-table__num">Giá trị TB</th>
                                    <th scope="col" class="app-fin-table__num">Số obs</th>
                                    <th scope="col">{{ i18n('DAT007A_11') }}</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr v-for="p in vm.seriesByPeriod" :key="p.period">
                                    <td>{{ p.period }}</td>
                                    <td class="app-fin-table__num">{{ p.value.toFixed(4) }}</td>
                                    <td class="app-fin-table__num">{{ p.count }}</td>
                                    <td>
                                        <span class="dat007-badge dat007-badge--ok">QUAN_SAT</span>
                                    </td>
                                </tr>
                                <tr v-if="vm.seriesByPeriod.length === 0">
                                    <td colspan="4" class="dat007-empty">{{ i18n('DAT007A_2') }}</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </section>

                <!-- Lịch sử ingest + chất lượng -->
                <div class="dat007-split">
                    <section class="dat007-panel">
                        <h2 class="dat007-panel__title">{{ i18n('DAT007A_28') }}</h2>
                        <div class="uk-app-grid-host">
                            <table class="dat007-ingest app-fin-table">
                                <thead>
                                    <tr>
                                        <th scope="col">Run</th>
                                        <th scope="col">Dataset</th>
                                        <th scope="col">Source</th>
                                        <th scope="col" class="app-fin-table__num">Rows</th>
                                        <th scope="col" class="app-fin-table__num">Err</th>
                                        <th scope="col">{{ i18n('DAT007A_13') }}</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr
                                        v-for="r in vm.ingestionLog"
                                        :key="r.runId"
                                        :class="{'dat007-row--error': r.status !== 'SUCCESS'}"
                                    >
                                        <td>
                                            {{ r.runId }}
                                            <div class="dat007-sub">
                                                {{ r.startedAt.slice(0, 16).replace('T', ' ') }}
                                            </div>
                                        </td>
                                        <td>{{ r.datasetId }}</td>
                                        <td class="dat007-sub">{{ r.source }}</td>
                                        <td class="app-fin-table__num">
                                            {{ r.rowOut }} / {{ r.rowIn }}
                                        </td>
                                        <td class="app-fin-table__num">{{ r.errorCount }}</td>
                                        <td>
                                            <span
                                                :class="[
                                                    'dat007-badge',
                                                    r.status === 'SUCCESS'
                                                        ? 'dat007-badge--ok'
                                                        : 'dat007-badge--error',
                                                ]"
                                            >
                                                {{ r.status }}
                                            </span>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </section>

                    <section class="dat007-panel">
                        <h2 class="dat007-panel__title">{{ i18n('DAT007A_16') }}</h2>
                        <div class="uk-app-grid-host">
                            <table class="dat007-quality app-fin-table">
                                <thead>
                                    <tr>
                                        <th scope="col">Rule</th>
                                        <th scope="col">Dataset</th>
                                        <th scope="col">{{ i18n('DAT007A_17') }}</th>
                                        <th scope="col">{{ i18n('DAT007A_13') }}</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr
                                        v-for="q in vm.qualityRules"
                                        :key="q.ruleId"
                                        :class="{'dat007-row--error': !q.pass}"
                                    >
                                        <td>
                                            {{ q.rule }}
                                            <div class="dat007-sub">
                                                {{ q.ruleId }} · {{ q.detail }}
                                            </div>
                                        </td>
                                        <td>{{ q.datasetId }}</td>
                                        <td>
                                            <span
                                                :class="[
                                                    'dat007-badge',
                                                    q.severity === 'CRITICAL'
                                                        ? 'dat007-badge--error'
                                                        : q.severity === 'WARNING'
                                                          ? 'dat007-badge--warn'
                                                          : 'dat007-badge--muted',
                                                ]"
                                            >
                                                {{ q.severity }}
                                            </span>
                                        </td>
                                        <td>
                                            <span
                                                :class="[
                                                    'dat007-badge',
                                                    q.pass ? 'dat007-badge--ok' : 'dat007-badge--error',
                                                ]"
                                            >
                                                {{ q.pass ? 'PASS' : 'FAIL' }}
                                            </span>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </section>
                </div>

                <!-- Độ phủ -->
                <section class="dat007-panel">
                    <h2 class="dat007-panel__title">{{ i18n('DAT007A_29') }}</h2>
                    <div class="uk-app-grid-host">
                        <table class="dat007-coverage app-fin-table">
                            <thead>
                                <tr>
                                    <th scope="col">Dataset</th>
                                    <th scope="col">{{ i18n('DAT007A_23') }}</th>
                                    <th scope="col">{{ i18n('DAT007A_26') }}</th>
                                    <th scope="col" class="app-fin-table__num">Count</th>
                                    <th scope="col">{{ i18n('DAT007A_13') }}</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr
                                    v-for="(c, i) in vm.coveragePoints"
                                    :key="`${c.datasetId}-${c.metricId ?? ''}-${c.period}-${i}`"
                                    :class="{'dat007-row--gap': !c.present}"
                                >
                                    <td>{{ c.datasetId }}</td>
                                    <td>{{ c.metricId ?? '—' }}</td>
                                    <td>{{ c.period }}</td>
                                    <td class="app-fin-table__num">{{ c.count }}</td>
                                    <td>
                                        <span
                                            :class="[
                                                'dat007-badge',
                                                c.present ? 'dat007-badge--ok' : 'dat007-badge--error',
                                            ]"
                                        >
                                            {{ c.present ? 'COVERED' : 'GAP' }}
                                        </span>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </section>
            </template>
        </app-form-layout>
    </app-page-layout>
</template>

<style src="./dat007.a.style.css"></style>