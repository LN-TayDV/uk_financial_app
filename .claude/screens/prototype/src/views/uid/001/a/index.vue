<template>
    <screen-template :title="t('UID001_TITLE')" screen-id="UID001A">
        <div class="uid001">
            <div class="container">
                <header class="cmd-bar">
                    <h1 class="cmd-bar__title">{{ t('UID001_TITLE') }}</h1>
                    <div class="cmd-bar__right">
                        <button class="btn btn--outline" @click="onExport">{{ t('UID001_EXPORT') }}</button>
                    </div>
                </header>

                <div class="card">
                    <div class="card__header"><h2 class="card__title">Danh sách Chỉ tiêu KPI</h2></div>
                    <div class="card__body">
                        <table class="data-table">
                            <thead>
                            <tr>
                                <th>{{ t('UID001_KPI_CODE') }}</th>
                                <th>{{ t('UID001_KPI_NAME') }}</th>
                                <th>{{ t('UID001_FORMULA_REF') }}</th>
                                <th>{{ t('UID001_VALUE') }}</th>
                                <th>{{ t('UID001_UNIT') }}</th>
                                <th>{{ t('UID001_PERIOD') }}</th>
                                <th>{{ t('UID001_CERTIFICATION') }}</th>
                            </tr>
                            </thead>
                            <tbody>
                            <tr v-for="kpi in kpiList" :key="kpi.id" :class="{ selected: selectedKpi?.id === kpi.id }"
                                @click="onSelectKpi(kpi)">
                                <td><strong>{{ kpi.kpiCode }}</strong></td>
                                <td>{{ kpi.kpiName }}</td>
                                <td class="formula-cell">{{ kpi.formulaRef }}</td>
                                <td class="num">{{ kpi.value.toFixed(2) }}</td>
                                <td>{{ kpi.unit }}</td>
                                <td>{{ kpi.periodId }}</td>
                                <td><span class="badge badge--ok">{{ kpi.certificationId }}</span></td>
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
import {kpiList, loadData, onExport, onSelectKpi, selectedKpi, showToast, t, toastMessage, toastType} from './uid001.vm'

onMounted(() => {
    loadData()
})
</script>
<style scoped src="./uid001.style.css"></style>
