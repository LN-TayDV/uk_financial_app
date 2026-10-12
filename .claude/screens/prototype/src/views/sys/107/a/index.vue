<template>
    <screen-template screen-id="SYS107" :title="t('SYS107_1')" :subtitle="t('SYS107_2')">
        <div class="sys107">
            <!-- Header: Draft status + actions -->
            <div class="header">
                <div>
                    <div class="header__title">{{ t('SYS107_1') }}</div>
                    <div class="header__meta">{{ t('SYS107_2') }}</div>
                </div>
                <div class="header__actions">
                    <span class="status status--draft">{{ t('SYS107_3') }}</span>
                    <button class="btn btn--outline" type="button" @click="exportExcel">{{ t('SYS107_4') }}</button>
                    <button class="btn btn--primary" type="button" @click="refresh">{{ t('SYS107_5') }}</button>
                </div>
            </div>

            <!-- Wire — SPEC §4 -->
            <div class="wire-block">
                <div class="wire-block__label">{{ t('SYS107_6') }}</div>
                <div class="wire-block__content"><template v-for="(line, i) in wireLines" :key="i"><template v-for="(seg, j) in line" :key="j"><mark v-if="seg.mark">{{ seg.text }}</mark><template v-else>{{ seg.text }}</template></template><br v-if="i < wireLines.length - 1"></template></div>
            </div>

            <!-- Placeholder -->
            <div class="placeholder">
                <div class="placeholder__icon" aria-hidden="true">🎨</div>
                <div class="placeholder__title">{{ t('SYS107_7') }}</div>
                <div class="placeholder__desc">{{ t('SYS107_8') }}</div>
            </div>

            <!-- KPI strip -->
            <div class="kpi-strip">
                <div v-for="kpi in kpis" :key="kpi.label" class="kpi-card">
                    <div class="kpi-card__label">{{ kpi.label }}</div>
                    <div class="kpi-card__value">{{ kpi.value }}</div>
                </div>
            </div>

            <!-- Filters -->
            <div class="filters">
                <div class="filter-control">
                    <label for="sys107-date-from">{{ t('SYS107_9') }}</label>
                    <input id="sys107-date-from" v-model="dateFrom" type="date">
                </div>
                <div class="filter-control">
                    <label for="sys107-date-to">{{ t('SYS107_10') }}</label>
                    <input id="sys107-date-to" v-model="dateTo" type="date">
                </div>
            </div>
        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import {
    t,
    wireLines,
    kpis,
    dateFrom,
    dateTo,
    exportExcel,
    refresh
} from './sys107.vm'
</script>

<style scoped src="./sys107.style.css"></style>
