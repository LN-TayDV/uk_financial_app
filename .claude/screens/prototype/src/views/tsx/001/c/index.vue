<template>
    <screen-template :title="t('TSX001C_6')" screen-id="TSX001C">
        <div class="tsx001c">

            <!-- Z-CMD: Configuration form -->
            <div v-if="job && screenState !== 'COMPLETED'" class="card form-card">
                <!-- Format radios -->
                <div class="form-row">
                    <label class="form-label">{{ t('TSX001C_1') }}:</label>
                    <div class="radio-group">
                        <label
                            v-for="f in formatOptions"
                            :key="f.value"
                            :class="{ 'radio-chip--active': job.format === f.value }"
                            class="radio-chip"
                        >
                            <input
                                :checked="job.format === f.value"
                                :value="f.value"
                                type="radio"
                                @change="setFormat(f.value)"
                            />
                            {{ f.label }}
                        </label>
                    </div>
                </div>

                <!-- Date range -->
                <div class="form-row form-row--inline">
                    <div class="form-group">
                        <label class="form-label">{{ t('TSX001C_2') }}:</label>
                        <input
                            :value="job.range.startDate || ''"
                            class="form-input"
                            type="date"
                            @change="setRange('startDate', ($event.target as HTMLInputElement).value)"
                        />
                    </div>
                    <div class="form-group">
                        <label class="form-label">{{ t('TSX001C_3') }}:</label>
                        <input
                            :value="job.range.endDate || ''"
                            class="form-input"
                            type="date"
                            @change="setRange('endDate', ($event.target as HTMLInputElement).value)"
                        />
                    </div>
                    <div class="form-group">
                        <label class="form-label">Loại kỳ:</label>
                        <select
                            :value="job.range.periodType"
                            class="form-input"
                            @change="setPeriodType(($event.target as HTMLSelectElement).value as any)"
                        >
                            <option v-for="p in periodOptions" :key="p.value" :value="p.value">{{ p.label }}</option>
                        </select>
                    </div>
                </div>

                <!-- Columns -->
                <div class="form-row">
                    <label class="form-label">{{ t('TSX001C_4') }} ({{ visibleColumnCount }}):</label>
                    <div class="checkbox-group">
                        <label class="checkbox-chip"
                               @click.prevent="toggleAllColumns(visibleColumnCount !== job.columns.length)">
                            <input :checked="visibleColumnCount === job.columns.length" type="checkbox"/>
                            Chọn tất cả
                        </label>
                        <label
                            v-for="col in job.columns"
                            :key="col.columnId"
                            :class="{ 'checkbox-chip--active': col.visible }"
                            class="checkbox-chip"
                        >
                            <input
                                :checked="col.visible"
                                type="checkbox"
                                @change="toggleColumn(col.columnId)"
                            />
                            {{ col.label }}
                        </label>
                    </div>
                </div>

                <!-- Filename -->
                <div class="form-row">
                    <label class="form-label">{{ t('TSX001C_5') }}:</label>
                    <input
                        :value="job.filename"
                        class="form-input"
                        maxlength="128"
                        type="text"
                        @input="setFilename(($event.target as HTMLInputElement).value)"
                    />
                    <span class="form-hint">Pattern: {prefix}_{metric}_{date}.{ext}</span>
                </div>

                <!-- Validation error -->
                <div v-if="validationError" class="form-error-banner">
                    ⚠ {{ validationError }}
                </div>

                <!-- Progress / status -->
                <div v-if="screenState === 'EXPORTING'" class="progress-bar">
                    <div class="progress-bar__label">
                        {{ t('TSX001C_8') }} {{ job.progress }}%
                    </div>
                    <div class="progress-bar__track">
                        <div :style="{ width: job.progress + '%' }" class="progress-bar__fill"></div>
                    </div>
                </div>

                <!-- Commands -->
                <div class="dlg__cmd">
                    <button
                        :disabled="screenState === 'EXPORTING'"
                        class="btn btn--outline"
                        @click="cancelExport"
                    >{{ t('TSX001C_7') }}
                    </button>
                    <button
                        :disabled="!canExport"
                        class="btn btn--primary"
                        @click="startExport"
                    >
                        {{ screenState === 'EXPORTING' ? t('TSX001C_8') : t('TSX001C_6') }}
                    </button>
                </div>
            </div>

            <!-- Z-WORK: Completion panel -->
            <div v-if="screenState === 'COMPLETED' && job?.downloadUrl" class="card completion-card">
                <div class="completion-header">
                    <span class="completion-icon">✓</span>
                    <span class="completion-title">{{ t('TSX001C_9') }}</span>
                </div>
                <div class="completion-body">
                    <div class="completion-file">
                        <span class="file-icon">📄</span>
                        <span class="file-name">{{ job.filename }}</span>
                        <span class="file-meta">— {{ job.rowCount }} bản ghi — {{ formatSize(job.fileSize || 0) }} — Hết hạn: {{
                                formatExpiry(job.expiresAt!)
                            }}</span>
                    </div>
                    <div class="completion-actions">
                        <button class="btn btn--primary" @click="downloadFile">{{ t('TSX001C_10') }}</button>
                        <button class="btn btn--outline" @click="closeCompletion">{{ t('TSX001C_11') }}</button>
                    </div>
                </div>
            </div>

            <!-- FAILED state -->
            <div v-if="screenState === 'FAILED'" class="state-error">
                <p>Đã xảy ra lỗi khi xuất.</p>
                <button class="btn btn--primary" @click="retry">{{ t('TSX001C_6') }}</button>
            </div>

            <!-- CANCELLED state -->
            <div v-if="screenState === 'CANCELLED'" class="state-info">
                <p>Đã hủy xuất.</p>
                <button class="btn btn--outline" @click="initJob">Thử lại</button>
            </div>
        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import {onMounted} from 'vue'
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import {
    cancelExport,
    canExport,
    closeCompletion,
    downloadFile,
    formatExpiry,
    formatOptions,
    formatSize,
    initJob,
    job,
    periodOptions,
    retry,
    screenState,
    setFilename,
    setFormat,
    setPeriodType,
    setRange,
    startExport,
    t,
    toggleAllColumns,
    toggleColumn,
    validationError,
    visibleColumnCount
} from './tsx001c.vm'

onMounted(() => {
    initJob()
})
</script>

<style scoped src="./tsx001c.style.css"></style>
