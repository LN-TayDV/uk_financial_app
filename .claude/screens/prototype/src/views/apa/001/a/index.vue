<template>
    <screen-template :title="t('APA001_1')" screen-id="APA001A">
        <div class="apa001">
            <div class="container">
                <!-- Command Bar -->
                <header class="cmd-bar">
                    <h1 class="cmd-bar__title">{{ t('APA001_1') }}</h1>
                    <div class="cmd-bar__right">
                        <button class="btn btn--outline" @click="() => {}">🔍 {{ t('APA001_47') }}</button>
                        <button class="btn btn--outline" @click="onExport">📥 {{ t('APA001_31') }}</button>
                    </div>
                </header>

                <!-- KPI Strip -->
                <div class="kpi-strip">
                    <div class="kpi-card">
                        <div class="kpi-card__label">{{ t('APA001_5') }}</div>
                        <div class="kpi-card__value">{{ fmtMoney(totalAR) }}</div>
                    </div>
                    <div class="kpi-card">
                        <div class="kpi-card__label">Tỷ lệ quá hạn</div>
                        <div class="kpi-card__value" style="color:var(--uk-app-warning)">{{ overdueRate }}%</div>
                    </div>
                    <div class="kpi-card">
                        <div class="kpi-card__label">{{ t('APA001_7') }}</div>
                        <div class="kpi-card__value">{{ avgCollectionDays }} {{ t('APA001_11') }}</div>
                    </div>
                    <div class="kpi-card">
                        <div class="kpi-card__label">{{ t('APA001_8') }}</div>
                        <div class="kpi-card__value">{{ cashCycle }} {{ t('APA001_11') }}</div>
                    </div>
                </div>

                <!-- DSO Table -->
                <div class="card">
                    <div class="card__header"><h2 class="card__title">{{ t('APA001_24') }}</h2></div>
                    <div class="card__body">
                        <table class="data-table">
                            <thead>
                            <tr>
                                <th>{{ t('APA001_26') }}</th>
                                <th style="text-align:right">{{ t('APA001_27') }} ({{ t('APA001_11') }})</th>
                                <th style="text-align:right">{{ t('APA001_28') }}</th>
                                <th style="text-align:right">{{ t('APA001_29') }}</th>
                                <th style="text-align:center">{{ t('APA001_30') }}</th>
                            </tr>
                            </thead>
                            <tbody>
                            <tr v-for="row in dsoRows" :key="row.period">
                                <td>{{ row.period }}</td>
                                <td style="text-align:right;font-weight:600">{{ row.dso }}</td>
                                <td :style="{ color: row.change < 0 ? 'var(--uk-app-success)' : 'var(--uk-app-danger)' }"
                                    style="text-align:right">
                                    {{ row.change > 0 ? '+' : '' }}{{ row.change }}
                                </td>
                                <td :style="{ color: row.yoy < 0 ? 'var(--uk-app-success)' : 'var(--uk-app-danger)' }"
                                    style="text-align:right">
                                    {{ row.yoy > 0 ? '+' : '' }}{{ row.yoy }}%
                                </td>
                                <td style="text-align:center"><span v-if="row.certified"
                                                                    class="badge badge--ok">✓</span></td>
                            </tr>
                            </tbody>
                        </table>
                    </div>
                </div>

                <!-- Aging Table -->
                <div class="card">
                    <div class="card__header"><h2 class="card__title">{{ t('APA001_24') }} — {{ t('APA001_18') }}</h2>
                    </div>
                    <div class="card__body">
                        <table class="data-table">
                            <thead>
                            <tr>
                                <th>{{ t('APA001_18') }}</th>
                                <th>{{ t('APA001_19') }}</th>
                                <th>{{ t('APA001_20') }}</th>
                                <th>{{ t('APA001_21') }}</th>
                                <th style="text-align:right">{{ t('APA001_22') }}</th>
                                <th style="text-align:right">{{ t('APA001_23') }}</th>
                            </tr>
                            </thead>
                            <tbody>
                            <tr v-for="row in agingRows" :key="row.invoice">
                                <td>{{ row.customer }}</td>
                                <td>{{ row.invoice }}</td>
                                <td>{{ row.issueDate }}</td>
                                <td>{{ row.dueDate }}</td>
                                <td style="text-align:right">{{ fmtMoney(row.outstanding) }}</td>
                                <td :style="{ color: row.overdueDays > 30 ? 'var(--uk-app-danger)' : 'var(--uk-app-text)' }"
                                    style="text-align:right">
                                    {{ row.overdueDays }} {{ t('APA001_11') }}
                                </td>
                            </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            <div v-if="showToast" :class="'toast--' + toastType" aria-live="polite" class="toast" role="status">
                {{ toastMessage }}
            </div>
        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import {onMounted} from 'vue'
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import {
    agingRows,
    avgCollectionDays,
    cashCycle,
    dsoRows,
    fmtMoney,
    loadData,
    onExport,
    overdueRate,
    showToast,
    t,
    toastMessage,
    toastType,
    totalAR
} from './apa001.vm'

onMounted(() => {
    loadData()
})
</script>

<style scoped src="./apa001.style.css"></style>
