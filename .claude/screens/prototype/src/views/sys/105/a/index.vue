<template>
    <screen-template>
        <div class="sys105">
            <!-- Z-CMD -->
            <header class="sys105-z-cmd">
                <div class="sys105-header-left">
                    <h1 class="sys105-screen-title">{{ t('SYS105_TITLE') }}</h1>
                    <p class="sys105-screen-subtitle">{{ t('SYS105_SUBTITLE') }}</p>
                </div>
                <div class="sys105-header-right">
                    <div v-if="showSaveOrCancel" class="sys105-actions">
                        <button
                            class="sys105-btn sys105-btn--outline"
                            type="button"
                            :disabled="isSaving"
                            @click="handleCancel"
                        >
                            {{ t('SYS105_CANCEL') }}
                        </button>
                        <button
                            class="sys105-btn sys105-btn--primary"
                            type="button"
                            :disabled="isSaving || !canSave"
                            @click="handleSave"
                        >
                            <span v-if="isSaving" class="sys105-btn-spinner"></span>
                            {{ isSaving ? t('SYS105_LOADING') : t('SYS105_SAVE') }}
                        </button>
                    </div>
                </div>
            </header>

            <!-- Z-WORK -->
            <main class="sys105-z-work">
                <div v-if="isLoading" class="sys105-loading" role="status" :aria-label="t('SYS105_LOADING')">
                    <div class="sys105-skeleton-card"></div>
                </div>

                <div v-else-if="isEmpty" class="sys105-error-state" role="status">
                    <span class="sys105-error-icon" aria-hidden="true">∅</span>
                    <p class="sys105-error-message">{{ t('SYS105_EMPTY_PERIODS_HINT') }}</p>
                </div>

                <div v-else-if="isError" class="sys105-error-state" role="alert">
                    <span class="sys105-error-icon" aria-hidden="true">⚠</span>
                    <p class="sys105-error-message">{{ getStateLabel }}</p>
                    <button class="sys105-btn sys105-btn--primary" type="button" @click="onRetry">
                        {{ t('SYS105_RETRY') }}
                    </button>
                </div>

                <div v-else class="sys105-content">
                    <transition name="sys105-toast">
                        <div v-if="isSaved" class="sys105-toast sys105-toast--success" role="status">
                            ✓ {{ t('SYS105_SAVED') }}
                            <span class="sys105-toast__sub">{{ t('SYS105_BROADCAST') }}</span>
                        </div>
                    </transition>

                    <!-- Z-AUX: trạng thái dữ liệu của kỳ -->
                    <section class="sys105-status-strip" aria-label="data readiness">
                        <div class="sys105-status-item">
                            <span class="sys105-status-item__label">{{ t('SYS105_CURRENT_PERIOD') }}</span>
                            <span class="sys105-status-item__value">{{ currentPeriodLabel || '—' }}</span>
                        </div>
                        <div class="sys105-status-item">
                            <span class="sys105-status-item__label">{{ t('SYS105_COL_ASOF') }}</span>
                            <span class="sys105-status-item__value">{{ asOf || '—' }}</span>
                        </div>
                        <div class="sys105-status-item">
                            <span class="sys105-status-item__label">{{ t('SYS105_STATUS_READY') }}</span>
                            <span
                                :class="['sys105-badge', `sys105-badge--${normalizedDataStatus.toLowerCase()}`]"
                            >
                                {{ dataStatusLabel }}
                            </span>
                        </div>
                    </section>

                    <section class="sys105-section" aria-labelledby="period-heading">
                        <h2 id="period-heading" class="sys105-section-title">
                            {{ t('SYS105_SECTION_PERIOD') }}
                        </h2>

                        <fieldset class="sys105-fieldset" :disabled="isSaving">
                            <legend class="sys105-legend">{{ t('SYS105_SECTION_PERIOD') }}</legend>

                            <div class="sys105-table" role="radiogroup" :aria-label="t('SYS105_SECTION_PERIOD')">
                                <div class="sys105-table-head" aria-hidden="true">
                                    <span class="sys105-col-select"></span>
                                    <span class="sys105-col-period">{{ t('SYS105_COL_PERIOD') }}</span>
                                    <span class="sys105-col-asof">{{ t('SYS105_COL_ASOF') }}</span>
                                </div>

                                <label
                                    v-for="p in availablePeriods"
                                    :key="p"
                                    class="sys105-table-row"
                                    :class="{'sys105-table-row--selected': p === currentPeriodId}"
                                >
                                    <span class="sys105-col-select">
                                        <input
                                            type="radio"
                                            name="currentPeriod"
                                            :value="p"
                                            :checked="p === currentPeriodId"
                                            @change="onPeriodChange(p)"
                                        />
                                    </span>
                                    <span class="sys105-col-period">{{ periodLabel(p) }}</span>
                                    <span class="sys105-col-asof">{{ periodAsOf(p) }}</span>
                                </label>
                            </div>
                        </fieldset>

                        <p v-if="errors.periodId" class="sys105-form-error" role="alert">
                            {{ errors.periodId }}
                        </p>
                    </section>
                </div>
            </main>

            <!-- Z-ACTION -->
            <footer v-if="!isLoading && !isError && !isEmpty" class="sys105-z-action">
                <p class="sys105-action-hint">{{ t('SYS105_HINT') }}</p>
                <div v-if="showSaveOrCancel" class="sys105-actions">
                    <button
                        class="sys105-btn sys105-btn--outline"
                        type="button"
                        :disabled="isSaving"
                        @click="handleCancel"
                    >
                        {{ t('SYS105_CANCEL') }}
                    </button>
                    <button
                        class="sys105-btn sys105-btn--primary"
                        type="button"
                        :disabled="isSaving || !canSave"
                        @click="handleSave"
                    >
                        <span v-if="isSaving" class="sys105-btn-spinner"></span>
                        {{ isSaving ? t('SYS105_LOADING') : t('SYS105_SAVE') }}
                    </button>
                </div>
            </footer>
        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import {onMounted} from 'vue'
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import {
    asOf,
    availablePeriods,
    canSave,
    currentPeriodId,
    currentPeriodLabel,
    dataStatusLabel,
    errors,
    getStateLabel,
    isError,
    isEmpty,
    isLoading,
    isSaved,
    isSaving,
    loadData,
    normalizedDataStatus,
    onCancel,
    onPeriodChange,
    onRetry,
    onSave,
    periodAsOf,
    periodLabel,
    showSaveOrCancel,
    t,
} from './sys105.vm'

async function handleSave() {
    await onSave()
}

function handleCancel() {
    onCancel()
}

onMounted(() => {
    loadData()
})
</script>

<style scoped src="./sys105.style.css"></style>
