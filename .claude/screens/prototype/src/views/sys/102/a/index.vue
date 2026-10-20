<template>
    <screen-template>
        <div class="sys102">
            <!-- Z-CMD -->
            <header class="sys102-z-cmd">
                <div class="sys102-header-left">
                    <h1 class="sys102-screen-title">{{ t('SYS102_TITLE') }}</h1>
                    <p class="sys102-screen-subtitle">{{ t('SYS102_SUBTITLE') }}</p>
                </div>
                <div class="sys102-header-right">
                    <div v-if="showSaveOrCancel" class="sys102-actions">
                        <button
                            class="sys102-btn sys102-btn--outline"
                            type="button"
                            :disabled="isSaving"
                            @click="handleCancel"
                        >
                            {{ t('SYS102_CANCEL') }}
                        </button>
                        <button
                            class="sys102-btn sys102-btn--primary"
                            type="button"
                            :disabled="isSaving || !canSave"
                            @click="handleSave"
                        >
                            <span v-if="isSaving" class="sys102-btn-spinner"></span>
                            {{ isSaving ? t('SYS102_LOADING') : t('SYS102_SAVE') }}
                        </button>
                    </div>
                </div>
            </header>

            <!-- Z-WORK -->
            <main class="sys102-z-work">
                <div
                    v-if="isLoading"
                    class="sys102-loading"
                    role="status"
                    :aria-label="t('SYS102_LOADING')"
                >
                    <div class="sys102-skeleton-card"></div>
                </div>

                <div v-else-if="isError && !ladder.length" class="sys102-error-state" role="alert">
                    <span class="sys102-error-icon" aria-hidden="true">⚠</span>
                    <p class="sys102-error-message">{{ getStateLabel }}</p>
                    <button class="sys102-btn sys102-btn--primary" type="button" @click="onRetry">
                        {{ t('SYS102_RETRY') }}
                    </button>
                </div>

                <div v-else class="sys102-content">
                    <transition name="sys102-toast">
                        <div v-if="isSaved" class="sys102-toast sys102-toast--success" role="status">
                            ✓ {{ t('SYS102_SAVED') }}
                        </div>
                    </transition>

                    <!-- Section 1: CIT ladder -->
                    <section class="sys102-section" aria-labelledby="ladder-heading">
                        <div class="sys102-section-head">
                            <h2 id="ladder-heading" class="sys102-section-title">
                                {{ t('SYS102_SECTION_LADDER') }}
                            </h2>
                            <button
                                class="sys102-btn sys102-btn--ghost"
                                type="button"
                                :disabled="isSaving"
                                @click="addYear"
                            >
                                + {{ t('SYS102_ADD_YEAR') }}
                            </button>
                        </div>

                        <table class="sys102-ladder">
                            <thead>
                                <tr>
                                    <th scope="col">{{ t('SYS102_COL_YEAR') }}</th>
                                    <th scope="col">{{ t('SYS102_COL_CIT') }}</th>
                                    <th scope="col">{{ t('SYS102_CURRENT') }}</th>
                                    <th scope="col"><span class="sys102-visually-hidden">—</span></th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr v-for="row in ladder" :key="row.year">
                                    <td>
                                        <input
                                            class="sys102-input sys102-input--year"
                                            type="number"
                                            v-model.number="row.year"
                                            :disabled="isSaving"
                                            @input="onFieldChange"
                                        />
                                    </td>
                                    <td>
                                        <input
                                            class="sys102-input sys102-input--cit"
                                            type="number"
                                            step="0.1"
                                            min="0"
                                            max="50"
                                            v-model.number="row.citPct"
                                            :disabled="isSaving"
                                            @input="onFieldChange"
                                        />
                                    </td>
                                    <td>
                                        <span v-if="row.current" class="sys102-badge">
                                            {{ t('SYS102_CURRENT') }}
                                        </span>
                                        <span v-else class="sys102-muted">—</span>
                                    </td>
                                    <td class="sys102-cell-actions">
                                        <button
                                            class="sys102-btn sys102-btn--ghost sys102-btn--danger"
                                            type="button"
                                            :disabled="isSaving || ladder.length <= 1"
                                            @click="removeYear(row.year)"
                                        >
                                            {{ t('SYS102_REMOVE_YEAR') }}
                                        </button>
                                    </td>
                                </tr>
                            </tbody>
                        </table>

                        <p v-if="errorFor('gap-2026') || fieldErrors.length" class="sys102-form-error" role="alert">
                            {{ fieldErrors.map(e => e.message).join(' · ') }}
                        </p>
                    </section>

                    <!-- Section 2: VAT reference (read-only) -->
                    <section class="sys102-section" aria-labelledby="vat-heading">
                        <h2 id="vat-heading" class="sys102-section-title">{{ t('SYS102_SECTION_VAT') }}</h2>
                        <dl class="sys102-deflist">
                            <div class="sys102-deflist__row">
                                <dt>{{ t('SYS102_VAT_METHOD') }}</dt>
                                <dd>{{ vatReference.method || '—' }}</dd>
                            </div>
                            <div class="sys102-deflist__row">
                                <dt>{{ t('SYS102_VAT_PERIOD') }}</dt>
                                <dd>{{ vatReference.filingPeriod || '—' }}</dd>
                            </div>
                        </dl>
                        <p class="sys102-hint">{{ t('SYS102_VAT_NOTE') }}</p>
                    </section>

                    <!-- Z-AUX: preview (1−T) -->
                    <section class="sys102-preview" aria-live="polite">
                        <span class="sys102-preview__label">{{ t('SYS102_PREVIEW_LABEL') }}</span>
                        <span class="sys102-preview__value">
                            {{ afterTaxFactor.toFixed(4) }}
                            <span class="sys102-preview__unit">{{ t('SYS102_PREVIEW_FACTOR') }}</span>
                        </span>
                    </section>
                </div>
            </main>

            <!-- Z-ACTION -->
            <footer v-if="!isLoading" class="sys102-z-action">
                <p class="sys102-action-hint">{{ t('SYS102_HINT') }}</p>
                <div v-if="showSaveOrCancel" class="sys102-actions">
                    <button
                        class="sys102-btn sys102-btn--outline"
                        type="button"
                        :disabled="isSaving"
                        @click="handleCancel"
                    >
                        {{ t('SYS102_CANCEL') }}
                    </button>
                    <button
                        class="sys102-btn sys102-btn--primary"
                        type="button"
                        :disabled="isSaving || !canSave"
                        @click="handleSave"
                    >
                        <span v-if="isSaving" class="sys102-btn-spinner"></span>
                        {{ isSaving ? t('SYS102_LOADING') : t('SYS102_SAVE') }}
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
    addYear,
    afterTaxFactor,
    canSave,
    errorFor,
    fieldErrors,
    getStateLabel,
    isError,
    isLoading,
    isSaved,
    isSaving,
    ladder,
    loadData,
    onCancel,
    onFieldChange,
    onRetry,
    onSave,
    removeYear,
    showSaveOrCancel,
    t,
    vatReference,
} from './sys102.vm'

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

<style scoped src="./sys102.style.css"></style>
