<script lang="ts" setup>
/**
 * TAX 002 — A: Báo cáo thuế
 * Template only — mọi logic/binding nằm ở `./tax002.a.vm.ts`.
 */
import {onMounted, onUnmounted} from 'vue';

import {t} from './tax002.a.vm';

const vm = getModel('TAX002_A');

function handleYearChange(year: number) {
    vm.onYearChange(year);
}

function handleCompanyChange(companyId: string) {
    vm.onCompanyChange(companyId);
}

function handleGenerateReport() {
    vm.generateReport();
}

function handleExportPdf() {
    vm.exportPdf();
}

function handleExportExcel() {
    vm.exportExcel();
}

function handleRetry() {
    vm.retry();
}

function handleGoBack() {
    vm.goBack();
}

// ESC to close
function onKeyDown(e: KeyboardEvent) {
    if (e.key === 'Escape') {
        // no-op for report screen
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
    <app-page-layout :max-width="1400" align="center" class="tax002-a-page">
        <div class="tax002-container">
            <!-- Header -->
            <header class="screen-header">
                <div class="screen-header__left">
                    <h1 class="screen-title">{{ t('TAX002_1') }}</h1>
                    <p class="screen-subtitle">{{ t('TAX002_2') }}</p>
                </div>
            </header>

            <!-- Z-CMD: Command Bar — Year selector + Company + Actions -->
            <div class="tax002-command-bar" role="toolbar" aria-label="Điều khiển báo cáo">
                <div class="tax002-cmd__group tax002-cmd__group--year">
                    <label class="tax002-cmd__label">{{ t('TAX002_3') }}</label>
                    <select
                        v-model.number="vm.taxYear"
                        class="tax002-cmd__select"
                        @change="handleYearChange(vm.taxYear)"
                    >
                        <option :value="2026">2026</option>
                        <option :value="2025">2025</option>
                        <option :value="2024">2024</option>
                        <option :value="2023">2023</option>
                        <option :value="2022">2022</option>
                    </select>
                </div>

                <div class="tax002-cmd__group tax002-cmd__group--company">
                    <label class="tax002-cmd__label">{{ t('TAX002_4') }}</label>
                    <select
                        v-model="vm.companyId"
                        class="tax002-cmd__select"
                        @change="handleCompanyChange(vm.companyId)"
                    >
                        <option value="company-abc">Cty TNHH ABC</option>
                        <option value="company-xyz">Cty TNHH XYZ</option>
                    </select>
                </div>

                <div class="tax002-cmd__group tax002-cmd__group--actions">
                    <nts-button
                        :text="t('TAX002_5')"
                        variant="primary"
                        type="button"
                        :loading="vm.screenState === 'LOADING'"
                        @click="handleGenerateReport"
                    />
                    <nts-button
                        :text="t('TAX002_6')"
                        variant="primary"
                        type="button"
                        :disabled="!vm.hasReport"
                        @click="handleExportPdf"
                    />
                    <nts-button
                        :text="t('TAX002_7')"
                        variant="primary"
                        type="button"
                        :disabled="!vm.hasReport"
                        @click="handleExportExcel"
                    />
                    <nts-button
                        :text="t('TAX002_37')"
                        type="button"
                        :disabled="vm.screenState !== 'ERROR'"
                        @click="handleRetry"
                    />
                </div>
            </div>

            <!-- Z-WORK: Report content -->
            <section class="tax002-work" role="region" aria-label="Nội dung báo cáo thuế">

                <!-- LOADING -->
                <div
                    v-if="vm.screenState === 'LOADING'"
                    class="tax002-state tax002-state--loading"
                    role="status"
                    aria-live="polite"
                >
                    <div class="tax002-state__title">{{ t('TAX002_34') }}</div>
                </div>

                <!-- ERROR -->
                <div
                    v-else-if="vm.screenState === 'ERROR'"
                    class="tax002-state tax002-state--error"
                    role="alert"
                    aria-live="assertive"
                >
                    <div class="tax002-state__title">{{ t('TAX002_36') }}</div>
                    <div class="tax002-state__message">{{ vm.errorMessage }}</div>
                    <div class="tax002-state__actions">
                        <nts-button
                            :text="t('TAX002_37')"
                            variant="primary"
                            type="button"
                            @click="handleRetry"
                        />
                    </div>
                </div>

                <!-- EMPTY -->
                <div
                    v-else-if="vm.screenState === 'EMPTY'"
                    class="tax002-state tax002-state--empty"
                    role="status"
                    aria-live="polite"
                >
                    <div class="tax002-state__title">{{ t('TAX002_35') }}</div>
                    <div class="tax002-state__hint">{{ t('TAX002_33') }}</div>
                </div>

                <!-- REPORT CONTENT -->
                <div v-else class="tax002-report">
                    <!-- Company Info -->
                    <div class="tax002-company-info">
                        <div class="tax002-info__row">
                            <span class="tax002-info__label">{{ t('TAX002_43') }}</span>
                            <span class="tax002-info__value">{{ vm.companyTaxId }}</span>
                        </div>
                        <div class="tax002-info__row">
                            <span class="tax002-info__label">{{ t('TAX002_4') }}</span>
                            <span class="tax002-info__value">{{ vm.companyName }}</span>
                        </div>
                        <div class="tax002-info__row">
                            <span class="tax002-info__label">{{ t('TAX002_3') }}</span>
                            <span class="tax002-info__value">{{ vm.taxYear }}</span>
                        </div>
                        <div class="tax002-info__row">
                            <span class="tax002-info__label">{{ t('TAX002_44') }}</span>
                            <span class="tax002-info__badge">{{ vm.reportSummary ? t('TAX002_45') : t('TAX002_35') }}</span>
                        </div>
                    </div>

                    <!-- Summary KPI Strip -->
                    <div class="tax002-kpi-strip" role="region" aria-label="Tóm tắt thuế">
                        <div class="tax002-kpi-card">
                            <div class="tax002-kpi__label">{{ t('TAX002_8') }}</div>
                            <div class="tax002-kpi__value">{{ vm.reportSummary?.totalGrossProceeds ? vm.formatCurrency(vm.reportSummary.totalGrossProceeds) : '0' }}</div>
                        </div>
                        <div class="tax002-kpi-card">
                            <div class="tax002-kpi__label">{{ t('TAX002_9') }}</div>
                            <div class="tax002-kpi__value">{{ vm.reportSummary?.totalCapitalGain ? vm.formatCurrency(vm.reportSummary.totalCapitalGain) : '0' }}</div>
                        </div>
                        <div class="tax002-kpi-card tax002-kpi-card--liability">
                            <div class="tax002-kpi__label">{{ t('TAX002_10') }}</div>
                            <div class="tax002-kpi__value">{{ vm.reportSummary?.taxLiability ? vm.formatCurrency(vm.reportSummary.taxLiability) : '0' }}</div>
                        </div>
                        <div class="tax002-kpi-card tax002-kpi-card--paid">
                            <div class="tax002-kpi__label">{{ t('TAX002_11') }}</div>
                            <div class="tax002-kpi__value">{{ vm.reportSummary?.paidTax ? vm.formatCurrency(vm.reportSummary.paidTax) : '0' }}</div>
                        </div>
                        <div class="tax002-kpi-card tax002-kpi-card--outstanding">
                            <div class="tax002-kpi__label">{{ t('TAX002_12') }}</div>
                            <div class="tax002-kpi__value">{{ vm.reportSummary?.outstandingTax ? vm.formatCurrency(vm.reportSummary.outstandingTax) : '0' }}</div>
                        </div>
                    </div>

                    <!-- Part A: TNDN Liability -->
                    <section class="tax002-section">
                        <h2 class="tax002-section__title">{{ t('TAX002_13') }}</h2>
                        <table class="tax002-data-table" role="grid">
                            <thead>
                                <tr>
                                    <th scope="col">{{ t('TAX002_15') }}</th>
                                    <th scope="col">{{ t('TAX002_16') }}</th>
                                    <th scope="col">{{ t('TAX002_17') }}</th>
                                    <th scope="col">{{ t('TAX002_18') }}</th>
                                    <th scope="col">{{ t('TAX002_19') }}</th>
                                    <th scope="col">{{ t('TAX002_20') }}</th>
                                    <th scope="col">{{ t('TAX002_21') }}</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>{{ vm.formatCurrency(vm.tndnSection?.totalRevenue ?? 0) }}</td>
                                    <td>{{ vm.formatCurrency(vm.tndnSection?.totalExpense ?? 0) }}</td>
                                    <td>{{ vm.formatCurrency(vm.tndnSection?.profitBeforeTax ?? 0) }}</td>
                                    <td>{{ vm.tndnSection?.taxRatePct }}%</td>
                                    <td>{{ vm.formatCurrency(vm.tndnSection?.taxPayable ?? 0) }}</td>
                                    <td>{{ vm.formatCurrency(vm.tndnSection?.taxPaid ?? 0) }}</td>
                                    <td :class="vm.outstandingTaxClass">{{ vm.formatCurrency(vm.tndnSection?.taxOutstanding ?? 0) }}</td>
                                </tr>
                            </tbody>
                        </table>
                    </section>

                    <!-- Part B: TNCN Withholding -->
                    <section class="tax002-section">
                        <h2 class="tax002-section__title">{{ t('TAX002_14') }}</h2>
                        <table class="tax002-data-table" role="grid">
                            <thead>
                                <tr>
                                    <th scope="col">{{ t('TAX002_22') }}</th>
                                    <th scope="col">{{ t('TAX002_23') }}</th>
                                    <th scope="col">{{ t('TAX002_24') }}</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>{{ vm.formatCurrency(vm.tncnSection?.tncnWithheld ?? 0) }}</td>
                                    <td>{{ vm.formatCurrency(vm.tncnSection?.tncnPaid ?? 0) }}</td>
                                    <td>{{ vm.formatCurrency(vm.tncnSection?.tncnOutstanding ?? 0) }}</td>
                                </tr>
                            </tbody>
                        </table>
                    </section>

                    <!-- Tax Lots -->
                    <section class="tax002-section">
                        <h2 class="tax002-section__title">{{ t('TAX002_31') }}</h2>
                        <table class="tax002-data-table" role="grid">
                            <thead>
                                <tr>
                                    <th scope="col">{{ t('TAX002_25') }}</th>
                                    <th scope="col">{{ t('TAX002_26') }}</th>
                                    <th scope="col">{{ t('TAX002_27') }}</th>
                                    <th scope="col">{{ t('TAX002_28') }}</th>
                                    <th scope="col">{{ t('TAX002_29') }}</th>
                                    <th scope="col">{{ t('TAX002_30') }}</th>
                                    <th scope="col">{{ t('TAX002_31') }}</th>
                                    <th scope="col">{{ t('TAX002_32') }}</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr
                                    v-for="lot in vm.taxLots"
                                    :key="lot.symbol + '-' + lot.acquisitionDate"
                                >
                                    <td>{{ lot.symbol }}</td>
                                    <td>{{ vm.formatDate(lot.acquisitionDate) }}</td>
                                    <td>{{ vm.formatDate(lot.disposalDate) }}</td>
                                    <td>{{ vm.formatCurrency(lot.costBasis) }}</td>
                                    <td>{{ vm.formatCurrency(lot.proceeds) }}</td>
                                    <td :class="vm.getGainLossClass(lot.capitalGain)">{{ vm.formatCurrency(lot.capitalGain) }}</td>
                                    <td><span :class="vm.getHoldingTermClass(lot.holdingTerm)">{{ vm.getHoldingTermLabel(lot.holdingTerm) }}</span></td>
                                    <td>
                                        <span
                                            :class="{'tax002-badge--warn': lot.washSaleDetected}"
                                        >
                                            {{ lot.washSaleDetected ? t('TAX002_32') : '—' }}
                                        </span>
                                    </td>
                                </tr>
                                <tr v-if="vm.taxLots.length === 0">
                                    <td colspan="8">{{ t('TAX002_35') }}</td>
                                </tr>
                            </tbody>
                        </table>
                    </section>

                    <!-- Wash Sale Notice -->
                    <div
                        v-if="vm.washSaleNotice"
                        class="tax002-wash-sale-notice"
                        role="alert"
                    >
                        <span class="tax002-notice__icon">⚠</span>
                        <span class="tax002-notice__message">{{ vm.washSaleNotice }}</span>
                    </div>
                </div>
            </section>

            <!-- Toast Region -->
            <div aria-live="polite" class="tax002-toast-region" role="status">
                <div
                    v-for="toast in vm.toastList"
                    :key="toast.id"
                    :class="{'tax002-toast--error': toast.isError}"
                    class="tax002-toast"
                >
                    {{ toast.message }}
                </div>
            </div>
        </div>
    </app-page-layout>
</template>

<style scoped src="./tax002.a.style.css"></style>