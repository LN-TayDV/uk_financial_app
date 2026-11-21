<template>
    <screen-template :title="t('DAT006_1')" screen-id="DAT006A">
        <div class="dat006 dat-root">
            <!-- Z-CMD: Command bar -->
            <div class="z-cmd cmd-bar">
                <div class="cmd-bar__left">
                    <div class="field">
                        <label>Loại dữ liệu</label>
                        <select v-model="bulkType" @change="loadData" class="filter-input">
                            <option value="bctc">{{ t('DAT006_2') }}</option>
                            <option value="nh">{{ t('DAT006_3') }}</option>
                            <option value="arap">{{ t('DAT006_4') }}</option>
                            <option value="drivers">{{ t('DAT006_5') }}</option>
                        </select>
                    </div>
                    <div class="field">
                        <label>File</label>
                        <input type="file" @change="onFileSelect" class="file-input" />
                    </div>
                    <div class="field">
                        <label>Kỳ</label>
                        <select v-model="periodId" @change="loadData" class="filter-input">
                            <option v-for="p in periods" :key="p" :value="p">{{ p }}</option>
                        </select>
                    </div>
                    <span class="cert-badge" :class="certClass">{{ loadStatus }}</span>
                </div>
                <div class="cmd-bar__right">
                    <button class="btn btn--primary" @click="startBulkLoad">{{ t('DAT006_12') }}</button>
                    <button class="btn" @click="previewFile">{{ t('DAT006_13') }}</button>
                    <button class="btn" @click="validateOnly">{{ t('DAT006_14') }}</button>
                </div>
            </div>

            <!-- Z-SUB: KPI strip -->
            <div class="z-sub kpi-strip" v-if="state === 'LOADED' || state === 'BULK_RESULT'">
                <div class="kpi">
                    <div class="kpi__label">{{ t('DAT006_6') }}</div>
                    <div class="kpi__value">{{ totalRows }}</div>
                    <div class="kpi__sub">dòng trong file</div>
                </div>
                <div class="kpi">
                    <div class="kpi__label">{{ t('DAT006_7') }}</div>
                    <div class="kpi__value">{{ loadedRows }}</div>
                    <div class="kpi__sub">đã nạp</div>
                </div>
                <div class="kpi kpi--alert" v-if="errorRows > 0">
                    <div class="kpi__label">{{ t('DAT006_8') }}</div>
                    <div class="kpi__value kpi__value--danger">{{ errorRows }}</div>
                    <div class="kpi__sub">dòng lỗi</div>
                </div>
            </div>

            <!-- Z-WORK: Main grid -->
            <div class="z-work" v-if="state === 'LOADED' || state === 'BULK_RESULT'">
                <div class="work-card card">
                    <div class="card__header">
                        <h3 class="card__title">{{ t('DAT006_9') }}</h3>
                        <div class="card-actions">
                            <button class="btn btn--sm" @click="showErrorsOnly = !showErrorsOnly">{{ showErrorsOnly ? 'Hiện tất cả' : 'Chỉ lỗi' }}</button>
                        </div>
                    </div>
                    <div class="card__body pane-body">
                        <div class="table-wrap">
                            <table class="data-table status-matrix">
                                <thead>
                                    <tr>
                                        <th scope="col">Dòng</th>
                                        <th scope="col">Mã</th>
                                        <th scope="col">Trường</th>
                                        <th scope="col">Giá trị gốc</th>
                                        <th scope="col">Giá trị sau làm sạch</th>
                                        <th scope="col">Trạng thái</th>
                                        <th scope="col">Thông báo</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr v-for="(r, idx) in filteredRows" :key="idx" class="item-row" :class="{'row--error': r.trangThai === 'ERROR'}">
                                        <td>{{ r.dong }}</td>
                                        <td class="cell-mono">{{ r.ma }}</td>
                                        <td>{{ r.truong }}</td>
                                        <td class="cell-mono">{{ r.giaTriGoc }}</td>
                                        <td class="cell-mono">{{ r.giaTriSau }}</td>
                                        <td><span class="badge" :class="r.trangThai === 'OK' ? 'badge--ok' : 'badge--error'">{{ r.trangThai === 'OK' ? 'OK' : 'Lỗi' }}</span></td>
                                        <td>{{ r.thongBao }}</td>
                                    </tr>
                                    <tr v-if="filteredRows.length === 0"><td colspan="7" class="empty-state">{{ t('DAT006_16') }}</td></tr>
                                </tbody>
                            </table>
                        </div>
                        <div v-if="errorRows > 0" class="publish-disabled-notice">
                            {{ errorRows }} dòng lỗi → cần sửa file trước khi nạp bulk
                        </div>
                    </div>
                </div>
            </div>

            <!-- Bulk result panel -->
            <div class="z-work" v-if="state === 'BULK_RESULT'">
                <div class="work-card card">
                    <div class="card__header">
                        <h3 class="card__title">{{ t('DAT006_17') }}</h3>
                    </div>
                    <div class="card__body pane-body">
                        <div class="bulk-result" v-if="bulkResult">
                            <p><strong>Tổng dòng:</strong> {{ bulkResult.totalRows }}</p>
                            <p><strong>Thành công:</strong> {{ bulkResult.successRows }}</p>
                            <p><strong>Lỗi:</strong> {{ bulkResult.errorRows }}</p>
                            <p><strong>Hash nạp:</strong> <span class="cell-mono">{{ bulkResult.loadHash }}</span></p>
                        </div>
                    </div>
                </div>
            </div>

            <!-- States -->
            <div v-if="state === 'LOADING' || state === 'BULK_LOADING' || state === 'VALIDATING'" class="state-loading">
                <div class="skeleton-line skeleton-title"></div>
                <div class="skeleton-line skeleton-short"></div>
                <div class="skeleton-line"></div>
            </div>
            <div v-if="state === 'ERROR'" class="state-error">
                <p>{{ t('DAT006_18') }}</p>
                <button class="btn btn--primary" @click="loadData">Thử lại</button>
            </div>

            <!-- Toast -->
            <div class="toasts" aria-live="polite">
                <div v-for="toast in toastList" :key="toast.id" class="toast" :class="'toast--' + (toast.isError ? 'error' : 'success')">
                    {{ toast.message }}
                </div>
            </div>
        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import {onMounted, ref, computed} from 'vue'
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'

/**
 * DAT-006 — Bulk
 * Child of DAT-001. Bulk data load / import management.
 */
const i18n = {
    vi: {
        'DAT006_1': 'Nạp bulk dữ liệu',
        'DAT006_2': 'BCTC',
        'DAT006_3': 'Ngân hàng',
        'DAT006_4': 'Công nợ (AR/AP)',
        'DAT006_5': 'Driver',
        'DAT006_6': 'Tổng dòng',
        'DAT006_7': 'Đã nạp',
        'DAT006_8': 'Dòng lỗi',
        'DAT006_9': 'Chi tiết nạp bulk',
        'DAT006_10': 'Dòng',
        'DAT006_11': 'Mã',
        'DAT006_12': 'Bắt đầu nạp bulk',
        'DAT006_13': 'Xem trước file',
        'DAT006_14': 'Chỉ validate',
        'DAT006_15': 'Trường',
        'DAT006_16': 'Không có dòng nào.',
        'DAT006_17': 'Kết quả nạp',
        'DAT006_18': 'Đã xảy ra lỗi',
    },
    en: {
        'DAT006_1': 'Bulk Data Load',
        'DAT006_2': 'BCTC',
        'DAT006_3': 'Bank',
        'DAT006_4': 'AR/AP',
        'DAT006_5': 'Drivers',
        'DAT006_6': 'Total Rows',
        'DAT006_7': 'Loaded',
        'DAT006_8': 'Error Rows',
        'DAT006_9': 'Bulk Load Detail',
        'DAT006_10': 'Row',
        'DAT006_11': 'Code',
        'DAT006_12': 'Start Bulk Load',
        'DAT006_13': 'Preview File',
        'DAT006_14': 'Validate Only',
        'DAT006_15': 'Field',
        'DAT006_16': 'No rows.',
        'DAT006_17': 'Load Result',
        'DAT006_18': 'Error occurred',
    }
}

function t(key: string): string {
    const langData = i18n[currentLang.value]
    return langData?.[key as keyof typeof langData] || key
}

interface BulkRowDTO {
    dong: number
    ma: string
    truong: string
    giaTriGoc: string
    giaTriSau: string
    trangThai: 'OK' | 'ERROR'
    thongBao: string
}
interface BulkResultDTO {
    totalRows: number
    successRows: number
    errorRows: number
    loadHash: string
}

import {currentLang} from '@/composables/useLanguage'

type ScreenState = 'INITIAL' | 'LOADING' | 'LOADED' | 'BULK_LOADING' | 'BULK_RESULT' | 'VALIDATING' | 'ERROR'

const state = ref<ScreenState>('INITIAL')
const bulkType = ref('bctc')
const periodId = ref('2026-Q2')
const showErrorsOnly = ref(false)

const periods = ref(['2024-Q1', '2024-Q2', '2024-Q3', '2024-Q4', '2025-Q1', '2025-Q2', '2025-Q3', '2025-Q4', '2026-Q1', '2026-Q2'])
const rows = ref<BulkRowDTO[]>([])
const loadStatus = ref('Chưa có file')
const bulkResult = ref<BulkResultDTO | null>(null)
const toastList = ref<Array<{id: number; message: string; isError: boolean}>>([])

let toastCounter = 0
function showToast(message: string, isError = false) {
    const id = ++toastCounter
    toastList.value.push({id, message, isError})
    setTimeout(() => { toastList.value = toastList.value.filter(t => t.id !== id) }, 4000)
}

const totalRows = computed(() => rows.value.length)
const loadedRows = computed(() => rows.value.filter(r => r.trangThai === 'OK').length)
const errorRows = computed(() => rows.value.filter(r => r.trangThai === 'ERROR').length)
const filteredRows = computed(() => {
    if (showErrorsOnly.value) return rows.value.filter(r => r.trangThai === 'ERROR')
    return rows.value
})
const certClass = computed(() => loadStatus.value === 'Đã nạp bulk' ? 'cert--certified' : 'cert--draft')

async function loadData() {
    state.value = 'LOADING'
    try {
        await new Promise(r => setTimeout(r, 400))
        rows.value = [
            {dong: 1, ma: 'DT001', truong: 'gia_tri', giaTriGoc: '180.000.000.000', giaTriSau: '180000000000', trangThai: 'OK', thongBao: '—'},
            {dong: 2, ma: 'LNST001', truong: 'gia_tri', giaTriGoc: '25.000.000.000', giaTriSau: '25000000000', trangThai: 'OK', thongBao: '—'},
            {dong: 3, ma: 'TS001', truong: 'gia_tri', giaTriGoc: 'abc', giaTriSau: '', trangThai: 'ERROR', thongBao: 'Không phải số'},
            {dong: 4, ma: 'NQ001', truong: 'gia_tri', giaTriGoc: '150.000.000.000', giaTriSau: '150000000000', trangThai: 'OK', thongBao: '—'},
        ]
        loadStatus.value = 'Có file sẵn sàng'
        state.value = 'LOADED'
    } catch {
        state.value = 'ERROR'
        showToast('Không tải được dữ liệu bulk', true)
    }
}

function onFileSelect() {
    showToast('Đã chọn file')
}

async function startBulkLoad() {
    state.value = 'BULK_LOADING'
    try {
        await new Promise(r => setTimeout(r, 800))
        bulkResult.value = {
            totalRows: rows.value.length,
            successRows: loadedRows.value,
            errorRows: errorRows.value,
            loadHash: 'BULK-' + Date.now(),
        }
        loadStatus.value = 'Đã nạp bulk'
        state.value = 'BULK_RESULT'
        showToast(`Nạp bulk: ${loadedRows.value}/${rows.value.length} thành công`)
    } catch {
        state.value = 'ERROR'
        showToast('Nạp bulk thất bại', true)
    }
}

function previewFile() {
    showToast('Xem trước file import')
}

function validateOnly() {
    state.value = 'VALIDATING'
    setTimeout(() => {
        state.value = 'LOADED'
        showToast('Đã validate file')
    }, 400)
}

void onMounted
void ScreenTemplate
void currentLang
</script>

<style scoped src="./dat006.style.css"></style>