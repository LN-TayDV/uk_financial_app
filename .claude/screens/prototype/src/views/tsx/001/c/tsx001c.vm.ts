/**
 * TSX-001.c — Workspace Export Tab
 * ViewModel — Logic & State
 *
 * SPEC:   .claude/screens/TSX/001/c/SPEC.md
 * DOMAIN: .claude/screens/TSX/001/c/domain/design.md
 *   - Bounded Context: TSX (Time Series) — Subdomain Export
 *   - BC-1: Export artifact generation
 *   - Use cases: configureExport · triggerExport · checkExportStatus · getDownloadUrl · cancelExport
 *   - ALGO: ALGO-TSX-001c-001 (config) · ALGO-TSX-001c-002 (exec) · ALGO-TSX-001c-003 (filename)
 * ENTITY: ExportJob entity (domain §5)
 *
 * Pattern: Export configuration dialog (form → job → completion)
 * Zone: Z-CMD + Z-WORK + Z-FB
 * State: IDLE → CONFIGURING → VALIDATING → EXPORTING → COMPLETED · FAILED · CANCELLED
 */

import {computed, ref} from 'vue'
import {currentLang, setLanguage} from '@/composables/useLanguage'

// ============================================================
// LAYER 1: I18N — vi.json keys (14 keys, pattern TSX001C_{N})
// ============================================================
export const i18n = {
    vi: {
        'TSX001C_1': 'Định dạng file',
        'TSX001C_2': 'Từ ngày',
        'TSX001C_3': 'Đến ngày',
        'TSX001C_4': 'Cột dữ liệu',
        'TSX001C_5': 'Tên file',
        'TSX001C_6': 'Xuất',
        'TSX001C_7': 'Hủy',
        'TSX001C_8': 'Đang xuất...',
        'TSX001C_9': 'File đã sẵn sàng',
        'TSX001C_10': 'Tải xuống',
        'TSX001C_11': 'Đóng',
        'TSX001C_12': 'Không có dữ liệu để xuất',
        'TSX001C_13': 'Vui lòng chọn ít nhất một cột',
        'TSX001C_14': 'Đã xuất thành công'
    },
    en: {
        'TSX001C_1': 'File Format',
        'TSX001C_2': 'From Date',
        'TSX001C_3': 'To Date',
        'TSX001C_4': 'Columns',
        'TSX001C_5': 'File Name',
        'TSX001C_6': 'Export',
        'TSX001C_7': 'Cancel',
        'TSX001C_8': 'Exporting...',
        'TSX001C_9': 'File Ready',
        'TSX001C_10': 'Download',
        'TSX001C_11': 'Close',
        'TSX001C_12': 'No data to export',
        'TSX001C_13': 'Select at least one column',
        'TSX001C_14': 'Export successful'
    }
}

export function t(key: string): string {
    const langData = i18n[currentLang.value]
    return langData?.[key as keyof typeof langData] || key
}

export function setLang(lang: 'vi' | 'en') {
    // Delegate to shared language store (singleton in useLanguage.ts).
    setLanguage(lang)
}

// ============================================================
// LAYER 2: DOMAIN TYPES
// ============================================================

export type ScreenState = 'IDLE' | 'CONFIGURING' | 'VALIDATING' | 'EXPORTING' | 'COMPLETED' | 'FAILED' | 'CANCELLED'
export type ExportFormat = 'EXCEL' | 'CSV' | 'PDF' | 'JSON'
export type PeriodType = 'daily' | 'weekly' | 'monthly' | 'quarterly' | 'yearly' | 'all'

/** ColumnSelectionVO — per domain §4 */
export interface ColumnSelectionVO {
    columnId: string
    label: string
    visible: boolean
    order: number
}

/** ExportRangeVO — per domain §4 */
export interface ExportRangeVO {
    startDate?: string
    endDate?: string
    periodType: PeriodType
}

/** ExportJob — per domain §5 */
export interface ExportJob {
    id: string
    format: ExportFormat
    range: ExportRangeVO
    columns: ColumnSelectionVO[]
    filename: string
    status: 'IDLE' | 'CONFIGURING' | 'EXPORTING' | 'COMPLETED' | 'FAILED' | 'CANCELLED'
    progress: number
    fileSize?: number
    rowCount?: number
    downloadUrl?: string
    expiresAt?: string
    createdAt: string
}

// ============================================================
// LAYER 3: DOMAIN SERVICE — UC-TSX-001c
// ============================================================

const MAX_ROWS = {EXCEL: 65536, CSV: Number.POSITIVE_INFINITY, PDF: 1000, JSON: Number.POSITIVE_INFINITY} as const

const DEFAULT_COLUMNS: ColumnSelectionVO[] = [
    {columnId: 'metric', label: 'Metric', visible: true, order: 1},
    {columnId: 'value', label: 'Value', visible: true, order: 2},
    {columnId: 'qoq', label: 'Δ QoQ', visible: true, order: 3},
    {columnId: 'yoy', label: 'Δ YoY', visible: true, order: 4},
    {columnId: 'cagr', label: 'CAGR 3Y', visible: true, order: 5}
]

export class ExportService {

    /**
     * configureExport — initialize job with defaults
     */
    static configure(_viewId: string, format: ExportFormat, range: ExportRangeVO): ExportJob {
        return {
            id: 'job-' + Date.now(),
            format,
            range,
            columns: DEFAULT_COLUMNS,
            filename: '',
            status: 'IDLE',
            progress: 0,
            createdAt: new Date().toISOString()
        }
    }

    /**
     * generateFilename — BR-TSX-001c-04/05/06
     */
    static generateFilename(format: ExportFormat, metric: string, startDate?: string, endDate?: string): string {
        const ext = {EXCEL: 'xlsx', CSV: 'csv', PDF: 'pdf', JSON: 'json'}[format]
        const safeMetric = metric.replace(/[^a-zA-Z0-9_-]/g, '_').substring(0, 50)
        const ds = (startDate || 'all').replace(/-/g, '')
        const de = (endDate || 'now').replace(/-/g, '')
        return `tsx_${safeMetric}_${ds}_${de}.${ext}`.substring(0, 128)
    }

    /**
     * triggerExport — UC-TSX-001c
     */
    static async triggerExport(job: ExportJob): Promise<ExportJob> {
        // Simulate progress
        return new Promise(resolve => {
            const updates = [25, 50, 75, 100]
            let i = 0
            const tick = () => {
                if (i >= updates.length) {
                    resolve({
                        ...job,
                        status: 'COMPLETED',
                        progress: 100,
                        rowCount: 320,
                        fileSize: 48_000,
                        downloadUrl: `blob:exports/${job.id}.${job.format.toLowerCase()}`,
                        expiresAt: new Date(Date.now() + 24 * 3600_000).toISOString()
                    })
                    return
                }
                i++
                setTimeout(tick, 250)
            }
            tick()
        })
    }

    /**
     * cancelExport — UC-TSX-001c
     */
    static cancelExport(_jobId: string): void {
        // No-op in mock
    }

    /**
     * getDownloadUrl — UC-TSX-001c (signed URL, 24h expiry)
     */
    static getDownloadUrl(job: ExportJob): string {
        return job.downloadUrl || ''
    }
}

// ============================================================
// LAYER 4: STATE
// ============================================================

const screenState = ref<ScreenState>('IDLE')
const job = ref<ExportJob | null>(null)
const errorMessage = ref('')
const validationError = ref('')
const fileBlob = ref<Blob | null>(null)

// ============================================================
// LAYER 5: COMPUTED
// ============================================================

const formatOptions: {value: ExportFormat, label: string}[] = [
    {value: 'EXCEL', label: 'Excel (.xlsx)'},
    {value: 'CSV', label: 'CSV (.csv)'},
    {value: 'PDF', label: 'PDF (.pdf)'},
    {value: 'JSON', label: 'JSON (.json)'}
]

const periodOptions: {value: PeriodType, label: string}[] = [
    {value: 'all', label: 'Tất cả'},
    {value: 'daily', label: 'Ngày'},
    {value: 'weekly', label: 'Tuần'},
    {value: 'monthly', label: 'Tháng'},
    {value: 'quarterly', label: 'Quý'},
    {value: 'yearly', label: 'Năm'}
]

const canExport = computed(() =>
    screenState.value !== 'EXPORTING' &&
    !!job.value &&
    job.value.columns.some(c => c.visible) &&
    !validationError.value
)

const visibleColumnCount = computed(() =>
    job.value?.columns.filter(c => c.visible).length || 0
)

const isOverLimit = computed(() => {
    if (!job.value) return false
    const max = MAX_ROWS[job.value.format]
    if (max === Number.POSITIVE_INFINITY) return false
    return (job.value.rowCount || 0) > max
})

// ============================================================
// LAYER 6: ACTIONS
// ============================================================

function initJob() {
    job.value = ExportService.configure('cv-001', 'EXCEL', {
        startDate: '2023-10-01',
        endDate: '2026-06-30',
        periodType: 'quarterly'
    })
    job.value.filename = ExportService.generateFilename('EXCEL', 'roe', '2023-10-01', '2026-06-30')
    screenState.value = 'IDLE'
}

function setFormat(format: ExportFormat) {
    if (!job.value) return
    job.value = {...job.value, format}
    job.value.filename = ExportService.generateFilename(format, 'roe', job.value.range.startDate, job.value.range.endDate)
}

function setRange(key: 'startDate' | 'endDate', value: string) {
    if (!job.value) return
    job.value = {...job.value, range: {...job.value.range, [key]: value}}
    job.value.filename = ExportService.generateFilename(job.value.format, 'roe', job.value.range.startDate, job.value.range.endDate)
}

function setPeriodType(periodType: PeriodType) {
    if (!job.value) return
    job.value = {...job.value, range: {...job.value.range, periodType}}
}

function setFilename(filename: string) {
    if (!job.value) return
    // BR-TSX-001c-06: max 128 chars
    job.value = {...job.value, filename: filename.substring(0, 128)}
}

function toggleColumn(columnId: string) {
    if (!job.value) return
    const updated = job.value.columns.map(c =>
        c.columnId === columnId ? {...c, visible: !c.visible} : c
    )
    job.value = {...job.value, columns: updated}
}

function toggleAllColumns(visible: boolean) {
    if (!job.value) return
    job.value = {
        ...job.value,
        columns: job.value.columns.map(c => ({...c, visible}))
    }
}

function validate(): boolean {
    if (!job.value) return false
    if (!job.value.columns.some(c => c.visible)) {
        validationError.value = t('TSX001C_13')
        return false
    }
    if (job.value.range.startDate && job.value.range.endDate) {
        if (new Date(job.value.range.startDate) > new Date(job.value.range.endDate)) {
            validationError.value = 'Ngày bắt đầu phải trước ngày kết thúc'
            return false
        }
    }
    validationError.value = ''
    return true
}

async function startExport() {
    if (!job.value) return
    screenState.value = 'VALIDATING'
    if (!validate()) {
        screenState.value = 'IDLE'
        return
    }
    screenState.value = 'EXPORTING'
    job.value = {...job.value, status: 'EXPORTING', progress: 0}
    try {
        const result = await ExportService.triggerExport(job.value)
        job.value = result
        // Build mock blob
        const ext = result.format.toLowerCase()
        const mime = {excel: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', csv: 'text/csv', pdf: 'application/pdf', json: 'application/json'}[ext] || 'application/octet-stream'
        fileBlob.value = new Blob(['mock data'], {type: mime})
        screenState.value = 'COMPLETED'
    } catch (_e) {
        job.value = {...job.value, status: 'FAILED'}
        screenState.value = 'FAILED'
        errorMessage.value = t('TSX001C_8')
    }
}

function cancelExport() {
    if (!job.value) return
    ExportService.cancelExport(job.value.id)
    job.value = {...job.value, status: 'CANCELLED'}
    screenState.value = 'CANCELLED'
}

function downloadFile() {
    if (!job.value?.downloadUrl || !fileBlob.value) return
    const url = URL.createObjectURL(fileBlob.value)
    const a = document.createElement('a')
    a.href = url
    a.download = job.value.filename
    a.click()
    URL.revokeObjectURL(url)
}

function closeCompletion() {
    screenState.value = 'IDLE'
    initJob()
}

function retry() {
    startExport()
}

function formatExpiry(iso: string): string {
    const d = new Date(iso)
    return `${d.getHours()}:${String(d.getMinutes()).padStart(2, '0')}`
}

function formatSize(bytes: number): string {
    if (bytes < 1024) return bytes + ' B'
    if (bytes < 1024 * 1024) return Math.round(bytes / 1024) + ' KB'
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB'
}

// ============================================================
// EXPORTS
// ============================================================

export {
    screenState,
    job,
    errorMessage,
    validationError,
    fileBlob,
    formatOptions,
    periodOptions,
    canExport,
    visibleColumnCount,
    isOverLimit,
    initJob,
    setFormat,
    setRange,
    setPeriodType,
    setFilename,
    toggleColumn,
    toggleAllColumns,
    startExport,
    cancelExport,
    downloadFile,
    closeCompletion,
    retry,
    formatExpiry,
    formatSize
}
