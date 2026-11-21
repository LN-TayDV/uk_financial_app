<template>
    <screen-template :title="t('DAT103_1')" screen-id="DAT103A">
        <div class="dat103 dat-root">
            <!-- Z-CMD: Command bar -->
            <div class="z-cmd cmd-bar">
                <div class="cmd-bar__left">
                    <div class="field">
                        <label>Loại dữ liệu</label>
                        <select v-model="dataType" @change="loadThresholds" class="filter-input">
                            <option value="bctc">{{ t('DAT103_2') }}</option>
                            <option value="nh">{{ t('DAT103_3') }}</option>
                            <option value="arap">{{ t('DAT103_4') }}</option>
                            <option value="driver">{{ t('DAT103_5') }}</option>
                        </select>
                    </div>
                    <div class="field">
                        <label>Ngưỡng staleness</label>
                        <input v-model="staleHours" type="number" class="filter-input" min="1" />
                    </div>
                    <span class="cert-badge" :class="certClass">{{ thresholdStatus }}</span>
                </div>
                <div class="cmd-bar__right">
                    <button class="btn btn--primary" @click="saveThreshold">{{ t('DAT103_10') }}</button>
<button class="btn" @click="resetThreshold">{{ t('DAT103_11') }}</button>
<button class="btn" @click="exportThreshold">{{ t('DAT103_12') }}</button>
                </div>
            </div>

            <!-- Z-SUB: KPI strip -->
            <div class="z-sub kpi-strip" v-if="state === 'LOADED'">
                <div class="kpi">
                    <div class="kpi__label">{{ t('DAT103_6') }}</div>
                    <div class="kpi__value">{{ staleHours }} giờ</div>
                    <div class="kpi__sub">ngưỡng dữ liệu lỗi thời</div>
                </div>
                <div class="kpi">
                    <div class="kpi__label">{{ t('DAT103_7') }}</div>
                    <div class="kpi__value">{{ affectedSources }}</div>
                    <div class="kpi__sub">nguồn bị ảnh hưởng</div>
                </div>
                <div class="kpi kpi--alert" v-if="violationCount > 0">
                    <div class="kpi__label">{{ t('DAT103_8') }}</div>
                    <div class="kpi__value kpi__value--danger">{{ violationCount }}</div>
                    <div class="kpi__sub">vi phạm ngưỡng</div>
                </div>
            </div>

            <!-- Z-WORK: Main grid -->
            <div class="z-work" v-if="state === 'LOADED'">
                <div class="work-card card">
                    <div class="card__header">
                        <h3 class="card__title">{{ t('DAT103_9') }}</h3>
                    </div>
                    <div class="card__body pane-body">
                        <div class="table-wrap">
                            <table class="data-table status-matrix">
                                <thead>
                                    <tr>
                                        <th scope="col">Nguồn dữ liệu</th>
                                        <th scope="col">Loại</th>
                                        <th scope="col" class="cell-right">Ngưỡng hiện tại (giờ)</th>
                                        <th scope="col" class="cell-right">Ngưỡng đề xuất</th>
                                        <th scope="col">Trạng thái</th>
                                        <th scope="col">Cập nhật lần cuối</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr v-for="t in thresholds" :key="t.nguon" class="item-row" :class="{'row--error': t.trangThai === 'VIOLATION'}">
                                        <td><strong>{{ t.nguon }}</strong></td>
                                        <td class="cell-mono">{{ t.loai }}</td>
                                        <td class="cell-right num">{{ t.ngưỡngHienTai }}</td>
                                        <td class="cell-right num">{{ t.ngưỡngĐềXuất }}</td>
                                        <td><span class="badge" :class="t.trangThai === 'OK' ? 'badge--ok' : 'badge--error'">{{ t.trangThai === 'OK' ? 'OK' : 'Vi phạm' }}</span></td>
                                        <td class="cell-mono">{{ t.capNhatLanCuoi }}</td>
                                    </tr>
                                    <tr v-if="thresholds.length === 0"><td colspan="6" class="empty-state">{{ t('DAT103_13') }}</td></tr>
                                </tbody>
                            </table>
                        </div>
                        <div v-if="violationCount > 0" class="publish-disabled-notice">
                            {{ violationCount }} nguồn vi phạm ngưỡng staleness → cần cập nhật dữ liệu
                        </div>
                    </div>
                </div>
            </div>

            <!-- States -->
            <div v-if="state === 'LOADING' || state === 'SAVING' || state === 'RESETTING'" class="state-loading">
                <div class="skeleton-line skeleton-title"></div>
                <div class="skeleton-line skeleton-short"></div>
                <div class="skeleton-line"></div>
            </div>
            <div v-if="state === 'ERROR'" class="state-error">
                <p>{{ t('DAT103_14') }}</p>
                <button class="btn btn--primary" @click="loadThresholds">Thử lại</button>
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
 * DAT-103 — Stale Thresholds
 * Main entry. Ngưỡng staleness cho dữ liệu.
 */
const i18n = {
    vi: {
        'DAT103_1': 'Ngưỡng dữ liệu lỗi thời',
        'DAT103_2': 'BCTC',
        'DAT103_3': 'Ngân hàng',
        'DAT103_4': 'Công nợ (AR/AP)',
        'DAT103_5': 'Driver',
        'DAT103_6': 'Ngưỡng staleness',
        'DAT103_7': 'Nguồn bị ảnh hưởng',
        'DAT103_8': 'Vi phạm ngưỡng',
        'DAT103_9': 'Danh sách ngưỡng',
        'DAT103_10': 'Lưu ngưỡng',
        'DAT103_11': 'Đặt lại ngưỡng',
        'DAT103_12': 'Xuất ngưỡng',
        'DAT103_13': 'Không có ngưỡng nào.',
        'DAT103_14': 'Đã xảy ra lỗi',
    },
    en: {
        'DAT103_1': 'Stale Thresholds',
        'DAT103_2': 'BCTC',
        'DAT103_3': 'Bank',
        'DAT103_4': 'AR/AP',
        'DAT103_5': 'Drivers',
        'DAT103_6': 'Staleness Threshold',
        'DAT103_7': 'Affected Sources',
        'DAT103_8': 'Threshold Violations',
        'DAT103_9': 'Threshold List',
        'DAT103_10': 'Save Threshold',
        'DAT103_11': 'Reset Threshold',
        'DAT103_12': 'Export Threshold',
        'DAT103_13': 'No thresholds.',
        'DAT103_14': 'Error occurred',
    }
}

function t(key: string): string {
    const langData = i18n[currentLang.value]
    return langData?.[key as keyof typeof langData] || key
}

interface ThresholdDTO {
    nguon: string
    loai: string
    ngưỡngHienTai: number
    ngưỡngĐềXuất: number
    trangThai: 'OK' | 'VIOLATION'
    capNhatLanCuoi: string
}

import {currentLang} from '@/composables/useLanguage'

type ScreenState = 'INITIAL' | 'LOADING' | 'LOADED' | 'SAVING' | 'RESETTING' | 'ERROR'

const state = ref<ScreenState>('INITIAL')
const dataType = ref<'bctc' | 'nh' | 'arap' | 'driver'>('bctc')
const staleHours = ref(24)

const thresholds = ref<ThresholdDTO[]>([])
const thresholdStatus = ref('Đã cấu hình ngưỡng')
const toastList = ref<Array<{id: number; message: string; isError: boolean}>>([])

let toastCounter = 0
function showToast(message: string, isError = false) {
    const id = ++toastCounter
    toastList.value.push({id, message, isError})
    setTimeout(() => { toastList.value = toastList.value.filter(t => t.id !== id) }, 4000)
}

const affectedSources = computed(() => thresholds.value.length)
const violationCount = computed(() => thresholds.value.filter(t => t.trangThai === 'VIOLATION').length)
const certClass = computed(() => violationCount.value === 0 ? 'cert--certified' : 'cert--draft')

async function loadThresholds() {
    state.value = 'LOADING'
    try {
        await new Promise(r => setTimeout(r, 400))
        thresholds.value = [
            {nguon: 'BCTC_DT', loai: 'bctc', ngưỡngHienTai: 24, ngưỡngĐềXuất: 24, trangThai: 'OK', capNhatLanCuoi: '30/05/2026'},
            {nguon: 'NH_GD', loai: 'nh', ngưỡngHienTai: 4, ngưỡngĐềXuất: 4, trangThai: 'OK', capNhatLanCuoi: '30/05/2026'},
            {nguon: 'AR_AP_HD', loai: 'arap', ngưỡngHienTai: 48, ngưỡngĐềXuất: 24, trangThai: 'VIOLATION', capNhatLanCuoi: '28/05/2026'},
        ]
        staleHours.value = 24
        thresholdStatus.value = 'Đã cấu hình ngưỡng'
        state.value = 'LOADED'
    } catch {
        state.value = 'ERROR'
        showToast('Không tải được ngưỡng', true)
    }
}

function saveThreshold() {
    state.value = 'SAVING'
    setTimeout(() => {
        state.value = 'LOADED'
        showToast('Đã lưu ngưỡng staleness')
    }, 500)
}

function resetThreshold() {
    state.value = 'RESETTING'
    staleHours.value = 24
    setTimeout(() => {
        state.value = 'LOADED'
        showToast('Đã đặt lại ngưỡng')
    }, 400)
}

function exportThreshold() {
    showToast('Đã xuất cấu hình ngưỡng')
}

void onMounted
void ScreenTemplate
void currentLang
</script>

<style scoped src="./dat103.style.css"></style>