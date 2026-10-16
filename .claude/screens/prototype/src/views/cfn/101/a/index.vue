<template>
    <screen-template :title="t('screenName')" screen-id="CFN101A">

        <!-- Locked Banner — GOV-001 — §9 State: LOCKED -->
        <div v-if="isLocked" class="banner banner--warning">
            {{ t('CFN101_42') }}
        </div>

        <!-- Loading -->
        <div v-if="screenState === 'LOADING'" class="state-loading">
            {{ t('CFN101_24') }}
        </div>

        <!-- Error -->
        <div v-else-if="screenState === 'ERROR'" class="state-error">
            {{ t('CFN101_46') }}
        </div>

        <!-- WACC Form — Z-WORK — 3 cards per SPEC §4.3 wireframe -->
        <div v-else class="cfn101">

            <!-- Card 1: CAPM Parameters -->
            <div class="card">
                <div class="card__header">
                    <h2 class="card__title">{{ t('CFN101_5') }}</h2>
                    <span class="source-badge source-badge--damodaran">{{ t('CFN101_28') }}</span>
                </div>
                <div class="card__body">

                    <!-- Rf — §36A item #2 -->
                    <div class="form-group">
                        <label class="form-label">{{ t('CFN101_8') }}</label>
                        <div class="input-with-unit">
                            <input
                                v-model.number="inputs.laiSuatPhiRuiRo"
                                :class="{'form-input--error': getError('laiSuatPhiRuiRo')}"
                                :readonly="isLocked"
                                class="form-input"
                                max="30"
                                min="0"
                                step="0.01"
                                type="number"
                                @input="onInputChange('laiSuatPhiRuiRo')"
                            />
                            <span class="input-unit">{{ t('CFN101_9') }}</span>
                        </div>
                        <span class="form-hint">{{ t('CFN101_10') }}</span>
                        <span v-if="getError('laiSuatPhiRuiRo')" class="form-error">
                            {{ getError('laiSuatPhiRuiRo') }}
                        </span>
                    </div>

                    <!-- ERP — §36A item #3 -->
                    <div class="form-group">
                        <label class="form-label">{{ t('CFN101_11') }}</label>
                        <div class="input-with-unit">
                            <input
                                v-model.number="inputs.phanBuRuiRo"
                                :class="{'form-input--error': getError('phanBuRuiRo')}"
                                :readonly="isLocked"
                                class="form-input"
                                max="20"
                                min="0"
                                step="0.01"
                                type="number"
                                @input="onInputChange('phanBuRuiRo')"
                            />
                            <span class="input-unit">{{ t('CFN101_9') }}</span>
                        </div>
                        <span class="form-hint">{{ t('CFN101_12') }}</span>
                        <span v-if="getError('phanBuRuiRo')" class="form-error">
                            {{ getError('phanBuRuiRo') }}
                        </span>
                    </div>

                    <!-- Beta — §36A item #4 -->
                    <div class="form-group">
                        <label class="form-label">{{ t('CFN101_13') }}</label>
                        <div class="input-with-unit">
                            <input
                                v-model.number="inputs.beta"
                                :class="{
                                    'form-input--error': getError('beta'),
                                    'form-input--warning': betaWarning,
                                }"
                                :readonly="isLocked"
                                class="form-input"
                                max="5"
                                min="0"
                                step="0.01"
                                type="number"
                                @input="onInputChange('beta')"
                            />
                            <span class="input-unit"></span>
                        </div>
                        <span class="form-hint">{{ t('CFN101_14') }}</span>
                        <span v-if="betaWarning" class="form-warning">
                            {{ t('CFN101_27') }}
                        </span>
                        <span v-if="getError('beta')" class="form-error">
                            {{ getError('beta') }}
                        </span>
                    </div>
                </div>
            </div>

            <!-- Card 2: Capital Structure & Debt -->
            <div class="card">
                <div class="card__header">
                    <h2 class="card__title">{{ t('CFN101_6') }}</h2>
                </div>
                <div class="card__body">

                    <!-- D/V — §36A item #5 -->
                    <div class="form-group">
                        <label class="form-label">{{ t('CFN101_15') }}</label>
                        <div class="input-with-unit">
                            <input
                                v-model.number="inputs.tyLeNoVCSH"
                                :class="{'form-input--error': getError('tyLeNoVCSH')}"
                                :readonly="isLocked"
                                class="form-input"
                                max="80"
                                min="0"
                                step="0.1"
                                type="number"
                                @input="onInputChange('tyLeNoVCSH')"
                            />
                            <span class="input-unit">{{ t('CFN101_9') }}</span>
                        </div>
                        <span class="form-hint">{{ t('CFN101_16') }}</span>
                        <span v-if="getError('tyLeNoVCSH')" class="form-error">
                            {{ getError('tyLeNoVCSH') }}
                        </span>
                    </div>

                    <!-- Rd — §36A item #6 -->
                    <div class="form-group">
                        <label class="form-label">{{ t('CFN101_17') }}</label>
                        <div class="input-with-unit">
                            <input
                                v-model.number="inputs.chiPhiVayTruocThue"
                                :class="{'form-input--error': getError('chiPhiVayTruocThue')}"
                                :readonly="isLocked"
                                class="form-input"
                                max="30"
                                min="0"
                                step="0.01"
                                type="number"
                                @input="onInputChange('chiPhiVayTruocThue')"
                            />
                            <span class="input-unit">{{ t('CFN101_9') }}</span>
                        </div>
                        <span class="form-hint">{{ t('CFN101_18') }}</span>
                        <span v-if="getError('chiPhiVayTruocThue')" class="form-error">
                            {{ getError('chiPhiVayTruocThue') }}
                        </span>
                    </div>

                    <!-- Tax Rate — §36A item #7 — readonly from SYS-102 -->
                    <div class="form-group">
                        <label class="form-label">{{ t('CFN101_19') }}</label>
                        <div class="input-with-unit">
                            <input
                                v-model.number="inputs.thueSuatTNDN"
                                class="form-input form-input--readonly"
                                max="50"
                                min="0"
                                readonly
                                step="0.1"
                                type="number"
                            />
                            <span class="input-unit">{{ t('CFN101_9') }}</span>
                        </div>
                        <span class="form-hint">{{ t('CFN101_20') }}</span>
                    </div>
                </div>
            </div>

            <!-- Card 3: Auto-computed Results — §36A items #12, #13, #14 -->
            <div class="card card--results">
                <div class="card__header">
                    <h2 class="card__title">{{ t('CFN101_7') }}</h2>
                    <span class="card__subtitle">{{ t('CFN101_41') }}</span>
                </div>
                <div class="card__body">

                    <!-- Ke — §36A item #12 -->
                    <div class="result-row">
                        <div class="result-row__label">
                            {{ t('CFN101_21') }}
                            <span class="formula-tag">{{ t('CFN101_29') }}</span>
                        </div>
                        <div class="result-row__value">
                            {{ computedResults.chiPhiVonCoPhan.toFixed(2) }}{{ t('CFN101_9') }}
                        </div>
                    </div>

                    <!-- Kd after tax — §36A item #13 -->
                    <div class="result-row">
                        <div class="result-row__label">
                            {{ t('CFN101_22') }}
                            <span class="formula-tag">{{ t('CFN101_30') }}</span>
                        </div>
                        <div class="result-row__value">
                            {{ computedResults.chiPhiVaySauThue.toFixed(2) }}{{ t('CFN101_9') }}
                        </div>
                    </div>

                    <!-- WACC — §36A item #14 -->
                    <div class="result-row result-row--primary">
                        <div class="result-row__label">
                            {{ t('CFN101_23') }}
                            <span class="formula-tag">{{ t('CFN101_31') }}</span>
                        </div>
                        <div class="result-row__value result-row__value--large">
                            {{ computedResults.wacc.toFixed(2) }}{{ t('CFN101_9') }}
                        </div>
                    </div>

                    <!-- paramHash — §36A item #15 — GOV audit -->
                    <div class="result-row result-row--meta">
                        <div class="result-row__label">
                            {{ t('CFN101_43') }}
                        </div>
                        <div class="result-row__value result-row__value--mono">
                            {{ computedResults.paramHash }}
                        </div>
                    </div>
                </div>
            </div>

        </div>

        <!-- Z-CMD — Sticky bottom command bar per SPEC §4.3 wireframe -->
        <div class="cmd-bar cmd-bar--sticky">
            <div class="cmd-bar__left">
                <button class="btn btn--outline" @click="checkConnections">
                    {{ t('CFN101_4') }}
                </button>
            </div>
            <div class="cmd-bar__right">
                <button
                    :disabled="screenState === 'SAVING'"
                    class="btn btn--outline"
                    @click="cancelEdit"
                >
                    {{ t('CFN101_3') }}
                </button>
                <button
                    :disabled="screenState === 'SAVING' || isLocked"
                    class="btn btn--primary"
                    @click="saveWACC"
                >
                    {{ t('CFN101_2') }}
                </button>
            </div>
        </div>

        <!-- Toast -->
        <div v-if="showToast" :class="'toast--' + toastType" class="toast">
            {{ toastMessage }}
        </div>

    </screen-template>
</template>

<script lang="ts" setup>
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import {
    betaWarning,
    cancelEdit,
    checkConnections,
    computedResults,
    getError,
    inputs,
    isLocked,
    loadData,
    onInputChange,
    saveWACC,
    screenState,
    showToast,
    t,
    toastMessage,
    toastType,
} from './cfn101.vm'

import {onMounted} from 'vue'

onMounted(() => {
    loadData()
})
</script>

<style scoped src="./cfn101.style.css"></style>
