<template>
    <screen-template>
        <div class="sys101">
            <!-- Z-CMD -->
            <header class="sys101-z-cmd">
                <div class="sys101-header-left">
                    <h1 class="sys101-screen-title">{{ t('SYS101_TITLE') }}</h1>
                    <p class="sys101-screen-subtitle">{{ t('SYS101_SUBTITLE') }}</p>
                </div>
                <div class="sys101-header-right">
                    <div v-if="showSaveOrCancel" class="sys101-actions">
                        <button
                            class="sys101-btn sys101-btn--outline"
                            type="button"
                            :disabled="isSaving"
                            @click="handleCancel"
                        >
                            {{ t('SYS101_CANCEL') }}
                        </button>
                        <button
                            class="sys101-btn sys101-btn--primary"
                            type="button"
                            :disabled="isSaving || !canSave"
                            @click="handleSave"
                        >
                            <span v-if="isSaving" class="sys101-btn-spinner"></span>
                            {{ isSaving ? t('SYS101_LOADING') : t('SYS101_SAVE') }}
                        </button>
                    </div>
                </div>
            </header>

            <!-- Z-WORK -->
            <main class="sys101-z-work">
                <div
                    v-if="isLoading"
                    class="sys101-loading"
                    role="status"
                    :aria-label="t('SYS101_LOADING')"
                >
                    <div class="sys101-skeleton-card"></div>
                </div>

                <div v-else-if="isError" class="sys101-error-state" role="alert">
                    <span class="sys101-error-icon" aria-hidden="true">⚠</span>
                    <p class="sys101-error-message">{{ getStateLabel }}</p>
                    <button class="sys101-btn sys101-btn--primary" type="button" @click="onRetry">
                        {{ t('SYS101_RETRY') }}
                    </button>
                </div>

                <div v-else class="sys101-content">
                    <transition name="sys101-toast">
                        <div v-if="isSaved" class="sys101-toast sys101-toast--success" role="status">
                            ✓ {{ t('SYS101_SAVED') }}
                            <span class="sys101-toast__sub">{{ t('SYS101_BROADCAST') }}</span>
                        </div>
                    </transition>

                    <!-- Z-AUX: status strip (6 capability) -->
                    <section class="sys101-section" aria-labelledby="status-heading">
                        <h2 id="status-heading" class="sys101-section-title">
                            {{ t('SYS101_SECTION_STATUS') }}
                        </h2>

                        <div class="sys101-tiles" :aria-busy="statusLoading">
                            <button
                                v-for="tile in tiles"
                                :key="tile.key"
                                type="button"
                                class="sys101-tile"
                                :class="{'sys101-tile--unavailable': tile.unavailable}"
                                :disabled="!tile.targetScreen"
                                @click="navigateTo(tile.targetScreen)"
                            >
                                <span class="sys101-tile__label">{{ tile.label }}</span>
                                <span class="sys101-tile__value">{{ tile.value }}</span>
                                <span v-if="tile.detail" class="sys101-tile__detail">{{ tile.detail }}</span>
                                <span class="sys101-tile__target">{{ tile.targetScreen }}</span>
                            </button>
                        </div>
                    </section>

                    <!-- Section 1: legal identity -->
                    <section class="sys101-section" aria-labelledby="identity-heading">
                        <h2 id="identity-heading" class="sys101-section-title">
                            {{ t('SYS101_SECTION_IDENTITY') }}
                        </h2>

                        <div class="sys101-form-grid">
                            <div class="sys101-field sys101-field--span2">
                                <label class="sys101-label" for="sys101-name">
                                    {{ t('SYS101_NAME') }} <span class="sys101-required">*</span>
                                </label>
                                <input
                                    id="sys101-name"
                                    v-model="form.name"
                                    class="sys101-input"
                                    :class="{'sys101-input--error': errorFor('name')}"
                                    type="text"
                                    maxlength="200"
                                    :disabled="isSaving"
                                    @input="onFieldChange"
                                />
                                <p v-if="errorFor('name')" class="sys101-form-error" role="alert">
                                    {{ errorFor('name') }}
                                </p>
                            </div>

                            <div class="sys101-field">
                                <label class="sys101-label" for="sys101-tax-id">
                                    {{ t('SYS101_TAX_ID') }} <span class="sys101-required">*</span>
                                </label>
                                <input
                                    id="sys101-tax-id"
                                    v-model="form.taxId"
                                    class="sys101-input"
                                    :class="{'sys101-input--error': errorFor('taxId')}"
                                    type="text"
                                    maxlength="13"
                                    :disabled="isSaving"
                                    @input="onFieldChange"
                                />
                                <p v-if="errorFor('taxId')" class="sys101-form-error" role="alert">
                                    {{ errorFor('taxId') }}
                                </p>
                            </div>

                            <div class="sys101-field">
                                <label class="sys101-label" for="sys101-entity-type">
                                    {{ t('SYS101_ENTITY_TYPE') }}
                                </label>
                                <select
                                    id="sys101-entity-type"
                                    v-model="form.entityType"
                                    class="sys101-input"
                                    :disabled="isSaving"
                                    @change="onFieldChange"
                                >
                                    <option v-for="opt in ENTITY_TYPE_OPTIONS" :key="opt.value" :value="opt.value">
                                        {{ opt.label }}
                                    </option>
                                </select>
                                <p class="sys101-hint">{{ t('SYS101_GAP_ENTITY_TYPE') }}</p>
                            </div>

                            <div class="sys101-field sys101-field--span2">
                                <label class="sys101-label" for="sys101-address">
                                    {{ t('SYS101_ADDRESS') }}
                                </label>
                                <input
                                    id="sys101-address"
                                    v-model="form.address"
                                    class="sys101-input"
                                    type="text"
                                    :disabled="isSaving"
                                    @input="onFieldChange"
                                />
                            </div>
                        </div>
                    </section>

                    <!-- Section 2: reporting regime -->
                    <section class="sys101-section" aria-labelledby="regime-heading">
                        <h2 id="regime-heading" class="sys101-section-title">
                            {{ t('SYS101_SECTION_REGIME') }}
                        </h2>

                        <div class="sys101-form-grid">
                            <div class="sys101-field">
                                <label class="sys101-label" for="sys101-circular">
                                    {{ t('SYS101_CIRCULAR') }}
                                </label>
                                <select
                                    id="sys101-circular"
                                    class="sys101-input"
                                    :value="form.bctcCircular"
                                    :disabled="isSaving"
                                    @change="onCircularChange(($event.target as HTMLSelectElement).value)"
                                >
                                    <option v-for="opt in CIRCULAR_OPTIONS" :key="opt.value" :value="opt.value">
                                        {{ opt.label }}
                                    </option>
                                </select>
                            </div>

                            <div class="sys101-field">
                                <label class="sys101-label" for="sys101-fiscal-month">
                                    {{ t('SYS101_FISCAL_MONTH') }}
                                </label>
                                <select
                                    id="sys101-fiscal-month"
                                    v-model.number="form.fiscalYearStartMonth"
                                    class="sys101-input"
                                    :disabled="isSaving"
                                    @change="onFieldChange"
                                >
                                    <option
                                        v-for="opt in FISCAL_MONTH_OPTIONS"
                                        :key="opt.value"
                                        :value="Number(opt.value)"
                                    >
                                        {{ opt.label }}
                                    </option>
                                </select>
                                <p v-if="errorFor('fiscalYearStartMonth')" class="sys101-form-error" role="alert">
                                    {{ errorFor('fiscalYearStartMonth') }}
                                </p>
                            </div>
                        </div>
                    </section>

                    <!-- Section 3: industry -->
                    <section class="sys101-section" aria-labelledby="industry-heading">
                        <h2 id="industry-heading" class="sys101-section-title">
                            {{ t('SYS101_SECTION_INDUSTRY') }}
                        </h2>

                        <div class="sys101-form-grid">
                            <div class="sys101-field">
                                <label class="sys101-label" for="sys101-industry-code">
                                    {{ t('SYS101_INDUSTRY_CODE') }}
                                </label>
                                <input
                                    id="sys101-industry-code"
                                    v-model="form.industryCode"
                                    class="sys101-input"
                                    :class="{'sys101-input--error': errorFor('industryCode')}"
                                    type="text"
                                    maxlength="5"
                                    :disabled="isSaving"
                                    @input="onFieldChange"
                                />
                                <p v-if="errorFor('industryCode')" class="sys101-form-error" role="alert">
                                    {{ errorFor('industryCode') }}
                                </p>
                            </div>

                            <div class="sys101-field">
                                <label class="sys101-label" for="sys101-industry-label">
                                    {{ t('SYS101_INDUSTRY_LABEL') }}
                                </label>
                                <input
                                    id="sys101-industry-label"
                                    v-model="form.industryLabel"
                                    class="sys101-input"
                                    type="text"
                                    :disabled="isSaving"
                                    @input="onFieldChange"
                                />
                            </div>
                        </div>
                    </section>
                </div>
            </main>

            <!-- Z-ACTION -->
            <footer v-if="!isLoading && !isError" class="sys101-z-action">
                <p class="sys101-action-hint">{{ t('SYS101_HINT') }}</p>
                <div v-if="showSaveOrCancel" class="sys101-actions">
                    <button
                        class="sys101-btn sys101-btn--outline"
                        type="button"
                        :disabled="isSaving"
                        @click="handleCancel"
                    >
                        {{ t('SYS101_CANCEL') }}
                    </button>
                    <button
                        class="sys101-btn sys101-btn--primary"
                        type="button"
                        :disabled="isSaving || !canSave"
                        @click="handleSave"
                    >
                        <span v-if="isSaving" class="sys101-btn-spinner"></span>
                        {{ isSaving ? t('SYS101_LOADING') : t('SYS101_SAVE') }}
                    </button>
                </div>
            </footer>

            <!-- Z-AUX: modal xác nhận đổi chế độ BCTC (BR-SYS101-02) -->
            <div v-if="circularConfirmOpen" class="sys101-modal-backdrop" @click.self="cancelCircularChange">
                <div class="sys101-modal" role="dialog" aria-modal="true" :aria-label="t('SYS101_CONFIRM_TITLE')">
                    <h2 class="sys101-modal__title">{{ t('SYS101_CONFIRM_TITLE') }}</h2>
                    <p class="sys101-modal__body">{{ t('SYS101_CONFIRM_BODY') }}</p>
                    <div class="sys101-modal__actions">
                        <button
                            class="sys101-btn sys101-btn--outline"
                            type="button"
                            @click="cancelCircularChange"
                        >
                            {{ t('SYS101_CONFIRM_CANCEL') }}
                        </button>
                        <button
                            class="sys101-btn sys101-btn--primary"
                            type="button"
                            @click="confirmCircularChange"
                        >
                            {{ t('SYS101_CONFIRM_ACCEPT') }}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import {onMounted} from 'vue'
import {useRouter} from 'vue-router'
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import {
    canSave,
    CIRCULAR_OPTIONS,
    cancelCircularChange,
    circularConfirmOpen,
    confirmCircularChange,
    ENTITY_TYPE_OPTIONS,
    errorFor,
    FISCAL_MONTH_OPTIONS,
    form,
    getStateLabel,
    isError,
    isLoading,
    isSaved,
    isSaving,
    loadData,
    onCancel,
    onCircularChange,
    onFieldChange,
    onRetry,
    onSave,
    showSaveOrCancel,
    statusLoading,
    t,
    tiles,
} from './sys101.vm'

const router = useRouter()

/** Cross-link sang màn con (R-NAV-01/R-NAV-06) — không phải parent navigation. */
function navigateTo(screenId: string | null) {
    if (!screenId) return
    const path = `/view/sys/${screenId.replace('SYS-', '')}/a`
    router.push(path)
}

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

<style scoped src="./sys101.style.css"></style>
