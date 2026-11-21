<template>
    <screen-template :title="t('DAT104_1')" screen-id="DAT104A">
        <div class="dat104 dat-root">
            <!-- Z-CMD: Command bar -->
            <div class="z-cmd cmd-bar">
                <div class="cmd-bar__left">
                    <div class="field">
                        <label>Loại validation</label>
                        <select v-model="valType" @change="loadHistory" class="filter-input">
                            <option value="all">{{ t('DAT104_2') }}</option>
                            <option value="bulk">{{ t('DAT104_3') }}</option>
                            <option value="mapping">{{ t('DAT104_4') }}</option>
                            <option value="staleness">{{ t('DAT104_5') }}</option>
                        </select>
                    </div>
                    <div class="field">
                        <label>Kết quả</label>
                        <select v-model="valResult" @change="loadHistory" class="filter-input">
                            <option value="all">{{ t('DAT104_6') }}</option>
                            <option value="pass">{{ t('DAT104_7') }}</option>
                            <option value="fail">{{ t('DAT104_8') }}</option>
                        </select>
                    </div>
                    <span class="cert-badge" :class="certClass">{{ historyStatus }}</span>
                </div>
                <div class="cmd-bar__right">
                    <button class="btn btn--primary" @click="rerunValidation">{{ t('DAT104_13') }}</button>
                    <button class="btn" @click="exportHistory">{{ t('DAT104_14') }}</button>
                    <button class="btn" @click="clearHistory">{{ t('DAT104_15') }}</button>
                </div>
            </div>

            <!-- Z-SUB: KPI strip -->
            <div class="z-sub kpi-strip" v-if="state === 'LOADED'">
                <div class="kpi">
                    <div class="kpi__label">{{ t('DAT104_9') }}</div>
                    <div class="kpi__value">{{ runs.length }}</div>
                    <div class="kpi__sub">lần chạy validation</div>
                </div>
                <div class="kpi">
                    <div class="kpi__label">{{ t('DAT104_10') }}</div>
                    <div class="kpi__value">{{ passCount }}</div>
                    <div class="kpi__sub">lần pass</div>
                </div>
                <div class="kpi kpi--alert" v-if="failCount > 0">
                    <div class="kpi__label">{{ t('DAT104_11') }}</div>
                    <div class="kpi__value kpi__value--danger">{{ failCount }}</div>
                    <div class="kpi__sub">lần fail</div>
                </div>
            </div>

            <!-- Z-WORK: Main grid -->
            <div class="z-work" v-if="state === 'LOADED'">
                <div class="work-card card">
                    <div class="card__header">
                        <h3 class="card__title">{{ t('DAT104_12') }}</h3>
                    </div>
                    <div class="card__body pane-body">
                        <div class="table-wrap">
                            <table class="data-table status-matrix">
                                <thead>
                                    <tr>
                                        <th scope="col">Mã chạy</th>
                                        <th scope="col">Loại</th>
                                        <th scope="col">Kết quả</th>
                                        <th scope="col" class="cell-right">Số lỗi</th>
                                        <th scope="col">Thời gian bắt đầu</th>
                                        <th scope="col">Thời gian kết thúc</th>
                                        <th scope="col">Người thực hiện</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr v-for="r in filteredRuns" :key="r.maChay" class="item-row" :class="{'row--error': r.ketQua === 'FAIL'}">
                                        <td class="cell-mono">{{ r.maChay }}</td>
                                        <td>{{ r.loai }}</td>
                                        <td><span class="badge" :class="r.ketQua === 'PASS' ? 'badge--ok' : 'badge--error'">{{ r.ketQua === 'PASS' ? 'Pass' : 'Fail' }}</span></td>
                                        <td class="cell-right num">{{ r.soLoi }}</td>
                                        <td class="cell-mono">{{ r.thoiGianBatDau }}</td>
                                        <td class="cell-mono">{{ r.thoiGianKetThuc }}</td>
                                        <td>{{ r.nguoiThucHien }}</td>
                                    </tr>
                                    <tr v-if="filteredRuns.length === 0"><td colspan="7" class="empty-state">{{ t('DAT104_16') }}</td></tr>
                                </tbody>
                            </table>
                        </div>
                        <div v-if="failCount > 0" class="publish-disabled-notice">
                            {{ failCount }} lần chạy validation fail → cần xem xét lại dữ liệu nguồn
                        </div>
                    </div>
                </div>
            </div>

            <!-- States -->
            <div v-if="state === 'LOADING' || state === 'RERUNNING' || state === 'CLEARING'" class="state-loading">
                <div class="skeleton-line skeleton-title"></div>
                <div class="skeleton-line skeleton-short"></div>
                <div class="skeleton-line"></div>
            </div>
            <div v-if="state === 'ERROR'" class="state-error">
                <p>{{ t('DAT104_17') }}</p>
                <button class="btn btn--primary" @click="loadHistory">Thử lại</button>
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
 * DAT-104 — Validation History
 * Child of DAT-006. Lịch sử chạy validation.
 */
const i18n = {
    vi: {
        'DAT104_1': 'Lịch sử validation',
        'DAT104_2': 'Tất cả',
        'DAT104_3': 'Bulk',
        'DAT104_4': 'Ánh xạ',
        'DAT104_5': 'Staleness',
        'DAT104_6': 'Tất cả',
        'DAT104_7': 'Pass',
        'DAT104_8': 'Fail',
        'DAT104_9': 'Tổng lượt chạy',
        'DAT104_10': 'Lượt pass',
        'DAT104_11': 'Lượt fail',
        'DAT104_12': 'Lịch sử chạy validation',
        'DAT104_13': 'Chạy lại validation',
        'DAT104_14': 'Xuất lịch sử',
        'DAT104_15': 'Xóa lịch sử',
        'DAT104_16': 'Không có lịch sử chạy.',
        'DAT104_17': 'Đã xảy ra lỗi',
    },
    en: {
        'DAT104_1': 'Validation History',
        'DAT104_2': 'All',
        'DAT104_3': 'Bulk',
        'DAT104_4': 'Mapping',
        'DAT104_5': 'Staleness',
        'DAT104_6': 'All',
        'DAT104_7': 'Pass',
        'DAT104_8': 'Fail',
        'DAT104_9': 'Total Runs',
        'DAT104_10': 'Pass Count',
        'DAT104_11': 'Fail Count',
        'DAT104_12': 'Validation Run History',
        'DAT104_13': 'Rerun Validation',
        'DAT104_14': 'Export History',
        'DAT104_15': 'Clear History',
        'DAT104_16': 'No run history.',
        'DAT104_17': 'Error occurred',
    }
}

function t(key: string): string {
    const langData = i18n[currentLang.value]
    return langData?.[key as keyof typeof langData] || key
}

interface ValidationRunDTO {
    maChay: string
    loai: 'bulk' | 'mapping' | 'staleness'
    ketQua: 'PASS' | 'FAIL'
    soLoi: number
    thoiGianBatDau: string
    thoiGianKetThuc: string
    nguoiThucHien: string
}

import {currentLang} from '@/composables/useLanguage'

type ScreenState = 'INITIAL' | 'LOADING' | 'LOADED' | 'RERUNNING' | 'CLEARING' | 'ERROR'

const state = ref<ScreenState>('INITIAL')
const valType = ref<'all' | 'bulk' | 'mapping' | 'staleness'>('all')
const valResult = ref<'all' | 'pass' | 'fail'>('all')

const runs = ref<ValidationRunDTO[]>([])
const historyStatus = ref('Có lịch sử validation')
const toastList = ref<Array<{id: number; message: string; isError: boolean}>>([])

let toastCounter = 0
function showToast(message: string, isError = false) {
    const id = ++toastCounter
    toastList.value.push({id, message, isError})
    setTimeout(() => { toastList.value = toastList.value.filter(t => t.id !== id) }, 4000)
}

const passCount = computed(() => runs.value.filter(r => r.ketQua === 'PASS').length)
const failCount = computed(() => runs.value.filter(r => r.ketQua === 'FAIL').length)
const filteredRuns = computed(() => {
    let result = runs.value
    if (valType.value !== 'all') result = result.filter(r => r.loai === valType.value)
    if (valResult.value === 'pass') result = result.filter(r => r.ketQua === 'PASS')
    if (valResult.value === 'fail') result = result.filter(r => r.ketQua === 'FAIL')
    return result
})
const certClass = computed(() => failCount.value === 0 ? 'cert--certified' : 'cert--draft')

async function loadHistory() {
    state.value = 'LOADING'
    try {
        await new Promise(r => setTimeout(r, 400))
        runs.value = [
            {maChay: 'VAL-001', loai: 'bulk', ketQua: 'PASS', soLoi: 0, thoiGianBatDau: '30/05/2026 08:00', thoiGianKetThuc: '30/05/2026 08:05', nguoiThucHien: 'KTT'},
            {maChay: 'VAL-002', loai: 'mapping', ketQua: 'FAIL', soLoi: 3, thoiGianBatDau: '29/05/2026 14:00', thoiGianKetThuc: '29/05/2026 14:03', nguoiThucHien: 'KTT'},
            {maChay: 'VAL-003', loai: 'staleness', ketQua: 'PASS', soLoi: 0, thoiGianBatDau: '28/05/2026 09:00', thoiGianKetThuc: '28/05/2026 09:02', nguoiThucHien: 'KTT'},
        ]
        historyStatus.value = 'Có lịch sử validation'
        state.value = 'LOADED'
    } catch {
        state.value = 'ERROR'
        showToast('Không tải được lịch sử', true)
    }
}

function rerunValidation() {
    state.value = 'RERUNNING'
    setTimeout(() => {
        state.value = 'LOADED'
        showToast('Đã chạy lại validation')
    }, 600)
}

function exportHistory() {
    showToast('Đã xuất lịch sử validation')
}

function clearHistory() {
    state.value = 'CLEARING'
    setTimeout(() => {
        runs.value = []
        state.value = 'LOADED'
        showToast('Đã xóa lịch sử validation')
    }, 400)
}

void onMounted
void ScreenTemplate
void currentLang
</script>

<style scoped src="./dat104.style.css"></style>