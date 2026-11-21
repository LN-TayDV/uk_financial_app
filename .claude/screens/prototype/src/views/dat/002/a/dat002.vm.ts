import {currentLang} from '@/composables/useLanguage'
import {computed, ref} from 'vue'

/**
 * DAT-002 — BCTC (B01/B02/B03)
 * ViewModel — Logic & State
 *
 * Traceability (SPEC §7 / §9 / §13):
 * - DTOs: BCTCDTO, BCTCItemDTO, BCTCVersionDTO, BCTCImportResult, CompareDTO
 * - ALGO: ALGO-DAT002-001 getBCTC, ALGO-DAT002-002 import, ALGO-DAT002-003 publish, ALGO-DAT002-004 versions, ALGO-DAT002-005 compare, ALGO-DAT002-006 validate
 * - States: INITIAL, LOADING, LOADED, VERSION_HISTORY, IMPORTING, IMPORT_RESULT, PUBLISHING, COMPARING, CERTIFIED_LOCK, REMAP_WARNING, ERROR
 * - I18N: DAT002_1..21 (vi/en parity)
 */

export const i18n = {
    vi: {
        'DAT002A_1': 'Bộ BCTC',
        'DAT002A_10': 'So với kỳ trước',
        'DAT002A_11': 'Xuất báo cáo nháp',
        'DAT002A_12': 'Kỳ báo cáo',
        'DAT002A_13': 'Chưa nhập',
        'DAT002A_14': 'Lỗi dữ liệu',
        'DAT002A_15': 'Kỳ đã chốt',
        'DAT002A_16': 'Chế độ kế toán',
        'DAT002A_17': 'Mã chỉ tiêu',
        'DAT002A_18': 'Tên chỉ tiêu',
        'DAT002A_19': 'Giá trị',
        'DAT002A_2': 'Lỗi',
        'DAT002A_20': 'Đơn vị',
        'DAT002A_21': 'Bộ dữ liệu bắt buộc',
        'DAT002A_22': 'Cột file import',
        'DAT002A_3': 'Thay đổi % kỳ trước',
        'DAT002A_4': 'Danh mục chỉ tiêu',
        'DAT002A_5': 'B01',
        'DAT002A_6': 'B02',
        'DAT002A_7': 'B03',
        'DAT002A_8': 'Nhập file',
        'DAT002A_9': 'Xem trước'
    },
    en: {
        'DAT002A_1': 'Financial Statements',
        'DAT002A_10': 'Compare vs Prev',
        'DAT002A_11': 'Export Draft',
        'DAT002A_12': 'Reporting Period',
        'DAT002A_13': 'Not Imported',
        'DAT002A_14': 'Data Error',
        'DAT002A_15': 'Period Certified',
        'DAT002A_16': 'Accounting Standard',
        'DAT002A_17': 'Item Code',
        'DAT002A_18': 'Item Name',
        'DAT002A_19': 'Value',
        'DAT002A_2': 'Error',
        'DAT002A_20': 'Unit',
        'DAT002A_21': 'Required Packs',
        'DAT002A_22': 'Source Column',
        'DAT002A_3': 'Change % vs Prev',
        'DAT002A_4': 'Item Catalog',
        'DAT002A_5': 'B01',
        'DAT002A_6': 'B02',
        'DAT002A_7': 'B03',
        'DAT002A_8': 'Import File',
        'DAT002A_9': 'Preview'
    }
}

export function t(key: string): string {
    const langData = i18n[currentLang.value]
    return langData?.[key as keyof typeof langData] || key
}

export interface BCTCDTO {
    periodId: string
    accountingStandard: 'TT99' | 'TT200' | 'TT133'
    items: BCTCItemDTO[]
    version: string
    status: 'DRAFT' | 'CERTIFIED'
    hash: string
}
export interface BCTCItemDTO {
    maChiTieu: string
    nhanVN: string
    giaTri: number | null
    donVi: string
    packBatBuoc: string[]
    nguonCotFile: string
    loiValidate?: string
    deltaKyTruoc?: number
}
export interface BCTCVersionDTO {
    version: string
    hash: string
    createdAt: string
    createdBy: string
}
export interface BCTCImportResult {
    success: boolean
    rowCount: number
    errors: {row: number; field: string; message: string}[]
}
export interface CompareDTO {
    periodId: string
    prevPeriodId: string
    items: BCTCItemDTO[]
}

export type ScreenState = 'INITIAL' | 'LOADING' | 'LOADED' | 'VERSION_HISTORY' | 'IMPORTING' | 'IMPORT_RESULT' | 'PUBLISHING' | 'COMPARING' | 'CERTIFIED_LOCK' | 'REMAP_WARNING' | 'ERROR'

export const state = ref<ScreenState>('INITIAL')
export const statementTab = ref<'flat' | 'B01' | 'B02' | 'B03'>('flat')
export const periodId = ref('2026-Q2')
export const accountingStandard = ref<'TT99' | 'TT200' | 'TT133'>('TT133')
export const certStatus = ref<'DRAFT' | 'CERTIFIED'>('DRAFT')
export const activeTab = ref<'grid' | 'history'>('grid')
export const showDelta = ref(false)

export const periods = ref(['2024-Q1', '2024-Q2', '2024-Q3', '2024-Q4', '2025-Q1', '2025-Q2', '2025-Q3', '2025-Q4', '2026-Q1', '2026-Q2'])
export const bctc = ref<BCTCDTO | null>(null)
export const versions = ref<BCTCVersionDTO[]>([])
export const importResult = ref<BCTCImportResult>({success: false, rowCount: 0, errors: []})
export const toastList = ref<Array<{id: number; message: string; isError: boolean}>>([])

let toastCounter = 0
export function showToast(message: string, isError = false) {
    const id = ++toastCounter
    toastList.value.push({id, message, isError})
    setTimeout(() => { toastList.value = toastList.value.filter(t => t.id !== id) }, 4000)
}

export const items = computed(() => bctc.value?.items || [])
export const errorCount = computed(() => items.value.filter(i => i.loiValidate).length)
export const publishDisabled = computed(() => errorCount.value > 0 || certStatus.value === 'CERTIFIED')
export const certLabel = computed(() => certStatus.value === 'CERTIFIED' ? 'Đã chốt' : 'Nháp')
export const certClass = computed(() => certStatus.value === 'CERTIFIED' ? 'cert--certified' : 'cert--draft')

export async function loadData() {
    state.value = 'LOADING'
    try {
        await new Promise(r => setTimeout(r, 400))
        bctc.value = {
            periodId: periodId.value,
            accountingStandard: accountingStandard.value,
            items: [
                {maChiTieu: 'DT', nhanVN: 'Doanh thu thuần', giaTri: 180000000000, donVi: 'VND', packBatBuoc: ['Dupont', 'DSO'], nguonCotFile: 'col_DT'},
                {maChiTieu: 'LNST', nhanVN: 'Lợi nhuận sau thuế', giaTri: 25000000000, donVi: 'VND', packBatBuoc: ['Dupont'], nguonCotFile: 'col_LNST'},
                {maChiTieu: 'TS', nhanVN: 'Tổng tài sản', giaTri: 500000000000, donVi: 'VND', packBatBuoc: ['B01'], nguonCotFile: 'col_TS'},
                {maChiTieu: 'NQ', nhanVN: 'Nợ phải trả', giaTri: 150000000000, donVi: 'VND', packBatBuoc: ['B01'], nguonCotFile: 'col_NQ', loiValidate: 'V-BCTC-02: values out of range'},
            ],
            version: 'v1.0',
            status: 'DRAFT',
            hash: 'abc123',
        }
        state.value = 'LOADED'
    } catch {
        state.value = 'ERROR'
        showToast('Không tải được BCTC', true)
    }
}

export async function importFile() {
    state.value = 'IMPORTING'
    try {
        await new Promise(r => setTimeout(r, 600))
        importResult.value = {success: true, rowCount: 4, errors: []}
        state.value = 'IMPORT_RESULT'
        showToast('Import thành công: 4 dòng')
    } catch {
        state.value = 'ERROR'
        showToast('Import thất bại', true)
    }
}

export function preview() {
    showToast('Xem trước dữ liệu import')
}

export async function compare() {
    state.value = 'COMPARING'
    try {
        await new Promise(r => setTimeout(r, 400))
        showDelta.value = true
        state.value = 'LOADED'
        showToast('Đã hiển thị Δ% kỳ trước')
    } catch {
        state.value = 'ERROR'
        showToast('So sánh thất bại', true)
    }
}

export async function publishDraft() {
    if (publishDisabled.value) return
    state.value = 'PUBLISHING'
    try {
        await new Promise(r => setTimeout(r, 500))
        certStatus.value = 'CERTIFIED'
        state.value = 'LOADED'
        showToast('Đã publish nháp BCTC')
    } catch {
        state.value = 'ERROR'
        showToast('Publish thất bại', true)
    }
}

export function loadVersions() {
    activeTab.value = 'history'
    state.value = 'LOADING'
    setTimeout(() => {
        versions.value = [
            {version: 'v1.0', hash: 'abc123', createdAt: '30/06/2026 10:00', createdBy: 'KTT'},
            {version: 'v0.9', hash: 'def456', createdAt: '29/06/2026 08:30', createdBy: 'KTT'},
        ]
        state.value = 'LOADED'
    }, 400)
}