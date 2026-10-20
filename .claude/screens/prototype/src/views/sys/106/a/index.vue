<template>
    <screen-template>
        <div class="sys106">
            <!-- Z-CMD -->
            <header class="sys106-z-cmd">
                <div class="sys106-header-left">
                    <h1 class="sys106-screen-title">{{ t('SYS106_TITLE') }}</h1>
                    <p class="sys106-screen-subtitle">{{ t('SYS106_SUBTITLE') }}</p>
                </div>
                <div class="sys106-header-right">
                    <div v-if="showSaveOrCancel" class="sys106-actions">
                        <button
                            class="sys106-btn sys106-btn--outline"
                            type="button"
                            :disabled="isSaving"
                            @click="handleCancel"
                        >
                            {{ t('SYS106_CANCEL') }}
                        </button>
                        <button
                            class="sys106-btn sys106-btn--primary"
                            type="button"
                            :disabled="isSaving || !canSave"
                            @click="handleSave"
                        >
                            <span v-if="isSaving" class="sys106-btn-spinner"></span>
                            {{ isSaving ? t('SYS106_LOADING') : t('SYS106_SAVE') }}
                        </button>
                    </div>
                </div>
            </header>

            <!-- Z-WORK -->
            <main class="sys106-z-work">
                <div
                    v-if="isLoading"
                    class="sys106-loading"
                    role="status"
                    :aria-label="t('SYS106_LOADING')"
                >
                    <div class="sys106-skeleton-card"></div>
                </div>

                <div v-else-if="isError" class="sys106-error-state" role="alert">
                    <span class="sys106-error-icon" aria-hidden="true">⚠</span>
                    <p class="sys106-error-message">{{ getStateLabel }}</p>
                    <button class="sys106-btn sys106-btn--primary" type="button" @click="onRetry">
                        {{ t('SYS106_RETRY') }}
                    </button>
                </div>

                <div v-else class="sys106-content">
                    <transition name="sys106-toast">
                        <div v-if="isSaved" class="sys106-toast sys106-toast--success" role="status">
                            ✓ {{ t('SYS106_SAVED') }}
                            <span class="sys106-toast__sub">{{ t('SYS106_BROADCAST') }}</span>
                        </div>
                    </transition>

                    <!-- Section 1: locale identity (read-only ở MVP) -->
                    <section class="sys106-section" aria-labelledby="identity-heading">
                        <h2 id="identity-heading" class="sys106-section-title">
                            {{ t('SYS106_SECTION_IDENTITY') }}
                        </h2>

                        <dl class="sys106-deflist">
                            <div class="sys106-deflist__row">
                                <dt>
                                    {{ t('SYS106_LOCALE') }}
                                    <span class="sys106-lock-tag">{{ t('SYS106_LOCKED') }}</span>
                                </dt>
                                <dd>{{ form.locale }}</dd>
                            </div>
                            <div class="sys106-deflist__row">
                                <dt>
                                    {{ t('SYS106_LANGUAGE') }}
                                    <span class="sys106-lock-tag">{{ t('SYS106_LOCKED') }}</span>
                                </dt>
                                <dd>{{ form.language }}</dd>
                            </div>
                            <div class="sys106-deflist__row">
                                <dt>
                                    {{ t('SYS106_DATE_FORMAT') }}
                                    <span class="sys106-lock-tag">{{ t('SYS106_LOCKED') }}</span>
                                </dt>
                                <dd>{{ form.dateFormat }}</dd>
                            </div>
                        </dl>
                    </section>

                    <!-- Section 2: number format -->
                    <section class="sys106-section" aria-labelledby="number-heading">
                        <h2 id="number-heading" class="sys106-section-title">
                            {{ t('SYS106_SECTION_NUMBER') }}
                        </h2>

                        <div class="sys106-field">
                            <label class="sys106-label" for="sys106-number-format">
                                {{ t('SYS106_NUMBER_FORMAT') }}
                            </label>
                            <input
                                id="sys106-number-format"
                                class="sys106-input"
                                type="text"
                                v-model="form.numberFormat"
                                :disabled="isSaving"
                                @input="onFieldChange"
                            />
                        </div>

                        <div class="sys106-grid">
                            <div class="sys106-field">
                                <label class="sys106-label" for="sys106-thousands">
                                    {{ t('SYS106_THOUSANDS') }}
                                </label>
                                <select
                                    id="sys106-thousands"
                                    class="sys106-input"
                                    :value="thousandsSeparator"
                                    :disabled="isSaving"
                                    @change="onThousandsChange(($event.target as HTMLSelectElement).value)"
                                >
                                    <option v-for="opt in THOUSANDS_OPTIONS" :key="opt" :value="opt">
                                        {{ opt }}
                                    </option>
                                </select>
                            </div>

                            <div class="sys106-field">
                                <label class="sys106-label" for="sys106-decimal">
                                    {{ t('SYS106_DECIMAL') }}
                                </label>
                                <select
                                    id="sys106-decimal"
                                    class="sys106-input"
                                    :value="decimalSeparator"
                                    :disabled="isSaving"
                                    @change="onDecimalChange(($event.target as HTMLSelectElement).value)"
                                >
                                    <option v-for="opt in DECIMAL_OPTIONS" :key="opt" :value="opt">
                                        {{ opt }}
                                    </option>
                                </select>
                            </div>
                        </div>

                        <label class="sys106-check">
                            <input
                                type="checkbox"
                                :checked="showDecimal"
                                :disabled="isSaving"
                                @change="onShowDecimalChange(($event.target as HTMLInputElement).checked)"
                            />
                            <span>{{ t('SYS106_SHOW_DECIMAL') }}</span>
                        </label>

                        <p v-if="errorFor('separators')" class="sys106-form-error" role="alert">
                            {{ errorFor('separators') }}
                        </p>
                        <p v-if="errorFor('numberFormat')" class="sys106-form-error" role="alert">
                            {{ errorFor('numberFormat') }}
                        </p>
                    </section>

                    <!-- Section 3: currency -->
                    <section class="sys106-section" aria-labelledby="currency-heading">
                        <h2 id="currency-heading" class="sys106-section-title">
                            {{ t('SYS106_SECTION_CURRENCY') }}
                        </h2>

                        <div class="sys106-grid">
                            <div class="sys106-field">
                                <label class="sys106-label" for="sys106-symbol">
                                    {{ t('SYS106_CURRENCY_SYMBOL') }}
                                </label>
                                <input
                                    id="sys106-symbol"
                                    class="sys106-input"
                                    type="text"
                                    v-model="form.currencySymbol"
                                    :disabled="isSaving"
                                    @input="onFieldChange"
                                />
                                <p v-if="errorFor('currencySymbol')" class="sys106-form-error" role="alert">
                                    {{ errorFor('currencySymbol') }}
                                </p>
                            </div>

                            <div class="sys106-field">
                                <label class="sys106-label" for="sys106-code">
                                    {{ t('SYS106_CURRENCY_CODE') }}
                                </label>
                                <input
                                    id="sys106-code"
                                    class="sys106-input sys106-input--code"
                                    type="text"
                                    maxlength="3"
                                    v-model="form.currencyCode"
                                    :disabled="isSaving"
                                    @input="onFieldChange"
                                />
                                <p v-if="errorFor('currencyCode')" class="sys106-form-error" role="alert">
                                    {{ errorFor('currencyCode') }}
                                </p>
                            </div>
                        </div>
                    </section>

                    <!-- Z-AUX: live preview -->
                    <section class="sys106-section" aria-labelledby="preview-heading">
                        <h2 id="preview-heading" class="sys106-section-title">
                            {{ t('SYS106_SECTION_PREVIEW') }}
                        </h2>
                        <dl class="sys106-preview">
                            <div class="sys106-preview__row">
                                <dt>{{ t('SYS106_PREVIEW_NUMBER') }}</dt>
                                <dd>{{ previewNumber }}</dd>
                            </div>
                            <div class="sys106-preview__row">
                                <dt>{{ t('SYS106_PREVIEW_DATE') }}</dt>
                                <dd>{{ previewDate }}</dd>
                            </div>
                            <div class="sys106-preview__row">
                                <dt>{{ t('SYS106_PREVIEW_CURRENCY') }}</dt>
                                <dd>{{ previewCurrency }}</dd>
                            </div>
                        </dl>
                    </section>
                </div>
            </main>

            <!-- Z-ACTION -->
            <footer v-if="!isLoading && !isError" class="sys106-z-action">
                <p class="sys106-action-hint">{{ t('SYS106_HINT') }}</p>
                <div v-if="showSaveOrCancel" class="sys106-actions">
                    <button
                        class="sys106-btn sys106-btn--outline"
                        type="button"
                        :disabled="isSaving"
                        @click="handleCancel"
                    >
                        {{ t('SYS106_CANCEL') }}
                    </button>
                    <button
                        class="sys106-btn sys106-btn--primary"
                        type="button"
                        :disabled="isSaving || !canSave"
                        @click="handleSave"
                    >
                        <span v-if="isSaving" class="sys106-btn-spinner"></span>
                        {{ isSaving ? t('SYS106_LOADING') : t('SYS106_SAVE') }}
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
    canSave,
    DECIMAL_OPTIONS,
    decimalSeparator,
    errorFor,
    form,
    getStateLabel,
    isError,
    isLoading,
    isSaved,
    isSaving,
    loadData,
    onCancel,
    onDecimalChange,
    onFieldChange,
    onRetry,
    onSave,
    onShowDecimalChange,
    onThousandsChange,
    previewCurrency,
    previewDate,
    previewNumber,
    showDecimal,
    showSaveOrCancel,
    t,
    THOUSANDS_OPTIONS,
    thousandsSeparator,
} from './sys106.vm'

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

<style scoped src="./sys106.style.css"></style>
