<script lang="ts" setup>
/**
 * APA 001 — A: Phân tích Phải thu & Tuổi nợ
 * Template only — mọi logic/binding nằm ở `./apa001.a.vm.ts`.
 */

import {onMounted, onUnmounted} from 'vue';

import {t} from './apa001.a.vm';

const vm = getModel('APA001_A');

function handleExportExcel() {
    vm.showToast(t('APA001_31'), false);
}

function handleFilterOverdue() {
    vm.filterOverdue();
}

function handleSetBucket(bucket: string) {
    vm.setBucketFilter(bucket as any);
}

function handleOpenDataSource() {
    vm.showToast(t('APA001_33'), false);
}

function handleAddToCashFlow() {
    vm.showToast(t('APA001_34'), false);
}

function handleExplainDSO() {
    vm.showToast(t('APA001_45'), false);
}

function handleRetry() {
    void vm.retry();
}

function bucketPct(bucket: string): number {
    const rows = vm.filteredRows;
    if (rows.length === 0) return 0;
    const total = rows.reduce((sum: number, r) => sum + r.openAmount.amount, 0);
    if (total === 0) return 0;
    const bucketTotal = rows.filter((r) => r.agingBucket === bucket).reduce((sum: number, r) => sum + r.openAmount.amount, 0);
    return (bucketTotal / total) * 100;
}

function onKeyDown(e: KeyboardEvent) {
    if (e.key === 'Escape') {
        // no-op
    }
}

onMounted(() => {
    document.addEventListener('keydown', onKeyDown);
});

onUnmounted(() => {
    document.removeEventListener('keydown', onKeyDown);
});
</script>

<template>
    <app-page-layout :max-width="1600" align="center" class="apa001-a-page">
        <div class="apa001-container">
            <!-- Header -->
            <header class="screen-header">
                <div class="screen-header__left">
                    <h1 class="screen-title">{{ t('APA001_1') }}</h1>
                    <p class="screen-subtitle">{{ t('APA001_43') }}</p>
                </div>
            </header>

            <!-- Z-CMD: Command Bar -->
            <div class="apa001-command-bar" role="toolbar" aria-label="Điều khiển phải thu">
                <nts-button
                    :text="t('APA001_31')"
                    variant="primary"
                    type="button"
                    @click="handleExportExcel"
                />
                <nts-button
                    :text="t('APA001_32')"
                    variant="transparent"
                    type="button"
                    @click="handleFilterOverdue"
                />
                <nts-button
                    :text="t('APA001_45')"
                    variant="transparent"
                    type="button"
                    @click="handleExplainDSO"
                />
                <nts-button
                    :text="t('APA001_33')"
                    variant="transparent"
                    type="button"
                    @click="handleOpenDataSource"
                />
                <nts-button
                    :text="t('APA001_48')"
                    variant="transparent"
                    type="button"
                    @click="handleAddToCashFlow"
                />
            </div>

            <!-- Z-SUB: Context + KPI Strip + Chips -->
            <section class="z-sub apa001-sub" role="region" aria-label="Ngữ cảnh và chỉ số">
                <div class="apa001-context">
                    <div class="apa001-context-row">
                        <span class="apa001-label">{{ t('APA001_2') }}</span>
                        <select class="apa001-select" :value="vm.asOf" @change="(e: Event) => vm.setAsOf((e.target as HTMLSelectElement).value)">
                            <option value="2026-06-30">30/06/2026</option>
                            <option value="2026-05-31">31/05/2026</option>
                            <option value="2026-04-30">30/04/2026</option>
                        </select>
                        <span class="apa001-label">{{ t('APA001_3') }}</span>
                        <select class="apa001-select" :value="vm.mode" @change="(e: Event) => vm.setMode((e.target as HTMLSelectElement).value as any)">
                            <option value="RANGE">RANGE 24M</option>
                            <option value="SINGLE">SINGLE</option>
                        </select>
                        <span class="apa001-label">{{ t('APA001_4') }}</span>
                        <select class="apa001-select" :value="vm.dsoRange" @change="(e: Event) => vm.setDsoRange((e.target as HTMLSelectElement).value)">
                            <option value="24 tháng">24 tháng</option>
                            <option value="12 tháng">12 tháng</option>
                        </select>
                        <span
                            class="apa001-badge"
                            :class="{'apa001-badge--stale': vm.isStale}"
                        >
                            {{ vm.isStale ? 'Dữ liệu cũ > 30 ngày' : t('APA001_49') }}
                        </span>
                    </div>
                </div>

                <div class="apa001-kpi-strip">
                    <div class="apa001-kpi-card">
                        <div class="apa001-kpi__label">{{ t('APA001_5') }}</div>
                        <div class="apa001-kpi__value">{{ vm.formatCurrency(vm.totalReceivables) }}</div>
                        <div class="apa001-kpi__unit">{{ t('APA001_9') }}</div>
                    </div>
                    <div class="apa001-kpi-card">
                        <div class="apa001-kpi__label">{{ t('APA001_6') }}</div>
                        <div class="apa001-kpi__value">{{ vm.formatPct(vm.overdueRate) }}</div>
                        <div class="apa001-kpi__unit">{{ t('APA001_10') }}</div>
                    </div>
                    <div class="apa001-kpi-card">
                        <div class="apa001-kpi__label">{{ t('APA001_7') }}</div>
                        <div class="apa001-kpi__value">{{ vm.dsoDays }}</div>
                        <div class="apa001-kpi__unit">{{ t('APA001_11') }}</div>
                    </div>
                    <div class="apa001-kpi-card">
                        <div class="apa001-kpi__label">{{ t('APA001_8') }}</div>
                        <div class="apa001-kpi__value">{{ vm.cccDays }}</div>
                        <div class="apa001-kpi__unit">{{ t('APA001_11') }}</div>
                    </div>
                </div>

                <div class="apa001-chip-strip">
                    <nts-button
                        :text="t('APA001_12')"
                        variant="transparent"
                        size="small"
                        type="button"
                        :class="{'apa001-chip--active': !vm.bucketFilter}"
                        @click="handleSetBucket('CURRENT')"
                    />
                    <nts-button
                        :text="t('APA001_13')"
                        variant="transparent"
                        size="small"
                        type="button"
                        :class="{'apa001-chip--active': vm.bucketFilter === 'CURRENT'}"
                        @click="handleSetBucket('CURRENT')"
                    />
                    <nts-button
                        :text="t('APA001_14')"
                        variant="transparent"
                        size="small"
                        type="button"
                        :class="{'apa001-chip--active': vm.bucketFilter === 'PD1_30'}"
                        @click="handleSetBucket('PD1_30')"
                    />
                    <nts-button
                        :text="t('APA001_15')"
                        variant="transparent"
                        size="small"
                        type="button"
                        :class="{'apa001-chip--active': vm.bucketFilter === 'PD31_60'}"
                        @click="handleSetBucket('PD31_60')"
                    />
                    <nts-button
                        :text="t('APA001_16')"
                        variant="transparent"
                        size="small"
                        type="button"
                        :class="{'apa001-chip--active': vm.bucketFilter === 'PD61_90'}"
                        @click="handleSetBucket('PD61_90')"
                    />
                    <nts-button
                        :text="t('APA001_17')"
                        variant="transparent"
                        size="small"
                        type="button"
                        :class="{'apa001-chip--active': vm.bucketFilter === 'PD90P'}"
                        @click="handleSetBucket('PD90P')"
                    />
                </div>
            </section>

            <!-- Z-WORK: Aging Grid + DSO Table + Chart -->
            <section class="z-work apa001-work" role="region" aria-label="Phân tích phải thu">

                <!-- LOADING -->
                <div
                    v-if="vm.screenState === 'LOADING'"
                    class="apa001-state apa001-state--loading"
                    role="status"
                    aria-live="polite"
                >
                    <div class="apa001-state__title">{{ t('APA001_35') }}</div>
                </div>

                <!-- ERROR -->
                <div
                    v-else-if="vm.screenState === 'ERROR'"
                    class="apa001-state apa001-state--error"
                    role="alert"
                    aria-live="assertive"
                >
                    <div class="apa001-state__title">{{ t('APA001_36') }}</div>
                    <div class="apa001-state__actions">
                        <nts-button
                            :text="t('APA001_32')"
                            variant="primary"
                            type="button"
                            @click="handleRetry"
                        />
                    </div>
                </div>

                <!-- EMPTY -->
                <div
                    v-else-if="vm.screenState === 'EMPTY'"
                    class="apa001-state apa001-state--empty"
                    role="status"
                    aria-live="polite"
                >
                    <div class="apa001-state__title">{{ t('APA001_37') }}</div>
                </div>

                <!-- LOADED -->
                <div v-else class="apa001-content-wrap">
                    <!-- L2: Aging Grid (Primary) -->
                    <div class="apa001-grid-section">
                        <h2 class="apa001-section__title">Aging Grid — Phân tích theo khách hàng</h2>
                        <div class="apa001-table-wrap">
                            <table class="apa001-data-table" role="grid">
                                <thead>
                                    <tr>
                                        <th scope="col">{{ t('APA001_18') }}</th>
                                        <th scope="col">{{ t('APA001_19') }}</th>
                                        <th scope="col">{{ t('APA001_20') }}</th>
                                        <th scope="col">{{ t('APA001_21') }}</th>
                                        <th scope="col">{{ t('APA001_22') }}</th>
                                        <th scope="col">{{ t('APA001_23') }}</th>
                                        <th scope="col">{{ t('APA001_24') }}</th>
                                        <th scope="col">{{ t('APA001_25') }}</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr
                                        v-for="row in vm.filteredRows"
                                        :key="row.invoiceId"
                                        :class="{'apa001-row--overlimit': row.creditLimitStatus === 'OVER_LIMIT'}"
                                    >
                                        <td>{{ row.customerName }}</td>
                                        <td>{{ row.invoiceNumber }}</td>
                                        <td>{{ row.issueDate }}</td>
                                        <td>{{ row.dueDate }}</td>
                                        <td>{{ vm.formatCurrency(row.openAmount.amount) }}</td>
                                        <td>{{ row.daysPastDue <= 0 ? '—' : row.daysPastDue }}</td>
                                        <td>{{ vm.getBucketLabel(row.agingBucket) }}</td>
                                        <td>
                                            {{
                                                row.creditLimitUtilizationPct !== null
                                                    ? vm.formatPct(row.creditLimitUtilizationPct)
                                                    : '—'
                                            }}
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <!-- L3: DSO Table + Stacked Chart (Secondary) -->
                    <div class="apa001-secondary">
                        <div class="apa001-dso-table">
                            <h2 class="apa001-section__title">DSO 24 tháng</h2>
                            <table class="apa001-data-table">
                                <thead>
                                    <tr>
                                        <th scope="col">{{ t('APA001_26') }}</th>
                                        <th scope="col">{{ t('APA001_27') }}</th>
                                        <th scope="col">{{ t('APA001_28') }}</th>
                                        <th scope="col">{{ t('APA001_29') }}</th>
                                        <th scope="col">{{ t('APA001_30') }}</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr v-for="d in vm.dsoSeries" :key="d.period">
                                        <td>{{ d.period }}</td>
                                        <td>{{ d.dsoDays }}</td>
                                        <td>
                                            {{
                                                d.deltaVsPreviousMonth !== null
                                                    ? (d.deltaVsPreviousMonth > 0 ? '+' : '') + d.deltaVsPreviousMonth
                                                    : '—'
                                            }}
                                        </td>
                                        <td>
                                            {{
                                                d.deltaVsSameMonthLastYear !== null
                                                    ? (d.deltaVsSameMonthLastYear > 0 ? '+' : '') + d.deltaVsSameMonthLastYear
                                                    : '—'
                                            }}
                                        </td>
                                        <td>{{ d.certStatus === 'VERIFIED' ? t('APA001_30') : '⏳' }}</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                        <div class="apa001-chart-wrap">
                            <h2 class="apa001-section__title">Cơ cấu tuổi nợ 5 bucket</h2>
                            <div class="apa001-chart-placeholder">
                                <div class="apa001-chart-bar">
                                    <div
                                        class="apa001-chart-segment apa001-chart-segment--current"
                                        :style="{width: bucketPct('CURRENT') + '%'}"
                                    ></div>
                                    <div
                                        class="apa001-chart-segment apa001-chart-segment--pd1_30"
                                        :style="{width: bucketPct('PD1_30') + '%'}"
                                    ></div>
                                    <div
                                        class="apa001-chart-segment apa001-chart-segment--pd31_60"
                                        :style="{width: bucketPct('PD31_60') + '%'}"
                                    ></div>
                                    <div
                                        class="apa001-chart-segment apa001-chart-segment--pd61_90"
                                        :style="{width: bucketPct('PD61_90') + '%'}"
                                    ></div>
                                    <div
                                        class="apa001-chart-segment apa001-chart-segment--pd90p"
                                        :style="{width: bucketPct('PD90P') + '%'}"
                                    ></div>
                                </div>
                                <div class="apa001-chart-legend">
                                    <span class="apa001-legend-item">{{ t('APA001_38') }}</span>
                                    <span class="apa001-legend-item">{{ t('APA001_39') }}</span>
                                    <span class="apa001-legend-item">{{ t('APA001_40') }}</span>
                                    <span class="apa001-legend-item">{{ t('APA001_41') }}</span>
                                    <span class="apa001-legend-item">{{ t('APA001_42') }}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Toast Region -->
                <div aria-live="polite" class="apa001-toast-region" role="status">
                    <div
                        v-for="toast in vm.toastList"
                        :key="toast.id"
                        :class="{'apa001-toast--error': toast.isError}"
                        class="apa001-toast"
                    >
                        {{ toast.message }}
                    </div>
                </div>
            </section>
        </div>
    </app-page-layout>
</template>

<style scoped src="./apa001.a.style.css"></style>