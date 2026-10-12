<template>
    <screen-template screen-id="SYS105" :title="t('SYS105_1')" :subtitle="t('SYS105_2')">
        <div class="sys105">
            <!-- Header: Draft status + actions -->
            <div class="header">
                <div>
                    <div class="header__title">{{ t('SYS105_1') }}</div>
                    <div class="header__meta">{{ t('SYS105_2') }}</div>
                </div>
                <div class="header__actions">
                    <span class="status status--draft">{{ t('SYS105_3') }}</span>
                    <button class="btn btn--outline" type="button" @click="exportExcel">{{ t('SYS105_4') }}</button>
                    <button class="btn btn--primary" type="button" @click="refresh">{{ t('SYS105_5') }}</button>
                </div>
            </div>

            <!-- Wire — SPEC §4 -->
            <div class="wire-block">
                <div class="wire-block__label">{{ t('SYS105_6') }}</div>
                <div class="wire-block__content"><template v-for="(line, i) in wireLines" :key="i"><template v-for="(seg, j) in line" :key="j"><mark v-if="seg.mark">{{ seg.text }}</mark><template v-else>{{ seg.text }}</template></template><br v-if="i < wireLines.length - 1"></template></div>
            </div>

            <!-- Placeholder -->
            <div class="placeholder">
                <div class="placeholder__icon" aria-hidden="true">🎨</div>
                <div class="placeholder__title">{{ t('SYS105_7') }}</div>
                <div class="placeholder__desc">{{ t('SYS105_8') }}</div>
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
                    <label for="sys105-date-from">{{ t('SYS105_9') }}</label>
                    <input id="sys105-date-from" v-model="dateFrom" type="date">
                </div>
                <div class="filter-control">
                    <label for="sys105-date-to">{{ t('SYS105_10') }}</label>
                    <input id="sys105-date-to" v-model="dateTo" type="date">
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
} from './sys105.vm'
</script>

<style scoped src="./sys105.style.css"></style>
