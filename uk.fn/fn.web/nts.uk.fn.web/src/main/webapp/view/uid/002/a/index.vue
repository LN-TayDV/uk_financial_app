<script lang="ts" setup>
/**
 * UID 002 — A: Thanh kỳ dùng chung (Period Selector Component)
 * Template only — mọi logic/binding nằm ở `./uid002.a.vm.ts`.
 */
import {onMounted, onUnmounted} from 'vue';

import {
    t,
    type PeriodQuery,
    grainLabel,
    ALL_GRAINS,
    prevPeriod,
    nextPeriod,
} from './uid002.a.vm';

const vm = getModel('UID002_A');

// Emit handlers — parent wires these via props listeners
const emitUpdate = (q: PeriodQuery) => {
    const ev = new CustomEvent('update:modelValue', {detail: q});
    document.dispatchEvent(ev);
};
const emitApply = (q: PeriodQuery) => {
    const ev = new CustomEvent('apply', {detail: q});
    document.dispatchEvent(ev);
};
const emitPeriodChange = (v: {from: string; to: string}) => {
    const ev = new CustomEvent('periodChange', {detail: v});
    document.dispatchEvent(ev);
};

vm.setEmitHandlers(emitUpdate, emitApply, emitPeriodChange);

function handleGrain(grain: typeof ALL_GRAINS[number]) {
    vm.setGrain(grain);
}

function handleSelectPeriod(periodId: string) {
    vm.selectPeriod(periodId);
}

function handleSetFrom(periodId: string) {
    vm.setFromPeriod(periodId);
}

function handleSetTo(periodId: string) {
    vm.setToPeriod(periodId);
}

function handlePreset(presetId: string) {
    vm.selectPreset(presetId);
}

function handleToggleCompare() {
    vm.toggleCompare();
}

function handleSetCompare(periodId: string) {
    vm.setComparePeriod(periodId);
}

function handleSetScenario(scenario: string) {
    vm.setScenario(scenario);
}

async function handleApply() {
    await vm.apply();
}

function navPrev() {
    const p = prevPeriod(vm.availablePeriods, vm.toPeriodId);
    if (p) vm.selectPeriod(p.id);
}

function navNext() {
    const p = nextPeriod(vm.availablePeriods, vm.toPeriodId);
    if (p) vm.selectPeriod(p.id);
}

// ESC to close nothing (leaf component, no modals)
function onKeyDown(_e: KeyboardEvent) {
    // no-op
}

onMounted(() => {
    document.addEventListener('keydown', onKeyDown);
});

onUnmounted(() => {
    document.removeEventListener('keydown', onKeyDown);
});
</script>

<template>
    <section
        class="uid002-a-bar"
        :class="{'uid002-a-bar--compact': vm.props.compact}"
        role="region"
        aria-label="Thanh kỳ dùng chung"
    >
        <!-- Grain Row -->
        <div class="uid002-row uid002-row--grain">
            <label class="uid002-row__label">{{ t('UID002A_1') }}</label>
            <div class="uid002-grain-toggle" role="radiogroup" aria-label="Độ mịn kỳ">
                <button
                    v-for="g in ALL_GRAINS"
                    :key="g"
                    type="button"
                    :class="['uid002-grain-btn', {'uid002-grain-btn--active': vm.grain === g}]"
                    @click="handleGrain(g)"
                >
                    {{ grainLabel(g) }}
                </button>
            </div>
        </div>

        <!-- Period Nav Row -->
        <div class="uid002-row uid002-row--nav">
            <button
                type="button"
                class="uid002-nav-btn"
                :disabled="vm.screenState === 'LOADING'"
                @click="navPrev"
            >
                ◀
            </button>
            <select
                v-model="vm.toPeriodId"
                class="uid002-period-select"
                @change="handleSelectPeriod(vm.toPeriodId)"
                :disabled="vm.screenState === 'LOADING'"
            >
                <option
                    v-for="p in vm.availablePeriods"
                    :key="p.id"
                    :value="p.id"
                >
                    {{ p.label }}
                </option>
            </select>
            <button
                type="button"
                class="uid002-nav-btn"
                :disabled="vm.screenState === 'LOADING'"
                @click="navNext"
            >
                ▶
            </button>
        </div>

        <!-- Presets Row -->
        <div class="uid002-row uid002-row--presets">
            <button
                v-for="p in [
                    {id:'YTD', label: t('UID002A_7')},
                    {id:'QTD', label: t('UID002A_8')},
                    {id:'MTD', label: t('UID002A_9')},
                    {id:'1Y', label: t('UID002A_10')},
                    {id:'3Y', label: t('UID002A_11')},
                    {id:'5Y', label: t('UID002A_12')},
                    {id:'Custom', label: t('UID002A_13')},
                ]"
                :key="p.id"
                type="button"
                :class="['uid002-preset-btn', {'uid002-preset-btn--active': vm.activePreset === p.id}]"
                @click="handlePreset(p.id)"
            >
                {{ p.label }}
            </button>
        </div>

        <!-- Custom Range Row (only when CUSTOM mode) -->
        <div v-if="vm.showCustomRow" class="uid002-row uid002-row--custom">
            <span class="uid002-row__label">{{ t('UID002A_6') }}</span>
            <label class="uid002-field__label">{{ t('UID002A_15') }}</label>
            <select
                v-model="vm.fromPeriodId"
                class="uid002-period-select"
                @change="handleSetFrom(vm.fromPeriodId)"
            >
                <option
                    v-for="p in vm.availablePeriods"
                    :key="p.id"
                    :value="p.id"
                >
                    {{ p.label }}
                </option>
            </select>
            <label class="uid002-field__label">{{ t('UID002A_16') }}</label>
            <select
                v-model="vm.toPeriodId"
                class="uid002-period-select"
                @change="handleSetTo(vm.toPeriodId)"
            >
                <option
                    v-for="p in vm.availablePeriods"
                    :key="p.id"
                    :value="p.id"
                >
                    {{ p.label }}
                </option>
            </select>
            <span
                v-if="vm.validationError"
                class="uid002-error"
            >
                {{ vm.validationErrorMessage }}
            </span>
        </div>

        <!-- Compare Row (only when compare enabled & active) -->
        <div v-if="vm.showCompareRow" class="uid002-row uid002-row--compare">
            <span class="uid002-row__label">{{ t('UID002A_17') }}</span>
            <select
                v-model="vm.comparePeriodId"
                class="uid002-period-select"
                @change="handleSetCompare(vm.comparePeriodId ?? '')"
            >
                <option
                    v-for="p in vm.availablePeriods"
                    :key="p.id"
                    :value="p.id"
                >
                    {{ p.label }}
                </option>
            </select>
        </div>

        <!-- Scenario Row (only when showScenario) -->
        <div v-if="vm.props.showScenario" class="uid002-row uid002-row--scenario">
            <span class="uid002-row__label">{{ t('UID002A_18') }}</span>
            <select
                v-model="vm.scenario"
                class="uid002-period-select"
                @change="handleSetScenario(vm.scenario ?? '')"
            >
                <option value="Actual">{{ t('UID002A_19') }}</option>
                <option value="Budget">{{ t('UID002A_20') }}</option>
                <option value="Forecast">{{ t('UID002A_21') }}</option>
            </select>
        </div>

        <!-- Apply button (non-compact) -->
        <div v-if="!vm.props.compact" class="uid002-row uid002-row--apply">
            <button
                type="button"
                class="uid002-apply-btn"
                :disabled="!vm.canApply"
                @click="handleApply"
            >
                Áp dụng
            </button>
        </div>

        <!-- Calendar unavailable warning -->
        <div v-if="vm.screenState === 'CALENDAR_UNAVAILABLE'" class="uid002-warning">
            {{ t('UID002A_24') }}
        </div>
    </section>
</template>

<style scoped src="./uid002.a.style.css"></style>
