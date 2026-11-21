import {currentLang} from '@/composables/useLanguage'

/**
 * ACC003 ViewModel — Xuất báo cáo dòng tiền
 * ALGO-004: ExportPayload -> exportBtn
 * Export transformation: CashFlowStatement[] -> PDF/Excel/CSV/JSON
 */
import {computed, ref} from 'vue'

// ============ Types ============
export type ExportFormat = 'PDF' | 'EXCEL' | 'CSV' | 'JSON'
export type ModalState = 'IDLE' | 'GENERATING' | 'SUCCESS' | 'ERROR'

export interface ExportResult {
    exportId: string
    format: ExportFormat
    fileName: string
    recordCount: number
    generatedAt: string
    expiresAt: string
}

// ============ i18n ============
export const i18n = {
    vi: {
        'ACC003A_1': 'Xuất báo cáo dòng tiền',
        'ACC003A_10': '{filename} — {n} bản ghi',
        'ACC003A_11': 'Link hết hạn sau: 1 giờ',
        'ACC003A_12': 'Định dạng',
        'ACC003A_13': 'Không thể tạo file — vui lòng thử lại',
        'ACC003A_14': 'Không có dữ liệu trong khoảng đã chọn',
        'ACC003A_15': 'Bắt đầu tải file...',
        'ACC003A_16': 'Đang tạo file...',
        'ACC003A_17': 'PDF',
        'ACC003A_18': 'Thử lại',
        'ACC003A_19': 'Excel',
        'ACC003A_2': 'Gợi ý: chọn trong cùng kỳ tài chính',
        'ACC003A_20': 'bản ghi',
        'ACC003A_21': 'CSV',
        'ACC003A_22': 'JSON',
        'ACC003A_23': 'Khoảng ngày (tùy chọn)',
        'ACC003A_24': 'Từ ngày',
        'ACC003A_25': 'Đến ngày',
        'ACC003A_3': 'Ngày bắt đầu phải trước ngày kết thúc',
        'ACC003A_4': 'Ước tính: ~{n} bản ghi',
        'ACC003A_5': 'Dữ liệu quá lớn — vui lòng thu hẹp khoảng ngày',
        'ACC003A_6': 'Bắt đầu xuất',
        'ACC003A_7': 'Hủy',
        'ACC003A_8': 'Tải file',
        'ACC003A_9': 'File sẵn sàng'
    },
    en: {
        'ACC003A_1': 'Export Cash Flow Report',
        'ACC003A_10': '{filename} — {n} records',
        'ACC003A_11': 'Link expires in: 1 hour',
        'ACC003A_12': 'Format',
        'ACC003A_13': 'Failed to generate file — please retry',
        'ACC003A_14': 'No data in selected range',
        'ACC003A_15': 'Starting download...',
        'ACC003A_16': 'Generating file...',
        'ACC003A_17': 'PDF',
        'ACC003A_18': 'Retry',
        'ACC003A_19': 'Excel',
        'ACC003A_2': 'Suggestion: choose within same fiscal period',
        'ACC003A_20': 'records',
        'ACC003A_21': 'CSV',
        'ACC003A_22': 'JSON',
        'ACC003A_23': 'Date Range (optional)',
        'ACC003A_24': 'From Date',
        'ACC003A_25': 'To Date',
        'ACC003A_3': 'Start date must be before end date',
        'ACC003A_4': 'Estimate: ~{n} records',
        'ACC003A_5': 'Data too large — please narrow date range',
        'ACC003A_6': 'Start Export',
        'ACC003A_7': 'Cancel',
        'ACC003A_8': 'Download File',
        'ACC003A_9': 'File Ready'
    },
} as const

export type I18nKey = keyof typeof i18n.vi

export function t(key: I18nKey): string {
    return (i18n[currentLang.value as keyof typeof i18n] as Record<string, string>)[key] || key
}

function formatTemplate(str: string, vars: Record<string, string | number>): string {
    let out = str
    Object.keys(vars).forEach(k => {
        out = out.split(`{${k}}`).join(String(vars[k]))
    })
    return out
}

// ============ Mock Data ============
const mockStatements = [
    {
        id: 'CF001',
        date: '2026-07-01',
        type: 'INFLOW',
        category: 'OPERATING',
        amount: 45.0,
        status: 'PENDING',
        description: 'Thu tien ban hang',
        reference: 'NAP-001'
    },
    {
        id: 'CF002',
        date: '2026-07-15',
        type: 'OUTFLOW',
        category: 'OPERATING',
        amount: 38.0,
        status: 'COMPLETED',
        description: 'Chi tra nha cung cap',
        reference: 'WIT-001'
    },
    {
        id: 'CF003',
        date: '2026-08-05',
        type: 'OUTFLOW',
        category: 'INVESTING',
        amount: 12.5,
        status: 'PENDING',
        description: 'Mua thiet bi moi',
        reference: 'WIT-002'
    },
    {
        id: 'CF004',
        date: '2026-08-20',
        type: 'INFLOW',
        category: 'FINANCING',
        amount: 22.0,
        status: 'PENDING',
        description: 'Von vay ngan hang',
        reference: 'NAP-002'
    },
    {
        id: 'CF005',
        date: '2026-08-25',
        type: 'OUTFLOW',
        category: 'OPERATING',
        amount: 8.3,
        status: 'BREACH',
        description: 'Thanh toan ky phi',
        reference: 'WIT-003'
    },
    {
        id: 'CF006',
        date: '2026-09-01',
        type: 'OUTFLOW',
        category: 'OPERATING',
        amount: 15.0,
        status: 'PENDING',
        description: 'Luong thang 9',
        reference: 'WIT-004'
    },
    {
        id: 'CF007',
        date: '2026-09-15',
        type: 'INFLOW',
        category: 'OPERATING',
        amount: 35.0,
        status: 'PENDING',
        description: 'Thu tien KH lon',
        reference: 'NAP-003'
    },
    {
        id: 'CF008',
        date: '2026-09-25',
        type: 'OUTFLOW',
        category: 'INVESTING',
        amount: 10.0,
        status: 'PENDING',
        description: 'Dau tu co phieu',
        reference: 'WIT-005'
    },
    {
        id: 'CF009',
        date: '2026-09-30',
        type: 'OUTFLOW',
        category: 'OPERATING',
        amount: 2.3,
        status: 'PENDING',
        description: 'Chi phi cuoi ky',
        reference: 'WIT-006'
    },
]

// ============ State ============
export const modalState = ref<ModalState>('IDLE')
export const selectedFormat = ref<ExportFormat>('PDF')
export const dateFrom = ref('')
export const dateTo = ref('')
export const dateError = ref(false)
export const recordCount = ref(9)
export const recordEstimate = computed(() => formatTemplate(t('ACC003_12'), {n: recordCount.value}))
export const exportResult = ref<ExportResult | null>(null)
export const errorMessage = ref('')

// ============ Actions ============
export function onDateChange() {
    if (dateFrom.value && dateTo.value && dateFrom.value > dateTo.value) {
        dateError.value = true
        return
    }
    dateError.value = false

    // Estimate record count
    let filtered = [...mockStatements]
    if (dateFrom.value) filtered = filtered.filter(r => r.date >= dateFrom.value)
    if (dateTo.value) filtered = filtered.filter(r => r.date <= dateTo.value)
    recordCount.value = filtered.length
}

export function getFormatExt(format: ExportFormat): string {
    switch (format) {
        case 'PDF':
            return 'pdf'
        case 'EXCEL':
            return 'xlsx'
        case 'CSV':
            return 'csv'
        case 'JSON':
            return 'json'
    }
}

export async function startExport(): Promise<void> {
    if (dateFrom.value && dateTo.value && dateFrom.value > dateTo.value) {
        dateError.value = true
        return
    }

    modalState.value = 'GENERATING'

    await new Promise(resolve => setTimeout(resolve, 1500))

    const ext = getFormatExt(selectedFormat.value)
    const result: ExportResult = {
        exportId: 'EXP-' + Date.now(),
        format: selectedFormat.value,
        fileName: `cashflow_Q3_2026.${ext === 'xlsx' ? 'xlsx' : ext}`,
        recordCount: recordCount.value,
        generatedAt: new Date().toISOString(),
        expiresAt: new Date(Date.now() + 3600000).toISOString(),
    }

    exportResult.value = result
    modalState.value = 'SUCCESS'
}

export function retry() {
    modalState.value = 'IDLE'
    exportResult.value = null
    errorMessage.value = ''
}

export function downloadFile() {
    if (exportResult.value) {
        // Download simulation — file name already displayed in SUCCESS state UI.
        // alert() removed per FIN-003 (no browser alert in production UI).
    }
}

export function close() {
    modalState.value = 'IDLE'
    exportResult.value = null
    dateFrom.value = ''
    dateTo.value = ''
    dateError.value = false
    errorMessage.value = ''
}


