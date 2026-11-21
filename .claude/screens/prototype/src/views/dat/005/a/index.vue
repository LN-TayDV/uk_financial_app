<template>
    <screen-template :title="t('DAT005_1')" screen-id="DAT005A">
        <div class="dat005 dat-root">
            <!-- Z-CMD: Command bar -->
            <div class="z-cmd cmd-bar">
                <div class="cmd-bar__left">
                    <div class="field">
                        <label>Loại driver</label>
                        <select v-model="driverType" @change="loadData" class="filter-input">
                            <option value="headcount">{{ t('DAT005_2') }}</option>
                            <option value="units">{{ t('DAT005_3') }}</option>
                            <option value="price">{{ t('DAT005_4') }}</option>
                            <option value="capacity">{{ t('DAT005_5') }}</option>
                        </select>
                    </div>
                    <div class="field">
                        <label>Đơn vị</label>
                        <select v-model="unitId" @change="loadData" class="filter-input">
                            <option value="">{{ t('DAT005_6') }}</option>
                            <option v-for="u in units" :key="u.id" :value="u.id">{{ u.ten }}</option>
                        </select>
                    </div>
                    <div class="field">
                        <label>Kỳ</label>
                        <select v-model="periodId" @change="loadData" class="filter-input">
                            <option v-for="p in periods" :key="p" :value="p">{{ p }}</option>
                        </select>
                    </div>
                    <span class="cert-badge" :class="certClass">{{ refreshStatus }}</span>
                </div>
                <div class="cmd-bar__right">
                    <button class="btn btn--primary" @click="refreshDriver">{{ t('DAT005_13') }}</button>
                    <button class="btn" @click="editDriver">{{ t('DAT005_14') }}</button>
                    <button class="btn" @click="exportDriver">{{ t('DAT005_15') }}</button>
                </div>
            </div>

            <!-- Z-SUB: KPI strip -->
            <div class="z-sub kpi-strip" v-if="state === 'LOADED'">
                <div class="kpi">
                    <div class="kpi__label">{{ t('DAT005_7') }}</div>
                    <div class="kpi__value">{{ driverValue.toLocaleString('vi-VN') }} {{ selectedUnit }}</div>
                    <div class="kpi__sub">Giá trị driver kỳ</div>
                </div>
                <div class="kpi">
                    <div class="kpi__label">{{ t('DAT005_8') }}</div>
                    <div class="kpi__value">{{ changePct >= 0 ? '+' : '' }}{{ changePct.toFixed(1) }}%</div>
                    <div class="kpi__sub">Thay đổi vs kỳ trước</div>
                </div>
                <div class="kpi kpi--alert" v-if="staleDriver">
                    <div class="kpi__label">{{ t('DAT005_9') }}</div>
                    <div class="kpi__value kpi__value--danger">Stale</div>
                    <div class="kpi__sub">Dữ liệu lỗi thời</div>
                </div>
            </div>

            <!-- Z-WORK: Main grid -->
            <div class="z-work" v-if="state === 'LOADED'">
                <div class="work-card card">
                    <div class="card__header">
                        <h3 class="card__title">{{ t('DAT005_10') }}</h3>
                    </div>
                    <div class="card__body pane-body">
                        <div class="table-wrap">
                            <table class="data-table status-matrix">
                                <thead>
                                    <tr>
                                        <th scope="col">Mã driver</th>
                                        <th scope="col">Tên driver</th>
                                        <th scope="col">Loại</th>
                                        <th scope="col" class="cell-right">Giá trị</th>
                                        <th scope="col" class="cell-right">Đơn vị</th>
                                        <th scope="col" class="cell-right">Kỳ trước</th>
                                        <th scope="col">Cập nhật lần cuối</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr v-for="d in drivers" :key="d.maDriver" class="item-row" :class="{'row--stale': d.stale}">
                                        <td class="cell-mono">{{ d.maDriver }}</td>
                                        <td><strong>{{ d.tenDriver }}</strong></td>
                                        <td>{{ d.loai }}</td>
                                        <td class="cell-right num">{{ d.giaTri.toLocaleString('vi-VN') }}</td>
                                        <td>{{ d.donVi }}</td>
                                        <td class="cell-right num">{{ d.kyTruoc !== null ? d.kyTruoc.toLocaleString('vi-VN') : '—' }}</td>
                                        <td class="cell-mono">{{ d.capNhatLanCuoi }}</td>
                                    </tr>
                                    <tr v-if="drivers.length === 0"><td colspan="7" class="empty-state">{{ t('DAT005_16') }}</td></tr>
                                </tbody>
                            </table>
                        </div>
                        <div v-if="staleDriver" class="publish-disabled-notice">
                            Driver dữ liệu lỗi thời → cần làm mới trước khi tính toán
                        </div>
                    </div>
                </div>
            </div>

            <!-- States -->
            <div v-if="state === 'LOADING' || state === 'REFRESHING' || state === 'EDITING'" class="state-loading">
                <div class="skeleton-line skeleton-title"></div>
                <div class="skeleton-line skeleton-short"></div>
                <div class="skeleton-line"></div>
            </div>
            <div v-if="state === 'ERROR'" class="state-error">
                <p>{{ t('DAT005_17') }}</p>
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
 * DAT-005 — Drivers
 * Child of DAT-001. Business driver data sources.
 */
const i18n = {
    vi: {
        'DAT005_1': 'Dữ liệu driver kinh doanh',
        'DAT005_2': 'Nhân sự (Headcount)',
        'DAT005_3': 'Lượng bán (Units)',
        'DAT005_4': 'Đơn giá (Price)',
        'DAT005_5': 'Năng lực (Capacity)',
        'DAT005_6': 'Tất cả đơn vị',
        'DAT005_7': 'Giá trị driver',
        'DAT005_8': 'Thay đổi %',
        'DAT005_9': 'Driver lỗi thời',
        'DAT005_10': 'Danh sách driver',
        'DAT005_11': 'Mã driver',
        'DAT005_12': 'Tên driver',
        'DAT005_13': 'Làm mới driver',
        'DAT005_14': 'Sửa driver',
        'DAT005_15': 'Xuất driver',
        'DAT005_16': 'Không có driver nào.',
        'DAT005_17': 'Đã xảy ra lỗi',
    },
    en: {
        'DAT005_1': 'Business Drivers',
        'DAT005_2': 'Headcount',
        'DAT005_3': 'Units Sold',
        'DAT005_4': 'Price',
        'DAT005_5': 'Capacity',
        'DAT005_6': 'All Units',
        'DAT005_7': 'Driver Value',
        'DAT005_8': 'Change %',
        'DAT005_9': 'Stale Driver',
        'DAT005_10': 'Driver List',
        'DAT005_11': 'Driver Code',
        'DAT005_12': 'Driver Name',
        'DAT005_13': 'Refresh Driver',
        'DAT005_14': 'Edit Driver',
        'DAT005_15': 'Export Driver',
        'DAT005_16': 'No drivers.',
        'DAT005_17': 'Error occurred',
    }
}

function t(key: string): string {
    const langData = i18n[currentLang.value]
    return langData?.[key as keyof typeof langData] || key
}

interface UnitDTO {
    id: string
    ten: string
}
interface DriverDTO {
    maDriver: string
    tenDriver: string
    loai: string
    giaTri: number
    donVi: string
    kyTruoc: number | null
    capNhatLanCuoi: string
    stale: boolean
}

import {currentLang} from '@/composables/useLanguage'

type ScreenState = 'INITIAL' | 'LOADING' | 'LOADED' | 'REFRESHING' | 'EDITING' | 'ERROR'

const state = ref<ScreenState>('INITIAL')
const driverType = ref('headcount')
const unitId = ref('')
const periodId = ref('2026-Q2')

const units = ref<UnitDTO[]>([
    {id: 'u1', ten: 'Chi nhánh Hà Nội'},
    {id: 'u2', ten: 'Chi nhánh TP.HCM'},
    {id: 'u3', ten: 'Chi nhánh Đà Nẵng'},
])
const periods = ref(['2024-Q1', '2024-Q2', '2024-Q3', '2024-Q4', '2025-Q1', '2025-Q2', '2025-Q3', '2025-Q4', '2026-Q1', '2026-Q2'])
const drivers = ref<DriverDTO[]>([])
const refreshStatus = ref('Chưa làm mới')
const toastList = ref<Array<{id: number; message: string; isError: boolean}>>([])

let toastCounter = 0
function showToast(message: string, isError = false) {
    const id = ++toastCounter
    toastList.value.push({id, message, isError})
    setTimeout(() => { toastList.value = toastList.value.filter(t => t.id !== id) }, 4000)
}

const driverValue = computed(() => drivers.value.reduce((s, d) => s + d.giaTri, 0))
const changePct = computed(() => {
    const cur = drivers.value.reduce((s, d) => s + d.giaTri, 0)
    const prev = drivers.value.reduce((s, d) => s + (d.kyTruoc || 0), 0)
    return prev === 0 ? 0 : ((cur - prev) / prev) * 100
})
const staleDriver = computed(() => drivers.value.some(d => d.stale))
const selectedUnit = computed(() => units.value.find(u => u.id === unitId.value)?.ten || '')
const certClass = computed(() => refreshStatus.value === 'Đã làm mới' ? 'cert--certified' : 'cert--draft')

async function loadData() {
    state.value = 'LOADING'
    try {
        await new Promise(r => setTimeout(r, 400))
        drivers.value = [
            {maDriver: 'HC001', tenDriver: 'Số lượng nhân viên', loai: 'headcount', giaTri: 145, donVi: 'người', kyTruoc: 140, capNhatLanCuoi: '30/05/2026', stale: false},
            {maDriver: 'UN002', tenDriver: 'Lượng bán sản phẩm', loai: 'units', giaTri: 8500, donVi: 'chiếc', kyTruoc: 7800, capNhatLanCuoi: '29/05/2026', stale: false},
            {maDriver: 'PR003', tenDriver: 'Đơn giá trung bình', loai: 'price', giaTri: 1250000, donVi: 'VND', kyTruoc: 1200000, capNhatLanCuoi: '28/05/2026', stale: true},
        ]
        refreshStatus.value = 'Đã làm mới'
        state.value = 'LOADED'
    } catch {
        state.value = 'ERROR'
        showToast('Không tải được driver', true)
    }
}

function refreshDriver() {
    state.value = 'REFRESHING'
    setTimeout(() => {
        refreshStatus.value = 'Đã làm mới'
        state.value = 'LOADED'
        showToast('Đã làm mới driver')
    }, 500)
}

function editDriver() {
    state.value = 'EDITING'
    showToast('Mở chế độ chỉnh sửa driver')
}

function exportDriver() {
    showToast('Đã xuất dữ liệu driver')
}

void onMounted
void ScreenTemplate
void currentLang
</script>

<style scoped src="./dat005.style.css"></style>