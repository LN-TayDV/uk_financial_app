/**
 * DAT-006.a — Nạp lịch sử đa kỳ (bulk) (Bulk History Import)
 * ViewModel — Logic & State
 *
 * SPEC:   .claude/screens/DAT/006/a/SPEC.md
 * DOMAIN: .claude/screens/DAT/006/a/domain/
 *   - design.md          → ImportBatch aggregate root
 *   - service/ALGO-DAT006-001 → importBulk
 *   - service/ALGO-DAT006-002 → previewBulk
 *   - service/ALGO-DAT006-003 → getHistory
 *   - service/ALGO-DAT006-004 → getBatchDetail
 *   - service/ALGO-DAT006-005 → deleteBatch
 *   - service/ALGO-DAT006-006 → mapKyToSpine
 *   - service/ALGO-DAT006-007 → validateRow
 * ENTITY: entity/design.md → import_batch
 *
 * Pattern: SDL-B / T2 — Bulk history load
 * Zone:    Z-CMD (filter) + Z-WORK (matrix preview + history)
 */

import {computed, ref} from 'vue'
import {currentLang} from '@/composables/useLanguage'

// ============================================================
// LAYER 1: I18N — vi.json keys (16 keys, pattern DAT006_{N})
// ============================================================
export const i18n = {
    vi: {
        'DAT006_1': 'Nguồn',
        'DAT006_2': 'Độ mịn đích',
        'DAT006_3': 'Dải spine',
        'DAT006_4': 'Tải mẫu đa kỳ',
        'DAT006_5': 'Tải lên',
        'DAT006_6': 'Preview ma trận',
        'DAT006_7': 'Publish nháp từng kỳ',
        'DAT006_8': 'Publish tất cả OK',
        'DAT006_9': 'Tạo lỗ kỳ trống',
        'DAT006_10': 'Loại nguồn',
        'DAT006_11': 'OK / Thiếu / Trống',
        'DAT006_12': 'Trùng CERT',
        'DAT006_13': 'Ghi đè nháp',
        'DAT006_14': 'File sai schema',
        'DAT006_15': 'Toàn bộ kỳ lỗi',
        'DAT006_16': 'CERT chặn ghi đè',
        'DAT006_17': 'Chi tiết',
        'DAT006_18': 'Chi tiết kỳ',
    },
    en: {
        'DAT006_1': 'Source',
        'DAT006_2': 'Target Grain',
        'DAT006_3': 'Spine Range',
        'DAT006_4': 'Download Multi-Period Template',
        'DAT006_5': 'Upload',
        'DAT006_6': 'Preview Matrix',
        'DAT006_7': 'Publish Valid Periods',
        'DAT006_8': 'Publish All OK',
        'DAT006_9': 'Create Period Gaps',
        'DAT006_10': 'Source Type',
        'DAT006_11': 'OK / Missing / Empty',
        'DAT006_12': 'CERT Conflict',
        'DAT006_13': 'Overwrite Draft',
        'DAT006_14': 'File Schema Invalid',
        'DAT006_15': 'All Periods Failed',
        'DAT006_16': 'CERT Blocks Overwrite',
        'DAT006_17': 'Detail',
        'DAT006_18': 'Period Detail',
    }
}

export function t(key: string): string {
    const langData = i18n[currentLang.value]
    return langData?.[key as keyof typeof langData] || key
}

export function setLang(_lang: 'vi' | 'en') {
}

// ============================================================
// LAYER 2: DOMAIN TYPES — per entity/design.md
// ============================================================

export type SourceType = 'BCTC' | 'NH' | 'AR' | 'AP' | 'VAY'
export type GrainType = 'M' | 'Q' | 'Y'
export type RowStatus = 'OK' | 'ERROR' | 'SKIP' | 'GAP'

/** BulkImportCommand */
export interface BulkImportCommand {
    sourceType: SourceType
    fileContent: string
    dryRun?: boolean
}

/** BulkError */
export interface BulkErrorDTO {
    row: number
    ky: string
    column: string
    errorCode: 'V-BULK-01' | 'V-BULK-02' | 'V-BULK-03' | 'V-BULK-04'
    message: string
}

/** BulkImportResult */
export interface BulkImportResult {
    batchId: string
    success: boolean
    totalRows: number
    okRows: number
    errorRows: number
    skipRows: number
    importedPeriods: string[]
    errors: BulkErrorDTO[]
}

/** BulkBatchDetail — per-period */
export interface BulkBatchDetailDTO {
    batchId: string
    rows: {
        row: number
        ky: string
        status: RowStatus
        error?: string
    }[]
}

/** BulkHistory */
export interface BulkHistoryDTO {
    batchId: string
    sourceType: SourceType
    importedAt: string
    totalRows: number
    okRows: number
    errorRows: number
    status: 'SUCCESS' | 'PARTIAL' | 'FAILED'
    periodsImported: string[]
}

// ============================================================
// LAYER 3: DOMAIN SERVICE — per ALGO-DAT006-001 to ALGO-DAT006-007
// ============================================================

export class BulkImportService {

    /** ALGO-DAT006-001: importBulk — main entry */
    static getHistory(): BulkHistoryDTO[] {
        return [
            {
                batchId: 'b-001',
                sourceType: 'BCTC',
                importedAt: '2026-09-15T10:00:00Z',
                totalRows: 8,
                okRows: 8,
                errorRows: 0,
                status: 'SUCCESS',
                periodsImported: ['2024-Q1', '2024-Q2', '2024-Q3', '2024-Q4', '2025-Q1', '2025-Q2', '2025-Q3', '2025-Q4'],
            },
            {
                batchId: 'b-002',
                sourceType: 'NH',
                importedAt: '2026-09-10T14:00:00Z',
                totalRows: 12,
                okRows: 12,
                errorRows: 0,
                status: 'SUCCESS',
                periodsImported: ['2024-Q1', '2024-Q2', '2024-Q3', '2024-Q4', '2025-Q1', '2025-Q2', '2025-Q3', '2025-Q4', '2026-Q1', '2026-Q2', '2026-Q3', '2026-Q4'],
            },
            {
                batchId: 'b-003', sourceType: 'AR',
                importedAt: '2026-09-20T09:00:00Z',
                totalRows: 6, okRows: 4, errorRows: 2,
                status: 'PARTIAL', periodsImported: ['2026-Q1', '2026-Q2'],
            },
        ]
    }

    /** ALGO-DAT006-004: getBatchDetail */
    static getBatchDetail(batchId: string): BulkBatchDetailDTO {
        if (batchId === 'b-001') {
            return {
                batchId,
                rows: [
                    {row: 1, ky: '2024-Q1', status: 'OK'},
                    {row: 2, ky: '2024-Q2', status: 'OK'},
                    {row: 3, ky: '2024-Q3', status: 'OK'},
                    {row: 4, ky: '2024-Q4', status: 'OK'},
                    {row: 5, ky: '2025-Q1', status: 'OK'},
                    {row: 6, ky: '2025-Q2', status: 'OK'},
                    {row: 7, ky: '2025-Q3', status: 'OK'},
                    {row: 8, ky: '2025-Q4', status: 'OK'},
                ],
            }
        }
        if (batchId === 'b-003') {
            return {
                batchId,
                rows: [
                    {row: 1, ky: '2025-Q1', status: 'OK'},
                    {row: 2, ky: '2025-Q2', status: 'OK'},
                    {row: 3, ky: '2025-Q3', status: 'ERROR', error: 'V-BULK-01: Kỳ không nằm trong spine'},
                    {row: 4, ky: '2025-Q4', status: 'ERROR', error: 'V-BULK-02: Cột DT phải là số'},
                    {row: 5, ky: '2026-Q1', status: 'OK'},
                    {row: 6, ky: '2026-Q2', status: 'OK'},
                ],
            }
        }
        return {batchId, rows: []}
    }

    /** Sample preview matrix (period × field) */
    static getPreviewMatrix(): { periods: string[]; fieldMatrix: { field: string; values: string[] }[] } {
        const periods = ['2024-Q1', '2024-Q2', '2024-Q3', '2024-Q4', '2025-Q1', '2025-Q2', '2025-Q3', '2025-Q4']
        const fields = ['DT', 'LNST', 'TS', 'VCSH']
        return {
            periods,
            fieldMatrix: fields.map(field => ({
                field,
                values: periods.map((_, idx) => idx === 4 ? '—' : (10 + idx * 3).toString()),
            })),
        }
    }
}

// ============================================================
// LAYER 4: SCREEN STATE — per SPEC §9
// ============================================================

export type ScreenState = 'INITIAL' | 'LOADING' | 'LOADED' | 'UPLOADING' | 'PREVIEW_RESULT' | 'PUBLISHING' | 'ERROR'

export const screenState = ref<ScreenState>('INITIAL')

export const sourceType = ref<SourceType>('BCTC')
export const grain = ref<GrainType>('Q')
export const fromPeriod = ref<string>('2024-Q1')
export const toPeriod = ref<string>('2025-Q4')
export const grains: GrainType[] = ['M', 'Q', 'Y']

export const history = ref<BulkHistoryDTO[]>([])
export const selectedBatch = ref<BulkBatchDetailDTO | null>(null)
export const previewMatrix = ref<ReturnType<typeof BulkImportService.getPreviewMatrix> | null>(null)
export const overwriteDraft = ref<boolean>(false)

// ============================================================
// LAYER 5: COMPUTED
// ============================================================

export const totalRows = computed((): number => {
    return history.value.reduce((s, h) => s + h.totalRows, 0)
})

export const totalOkRows = computed((): number => {
    return history.value.reduce((s, h) => s + h.okRows, 0)
})

export const totalErrorRows = computed((): number => {
    return history.value.reduce((s, h) => s + h.errorRows, 0)
})

// ============================================================
// LAYER 6: ACTIONS
// ============================================================

export async function loadData() {
    screenState.value = 'LOADING'
    try {
        await new Promise(r => setTimeout(r, 200))
        history.value = BulkImportService.getHistory()
        previewMatrix.value = BulkImportService.getPreviewMatrix()
        screenState.value = 'LOADED'
    } catch {
        screenState.value = 'ERROR'
    }
}

export function downloadTemplate() {
    const sample = {
        periods: [
            {ky: '2024-Q1', DT: 100, LNST: 10, TS: 500, VCSH: 200},
            {ky: '2024-Q2', DT: 110, LNST: 12, TS: 520, VCSH: 210},
        ],
    }
    if (typeof window !== 'undefined') {
        const blob = new Blob([JSON.stringify(sample, null, 2)], {type: 'application/json'})
        const url = URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = url
        a.download = `bulk_template_${grain.value}.json`
        a.click()
        URL.revokeObjectURL(url)
    }
}

export function upload() {
    screenState.value = 'UPLOADING'
    setTimeout(() => {
        screenState.value = 'PREVIEW_RESULT'
    }, 800)
}

export function previewMatrixFn() {
    screenState.value = 'PREVIEW_RESULT'
    previewMatrix.value = BulkImportService.getPreviewMatrix()
}

export function publishPartial() {
    if (!selectedBatch.value) return
    screenState.value = 'PUBLISHING'
    setTimeout(() => {
        screenState.value = 'LOADED'
        loadData()
    }, 800)
}

export function publishAll() {
    screenState.value = 'PUBLISHING'
    setTimeout(() => {
        screenState.value = 'LOADED'
        loadData()
    }, 800)
}

export function createGap() {
    // Flag empty periods on spine
    if (typeof window !== 'undefined') {
        window.alert('Đã tạo lỗ kỳ trống trên spine.')
    }
}

export function selectBatch(batch: BulkHistoryDTO) {
    selectedBatch.value = BulkImportService.getBatchDetail(batch.batchId)
}

export function retry() {
    loadData()
}

// ============================================================
// LAYER 7: FORMAT HELPERS
// ============================================================

export function formatDate(iso: string): string {
    if (!iso) return ''
    const d = new Date(iso)
    return d.toLocaleDateString('vi-VN', {day: '2-digit', month: '2-digit', year: 'numeric'})
}

export function statusColor(status: 'OK' | 'ERROR' | 'SKIP' | 'GAP'): string {
    if (status === 'OK') return 'green'
    if (status === 'ERROR') return 'red'
    if (status === 'SKIP') return 'gray'
    return 'yellow'
}

export function batchStatusColor(status: 'SUCCESS' | 'PARTIAL' | 'FAILED'): string {
    if (status === 'SUCCESS') return 'green'
    if (status === 'PARTIAL') return 'yellow'
    return 'red'
}

export function statusIcon(status: 'OK' | 'ERROR' | 'SKIP' | 'GAP'): string {
    if (status === 'OK') return '✅'
    if (status === 'ERROR') return '🔴'
    if (status === 'SKIP') return '⏭'
    return '⚠'
}

export function batchStatusIcon(status: 'SUCCESS' | 'PARTIAL' | 'FAILED'): string {
    if (status === 'SUCCESS') return '✅'
    if (status === 'PARTIAL') return '⏳'
    return '🔴'
}
