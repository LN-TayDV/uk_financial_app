<template>
    <screen-template>
        <div aria-labelledby="acc003-title" aria-modal="true" class="acc003-overlay" role="dialog"
             @keydown.esc="handleEsc">
            <div class="acc003-modal">
                <!-- Z-DLG-HEADER (now screen-header) -->
                <header class="screen-header acc003-modal__header">
                    <h1 id="acc003-title" class="screen-title">{{ t('ACC003_1') }}</h1>
                    <button aria-label="Close" class="acc003-modal__close" type="button" @click="handleClose">
                        <span aria-hidden="true">&#x2715;</span>
                    </button>
                </header>

                <!-- Z-DLG-BODY -->
                <div class="acc003-modal__body">
                    <!-- IDLE: Form -->
                    <div v-if="modalState === 'IDLE' || modalState === 'ERROR'">
                        <!-- Format selection -->
                        <div class="acc003-form-group">
                            <label class="acc003-form-label">{{ t('ACC003_2') }}</label>
                            <div class="acc003-radio-group" role="radiogroup">
                                <div class="acc003-radio-item">
                                    <input id="format-pdf" v-model="selectedFormat" type="radio" value="PDF"/>
                                    <label for="format-pdf">{{ t('ACC003_3') }}</label>
                                </div>
                                <div class="acc003-radio-item">
                                    <input id="format-excel" v-model="selectedFormat" type="radio" value="EXCEL"/>
                                    <label for="format-excel">{{ t('ACC003_4') }}</label>
                                </div>
                                <div class="acc003-radio-item">
                                    <input id="format-csv" v-model="selectedFormat" type="radio" value="CSV"/>
                                    <label for="format-csv">{{ t('ACC003_5') }}</label>
                                </div>
                                <div class="acc003-radio-item">
                                    <input id="format-json" v-model="selectedFormat" type="radio" value="JSON"/>
                                    <label for="format-json">{{ t('ACC003_6') }}</label>
                                </div>
                            </div>
                        </div>

                        <!-- Date range -->
                        <div class="acc003-form-group">
                            <label class="acc003-form-label">{{ t('ACC003_7') }}</label>
                            <div class="acc003-date-range">
                                <div>
                                    <label class="acc003-form-label"
                                           style="font-size:11px;font-weight:500;color:var(--uk-app-text-muted);margin-bottom:4px;display:block">
                                        {{ t('ACC003_8') }}
                                    </label>
                                    <input v-model="dateFrom" class="acc003-date-input" type="date"
                                           @change="onDateChange"/>
                                </div>
                                <div>
                                    <label class="acc003-form-label"
                                           style="font-size:11px;font-weight:500;color:var(--uk-app-text-muted);margin-bottom:4px;display:block">
                                        {{ t('ACC003_9') }}
                                    </label>
                                    <input v-model="dateTo" class="acc003-date-input" type="date"
                                           @change="onDateChange"/>
                                </div>
                            </div>
                            <div :class="{ visible: dateError }" class="acc003-date-error">{{ t('ACC003_11') }}</div>
                        </div>

                        <!-- Record estimate -->
                        <div class="acc003-record-estimate">{{ recordEstimate }}</div>
                    </div>

                    <!-- GENERATING state -->
                    <div v-if="modalState === 'GENERATING'" class="acc003-generating">
                        <div class="acc003-spinner"></div>
                        <div class="acc003-generating__text">{{ t('ACC003_23') }}</div>
                    </div>

                    <!-- SUCCESS state -->
                    <div v-if="modalState === 'SUCCESS'" class="acc003-success">
                        <div class="acc003-success__icon">&#x2714;</div>
                        <div class="acc003-form-label">{{ t('ACC003_17') }}</div>
                        <div v-if="exportResult" class="acc003-file-info">
                            <div class="acc003-file-info__name">{{ exportResult.fileName }}</div>
                            <div class="acc003-file-info__meta">{{ exportResult.recordCount }} {{ t('ACC003_40') }}</div>
                            <div class="acc003-expiry-notice">{{ t('ACC003_19') }}</div>
                        </div>
                    </div>

                    <!-- ERROR state -->
                    <div v-if="modalState === 'ERROR'" class="acc003-error">
                        <div class="acc003-error__icon">&#x26A0;</div>
                        <div class="acc003-error__message">{{ errorMessage || t('ACC003_20') }}</div>
                        <button class="acc003-btn acc003-btn--outline" type="button" @click="retry">
                            {{ t('ACC003_39') }}
                        </button>
                    </div>
                </div>

                <!-- Z-DLG-CMD -->
                <div class="acc003-modal__footer">
                    <button class="acc003-btn acc003-btn--outline" type="button" @click="handleClose">
                        {{ t('ACC003_15') }}
                    </button>
                    <button
                        v-if="modalState === 'IDLE' || modalState === 'ERROR'"
                        class="acc003-btn acc003-btn--primary"
                        type="button"
                        @click="handleExport"
                    >
                        {{ t('ACC003_14') }}
                    </button>
                    <button
                        v-if="modalState === 'SUCCESS'"
                        class="acc003-btn acc003-btn--primary"
                        type="button"
                        @click="downloadFile"
                    >
                        {{ t('ACC003_16') }}
                    </button>
                </div>
            </div>
        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import {onMounted, onUnmounted} from 'vue'
import {
    close,
    dateError,
    dateFrom,
    dateTo,
    downloadFile,
    errorMessage,
    exportResult,
    modalState,
    onDateChange,
    recordEstimate,
    retry,
    selectedFormat,
    startExport,
    t,
} from './acc003.vm'

const emit = defineEmits<{
    (e: 'close'): void
}>()

function handleExport() {
    startExport()
}

function handleClose() {
    close()
    emit('close')
}

function handleEsc(e: KeyboardEvent) {
    if (e.key === 'Escape' && modalState.value !== 'GENERATING') {
        handleClose()
    }
}

onMounted(() => {
    document.addEventListener('keydown', handleEsc)
})

onUnmounted(() => {
    document.removeEventListener('keydown', handleEsc)
})
</script>

<style scoped src="./acc003.style.css"></style>
