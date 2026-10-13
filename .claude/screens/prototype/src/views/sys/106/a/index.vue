<template>
    <screen-template>
        <div class="sys106">
            <!-- Header -->
            <header class="screen-header">
                <h1 class="screen-title">{{ t('SYS106_1') }}</h1>
            </header>

            <!-- Breadcrumb -->
            <nav class="sys106-breadcrumb">
                <a href="#">{{ t('SYS106_2') }}</a>
                <span>/</span>
                <a href="#">{{ t('SYS106_3') }}</a>
                <span>/</span>
                <span>{{ t('SYS106_4') }}</span>
            </nav>

            <!-- Error Banner -->
            <div :class="{ visible: errorBannerVisible }" class="sys106-error-banner">
                <span class="sys106-error-banner__text">{{ errorText }}</span>
            </div>

            <!-- Z-CMD -->
            <div class="sys106-cmd-bar">
                <button
                    :disabled="!hasChanges"
                    class="sys106-btn sys106-btn--primary"
                    type="button"
                    @click="handleSave"
                >
                    {{ t('SYS106_24') }}
                </button>
                <button
                    :disabled="!hasChanges"
                    class="sys106-btn sys106-btn--outline"
                    type="button"
                    @click="handleCancel"
                >
                    {{ t('SYS106_25') }}
                </button>
            </div>

            <div class="sys106-settings-layout">
                <!-- Settings Form -->
                <div class="sys106-settings-form">
                    <!-- Section 1: Locale Identity -->
                    <div class="sys106-settings-card">
                        <div class="sys106-settings-section">
                            <div class="sys106-settings-section__title">{{ t('SYS106_5') }}</div>
                            <div class="sys106-form-row">
                                <div class="sys106-form-group">
                                    <label class="sys106-form-label">{{ t('SYS106_6') }}</label>
                                    <select v-model="formData.localeId" class="sys106-form-select"
                                            @change="onFieldChange">
                                        <option value="vi-VN">vi-VN</option>
                                        <option value="en-US">en-US</option>
                                    </select>
                                </div>
                                <div class="sys106-form-group">
                                    <label class="sys106-form-label">{{ t('SYS106_7') }}</label>
                                    <div class="sys106-form-display">{{ formData.language }}</div>
                                </div>
                            </div>
                            <div class="sys106-form-row">
                                <div class="sys106-form-group">
                                    <label class="sys106-form-label">{{ t('SYS106_8') }}</label>
                                    <div class="sys106-form-display">{{ formData.country }}</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Section 2: Date Format -->
                    <div class="sys106-settings-card">
                        <div class="sys106-settings-section">
                            <div class="sys106-settings-section__title">{{ t('SYS106_11') }}</div>
                            <div class="sys106-form-row">
                                <div class="sys106-form-group">
                                    <label class="sys106-form-label">{{ t('SYS106_12') }}</label>
                                    <select v-model="formData.dateFormat.pattern" class="sys106-form-select"
                                            @change="onFieldChange">
                                        <option value="dd/MM/yyyy">dd/MM/yyyy</option>
                                        <option value="MM/dd/yyyy">MM/dd/yyyy</option>
                                        <option value="yyyy-MM-dd">yyyy-MM-dd</option>
                                    </select>
                                </div>
                                <div class="sys106-form-group">
                                    <label class="sys106-form-label">{{ t('SYS106_13') }}</label>
                                    <div class="sys106-example-display">{{ dateExample }}</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Section 3: Number Format -->
                    <div class="sys106-settings-card">
                        <div class="sys106-settings-section">
                            <div class="sys106-settings-section__title">{{ t('SYS106_14') }}</div>
                            <div class="sys106-form-row">
                                <div class="sys106-form-group">
                                    <label class="sys106-form-label">{{ t('SYS106_15') }}</label>
                                    <select v-model="formData.decimalSeparator" class="sys106-form-select"
                                            @change="onFieldChange">
                                        <option value=",">{{ t('SYS106_30') }}</option>
                                        <option value=".">{{ t('SYS106_31') }}</option>
                                    </select>
                                </div>
                                <div class="sys106-form-group">
                                    <label class="sys106-form-label">{{ t('SYS106_16') }}</label>
                                    <select v-model="formData.thousandSeparator" class="sys106-form-select"
                                            @change="onFieldChange">
                                        <option value=".">{{ t('SYS106_31') }}</option>
                                        <option value=",">{{ t('SYS106_30') }}</option>
                                        <option value=" ">{{ t('SYS106_32') }}</option>
                                    </select>
                                </div>
                            </div>
                            <div :class="{ visible: separatorWarning }" class="sys106-warning-message">
                                {{ t('SYS106_26') }}
                            </div>
                            <div class="sys106-form-row">
                                <div class="sys106-form-group">
                                    <label class="sys106-form-label">{{ t('SYS106_17') }}</label>
                                    <div class="sys106-example-display">{{ numberExample }}</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Section 4: Currency Format -->
                    <div class="sys106-settings-card">
                        <div class="sys106-settings-section">
                            <div class="sys106-settings-section__title">{{ t('SYS106_18') }}</div>
                            <div class="sys106-form-row">
                                <div class="sys106-form-group">
                                    <label class="sys106-form-label">{{ t('SYS106_19') }}</label>
                                    <input
                                        v-model="formData.currencySymbol"
                                        class="sys106-form-input"
                                        maxlength="3"
                                        type="text"
                                        @input="onFieldChange"
                                    />
                                </div>
                                <div class="sys106-form-group">
                                    <label class="sys106-form-label">{{ t('SYS106_20') }}</label>
                                    <select v-model="formData.symbolPosition" class="sys106-form-select"
                                            @change="onFieldChange">
                                        <option value="before">{{ t('SYS106_33') }}</option>
                                        <option value="after">{{ t('SYS106_34') }}</option>
                                    </select>
                                </div>
                            </div>
                            <div class="sys106-form-row">
                                <div class="sys106-form-group">
                                    <label class="sys106-form-label">{{ t('SYS106_21') }}</label>
                                    <select v-model.number="formData.decimalPlaces" class="sys106-form-select"
                                            @change="onFieldChange">
                                        <option :value="0">0</option>
                                        <option :value="2">2</option>
                                        <option :value="3">3</option>
                                    </select>
                                </div>
                                <div class="sys106-form-group">
                                    <label class="sys106-form-label">{{ t('SYS106_22') }}</label>
                                    <div class="sys106-example-display">{{ currencyExample }}</div>
                                </div>
                            </div>
                            <div :class="{ visible: symbolWarning }" class="sys106-warning-message">
                                {{ t('SYS106_27') }}
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Preview Panel -->
                <div class="sys106-preview-panel">
                    <div class="sys106-preview-card">
                        <div class="sys106-preview-header">
                            <div class="sys106-preview-title">{{ t('SYS106_23') }}</div>
                        </div>
                        <div class="sys106-preview-body">
                            <div class="sys106-preview-row">
                                <span class="sys106-preview-label">{{ t('SYS106_14') }}</span>
                                <span class="sys106-preview-value">{{ previewNumber }}</span>
                            </div>
                            <div class="sys106-preview-row">
                                <span class="sys106-preview-label">{{ t('SYS106_11') }}</span>
                                <span class="sys106-preview-value">{{ previewDate }}</span>
                            </div>
                            <div class="sys106-preview-row">
                                <span class="sys106-preview-label">{{ t('SYS106_18') }}</span>
                                <span class="sys106-preview-value">{{ previewCurrency }}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Toast -->
            <div :class="{ visible: toastVisible }" class="sys106-toast">{{ t('SYS106_28') }}</div>
        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import {onMounted} from 'vue'
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import {
    cancel,
    currencyExample,
    dateExample,
    errorBannerVisible,
    errorText,
    formData,
    hasChanges,
    loadLocale,
    numberExample,
    onFieldChange,
    previewCurrency,
    previewDate,
    previewNumber,
    save,
    separatorWarning,
    symbolWarning,
    t,
    toastVisible,
} from './sys106.vm'

async function handleSave() {
    await save()
}

function handleCancel() {
    cancel()
}

onMounted(() => {
    loadLocale()
})
</script>

<style scoped src="./sys106.style.css"></style>
