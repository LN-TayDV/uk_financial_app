import {currentLang} from '@/composables/useLanguage'
import {computed, ref} from 'vue'

/**
 * DAT-005 — Drivers
 * Child of DAT-001. Business driver data sources.
 *
 * Traceability:
 * - DTOs: UnitDTO, DriverDTO, DriverRefreshDTO
 * - States: INITIAL, LOADING, LOADED, REFRESHING, EDITING, ERROR
 * - I18N: DAT005_1..17 (vi/en parity)
 */

export const i18n = {
    vi: {
        'DAT005A_1': 'Dữ liệu driver kinh doanh',
        'DAT005A_10': 'Nhân sự (Headcount)',
        'DAT005A_11': 'Lượng bán (Units)',
        'DAT005A_12': 'Đơn giá (Price)',
        'DAT005A_13': 'Năng lực (Capacity)',
        'DAT005A_14': 'Tất cả đơn vị',
        'DAT005A_15': 'Giá trị driver',
        'DAT005A_16': 'Thay đổi %',
        'DAT005A_17': 'Driver lỗi thời',
        'DAT005A_2': 'Danh sách driver',
        'DAT005A_3': 'Mã driver',
        'DAT005A_4': 'Tên driver',
        'DAT005A_5': 'Làm mới driver',
        'DAT005A_6': 'Sửa driver',
        'DAT005A_7': 'Xuất driver',
        'DAT005A_8': 'Không có driver nào.',
        'DAT005A_9': 'Đã xảy ra lỗi',
        'DAT005A_18': 'Chưa làm mới',
        'DAT005A_19': 'Đã làm mới'
    },
    en: {
        'DAT005A_1': 'Business Drivers',
        'DAT005A_10': 'Headcount',
        'DAT005A_11': 'Units Sold',
        'DAT005A_12': 'Price',
        'DAT005A_13': 'Capacity',
        'DAT005A_14': 'All Units',
        'DAT005A_15': 'Driver Value',
        'DAT005A_16': 'Change %',
        'DAT005A_17': 'Stale Driver',
        'DAT005A_2': 'Driver List',
        'DAT005A_3': 'Driver Code',
        'DAT005A_4': 'Driver Name',
        'DAT005A_5': 'Refresh Driver',
        'DAT005A_6': 'Edit Driver',
        'DAT005A_7': 'Export Driver',
        'DAT005A_8': 'No drivers.',
        'DAT005A_9': 'Error occurred',
        'DAT005A_18': 'Not refreshed',
        'DAT005A_19': 'Refreshed'
    }
}

export function t(key: string): string {
    const langData = i18n[currentLang.value]
    return langData?.[key as keyof typeof langData] || key
}

export interface UnitDTO {
    id: string
    ten: string
}
export interface DriverDTO {
    maDriver: string
    tenDriver: string
    loai: string
    giaTri: number
    donVi: string
    kyTruoc: number | null
    capNhatLanCuoi: string
    stale: boolean
}
export interface DriverRefreshDTO {
    driverType: string
    refreshedAt: string
    status: 'OK' | 'STALE' | 'ERROR'
}

export type ScreenState = 'INITIAL' | 'LOADING' | 'LOADED' | 'REFRESHING' | 'EDITING' | 'ERROR'

export const state = ref<ScreenState>('INITIAL')
export const driverType = ref('headcount')
export const unitId = ref('')
export const periodId = ref('2026-Q2')

export const units = ref<UnitDTO[]>([
    {id: 'u1', ten: 'Chi nhánh Hà Nội'},
    {id: 'u2', ten: 'Chi nhánh TP.HCM'},
    {id: 'u3', ten: 'Chi nhánh Đà Nẵng'},
])
export const periods = ref(['2024-Q1', '2024-Q2', '2024-Q3', '2024-Q4', '2025-Q1', '2025-Q2', '2025-Q3', '2025-Q4', '2026-Q1', '2026-Q2'])
export const drivers = ref<DriverDTO[]>([])
export const refreshStatus = ref('Chưa làm mới')
export const toastList = ref<Array<{id: number; message: string; isError: boolean}>>([])

let toastCounter = 0
export function showToast(message: string, isError = false) {
    const id = ++toastCounter
    toastList.value.push({id, message, isError})
    setTimeout(() => { toastList.value = toastList.value.filter(t => t.id !== id) }, 4000)
}

export const driverValue = computed(() => drivers.value.reduce((s, d) => s + d.giaTri, 0))
export const changePct = computed(() => {
    const cur = drivers.value.reduce((s, d) => s + d.giaTri, 0)
    const prev = drivers.value.reduce((s, d) => s + (d.kyTruoc || 0), 0)
    return prev === 0 ? 0 : ((cur - prev) / prev) * 100
})
export const staleDriver = computed(() => drivers.value.some(d => d.stale))
export const selectedUnit = computed(() => units.value.find(u => u.id === unitId.value)?.ten || '')
export const certClass = computed(() => refreshStatus.value === 'Đã làm mới' ? 'cert--certified' : 'cert--draft')

export async function loadData() {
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

export function refreshDriver() {
    state.value = 'REFRESHING'
    setTimeout(() => {
        refreshStatus.value = 'Đã làm mới'
        state.value = 'LOADED'
        showToast('Đã làm mới driver')
    }, 500)
}

export function editDriver() {
    state.value = 'EDITING'
    showToast('Mở chế độ chỉnh sửa driver')
}

export function exportDriver() {
    showToast('Đã xuất dữ liệu driver')
}