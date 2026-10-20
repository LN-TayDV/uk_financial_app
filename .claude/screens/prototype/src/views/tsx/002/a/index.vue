<template>
    <screen-template>
        <div class="tsx-shared-page tsx002">
            <!-- Z-CMD -->
            <header class="tsx-shared-cmd">
                <div class="tsx-shared-header-left">
                    <h1 class="tsx-shared-title">{{ t('TSX002A_TITLE') }}</h1>
                    <p class="tsx-shared-subtitle">{{ t('TSX002A_SUBTITLE') }}</p>
                </div>

                <div class="tsx-shared-header-right">
                    <div class="tsx-shared-filters">
                        <label class="tsx-shared-field">
                            <span class="tsx-shared-field__label">{{ t('TSX002A_FILTER_FROM') }}</span>
                            <select
                                class="tsx-shared-select"
                                :value="fromPeriod"
                                :disabled="isLoading"
                                @change="onFromChange"
                            >
                                <option v-for="p in availablePeriods" :key="`from-${p}`" :value="p">{{ p }}</option>
                            </select>
                        </label>

                        <label class="tsx-shared-field">
                            <span class="tsx-shared-field__label">{{ t('TSX002A_FILTER_TO') }}</span>
                            <select
                                class="tsx-shared-select"
                                :value="toPeriod"
                                :disabled="isLoading"
                                @change="onToChange"
                            >
                                <option v-for="p in availablePeriods" :key="`to-${p}`" :value="p">{{ p }}</option>
                            </select>
                        </label>
                    </div>

                    <div class="tsx-shared-actions">
                        <button class="tsx-shared-btn tsx-shared-btn--outline" type="button" @click="goBack">
                            {{ t('TSX002A_BACK') }}
                        </button>
                        <button class="tsx-shared-btn tsx-shared-btn--primary" type="button" @click="goVariance">
                            {{ t('TSX002A_ACTION_VARIANCE') }}
                        </button>
                    </div>
                </div>
            </header>

            <!-- Z-WORK -->
            <main class="tsx-shared-work">
                <div v-if="isLoading" class="tsx-shared-loading" role="status" :aria-label="t('TSX002A_LOADING')">
                    <div class="tsx-shared-skeleton"></div>
                </div>

                <div v-else-if="isError" class="tsx-shared-error-state" role="alert">
                    <span class="tsx-shared-error-icon" aria-hidden="true">⚠</span>
                    <p class="tsx-shared-error-message">{{ getStateLabel }}</p>
                    <button class="tsx-shared-btn tsx-shared-btn--primary" type="button" @click="onRetry">
                        {{ t('TSX002A_RETRY') }}
                    </button>
                </div>

                <div v-else-if="isEmpty" class="tsx-shared-empty">
                    <p class="tsx-shared-empty__title">{{ t('TSX002A_EMPTY') }}</p>
                </div>

                <div v-else class="tsx-shared-content">
                    <section class="tsx-shared-section tsx-shared-card" aria-labelledby="tsx002-matrix-heading">
                        <h2 id="tsx002-matrix-heading" class="tsx-shared-section-title">
                            {{ t('TSX002A_SECTION_MATRIX') }}
                        </h2>

                        <div class="tsx-shared-table-scroll">
                            <table class="tsx-shared-table tsx002-matrix">
                                <caption class="tsx-shared-sr-only">{{ t('TSX002A_SECTION_MATRIX') }}</caption>
                                <thead>
                                    <tr>
                                        <th scope="col">{{ t('TSX002A_SECTION_MATRIX') }}</th>
                                        <th v-for="p in orderedPeriodIds" :key="p" scope="col">
                                            <span class="tsx002-period">{{ p }}</span>
                                            <span
                                                class="tsx-shared-badge"
                                                :class="certStatusByPeriod.get(p) === 'Đã chốt' ? 'tsx-shared-badge--ok' : 'tsx-shared-badge--warn'"
                                            >
                                                {{ certLabel(certStatusByPeriod.get(p) ?? '') }}
                                            </span>
                                        </th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr v-for="row in matrixRows" :key="row.code">
                                        <th scope="row">
                                            <span class="tsx002-code">{{ row.code }}</span>
                                            <span class="tsx002-label">{{ row.label }}</span>
                                        </th>
                                        <td
                                            v-for="(cell, idx) in row.cells"
                                            :key="`${row.code}-${orderedPeriodIds[idx]}`"
                                            class="tsx002-cell"
                                            :class="[`is-level-${cell.level}`, cell.missing ? 'is-missing' : '']"
                                            :title="cell.missing ? t('TSX002A_MISSING') : undefined"
                                        >
                                            {{ fmtValue(cell.value, row.unit, scaleOf(row.code)) }}
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </section>

                    <section class="tsx-shared-section tsx-shared-card" aria-labelledby="tsx002-legend-heading">
                        <h2 id="tsx002-legend-heading" class="tsx-shared-section-title">
                            {{ t('TSX002A_SECTION_LEGEND') }}
                        </h2>
                        <ul class="tsx002-legend">
                            <li class="tsx002-legend__item">
                                <span class="tsx002-legend__swatch is-level-0"></span>
                                <span>{{ t('TSX002A_LEGEND_LOW') }}</span>
                            </li>
                            <li class="tsx002-legend__item">
                                <span class="tsx002-legend__swatch is-level-1"></span>
                                <span>{{ t('TSX002A_LEGEND_MEDIUM_LOW') }}</span>
                            </li>
                            <li class="tsx002-legend__item">
                                <span class="tsx002-legend__swatch is-level-2"></span>
                                <span>{{ t('TSX002A_LEGEND_MEDIUM_HIGH') }}</span>
                            </li>
                            <li class="tsx002-legend__item">
                                <span class="tsx002-legend__swatch is-level-3"></span>
                                <span>{{ t('TSX002A_LEGEND_HIGH') }}</span>
                            </li>
                        </ul>
                        <p class="tsx-shared-hint">{{ t('TSX002A_LEGEND_NOTE') }}</p>
                    </section>
                </div>
            </main>

            <!-- Z-ACTION -->
            <footer v-if="!isLoading" class="tsx-shared-action-bar">
                <p class="tsx-shared-hint">{{ t('TSX002A_ACTION_HINT') }}</p>
                    <span v-if="isMock" class="tsx-shared-mock-notice"> · {{ t('TSX002A_MOCK_NOTICE') }}</span>
                <button class="tsx-shared-btn tsx-shared-btn--outline" type="button" @click="goBack">
                    {{ t('TSX002A_BACK') }}
                </button>
            </footer>
        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import {onMounted} from 'vue'
import {useRouter} from 'vue-router'
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import {
    availablePeriods,
    certLabel,
    certStatusByPeriod,
    fmtValue,
    fromPeriod,
    getStateLabel,
    isEmpty,
    isError,
    isLoading,
    isMock,
    loadData,
    matrixRows,
    onRetry,
    orderedPeriodIds,
    t,
    toPeriod,
} from './tsx002.vm'
import {TSX_ROW_DEFS} from '@/views/tsx/tsxSeries'

const router = useRouter()

function scaleOf(code: string): number {
    return TSX_ROW_DEFS.find(d => d.code === code)?.scale ?? 1
}

function onFromChange(event: Event) {
    fromPeriod.value = (event.target as HTMLSelectElement).value
}

function onToChange(event: Event) {
    toPeriod.value = (event.target as HTMLSelectElement).value
}

function goBack() {
    router.push({name: 'TSX001A', query: {from: fromPeriod.value, to: toPeriod.value}})
}

function goVariance() {
    router.push({name: 'TSX002B', query: {from: fromPeriod.value, to: toPeriod.value}})
}

onMounted(() => {
    loadData()
})
</script>

<style src="../../tsx.shared.css"></style>
<style scoped src="./tsx002.style.css"></style>
