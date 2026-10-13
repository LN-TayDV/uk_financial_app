<template>
    <screen-template :title="t('TAX001_1')" screen-id="TAX001A">
        <template #actions>
            <button class="btn btn--outline" @click="exportExcel()">{{ t('TAX001_3') }}</button>
            <button class="btn btn--primary" @click="createReport()">{{ t('TAX001_4') }}</button>
        </template>

        <div class="tax001">
            <!-- KPI Strip -->
            <div class="kpi-strip">
                <div class="kpi-card">
                    <div class="kpi-card__label">{{ t('TAX001_5') }}</div>
                    <div class="kpi-card__value kpi-card__value--danger">{{ fmtMoney(totalTaxPayable) }} đ</div>
                </div>
                <div class="kpi-card">
                    <div class="kpi-card__label">{{ t('TAX001_6') }}</div>
                    <div class="kpi-card__value kpi-card__value--success">{{ completedLots }}</div>
                </div>
                <div class="kpi-card">
                    <div class="kpi-card__label">{{ t('TAX001_7') }}</div>
                    <div class="kpi-card__value">{{ pendingLots }}</div>
                </div>
            </div>

            <!-- Tabs -->
            <div class="tabs">
                <button :class="{ active: activeTab === 'lots' }" class="tab" @click="setTab('lots')">
                    {{ t('TAX001_8') }}
                </button>
                <button :class="{ active: activeTab === 'wash' }" class="tab" @click="setTab('wash')">
                    {{ t('TAX001_9') }}
                </button>
                <button :class="{ active: activeTab === 'harvest' }" class="tab" @click="setTab('harvest')">
                    {{ t('TAX001_10') }}
                </button>
            </div>

            <!-- Tax Lots Tab -->
            <div v-if="activeTab === 'lots'" class="card">
                <div class="card__header">
                    <h2 class="card__title">{{ t('TAX001_12') }}</h2>
                </div>
                <div class="card__body">
                    <table class="data-table">
                        <thead>
                        <tr>
                            <th>{{ t('TAX001_14') }}</th>
                            <th class="cell-right">{{ t('TAX001_15') }}</th>
                            <th>Ngày mua</th>
                            <th class="cell-right">{{ t('TAX001_16') }}</th>
                            <th>{{ t('TAX001_17') }}</th>
                            <th class="cell-right">{{ t('TAX001_18') }}</th>
                            <th>{{ t('TAX001_19') }}</th>
                            <th>{{ t('TAX001_20') }}</th>
                            <th>Trạng thái</th>
                        </tr>
                        </thead>
                        <tbody>
                        <tr v-for="lot in taxLots" :key="lot.id">
                            <td class="cell-code">{{ lot.symbol }}</td>
                            <td class="cell-right cell-mono">{{ lot.quantity.toLocaleString() }}</td>
                            <td class="cell-mono">{{ lot.buyDate }}</td>
                            <td class="cell-right cell-mono">{{ fmtMoney(lot.buyPrice) }}</td>
                            <td>{{ lot.market }}</td>
                            <td :class="lot.gainLoss >= 0 ? 'positive' : 'negative'" class="cell-right cell-mono">
                                {{ lot.gainLoss >= 0 ? '+' : '' }}{{ fmtMoney(lot.gainLoss) }}
                            </td>
                            <td>
                                    <span :class="'badge--' + lot.term" class="badge">
                                        {{ lot.term === 'long' ? t('TAX001_21') : t('TAX001_22') }}
                                    </span>
                            </td>
                            <td>
                                <span v-if="lot.wash" class="badge badge--wash">{{ t('TAX001_20') }}</span>
                                <span v-else class="text-muted">-</span>
                            </td>
                            <td>
                                    <span :class="'badge--' + lot.status" class="badge">
                                        {{ lot.status === 'completed' ? t('TAX001_6') : t('TAX001_7') }}
                                    </span>
                            </td>
                        </tr>
                        </tbody>
                    </table>
                </div>
            </div>

            <!-- Wash Sales Tab -->
            <div v-else-if="activeTab === 'wash'" class="card">
                <div class="card__header">
                    <h2 class="card__title">{{ t('TAX001_9') }}</h2>
                </div>
                <div class="card__body">
                    <table class="data-table">
                        <thead>
                        <tr>
                            <th>{{ t('TAX001_14') }}</th>
                            <th>Ngày bán (Wash)</th>
                            <th>Ngày mua lại</th>
                            <th class="cell-right">Lãi bị hoãn</th>
                        </tr>
                        </thead>
                        <tbody>
                        <tr>
                            <td class="cell-code">HPG</td>
                            <td class="cell-mono">2026-06-15</td>
                            <td class="cell-mono">2026-06-20</td>
                            <td class="cell-right cell-mono negative">{{ fmtMoney(-1250000) }}</td>
                        </tr>
                        </tbody>
                    </table>
                </div>
            </div>

            <!-- Harvesting Tab -->
            <div v-else-if="activeTab === 'harvest'" class="card">
                <div class="card__header">
                    <h2 class="card__title">{{ t('TAX001_10') }}</h2>
                    <button class="btn btn--success" @click="harvest()">{{ t('TAX001_40') }}</button>
                </div>
                <div class="card__body">
                    <p style="padding: 16px; color: var(--text-light);">
                        Chọn các lô ngắn hạn có lãi để thực hiện thu hoạch lỗ, giúp giảm thuế phải nộp.
                    </p>
                    <table class="data-table">
                        <thead>
                        <tr>
                            <th>Chọn</th>
                            <th>{{ t('TAX001_14') }}</th>
                            <th class="cell-right">{{ t('TAX001_18') }}</th>
                            <th>{{ t('TAX001_19') }}</th>
                        </tr>
                        </thead>
                        <tbody>
                        <tr>
                            <td><input type="checkbox"/></td>
                            <td class="cell-code">VNM</td>
                            <td class="cell-right cell-mono negative">{{ fmtMoney(-650000) }}</td>
                            <td>{{ t('TAX001_22') }}</td>
                        </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import {onMounted} from 'vue'
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import {
    activeTab,
    completedLots,
    createReport,
    exportExcel,
    fmtMoney,
    harvest,
    loadData,
    pendingLots,
    setTab,
    t,
    taxLots,
    totalTaxPayable
} from './tax001.vm'

onMounted(() => {
    loadData()
})
</script>

<style scoped src="./tax001.style.css"></style>
