<template>
    <screen-template :title="'Nạp lịch sử đa kỳ'" screen-id="DAT006A">
        <div class="dat006">

            <!-- Z-CMD — controls + actions -->
            <div class="cmd-bar">
                <div class="cmd-bar__left">
                    <div class="field">
                        <label>{{ t('DAT006_10') }}:</label>
                        <select v-model="sourceType" class="filter-input">
                            <option value="BCTC">BCTC</option>
                            <option value="NH">Ngân hàng</option>
                            <option value="AR">AR open items</option>
                            <option value="AP">AP open items</option>
                            <option value="VAY">Vay drivers</option>
                        </select>
                    </div>
                    <div class="field">
                        <label>{{ t('DAT006_2') }}:</label>
                        <div class="radio-group">
                            <label v-for="g in grains" :key="g" class="radio-item">
                                <input v-model="grain" type="radio" :value="g" /> {{ g }}
                            </label>
                        </div>
                    </div>
                    <div class="field">
                        <label>{{ t('DAT006_3') }}:</label>
                        <div class="range-inputs">
                            <input v-model="fromPeriod" type="text" class="filter-input" placeholder="Từ kỳ" />
                            <span>→</span>
                            <input v-model="toPeriod" type="text" class="filter-input" placeholder="Đến kỳ" />
                        </div>
                    </div>
                </div>
                <div class="cmd-bar__right">
                    <button class="btn btn--outline" @click="downloadTemplate">
                        {{ t('DAT006_4') }}
                    </button>
                    <button class="btn btn--primary" @click="upload">
                        ↑ {{ t('DAT006_5') }}
                    </button>
                    <button class="btn btn--outline" @click="previewMatrixFn">
                        {{ t('DAT006_6') }}
                    </button>
                </div>
            </div>

            <!-- Loading -->
            <div v-if="screenState === 'INITIAL' || screenState === 'LOADING'" class="state-loading">
                ...
            </div>

            <!-- Error -->
            <div v-else-if="screenState === 'ERROR'" class="state-error">
                <button class="btn btn--primary" @click="retry">Thử lại</button>
            </div>

            <div v-else>
                <!-- Z-SUB — Progress KPIs -->
                <div class="kpi-strip">
                    <div class="kpi">
                        <div class="kpi__label">Tổng dòng</div>
                        <div class="kpi__value">{{ totalRows }}</div>
                    </div>
                    <div class="kpi">
                        <div class="kpi__label">OK</div>
                        <div class="kpi__value kpi__value--green">{{ totalOkRows }}</div>
                    </div>
                    <div class="kpi">
                        <div class="kpi__label">Lỗi</div>
                        <div class="kpi__value kpi__value--red">{{ totalErrorRows }}</div>
                    </div>
                    <div class="kpi">
                        <div class="kpi__label">Batches</div>
                        <div class="kpi__value">{{ history.length }}</div>
                    </div>
                </div>

                <!-- Z-WORK — Preview matrix -->
                <div v-if="(screenState === 'PREVIEW_RESULT' || screenState === 'PUBLISHING') && previewMatrix" class="card matrix-card">
                    <div class="card__title">Preview ma trận kỳ × field</div>
                    <table class="data-table matrix-table">
                        <thead>
                            <tr>
                                <th>Kỳ</th>
                                <th v-for="p in previewMatrix.periods" :key="p" class="text-right">
                                    {{ p }}
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr v-for="row in previewMatrix.fieldMatrix" :key="row.field">
                                <td><strong>{{ row.field }}</strong></td>
                                <td
                                    v-for="(v, idx) in row.values"
                                    :key="idx"
                                    class="text-right"
                                    :class="{ 'matrix-cell--empty': v === '—' }"
                                >
                                    {{ v }}
                                </td>
                            </tr>
                        </tbody>
                    </table>
                    <div class="matrix-actions">
                        <label class="checkbox-field">
                            <input v-model="overwriteDraft" type="checkbox" />
                            <span>{{ t('DAT006_13') }}</span>
                        </label>
                        <button class="btn btn--primary" @click="publishAll">
                            {{ screenState === 'PUBLISHING' ? '...' : t('DAT006_8') }}
                        </button>
                        <button class="btn btn--outline" @click="createGap">
                            {{ t('DAT006_9') }}
                        </button>
                    </div>
                </div>

                <!-- Z-WORK — Batch history table -->
                <div v-else class="card work-card">
                    <div class="card__title">Lịch sử Import</div>
                    <table class="data-table">
                        <thead>
                            <tr>
                                <th>Batch ID</th>
                                <th>{{ t('DAT006_10') }}</th>
                                <th>Thời gian</th>
                                <th class="text-right">Rows</th>
                                <th class="text-right">Lỗi</th>
                                <th>Trạng thái</th>
                                <th>Hành động</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr v-for="b in history" :key="b.batchId">
                                <td><code>{{ b.batchId }}</code></td>
                                <td>{{ b.sourceType }}</td>
                                <td>{{ formatDate(b.importedAt) }}</td>
                                <td class="text-right">{{ b.okRows }} / {{ b.totalRows }}</td>
                                <td class="text-right">
                                    <span :class="b.errorRows > 0 ? 'text-red' : 'text-muted'">
                                        {{ b.errorRows }}
                                    </span>
                                </td>
                                <td>
                                    <span :class="'badge badge--' + batchStatusColor(b.status)">
                                        {{ batchStatusIcon(b.status) }} {{ b.status }}
                                    </span>
                                </td>
                                <td>
                                    <button class="btn btn--outline btn--sm" @click="selectBatch(b)">
                                        Chi tiết
                                    </button>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <!-- Batch detail -->
                <div v-if="selectedBatch" class="card detail-card">
                    <div class="card__title">
                        Batch {{ selectedBatch.batchId }} — Chi tiết kỳ
                    </div>
                    <table class="data-table">
                        <thead>
                            <tr>
                                <th>Row</th>
                                <th>Kỳ</th>
                                <th>{{ t('DAT006_11') }}</th>
                                <th>Error</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr v-for="row in selectedBatch.rows" :key="row.row">
                                <td>{{ row.row }}</td>
                                <td><code>{{ row.ky }}</code></td>
                                <td>
                                    <span :class="'badge badge--' + statusColor(row.status)">
                                        {{ statusIcon(row.status) }} {{ row.status }}
                                    </span>
                                </td>
                                <td class="error-cell">{{ row.error || '—' }}</td>
                            </tr>
                        </tbody>
                    </table>
                    <div class="detail-actions">
                        <button
                            class="btn btn--primary"
                            :disabled="!selectedBatch.rows.some(r => r.status === 'OK')"
                            @click="publishPartial"
                        >
                            {{ t('DAT006_7') }}
                        </button>
                    </div>
                </div>
            </div>

        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import {
    batchStatusColor,
    batchStatusIcon,
    createGap,
    downloadTemplate,
    formatDate,
    grain,
    grains,
    history,
    loadData,
    overwriteDraft,
    previewMatrix,
    previewMatrixFn,
    publishAll,
    publishPartial,
    retry,
    screenState,
    selectBatch,
    selectedBatch,
    sourceType,
    statusColor,
    statusIcon,
    t,
    fromPeriod,
    toPeriod,
    totalErrorRows,
    totalOkRows,
    totalRows,
    upload,
} from './dat006.vm'

import {onMounted} from 'vue'

onMounted(() => { loadData() })
</script>

<style scoped src="./dat006.style.css"></style>
