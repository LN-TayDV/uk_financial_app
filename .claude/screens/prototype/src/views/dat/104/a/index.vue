<template>
    <screen-template :title="t('DAT104_1')" screen-id="DAT104A">
        <template #actions>
            <button class="btn btn--outline" @click="back">{{ t('DAT104_2') }}</button>
            <button class="btn btn--outline" @click="filterDialogOpen = !filterDialogOpen">{{ t('DAT104_3') }}</button>
            <button class="btn btn--primary" @click="exportExcel">{{ t('DAT104_4') }}</button>
        </template>

        <div class="dat104">
            <!-- Z-CMD: Bulk actions -->
            <div class="z-cmd">
                <button class="btn btn--outline" @click="toggleSelectAll"
                        :disabled="filteredErrors.value.length === 0"
                        :class="{'btn--active': allSelected}">
                    {{ allSelected ? t('DAT104_6') : t('DAT104_5') }}
                </button>
                <button class="btn btn--outline" @click="bulkAccept" :disabled="selectedErrors.value.length === 0">{{ t('DAT104_12') }}</button>
                <button class="btn btn--outline" @click="bulkCorrect" :disabled="selectedErrors.value.length === 0">{{ t('DAT104_13') }}</button>
                <button class="btn btn--outline" @click="bulkSkip" :disabled="selectedErrors.value.length === 0">{{ t('DAT104_14') }}</button>
            </div>

            <!-- Loading / Error -->
            <div v-if="screenState === 'LOADING'" class="state-loading">{{ t('DAT104_41') }} — {{ t('DAT104_33') }}</div>
            <div v-else-if="screenState === 'ERROR'" class="state-error">
                <div class="error-banner">{{ errorMessage || 'Lỗi API' }}</div>
                <button class="btn btn--primary" @click="retry">Thử lại</button>
            </div>

            <!-- Z-SUB: Validation summary -->
            <div v-if="screenState === 'LOADED' || screenState === 'PROCESSING' || screenState === 'COMPLETED'" class="z-sub">
                <div class="summary-strip">
                    <div class="summary-card">
                        <div class="summary-card__label">{{ t('DAT104_27') }}</div>
                        <div class="summary-card__value summary-card__value--error">{{ totalErrors }}</div>
                    </div>
                    <div class="summary-card">
                        <div class="summary-card__label">{{ t('DAT104_28') }}</div>
                        <div class="summary-card__value summary-card__value--error">{{ totalErrors }}</div>
                    </div>
                    <div class="summary-card">
                        <div class="summary-card__label">{{ t('DAT104_29') }}</div>
                        <div class="summary-card__value summary-card__value--warn">{{ totalWarnings }}</div>
                    </div>
                    <div class="summary-card">
                        <div class="summary-card__label">{{ t('DAT104_30') }}</div>
                        <div class="summary-card__value">{{ totalRecords }}</div>
                    </div>
                    <div class="summary-card">
                        <div class="summary-card__label">{{ t('DAT104_31') }}</div>
                        <div class="summary-card__value summary-card__value--ok">{{ validRecords }}</div>
                    </div>
                    <div class="summary-card">
                        <div class="summary-card__label">{{ t('DAT104_32') }}</div>
                        <div class="summary-card__value summary-card__value--error">{{ invalidRecords }}</div>
                    </div>
                </div>

                <!-- Filter bar -->
                <div class="filter-bar">
                    <select v-model="filterSource" class="filter-select">
                            <option value="ALL">{{ t('DAT104_16') }}: {{ t('DAT104_42') }}</option>
                            <option v-for="s in SOURCE_OPTIONS" :key="s" :value="s">{{ formatSourceLabel(s) }}</option>
                        </select>
                        <select v-model="filterType" class="filter-select">
                            <option value="ALL">{{ t('DAT104_17') }}: {{ t('DAT104_42') }}</option>
                            <option v-for="t in TYPE_OPTIONS" :key="t" :value="t">{{ formatTypeLabel(t) }}</option>
                        </select>
                        <select v-model="filterSeverity" class="filter-select">
                            <option value="ALL">{{ t('DAT104_18') }}: {{ t('DAT104_42') }}</option>
                        <option v-for="s in SEVERITY_OPTIONS" :key="s" :value="s">{{ formatSeverityLabel(s) }}</option>
                    </select>
                </div>
            </div>

            <!-- Z-WORK: Error list + Detail -->
            <div v-if="screenState === 'LOADED' || screenState === 'PROCESSING' || screenState === 'COMPLETED'" class="z-work">
                <div class="error-list">
                    <table class="grid-table">
                        <thead>
                        <tr>
                            <th style="width: 40px;"><input type="checkbox" :checked="allSelected" @change="toggleSelectAll"/></th>
                            <th>{{ t('DAT104_35') }}</th>
                            <th>{{ t('DAT104_15') }}</th>
                            <th>{{ t('DAT104_16') }}</th>
                            <th>{{ t('DAT104_17') }}</th>
                            <th>{{ t('DAT104_18') }}</th>
                            <th>{{ t('DAT104_19') }}</th>
                            <th class="col-actions">{{ t('DAT104_23') }}</th>
                        </tr>
                        </thead>
                        <tbody>
                        <tr v-for="(error, idx) in filteredErrors" :key="error.id"
                            :class="{'row--selected': selectedErrors.includes(error.id),
                                     'row--processed': error.actionTaken,
                                     'row--error': error.severity === 'ERROR'}"
                            @click="openDetail(error)">
                            <td class="cell-checkbox">
                                <input type="checkbox" :checked="selectedErrors.includes(error.id)" @change="toggleSelect(error.id)"/>
                            </td>
                            <td class="cell-stt">{{ idx + 1 }}</td>
                            <td class="cell-code">{{ error.validationRuleId }}</td>
                            <td><span :class="formatSourceClass(error.sourceSystem)" class="badge">{{ formatSourceLabel(error.sourceSystem) }}</span></td>
                            <td><span :class="formatTypeClass(error.dataType)" class="badge">{{ formatTypeLabel(error.dataType) }}</span></td>
                            <td>{{ error.errorDescription }}</td>
                            <td class="cell-mono">{{ error.invalidValue.amount }} {{ error.invalidValue.currency }}</td>
                            <td class="cell-actions">
                                <span :class="formatActionClass(error.actionTaken)" class="badge">{{ formatActionLabel(error.actionTaken) }}</span>
                            </td>
                        </tr>
                        </tbody>
                    </table>
                    <div v-if="filteredErrors.value.length === 0" class="empty-state">
                        {{ t('DAT104_43') }}
                    </div>
                </div>

                <!-- Detail panel -->
                <div v-if="detailError" class="detail-panel">
                    <div class="detail-header">
                        <h3 class="detail-title">{{ detailError.validationRuleId }} — {{ formatErrorTypeLabel(detailError.errorDescription) }}</h3>
                        <button class="btn btn--outline btn--sm" @click="closeDetail">Đóng</button>
                    </div>
                    <div class="detail-body">
                        <div class="detail-section">
                            <div class="detail-section__label">{{ t('DAT104_15') }}</div>
                            <div class="detail-value">{{ detailError.validationRuleId }}</div>
                        </div>
                        <div class="detail-section">
                            <div class="detail-section__label">{{ t('DAT104_16') }}</div>
                            <div class="detail-value">{{ formatSourceLabel(detailError.sourceSystem) }}</div>
                        </div>
                        <div class="detail-section">
                            <div class="detail-section__label">{{ t('DAT104_17') }}</div>
                            <div class="detail-value">{{ formatTypeLabel(detailError.dataType) }}</div>
                        </div>
                        <div class="detail-section">
                            <div class="detail-section__label">{{ t('DAT104_18') }}</div>
                            <div class="detail-value">{{ detailError.errorDescription }}</div>
                        </div>
                        <div class="detail-section">
                            <div class="detail-section__label">{{ t('DAT104_19') }}</div>
                            <div class="detail-value cell-mono">{{ detailError.invalidValue.amount }} {{ detailError.invalidValue.currency }}</div>
                        </div>
                        <div class="detail-section" v-if="detailError.suggestedCorrection">
                            <div class="detail-section__label">{{ t('DAT104_20') }}</div>
                            <div class="detail-value">{{ detailError.suggestedCorrection.amount }} {{ detailError.suggestedCorrection.currency }}</div>
                        </div>
                        <div class="detail-section">
                            <div class="detail-section__label">{{ t('DAT104_21') }}</div>
                            <div class="detail-value">{{ detailError.recordId }}</div>
                        </div>
                        <div class="detail-section">
                            <div class="detail-section__label">{{ t('DAT104_22') }}</div>
                            <div class="detail-json">{{ JSON.stringify(detailError.recordData, null, 2) }}</div>
                        </div>

                        <!-- Actions -->
                        <div class="detail-actions">
                            <button class="btn btn--primary" @click="acceptError(detailError)" :disabled="processingErrorId === detailError.id">{{ t('DAT104_8') }}</button>
                            <button class="btn btn--outline" @click="() => { showCorrection = true }}" :disabled="processingErrorId === detailError.id">{{ t('DAT104_9') }}</button>
                            <button class="btn btn--outline" @click="skipError(detailError)" :disabled="processingErrorId === detailError.id">{{ t('DAT104_10') }}</button>
                            <button class="btn btn--outline" @click="applyRule(detailError)" :disabled="!detailError.suggestedCorrection || processingErrorId === detailError.id">{{ t('DAT104_11') }}</button>
                        </div>

                        <!-- Correction inline -->
                        <div v-if="showCorrection" class="correction-inline">
                            <label class="detail-section__label">{{ t('DAT104_19') }}</label>
                            <input v-model="correctionValue" type="number" class="filter-input" :placeholder="t('DAT104_44')"/>
                            <button class="btn btn--primary btn--sm" @click="correctError(detailError)" :disabled="processingErrorId === detailError.id || !correctionValue">{{ t('DAT104_9') }}</button>
                        </div>
                    </div>
                </div>

                <!-- Completed state -->
                <div v-if="screenState === 'COMPLETED'" class="completed-banner">
                    ✅ {{ t('DAT104_45') }}
                </div>
            </div>

            <div v-else-if="screenState === 'EMPTY' || (screenState === 'LOADED' && errors.value.length === 0)" class="empty-state">
                {{ t('DAT104_46') }}
            </div>
        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import {
    allSelected,
    acceptError,
    applyRule,
    bulkAccept,
    bulkCorrect,
    bulkSkip,
    closeDetail,
    correctError,
    detailError,
    correctionValue,
    errors,
    exportExcel,
    filterSeverity,
    filterSource,
    filterType,
    filteredErrors,
    formatActionClass,
    formatActionLabel,
    formatSeverityClass,
    formatSeverityLabel,
    formatSourceClass,
    formatSourceLabel,
    formatTypeClass,
    formatTypeLabel,
    invalidRecords,
    loadData,
    openDetail,
    processingErrorId,
    retry,
    screenState,
    selectedErrors,
    skipError,
    SOURCE_OPTIONS,
    TYPE_OPTIONS,
    SEVERITY_OPTIONS,
    t,
    toggleSelect,
    toggleSelectAll,
    totalErrors,
    totalWarnings,
    totalRecords,
    validRecords,
} from './dat104.vm'
import {onMounted, ref} from 'vue'

const filterDialogOpen = ref(false)
const showCorrection = ref(false)

onMounted(() => {
    loadData()
})
</script>

<style scoped src="./dat104.style.css"></style>