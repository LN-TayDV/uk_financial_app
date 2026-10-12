<template>
    <div class="acc003-overlay" role="dialog" aria-modal="true" aria-labelledby="acc003-title" @keydown.esc="handleEsc">
        <div class="acc003-modal">
            <!-- Z-DLG-HEADER -->
            <div class="acc003-modal__header">
                <h2 class="acc003-modal__title" id="acc003-title">{{ t('ACC003_1') }}</h2>
                <button class="acc003-modal__close" type="button" aria-label="Close" @click="handleClose">
                    <span aria-hidden="true">&#x2715;</span>
                </button>
            </div>

            <!-- Z-DLG-BODY -->
            <div class="acc003-modal__body">
                <!-- IDLE: Form -->
                <div v-if="modalState === 'IDLE' || modalState === 'ERROR'">
                    <!-- Format selection -->
                    <div class="acc003-form-group">
                        <label class="acc003-form-label">{{ t('ACC003_2') }}</label>
                        <div class="acc003-radio-group" role="radiogroup">
                            <div class="acc003-radio-item">
                                <input type="radio" id="format-pdf" value="PDF" v-model="selectedFormat" />
                                <label for="format-pdf">{{ t('ACC003_3') }}</label>
                            </div>
                            <div class="acc003-radio-item">
                                <input type="radio" id="format-excel" value="EXCEL" v-model="selectedFormat" />
                                <label for="format-excel">{{ t('ACC003_4') }}</label>
                            </div>
                            <div class="acc003-radio-item">
                                <input type="radio" id="format-csv" value="CSV" v-model="selectedFormat" />
                                <label for="format-csv">{{ t('ACC003_5') }}</label>
                            </div>
                            <div class="acc003-radio-item">
                                <input type="radio" id="format-json" value="JSON" v-model="selectedFormat" />
                                <label for="format-json">{{ t('ACC003_6') }}</label>
                            </div>
                        </div>
                    </div>

                    <!-- Date range -->
                    <div class="acc003-form-group">
                        <label class="acc003-form-label">{{ t('ACC003_7') }}</label>
                        <div class="acc003-date-range">
                            <div>
                                <label class="acc003-form-label" style="font-size:11px;font-weight:500;color:var(--uk-app-text-muted);margin-bottom:4px;display:block">
                                    {{ t('ACC003_8') }}
                                </label>
                                <input type="date" class="acc003-date-input" v-model="dateFrom" @change="onDateChange" />
                            </div>
                            <div>
                                <label class="acc003-form-label" style="font-size:11px;font-weight:500;color:var(--uk-app-text-muted);margin-bottom:4px;display:block">
                                    {{ t('ACC003_9') }}
                                </label>
                                <input type="date" class="acc003-date-input" v-model="dateTo" @change="onDateChange" />
                            </div>
                        </div>
                        <div class="acc003-date-error" :class="{ visible: dateError }">{{ t('ACC003_11') }}</div>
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
                    <div class="acc003-file-info" v-if="exportResult">
                        <div class="acc003-file-info__name">{{ exportResult.fileName }}</div>
                        <div class="acc003-file-info__meta">{{ exportResult.recordCount }} bản ghi</div>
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
</template>

<script lang="ts" setup>
import { onMounted, onUnmounted } from 'vue'
import {
    t,
    modalState,
    selectedFormat,
    dateFrom,
    dateTo,
    dateError,
    recordEstimate,
    exportResult,
    errorMessage,
    onDateChange,
    startExport,
    retry,
    downloadFile,
    close,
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
