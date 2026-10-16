<template>
    <screen-template :title="t('APA002_1')" screen-id="APA002A">
        <div class="apa002">
            <div class="container">
                <!-- Command Bar -->
                <header class="cmd-bar">
                    <h1 class="cmd-bar__title">{{ t('APA002_1') }}</h1>
                    <div class="cmd-bar__right">
                        <button class="btn btn--outline" @click="onRefresh">🔄 {{ t('APA002_50') }}</button>
                        <button class="btn btn--outline" @click="onExport">📥 {{ t('APA002_31') }}</button>
                    </div>
                </header>

                <!-- KPI Strip -->
                <div class="kpi-strip">
                    <div class="kpi-card">
                        <div class="kpi-card__label">{{ t('APA002_6') }}</div>
                        <div class="kpi-card__value">{{ fmtMoney(totalAP) }}</div>
                    </div>
                    <div class="kpi-card">
                        <div class="kpi-card__label">{{ t('APA002_7') }}</div>
                        <div class="kpi-card__value">{{ avgDPO }} {{ t('APA002_10') }}</div>
                    </div>
                    <div class="kpi-card">
                        <div class="kpi-card__label">{{ t('APA002_8') }}</div>
                        <div class="kpi-card__value" style="color:var(--uk-app-success)">{{
                                fmtMoney(earlyPaySavings)
                            }}
                        </div>
                    </div>
                    <div class="kpi-card">
                        <div class="kpi-card__label">{{ t('APA002_55') }}</div>
                        <div class="kpi-card__value" style="color:var(--uk-app-warning)">{{
                                fmtMoney(dueIn7Days)
                            }}
                        </div>
                    </div>
                </div>

                <!-- DPO Trend Table -->
                <div class="card">
                    <div class="card__header"><h2 class="card__title">{{ t('APA002_30') }}</h2></div>
                    <div class="card__body">
                        <table class="data-table">
                            <thead>
                            <tr>
                                <th>{{ t('APA002A_K') }}</th>
                                <th style="text-align:right">{{ t('APA002_25') }} (ngày)</th>
                                <th style="text-align:right">{{ t('APA002A_THAY_I') }}</th>
                                <th style="text-align:right">{{ t('APA002A_YOY') }}</th>
                                <th style="text-align:center">{{ t('APA002A_X_C_MINH') }}</th>
                            </tr>
                            </thead>
                            <tbody>
                            <tr v-for="row in bucketRows" :key="row.period">
                                <td>{{ row.period }}</td>
                                <td style="text-align:right;font-weight:600">{{ row.dpo }}</td>
                                <td :style="{ color: row.change < 0 ? 'var(--uk-app-success)' : 'var(--uk-app-danger)' }"
                                    style="text-align:right">
                                    {{ row.change > 0 ? '+' : '' }}{{ row.change }}
                                </td>
                                <td :style="{ color: row.yoy < 0 ? 'var(--uk-app-success)' : 'var(--uk-app-danger)' }"
                                    style="text-align:right">
                                    {{ row.yoy > 0 ? '+' : '' }}{{ row.yoy }}%
                                </td>
                                <td style="text-align:center"><span v-if="row.verified" class="badge badge--ok">✓</span>
                                </td>
                            </tr>
                            </tbody>
                        </table>
                    </div>
                </div>

                <!-- Payment Schedule Table -->
                <div class="card">
                    <div class="card__header"><h2 class="card__title">{{ t('APA002_47') }} — {{ t('APA002_55') }}</h2>
                    </div>
                    <div class="card__body">
                        <table class="data-table">
                            <thead>
                            <tr>
                                <th>{{ t('APA002_17') }}</th>
                                <th>{{ t('APA002A_H_P_NG') }}</th>
                                <th>{{ t('APA002_10') }} đáo hạn</th>
                                <th style="text-align:right">{{ t('APA002_20') }}</th>
                                <th style="text-align:right">{{ t('APA002A_CK_S_M') }}</th>
                                <th style="text-align:right">{{ t('APA002_22') }}</th>
                                <th style="text-align:center">{{ t('APA002A_TR_NG_TH_I') }}</th>
                            </tr>
                            </thead>
                            <tbody>
                            <tr v-for="row in supplierRows" :key="row.contract">
                                <td>{{ row.supplier }}</td>
                                <td>{{ row.contract }}</td>
                                <td>{{ row.dueDate }}</td>
                                <td style="text-align:right">{{ fmtMoney(row.amount) }}</td>
                                <td style="text-align:right">{{ row.discountPct }}%</td>
                                <td style="text-align:right">{{
                                        row.discountPct > 0 ? fmtMoney(row.savings) : '-'
                                    }}
                                </td>
                                <td style="text-align:center">
                                        <span :class="{
                                            'badge--ok': row.status === 'current',
                                            'badge--warning': row.status === 'due-soon',
                                            'badge--danger': row.status === 'overdue'
                                        }" class="badge">
                                            {{
                                                row.status === 'current' ? 'Trong hạn' : row.status === 'due-soon' ? 'Sắp đến hạn' : 'Quá hạn'
                                            }}
                                        </span>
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
    avgDPO,
    bucketRows,
    dueIn7Days,
    earlyPaySavings,
    fmtMoney,
    loadData,
    onExport,
    onRefresh,
    showToast,
    supplierRows,
    t,
    toastMessage,
    toastType,
    totalAP
} from './apa002.vm'

onMounted(() => {
    loadData()
})
</script>

<style scoped src="./apa002.style.css"></style>
