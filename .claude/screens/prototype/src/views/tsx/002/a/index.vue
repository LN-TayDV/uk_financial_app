<template>
    <screen-template :title="t('TSX002_1')" screen-id="TSX002A">
        <div class="tsx002">
            <div class="container">
                <header class="cmd-bar">
                    <h1 class="cmd-bar__title">{{ t('TSX002_2') }}</h1>
                    <div class="cmd-bar__right">
                        <button class="btn btn--outline" @click="onSavePreset">{{ t('TSX002_9') }}</button>
                        <button class="btn btn--primary" @click="onExport">{{ t('TSX002_7') }}</button>
                    </div>
                </header>

                <div class="card">
                    <div class="card__header"><h2 class="card__title">{{ t('TSX002_8') }}</h2></div>
                    <div class="card__body">
                        <table class="matrix-table">
                            <thead>
                            <tr>
                                <th>{{ t('TSX002_10') }}</th>
                                <th>{{ t('TSX002_11') }}</th>
                                <th v-for="col in periodColumns" :key="col">{{ col }}</th>
                            </tr>
                            </thead>
                            <tbody>
                            <tr v-for="row in kpiMatrix" :key="row.kpiCode">
                                <td>
                                    <strong>{{ row.kpiCode }}</strong>
                                    <br><small style="color: var(--uk-app-text-muted)">{{ row.kpiName }}</small>
                                </td>
                                <td>
                                        <span :class="{
                                            'profitability': row.pack === 'Profitability',
                                            'liquidity': row.pack === 'Liquidity',
                                            'leverage': row.pack === 'Leverage'
                                        }" class="pack-tag">{{ row.pack }}</span>
                                </td>
                                <td class="num" v-for="col in periodColumns" :key="col">
                                    <span class="cell-value">{{ row.periods[col]?.value?.toFixed(1) || '—' }}</span>
                                    <span v-if="row.periods[col]?.change" :class="{
                                            'positive': row.periods[col].change > 0,
                                            'negative': row.periods[col].change < 0
                                        }" class="cell-change">
                                            {{
                                            row.periods[col].change > 0 ? '+' : ''
                                        }}{{ row.periods[col].change.toFixed(1) }}%
                                        </span>
                                </td>
                            </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            <div v-if="showToast" :class="'toast--' + toastType" class="toast" role="status">{{ toastMessage }}</div>
        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import {onMounted} from 'vue'
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import {
    kpiMatrix,
    loadData,
    onExport,
    onSavePreset,
    periodColumns,
    showToast,
    t,
    toastMessage,
    toastType
} from './tsx002.vm'

onMounted(() => {
    loadData()
})
</script>
<style scoped src="./tsx002.style.css"></style>
