import {currentLang} from '@/composables/useLanguage'

/**
 * TSX001C ViewModel — Xuất dữ liệu (Data export)
 *
 * Capability: T7 — job bất đồng bộ.
 * Contract:   `POST /api/v1/jobs/enqueue` → `uk.core/application/web/api/jobs_router.py:89`
 *             `GET  /api/v1/jobs/{job_id}`  → `uk.core/application/web/api/jobs_router.py:95`
 *             DTO: `{id, jobType, status, payload, result, error, createdAt, updatedAt, taskId, state, progress}`
 * Parent:     TSX-001a (màn con — có nút quay lại).
 *
 * ⚠ DOMAIN_GAP-TSX-04 — handler mặc định của `/jobs/enqueue` chỉ trả `{"ok": true, "echo": body}`;
 *   **không sinh file**. Vì vậy:
 *   - Màn này theo dõi `status`/`progress` thật của job (đúng contract).
 *   - Nút tải xuống tạo file **client-side** từ dữ liệu đang có trong bộ nhớ,
 *     và được ghi rõ trong nhãn ("bản cục bộ").
 *   → KHÔNG được bịa `downloadUrl` / `fileSize` / `rowCount` như bản cũ.
 *
 * Bằng chứng: `.claude/screens/TSX/TSX_DOMAIN_RESET.md` §3 (T7), §5 (BR-TSX-015, 016), §8 (GAP-04)
 * Thiết kế:   `.claude/screens/TSX/TSX_SCREEN_SYSTEM_DESIGN.md` §7.3
 */

import {computed, ref} from 'vue'
import {
    comparePeriodIds,
    enqueueExportJob,
    getDupontRange,
    getInsightPeriods,
    getJob,
    getPeriodSpine,
    getRoicRange,
    getZScoreRange,
    isTsxApiMock,
} from '@/services/tsxApi'
import type {JobDto} from '@/services/tsxFixtures'
import {applyRangeFromQuery} from '@/views/tsx/tsxSeries'
import {openMetricPicker as openMetricPickerState} from '@/views/tsx/tsxMetricDetailState'

// ============ Types ============

export type ScreenState = 'INITIAL' | 'LOADING' | 'LOADED' | 'DIRTY' | 'SAVING' | 'SAVED' | 'ERROR'

export type ExportFormat = 'csv'

export interface ExportColumn {
    code: string
    label: string
}

export interface ExportRow {
    periodId: string
    values: (number | null)[]
}

export interface ExportHistoryEntry {
    jobId: string
    jobType: string
    status: string
    progress: number
    createdAt: string | null
    format: ExportFormat
    from: string
    to: string
}

export interface FieldError {
    field: string
    message: string
}

// ============ i18n ============

export const i18n = {
    vi: {
        TSX001C_TITLE: 'Xuất dữ liệu',
        TSX001C_SUBTITLE: 'Tạo job xuất chuỗi chỉ tiêu theo kỳ và tải về bản cục bộ',
        TSX001C_BACK: 'Quay lại Workspace đa kỳ',
        TSX001C_LOADING: 'Đang tải dữ liệu nguồn…',
        TSX001C_ERROR: 'Không tải được dữ liệu nguồn',
        TSX001C_RETRY: 'Thử lại',
        TSX001C_SECTION_FORM: 'Cấu hình xuất',
        TSX001C_SECTION_JOB: 'Trạng thái job',
        TSX001C_SECTION_HISTORY: 'Lịch sử xuất',
        TSX001C_FIELD_FORMAT: 'Định dạng tệp',
        TSX001C_FIELD_COLUMNS: 'Cột dữ liệu',
        TSX001C_FIELD_FROM: 'Từ kỳ',
        TSX001C_FIELD_TO: 'Đến kỳ',
        TSX001C_FORMAT_CSV: 'CSV',
        TSX001C_JOB_ID: 'Mã job',
        TSX001C_JOB_STATUS: 'Trạng thái',
        TSX001C_JOB_PROGRESS: 'Tiến độ',
        TSX001C_JOB_CREATED: 'Tạo lúc',
        TSX001C_JOB_ERROR: 'Lỗi job',
        TSX001C_JOB_POLLING: 'Đang theo dõi job…',
        TSX001C_JOB_DONE: 'Job đã hoàn tất',
        TSX001C_JOB_FAILED: 'Job thất bại',
        TSX001C_ACTION_CREATE: 'Tạo job xuất',
        TSX001C_ACTION_DOWNLOAD: 'Tải xuống (bản cục bộ)',
        TSX001C_ACTION_HINT: 'Backend chưa sinh tệp — tệp được tạo từ dữ liệu đang có trên máy này.',
        TSX001C_HISTORY_JOB: 'Mã job',
        TSX001C_HISTORY_STATUS: 'Trạng thái',
        TSX001C_HISTORY_RANGE: 'Khoảng kỳ',
        TSX001C_HISTORY_CREATED: 'Tạo lúc',
        TSX001C_HISTORY_EMPTY: 'Chưa có job xuất nào trên máy này.',
        TSX001C_ERROR_COLUMNS: 'Chọn ít nhất một cột dữ liệu.',
        TSX001C_ERROR_RANGE: 'Dải kỳ không hợp lệ — kỳ bắt đầu phải trước kỳ kết thúc.',
        TSX001C_ERROR_FORMAT: 'Định dạng tệp không hợp lệ.',
        TSX001C_SAVED: 'Đã tạo job xuất',
        TSX001C_MOCK_NOTICE: 'Dữ liệu mô phỏng theo contract backend (fixture).',
        TSX001C_DETAIL_OPEN: 'Chi tiết chỉ tiêu',
        TSX001C_DETAIL_HINT: 'Màn xuất dữ liệu không hiển thị giá trị chỉ tiêu — chọn một chỉ tiêu để mở workspace chi tiết.',
        TSX001C_NO_VALUE: '—',
        TSX001C_DOWNLOAD_READY: 'Đã tải tệp xuất (bản cục bộ).',
    },
    en: {
        TSX001C_TITLE: 'Export data',
        TSX001C_SUBTITLE: 'Create a job to export the metric time series and download a local copy',
        TSX001C_BACK: 'Back to multi-period workspace',
        TSX001C_LOADING: 'Loading source data…',
        TSX001C_ERROR: 'Could not load the source data',
        TSX001C_RETRY: 'Retry',
        TSX001C_SECTION_FORM: 'Export settings',
        TSX001C_SECTION_JOB: 'Job status',
        TSX001C_SECTION_HISTORY: 'Export history',
        TSX001C_FIELD_FORMAT: 'File format',
        TSX001C_FIELD_COLUMNS: 'Data columns',
        TSX001C_FIELD_FROM: 'From period',
        TSX001C_FIELD_TO: 'To period',
        TSX001C_FORMAT_CSV: 'CSV',
        TSX001C_JOB_ID: 'Job id',
        TSX001C_JOB_STATUS: 'Status',
        TSX001C_JOB_PROGRESS: 'Progress',
        TSX001C_JOB_CREATED: 'Created at',
        TSX001C_JOB_ERROR: 'Job error',
        TSX001C_JOB_POLLING: 'Tracking the job…',
        TSX001C_JOB_DONE: 'Job completed',
        TSX001C_JOB_FAILED: 'Job failed',
        TSX001C_ACTION_CREATE: 'Create export job',
        TSX001C_ACTION_DOWNLOAD: 'Download (local copy)',
        TSX001C_ACTION_HINT: 'The backend does not produce a file — the file is generated from the data held on this machine.',
        TSX001C_HISTORY_JOB: 'Job id',
        TSX001C_HISTORY_STATUS: 'Status',
        TSX001C_HISTORY_RANGE: 'Period range',
        TSX001C_HISTORY_CREATED: 'Created at',
        TSX001C_HISTORY_EMPTY: 'No export job on this machine yet.',
        TSX001C_ERROR_COLUMNS: 'Pick at least one data column.',
        TSX001C_ERROR_RANGE: 'Invalid period range — the start period must come before the end period.',
        TSX001C_ERROR_FORMAT: 'Invalid file format.',
        TSX001C_SAVED: 'Export job created',
        TSX001C_MOCK_NOTICE: 'Simulated data following the backend contract (fixture).',
        TSX001C_DETAIL_OPEN: 'Metric detail',
        TSX001C_DETAIL_HINT: 'The export screen shows no metric value — pick a metric to open the detail workspace.',
        TSX001C_NO_VALUE: '—',
        TSX001C_DOWNLOAD_READY: 'Exported file downloaded (local copy).',
    },
} as const

export type I18nKey = keyof typeof i18n.vi

export function t(key: I18nKey): string {
    return (i18n[currentLang.value as keyof typeof i18n] as Record<string, string>)[key] || key
}

// ============ State ============

export const HISTORY_STORAGE_KEY = 'finora.tsx.exportHistory'

export const screenState = ref<ScreenState>('INITIAL')

/** GAP-TSX-06 — nhãn "dữ liệu mô phỏng" chỉ hiện khi API đang chạy ở chế độ mock. */
export const isMock = computed((): boolean => isTsxApiMock())
export const loadError = ref<string | null>(null)
export const saveError = ref<string | null>(null)
export const fieldErrors = ref<FieldError[]>([])

export const exportFormat = ref<ExportFormat>('csv')
export const selectedColumns = ref<string[]>(['roe', 'roic', 'spread'])
export const fromPeriod = ref('')
export const toPeriod = ref('')

export const availablePeriods = ref<string[]>([])
export const exportColumns = ref<ExportColumn[]>([])
export const exportRows = ref<ExportRow[]>([])

export const job = ref<JobDto | null>(null)
export const isPolling = ref(false)
export const history = ref<ExportHistoryEntry[]>([])

/** Khoá lưu lịch sử xuất trên máy này (không có endpoint server → DOMAIN_GAP-TSX-04). */
const POLL_INTERVAL_MS = 1500
let pollTimer: ReturnType<typeof setTimeout> | null = null

// ============ Computed ============

export const isLoading = computed((): boolean => screenState.value === 'LOADING')
export const isSaving = computed((): boolean => screenState.value === 'SAVING')
export const isError = computed((): boolean => screenState.value === 'ERROR')
export const isSaved = computed((): boolean => screenState.value === 'SAVED')

export const hasChanges = computed<boolean>(() => screenState.value === 'DIRTY')

export const canCreate = computed<boolean>(() => {
    if (screenState.value === 'SAVING') return false
    if (selectedColumns.value.length === 0) return false
    return validateForm().length === 0
})

export const isJobDone = computed<boolean>(() => job.value?.status === 'DONE')
export const isJobFailed = computed<boolean>(() => job.value?.status === 'FAILED')

export const canDownload = computed<boolean>(() => isJobDone.value && exportRows.value.length > 0)

export const getStateLabel = computed((): string => {
    if (screenState.value === 'LOADING') return t('TSX001C_LOADING')
    if (screenState.value === 'ERROR') return loadError.value || saveError.value || t('TSX001C_ERROR')
    if (screenState.value === 'SAVED') return t('TSX001C_SAVED')
    return ''
})

export function errorFor(field: string): string | undefined {
    return fieldErrors.value.find(e => e.field === field)?.message
}

// ============ Validation ============

export function validateForm(): FieldError[] {
    const errors: FieldError[] = []

    if (exportFormat.value !== 'csv') {
        errors.push({field: 'format', message: t('TSX001C_ERROR_FORMAT')})
    }
    if (selectedColumns.value.length === 0) {
        errors.push({field: 'columns', message: t('TSX001C_ERROR_COLUMNS')})
    }
    if (
        fromPeriod.value &&
        toPeriod.value &&
        comparePeriodIds(fromPeriod.value, toPeriod.value) > 0
    ) {
        errors.push({field: 'range', message: t('TSX001C_ERROR_RANGE')})
    }

    return errors
}

// ============ Formatting ============

export function fmtProgress(value: number | null): string {
    if (value === null || !Number.isFinite(value)) return t('TSX001C_NO_VALUE')
    return `${Math.round(value)}%`
}

export function fmtValue(value: number | null): string {
    if (value === null || !Number.isFinite(value)) return t('TSX001C_NO_VALUE')
    return Number.isInteger(value) ? String(value) : value.toFixed(2)
}

// ============ Actions ============

function readHistory(): ExportHistoryEntry[] {
    try {
        const raw = localStorage.getItem(HISTORY_STORAGE_KEY)
        if (!raw) return []
        const parsed = JSON.parse(raw)
        return Array.isArray(parsed) ? (parsed as ExportHistoryEntry[]) : []
    } catch {
        return []
    }
}

function writeHistory(entries: ExportHistoryEntry[]): void {
    try {
        localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(entries.slice(0, 20)))
    } catch {
        /* localStorage bị chặn → bỏ qua, không làm hỏng luồng chính */
    }
}

export function toggleColumn(code: string): void {
    selectedColumns.value = selectedColumns.value.includes(code)
        ? selectedColumns.value.filter(c => c !== code)
        : [...selectedColumns.value, code]
    onFieldChange()
}

export function onFieldChange(): void {
    fieldErrors.value = validateForm()
    if (screenState.value === 'LOADED' || screenState.value === 'SAVED') {
        screenState.value = 'DIRTY'
    }
}

export async function loadData(): Promise<void> {
    screenState.value = 'LOADING'
    loadError.value = null
    saveError.value = null

    try {
        const [spine, periodRows, dupont, roic, zscore] = await Promise.all([
            getPeriodSpine(),
            getInsightPeriods(),
            getDupontRange({}),
            getRoicRange({}),
            getZScoreRange({}),
        ])

        availablePeriods.value = [...spine.availablePeriods].sort(comparePeriodIds)
        // Deep-link: màn cha TSX-001a truyền `?from=&to=` — ưu tiên giá trị trong URL.
        const range = applyRangeFromQuery(availablePeriods.value)
        fromPeriod.value = range.from
        toPeriod.value = range.to

        exportColumns.value = [
            {code: 'roe', label: 'ROE (%)'},
            {code: 'roic', label: 'ROIC (%)'},
            {code: 'spread', label: 'Spread ROIC−WACC (%)'},
            {code: 'eva', label: 'EVA (VND)'},
            {code: 'zscore', label: 'Altman Z″'},
        ]

        const periodIds = periodRows
            .filter(p => p.readiness !== 'Trống')
            .map(p => p.periodId)
            .sort(comparePeriodIds)

        const sources: Record<string, Map<string, number | null>> = {
            roe: new Map(dupont.map(d => [d.periodId, d.roe])),
            roic: new Map(roic.map(r => [r.periodId, r.roicPct])),
            spread: new Map(roic.map(r => [r.periodId, r.spreadPct])),
            eva: new Map(roic.map(r => [r.periodId, r.eva])),
            zscore: new Map(zscore.map(z => [z.periodId, z.z])),
        }

        exportRows.value = periodIds.map(periodId => ({
            periodId,
            values: exportColumns.value.map(col => sources[col.code]?.get(periodId) ?? null),
        }))

        history.value = readHistory()
        screenState.value = 'LOADED'
    } catch {
        loadError.value = t('TSX001C_ERROR')
        screenState.value = 'ERROR'
    }
}

export async function onRetry(): Promise<void> {
    await loadData()
}

// ============ Metric Detail Workspace (dùng chung 8 màn TSX) ============

/**
 * Mở workspace ở chế độ **chọn chỉ tiêu**.
 *
 * ⚠ TSX-001c là màn *xuất dữ liệu* — không hiển thị giá trị chỉ tiêu nào trên UI ⇒ chỉ mở
 *   được ở chế độ picker (chọn chỉ tiêu trước, rồi mới xem chi tiết).
 */
export function openMetricPicker(): Promise<void> {
    return openMetricPickerState()
}

export function stopPolling(): void {
    if (pollTimer !== null) {
        clearTimeout(pollTimer)
        pollTimer = null
    }
    isPolling.value = false
}

/** Đọc lại trạng thái job — dùng cho cả lần đầu và các lần poll sau. */
export async function refreshJob(): Promise<JobDto | null> {
    const current = job.value
    if (!current) return null
    try {
        const next = await getJob(current.id)
        job.value = next
        if (next.status === 'DONE' || next.status === 'FAILED') {
            stopPolling()
            recordHistory(next)
        }
        return next
    } catch {
        stopPolling()
        return null
    }
}

function recordHistory(done: JobDto): void {
    const entry: ExportHistoryEntry = {
        jobId: done.id,
        jobType: done.jobType,
        status: done.status,
        progress: done.progress,
        createdAt: done.createdAt,
        format: exportFormat.value,
        from: fromPeriod.value,
        to: toPeriod.value,
    }
    const merged = [entry, ...history.value.filter(h => h.jobId !== entry.jobId)]
    history.value = merged
    writeHistory(merged)
}

export async function onCreateJob(): Promise<boolean> {
    fieldErrors.value = validateForm()
    if (fieldErrors.value.length > 0) {
        screenState.value = 'ERROR'
        return false
    }

    screenState.value = 'SAVING'
    saveError.value = null

    try {
        const created = await enqueueExportJob({
            format: exportFormat.value,
            metricCodes: [...selectedColumns.value],
            from: fromPeriod.value,
            to: toPeriod.value,
        })
        job.value = created
        recordHistory(created)
        screenState.value = 'SAVED'
        schedulePoll()
        return true
    } catch {
        saveError.value = t('TSX001C_ERROR')
        screenState.value = 'ERROR'
        return false
    }
}

function schedulePoll(): void {
    stopPolling()
    if (!job.value) return
    if (job.value.status === 'DONE' || job.value.status === 'FAILED') return
    isPolling.value = true
    pollTimer = setTimeout(async () => {
        await refreshJob()
        if (isPolling.value) schedulePoll()
    }, POLL_INTERVAL_MS)
}

/** Dựng nội dung tệp client-side — backend không sinh tệp (DOMAIN_GAP-TSX-04). */
export function buildExportContent(): string {
    const cols = exportColumns.value.filter(c => selectedColumns.value.includes(c.code))
    const header = ['periodId', ...cols.map(c => c.label)].join(',')
    const body = exportRows.value.map(row =>
        [row.periodId, ...cols.map((_, i) => fmtValue(row.values[i]))].join(','),
    )
    return [header, ...body].join('\n')
}

export function downloadExport(): boolean {
    if (!canDownload.value) return false
    const content = buildExportContent()
    const blob = new Blob([content], {type: 'text/plain;charset=utf-8'})
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `tsx-export-${fromPeriod.value}_${toPeriod.value}.csv`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
    return true
}
