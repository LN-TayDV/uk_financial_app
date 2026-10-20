<template>
    <screen-template :title="t('GOV002_1')" screen-id="GOV002A">
        <div class="gov002">
            <div class="container">
                <header class="cmd-bar">
                    <h1 class="cmd-bar__title">{{ t('GOV002_1') }}</h1>
                    <div class="cmd-bar__right">
                        <button class="btn btn--outline" @click="onBack">{{ t('GOV002_4') }}</button>
                        <button class="btn btn--outline" @click="onRefresh">{{ t('GOV002_2') }}</button>
                        <button class="btn btn--primary" @click="onExport">{{ t('GOV002_3') }}</button>
                    </div>
                </header>

                <!-- Filter bar -->
                <div class="z-sub filter-bar">
                    <span class="filter-bar__label">{{ t('GOV002_21') }}</span>
                    <select v-model="filterUnit" class="filter-select">
                        <option v-for="o in unitOptions" :key="o.value" :value="o.value">{{ o.label }}</option>
                    </select>
                    <span class="filter-bar__label">{{ t('GOV002_22') }}</span>
                    <select v-model="filterStatus" class="filter-select">
                        <option value="ALL">{{ t('GOV002_22') }}</option>
                        <option value="DONE">{{ t('GOV002_11') }}</option>
                        <option value="PROCESSING">{{ t('GOV002_12') }}</option>
                        <option value="PENDING">{{ t('GOV002_13') }}</option>
                    </select>
                </div>

                <!-- Summary -->
                <div class="kpi-strip">
                    <div class="kpi-card">
                        <div class="kpi-card__label">{{ t('GOV002_20') }}</div>
                        <div class="kpi-card__value">{{ summary.total }}</div>
                    </div>
                    <div class="kpi-card">
                        <div class="kpi-card__label">{{ t('GOV002_11') }}</div>
                        <div class="kpi-card__value">{{ summary.done }}</div>
                    </div>
                    <div class="kpi-card">
                        <div class="kpi-card__label">{{ t('GOV002_12') }}</div>
                        <div class="kpi-card__value">{{ summary.processing }}</div>
                    </div>
                    <div class="kpi-card">
                        <div class="kpi-card__label">{{ t('GOV002_13') }}</div>
                        <div class="kpi-card__value">{{ summary.pending }}</div>
                    </div>
                </div>

                <!-- States -->
                <div v-if="screenState === 'LOADING'" class="state-loading">{{ t('GOV002_17') }}</div>
                <div v-else-if="screenState === 'ERROR'" class="error-banner" role="alert">
                    <span>{{ errorMessage || t('GOV002_18') }}</span>
                    <button class="btn btn--outline" @click="onRetry">{{ t('GOV002_19') }}</button>
                </div>
                <div v-else-if="filteredUnits.length === 0" class="state-empty">{{ t('GOV002_16') }}</div>

                <div v-else class="card">
                    <div class="card__header"><h2 class="card__title">{{ t('GOV002_20') }}</h2></div>
                    <div class="card__body">
                        <table class="data-table">
                            <thead>
                            <tr>
                                <th>{{ t('GOV002_5') }}</th>
                                <th>{{ t('GOV002_6') }}</th>
                                <th>{{ t('GOV002_7') }}</th>
                                <th>{{ t('GOV002_8') }}</th>
                                <th>{{ t('GOV002_9') }}</th>
                                <th>{{ t('GOV002_10') }}</th>
                            </tr>
                            </thead>
                            <tbody>
                            <tr v-for="u in filteredUnits" :key="u.unitId">
                                <td><strong>{{ u.unitName }}</strong></td>
                                <td>{{ u.unitCode }}</td>
                                <td>{{ u.period }}</td>
                                <td>
                                    <span :class="formatStatusBadgeClass(u.status)" class="badge">
                                        {{ formatStatusLabel(u.status) }}
                                    </span>
                                </td>
                                <td>
                                    <div class="progress-bar" style="width: 120px;">
                                        <div :style="{ width: u.progress + '%' }" class="progress-bar__fill"></div>
                                    </div>
                                    <span style="font-size: 11px; margin-left: 8px;">{{ u.progress }}%</span>
                                </td>
                                <td>{{ u.lastUpdated }}</td>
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
import {useRoute} from 'vue-router'
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import {useNavigation} from '@/composables/useNavigation'
import {
    errorMessage,
    filterStatus,
    filterUnit,
    filteredUnits,
    formatStatusBadgeClass,
    formatStatusLabel,
    loadData,
    onExport,
    onRefresh,
    onRetry,
    screenState,
    showToast,
    summary,
    t,
    toastMessage,
    toastType,
    unitOptions,
} from './gov002.vm'

const route = useRoute()
const {navigateTo} = useNavigation()

onMounted(() => {
    const periodId = (route.query.periodId as string) ?? null
    loadData(periodId)
})

function onBack() {
    navigateTo('/view/gov/001/a')
}
</script>
<style scoped src="./gov002.style.css"></style>
