<script lang="ts" setup>
/**
 * TAX 001 — A: Quản lý thuế
 * Template only — mọi logic/binding nằm ở `./tax001.a.vm.ts`.
 */

import {onMounted, onUnmounted} from 'vue';

import {t} from './tax001.a.vm';

const vm = getModel('TAX001_A');

function handleBack() {
    // Navigate back to PFL-001
}

function handleCreateReport() {
    // Navigate to TAX-002
    vm.showToast(t('TAX001_6'), false);
}

function handleHarvest() {
    void vm.executeHarvest();
}

function handleExportCSV() {
    vm.showToast(t('TAX001_8'), false);
}

function handleSwitchTab(tab: 'taxLots' | 'washSales' | 'harvesting' | 'reports') {
    vm.switchTab(tab);
}

function handleRetry() {
    void vm.retry();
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
    <app-page-layout :max-width="1400" align="center" class="tax001-a-page">
        <div class="tax001-container">
            <!-- Header -->
            <header class="screen-header">
                <div class="screen-header__left">
                    <nts-button
                        :text="t('TAX001_2')"
                        variant="transparent"
                        size="small"
                        type="button"
                        @click="handleBack"
                    />
                    <h1 class="screen-title">{{ t('TAX001_1') }}</h1>
                    <p class="screen-subtitle">{{ vm.portfolioName }}</p>
                </div>
            </header>

            <!-- Z-CMD: Action Bar -->
            <div class="tax001-command-bar" role="toolbar" aria-label="Điều khiển thuế">
                <nts-button
                    :text="t('TAX001_3')"
                    variant="primary"
                    type="button"
                    @click="handleCreateReport"
                />
                <nts-button
                    :text="t('TAX001_4')"
                    variant="primary"
                    type="button"
                    @click="handleHarvest"
                />
                <nts-button
                    :text="t('TAX001_5')"
                    variant="transparent"
                    type="button"
                    @click="handleExportCSV"
                />
            </div>

            <!-- Z-SUB: KPI Strip -->
            <section class="z-sub tax001-kpi-strip" role="region" aria-label="Chỉ số thuế">
                <div class="tax001-kpi-card tax001-kpi-card--liabilities">
                    <div class="tax001-kpi__label">{{ t('TAX001_13') }}</div>
                    <div class="tax001-kpi__value">{{ vm.formatCurrency(vm.taxSummary?.taxLiabilities ?? 0) }}</div>
                </div>
                <div class="tax001-kpi-card">
                    <div class="tax001-kpi__label">{{ t('TAX001_14') }}</div>
                    <div class="tax001-kpi__value">{{ vm.formatCurrency(vm.taxSummary?.realizedGains ?? 0) }}</div>
                </div>
                <div class="tax001-kpi-card">
                    <div class="tax001-kpi__label">{{ t('TAX001_15') }}</div>
                    <div class="tax001-kpi__value">{{ vm.formatCurrency(vm.taxSummary?.unrealizedGains ?? 0) }}</div>
                </div>
                <div class="tax001-kpi-card tax001-kpi-card--paid">
                    <div class="tax001-kpi__label">{{ t('TAX001_16') }}</div>
                    <div class="tax001-kpi__value">{{ vm.formatCurrency(vm.taxSummary?.paidTax ?? 0) }}</div>
                </div>
                <div class="tax001-kpi__warning" v-if="vm.outstandingTax > 0">
                    {{ t('TAX001_17') }}: {{ vm.formatCurrency(vm.outstandingTax) }}
                </div>
            </section>

            <!-- Z-WORK: Tabs + Content -->
            <section class="z-work tax001-work" role="region" aria-label="Quản lý thuế">

                <!-- LOADING -->
                <div
                    v-if="vm.screenState === 'LOADING'"
                    class="tax001-state tax001-state--loading"
                    role="status"
                    aria-live="polite"
                >
                    <div class="tax001-state__title">{{ t('TAX001_28') }}</div>
                </div>

                <!-- ERROR -->
                <div
                    v-else-if="vm.screenState === 'ERROR'"
                    class="tax001-state tax001-state--error"
                    role="alert"
                    aria-live="assertive"
                >
                    <div class="tax001-state__title">{{ t('TAX001_30') }}</div>
                    <div class="tax001-state__message">{{ vm.errorMessage }}</div>
                    <div class="tax001-state__actions">
                        <nts-button
                            :text="t('TAX001_31')"
                            variant="primary"
                            type="button"
                            @click="handleRetry"
                        />
                    </div>
                </div>

                <!-- LOADED: Tabs -->
                <div v-else class="tax001-tabs-content">
                    <!-- Tab Strip -->
                    <div class="tax001-tab-strip">
                        <nts-button
                            :text="t('TAX001_9')"
                            variant="transparent"
                            type="button"
                            :class="{'tax001-tab--active': vm.activeTab === 'taxLots'}"
                            @click="handleSwitchTab('taxLots')"
                        />
                        <nts-button
                            :text="t('TAX001_10')"
                            variant="transparent"
                            type="button"
                            :class="{'tax001-tab--active': vm.activeTab === 'washSales'}"
                            @click="handleSwitchTab('washSales')"
                        />
                        <nts-button
                            :text="t('TAX001_11')"
                            variant="transparent"
                            type="button"
                            :class="{'tax001-tab--active': vm.activeTab === 'harvesting'}"
                            @click="handleSwitchTab('harvesting')"
                        />
                        <nts-button
                            :text="t('TAX001_12')"
                            variant="transparent"
                            type="button"
                            :class="{'tax001-tab--active': vm.activeTab === 'reports'}"
                            @click="handleSwitchTab('reports')"
                        />
                    </div>

                    <!-- Tab Content: Tax Lots -->
                    <div
                        v-if="vm.activeTab === 'taxLots'"
                        class="tax001-tab-panel tax001-tab-panel--active"
                    >
                        <div class="tax001-table-wrap">
                            <table class="tax001-data-table" role="grid">
                                <thead>
                                    <tr>
                                        <th scope="col">{{ t('TAX001_18') }}</th>
                                        <th scope="col">{{ t('TAX001_19') }}</th>
                                        <th scope="col">{{ t('TAX001_20') }}</th>
                                        <th scope="col">{{ t('TAX001_21') }}</th>
                                        <th scope="col">{{ t('TAX001_22') }}</th>
                                        <th scope="col">{{ t('TAX001_23') }}</th>
                                        <th scope="col">{{ t('TAX001_24') }}</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr
                                        v-for="lot in vm.taxLots"
                                        :key="lot.id"
                                        :class="{'tax001-row--wash': lot.washSaleDetected}"
                                    >
                                        <td>{{ lot.symbol }}</td>
                                        <td>{{ lot.quantity }}</td>
                                        <td>{{ vm.formatCurrency(lot.costBasis) }}</td>
                                        <td>{{ vm.formatCurrency(lot.marketValue) }}</td>
                                        <td :class="vm.getWashStatusClass(lot.washSaleDetected)">
                                            {{ vm.formatCurrency(lot.gainLoss) }}
                                        </td>
                                        <td>{{ lot.holdingTerm === 'SHORT_TERM' ? t('TAX001_34') : t('TAX001_35') }}</td>
                                        <td>
                                            <span
                                                :class="{'tax001-wash-badge': lot.washSaleDetected}"
                                            >
                                                {{ lot.washSaleDetected ? t('TAX001_32') : t('TAX001_33') }}
                                            </span>
                                        </td>
                                    </tr>
                                    <tr v-if="!vm.hasTaxLots">
                                        <td colspan="7">{{ t('TAX001_25') }}</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                        <div class="tax001-tab-hint">
                            {{ t('TAX001_38') }} — {{ t('TAX001_40') }}
                        </div>
                    </div>

                    <!-- Tab Content: Wash Sales -->
                    <div
                        v-else-if="vm.activeTab === 'washSales'"
                        class="tax001-tab-panel tax001-tab-panel--active"
                    >
                        <div class="tax001-table-wrap">
                            <table class="tax001-data-table" role="grid">
                                <thead>
                                    <tr>
                                        <th scope="col">{{ t('TAX001_18') }}</th>
                                        <th scope="col">Ngày bán</th>
                                        <th scope="col">Khoản lỗ</th>
                                        <th scope="col">Ngày mua lại</th>
                                        <th scope="col">Trạng thái</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr v-for="ws in vm.washSales" :key="ws.id">
                                        <td>{{ ws.symbol }}</td>
                                        <td>{{ ws.sellDate }}</td>
                                        <td>{{ vm.formatCurrency(ws.lossAmount) }}</td>
                                        <td>{{ ws.repurchaseDate || '—' }}</td>
                                        <td>{{ ws.status === 'DETECTED' ? 'Phát hiện' : 'Đã giải quyết' }}</td>
                                    </tr>
                                    <tr v-if="!vm.hasWashSales">
                                        <td colspan="5">{{ t('TAX001_26') }}</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <!-- Tab Content: Harvesting -->
                    <div
                        v-else-if="vm.activeTab === 'harvesting'"
                        class="tax001-tab-panel tax001-tab-panel--active"
                    >
                        <div class="tax001-table-wrap">
                            <table class="tax001-data-table" role="grid">
                                <thead>
                                    <tr>
                                        <th scope="col">{{ t('TAX001_18') }}</th>
                                        <th scope="col">Lãi/lỗ chưa thực hiện</th>
                                        <th scope="col">Hành động khuyên dùng</th>
                                        <th scope="col">Rủi ro wash sale</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr v-for="opp in vm.harvestingOpportunities" :key="opp.symbol">
                                        <td>{{ opp.symbol }}</td>
                                        <td>{{ vm.formatCurrency(opp.unrealizedLoss) }}</td>
                                        <td>{{ opp.recommendedAction === 'SELL' ? 'Bán' : opp.recommendedAction === 'HOLD' ? 'Giữ' : 'Quan sát' }}</td>
                                        <td>{{ opp.washSaleRisk ? 'Có' : 'Không' }}</td>
                                    </tr>
                                    <tr v-if="!vm.hasHarvesting">
                                        <td colspan="4">{{ t('TAX001_27') }}</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <!-- Tab Content: Reports -->
                    <div
                        v-else-if="vm.activeTab === 'reports'"
                        class="tax001-tab-panel tax001-tab-panel--active"
                    >
                        <div class="tax001-report-panel">
                            <h2 class="tax001-report__title">{{ t('TAX001_39') }}</h2>
                            <div class="tax001-report__row">
                                <span class="tax001-report__label">Kỳ:</span>
                                <span class="tax001-report__value">Q2-2026</span>
                            </div>
                            <div class="tax001-report__row">
                                <span class="tax001-report__label">{{ t('TAX001_13') }}</span>
                                <span class="tax001-report__value">{{ vm.formatCurrency(vm.taxReport?.totalTaxLiabilities ?? 0) }}</span>
                            </div>
                            <div class="tax001-report__row">
                                <span class="tax001-report__label">{{ t('TAX001_16') }}</span>
                                <span class="tax001-report__value">{{ vm.formatCurrency(vm.taxReport?.totalPaidTax ?? 0) }}</span>
                            </div>
                            <div class="tax001-report__row">
                                <span class="tax001-report__label">{{ t('TAX001_17') }}</span>
                                <span class="tax001-report__value">{{ vm.formatCurrency(vm.taxReport?.outstandingTax ?? 0) }}</span>
                            </div>
                            <div class="tax001-report__row">
                                <span class="tax001-report__label">Trạng thái nộp:</span>
                                <span class="tax001-report__value">{{ vm.taxReport?.filingStatus === 'PENDING' ? 'Chờ nộp' : vm.taxReport?.filingStatus === 'FILED' ? 'Đã nộp' : 'Quá hạn' }}</span>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- EMPTY -->
                <div
                    v-if="vm.screenState === 'EMPTY'"
                    class="tax001-state tax001-state--empty"
                    role="status"
                    aria-live="polite"
                >
                    <div class="tax001-state__title">{{ t('TAX001_29') }}</div>
                </div>
            </section>

            <!-- Toast Region -->
            <div aria-live="polite" class="tax001-toast-region" role="status">
                <div
                    v-for="toast in vm.toastList"
                    :key="toast.id"
                    :class="{'tax001-toast--error': toast.isError}"
                    class="tax001-toast"
                >
                    {{ toast.message }}
                </div>
            </div>
        </div>
    </app-page-layout>
</template>

<style scoped src="./tax001.a.style.css"></style>