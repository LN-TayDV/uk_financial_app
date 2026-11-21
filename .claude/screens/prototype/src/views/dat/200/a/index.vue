<template>
    <screen-template :title="t('DAT200_1')" screen-id="DAT200A">
        <div class="dat200 dat-root">
            <!-- Z-CMD: Command bar -->
            <div class="z-cmd cmd-bar">
                <div class="cmd-bar__left">
                    <div class="field">
                        <label>Nhóm metric</label>
                        <select v-model="metricGroup" @change="loadMetrics" class="filter-input">
                            <option value="dupont">{{ t('DAT200_2') }}</option>
                            <option value="profitability">{{ t('DAT200_3') }}</option>
                            <option value="liquidity">{{ t('DAT200_4') }}</option>
                            <option value="efficiency">{{ t('DAT200_5') }}</option>
                        </select>
                    </div>
                    <div class="field">
                        <label>Kỳ</label>
                        <select v-model="periodId" @change="loadMetrics" class="filter-input">
                            <option v-for="p in periods" :key="p" :value="p">{{ p }}</option>
                        </select>
                    </div>
                    <span class="cert-badge" :class="certClass">{{ metricStatus }}</span>
                </div>
                <div class="cmd-bar__right">
                    <button class="btn btn--primary" @click="recalcMetrics">{{ t('DAT200_10') }}</button>
                    <button class="btn" @click="exportMetrics">{{ t('DAT200_11') }}</button>
                    <button class="btn" @click="viewFormula">{{ t('DAT200_12') }}</button>
                </div>
            </div>

            <!-- Z-SUB: KPI strip -->
            <div class="z-sub kpi-strip" v-if="state === 'LOADED'">
                <div class="kpi">
                    <div class="kpi__label">{{ t('DAT200_6') }}</div>
                    <div class="kpi__value">{{ metrics.length }}</div>
                    <div class="kpi__sub">chỉ số FKB</div>
                </div>
                <div class="kpi">
                    <div class="kpi__label">{{ t('DAT200_7') }}</div>
                    <div class="kpi__value">{{ readyCount }}</div>
                    <div class="kpi__sub">chỉ số đã tính</div>
                </div>
                <div class="kpi kpi--alert" v-if="staleCount > 0">
                    <div class="kpi__label">{{ t('DAT200_8') }}</div>
                    <div class="kpi__value kpi__value--danger">{{ staleCount }}</div>
                    <div class="kpi__sub">chỉ số lỗi thời</div>
                </div>
            </div>

            <!-- Z-WORK: Main grid -->
            <div class="z-work" v-if="state === 'LOADED'">
                <div class="work-card card">
                    <div class="card__header">
                        <h3 class="card__title">{{ t('DAT200_9') }}</h3>
                    </div>
                    <div class="card__body pane-body">
                        <div class="table-wrap">
                            <table class="data-table status-matrix">
                                <thead>
                                    <tr>
                                        <th scope="col">Mã chỉ số</th>
                                        <th scope="col">Tên chỉ số</th>
                                        <th scope="col">Nhóm</th>
                                        <th scope="col" class="cell-right">Giá trị</th>
                                        <th scope="col">Công thức</th>
                                        <th scope="col">Trạng thái</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr v-for="m in metrics" :key="m.maChiSo" class="item-row" :class="{'row--stale': m.trangThai === 'STALE'}">
                                        <td class="cell-mono">{{ m.maChiSo }}</td>
                                        <td><strong>{{ m.tenChiSo }}</strong></td>
                                        <td>{{ m.nhom }}</td>
                                        <td class="cell-right num">{{ m.giaTri !== null ? m.giaTri.toFixed(2) : '—' }}</td>
                                        <td class="cell-mono">{{ m.congThuc }}</td>
                                        <td><span class="badge" :class="m.trangThai === 'READY' ? 'badge--ok' : m.trangThai === 'STALE' ? 'badge--error' : 'badge--outline'">{{ m.trangThai === 'READY' ? 'Sẵn sàng' : m.trangThai === 'STALE' ? 'Lỗi thời' : 'Chưa tính' }}</span></td>
                                    </tr>
                                    <tr v-if="metrics.length === 0"><td colspan="6" class="empty-state">{{ t('DAT200_13') }}</td></tr>
                                </tbody>
                            </table>
                        </div>
                        <div v-if="staleCount > 0" class="publish-disabled-notice">
                            {{ staleCount }} chỉ số lỗi thời → cần tính lại trước khi sử dụng
                        </div>
                    </div>
                </div>
            </div>

            <!-- States -->
            <div v-if="state === 'LOADING' || state === 'RECALCULATING' || state === 'VIEWING_FORMULA'" class="state-loading">
                <div class="skeleton-line skeleton-title"></div>
                <div class="skeleton-line skeleton-short"></div>
                <div class="skeleton-line"></div>
            </div>
            <div v-if="state === 'ERROR'" class="state-error">
                <p>{{ t('DAT200_14') }}</p>
                <button class="btn btn--primary" @click="loadMetrics">Thử lại</button>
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
 * DAT-200 — FKB Metrics
 * Child of DAT-001. FKB (Financial Key Benchmark) metrics detail.
 */
const i18n = {
    vi: {
        'DAT200_1': 'Chỉ số FKB',
        'DAT200_2': 'Dupont',
        'DAT200_3': 'Khả năng sinh lời',
        'DAT200_4': 'Khả năng thanh toán',
        'DAT200_5': 'Hiệu quả',
        'DAT200_6': 'Tổng chỉ số',
        'DAT200_7': 'Đã tính',
        'DAT200_8': 'Chỉ số lỗi thời',
        'DAT200_9': 'Danh sách chỉ số FKB',
        'DAT200_10': 'Tính lại chỉ số',
        'DAT200_11': 'Xuất chỉ số',
        'DAT200_12': 'Xem công thức',
        'DAT200_13': 'Không có chỉ số nào.',
        'DAT200_14': 'Đã xảy ra lỗi',
    },
    en: {
        'DAT200_1': 'FKB Metrics',
        'DAT200_2': 'Dupont',
        'DAT200_3': 'Profitability',
        'DAT200_4': 'Liquidity',
        'DAT200_5': 'Efficiency',
        'DAT200_6': 'Total Metrics',
        'DAT200_7': 'Calculated',
        'DAT200_8': 'Stale Metrics',
        'DAT200_9': 'FKB Metric List',
        'DAT200_10': 'Recalculate Metrics',
        'DAT200_11': 'Export Metrics',
        'DAT200_12': 'View Formula',
        'DAT200_13': 'No metrics.',
        'DAT200_14': 'Error occurred',
    }
}

function t(key: string): string {
    const langData = i18n[currentLang.value]
    return langData?.[key as keyof typeof langData] || key
}

interface MetricDTO {
    maChiSo: string
    tenChiSo: string
    nhom: string
    giaTri: number | null
    congThuc: string
    trangThai: 'READY' | 'STALE' | 'PENDING'
}

import {currentLang} from '@/composables/useLanguage'

type ScreenState = 'INITIAL' | 'LOADING' | 'LOADED' | 'RECALCULATING' | 'VIEWING_FORMULA' | 'ERROR'

const state = ref<ScreenState>('INITIAL')
const metricGroup = ref<'dupont' | 'profitability' | 'liquidity' | 'efficiency'>('dupont')
const periodId = ref('2026-Q2')

const periods = ref(['2024-Q1', '2024-Q2', '2024-Q3', '2024-Q4', '2025-Q1', '2025-Q2', '2025-Q3', '2025-Q4', '2026-Q1', '2026-Q2'])
const metrics = ref<MetricDTO[]>([])
const metricStatus = ref('Đã cấu hình chỉ số')
const toastList = ref<Array<{id: number; message: string; isError: boolean}>>([])

let toastCounter = 0
function showToast(message: string, isError = false) {
    const id = ++toastCounter
    toastList.value.push({id, message, isError})
    setTimeout(() => { toastList.value = toastList.value.filter(t => t.id !== id) }, 4000)
}

const readyCount = computed(() => metrics.value.filter(m => m.trangThai === 'READY').length)
const staleCount = computed(() => metrics.value.filter(m => m.trangThai === 'STALE').length)
const certClass = computed(() => staleCount.value === 0 ? 'cert--certified' : 'cert--draft')

async function loadMetrics() {
    state.value = 'LOADING'
    try {
        await new Promise(r => setTimeout(r, 400))
        metrics.value = [
            {maChiSo: 'ROE', tenChiSo: 'Return on Equity', nhom: 'dupont', giaTri: 0.185, congThuc: 'LNST / Vốn chủ sở hữu', trangThai: 'READY'},
            {maChiSo: 'ROA', tenChiSo: 'Return on Assets', nhom: 'dupont', giaTri: 0.092, congThuc: 'LNST / Tổng tài sản', trangThai: 'READY'},
            {maChiSo: 'CR', tenChiSo: 'Current Ratio', nhom: 'liquidity', giaTri: null, congThuc: 'TSTT / NSTT', trangThai: 'STALE'},
            {maChiSo: 'ATO', tenChiSo: 'Asset Turnover', nhom: 'efficiency', giaTri: 0.85, congThuc: 'Doanh thu / Tổng tài sản', trangThai: 'READY'},
        ]
        metricStatus.value = 'Đã cấu hình chỉ số'
        state.value = 'LOADED'
    } catch {
        state.value = 'ERROR'
        showToast('Không tải được chỉ số FKB', true)
    }
}

function recalcMetrics() {
    state.value = 'RECALCULATING'
    setTimeout(() => {
        metrics.value = metrics.value.map(m => ({...m, trangThai: 'READY'}))
        state.value = 'LOADED'
        showToast('Đã tính lại chỉ số FKB')
    }, 500)
}

function exportMetrics() {
    showToast('Đã xuất chỉ số FKB')
}

function viewFormula() {
    state.value = 'VIEWING_FORMULA'
    showToast('Xem công thức tính chỉ số')
}

void onMounted
void ScreenTemplate
void currentLang
</script>

<style scoped src="./dat200.style.css"></style>